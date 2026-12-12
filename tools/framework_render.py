"""Render the exported views with TRMNL's device classes, stylesheet and fonts."""
from pathlib import Path
from urllib.parse import urlparse
import gzip
import hashlib
import subprocess

ROOT = Path(__file__).resolve().parents[1]
VERSION = '3.4.7'
DIGEST = '2258bcc915e52fb9dbb2c23b43316540893289c3525685197121cd68f414cf65'
JS_DIGEST = 'ad61b85f49d3da2ed37397f53eacdea9d5a88876fadb315281b36d7e211907e5'
LAYOUTS = {'full': '', 'half_horizontal': '1Tx1B', 'half_vertical': '1Lx1R', 'quadrant': '2x2'}
DEVICE = {'og': 'screen--og screen--md screen--density-1x screen--1bit',
          'v2': 'screen--v2 screen--lg screen--density-2x screen--4bit'}


def asset(url, name):
    file = ROOT / '.renders' / name
    if not file.exists():
        file.parent.mkdir(exist_ok=True)
        subprocess.run(['curl', '--fail', '--location', '--silent', '--show-error', url, '-o', str(file)], check=True)
    return file.read_bytes()


def framework_page(browser):
    data = asset(f'https://trmnl.com/css/{VERSION}/plugins.min.css.gz', f'framework-{VERSION}.css.gz')
    if hashlib.sha256(data).hexdigest() != DIGEST:
        raise ValueError('Framework archive does not match the pinned release')
    page = browser.new_page()
    page.route('**/*', lambda route: route.abort())
    def serve_font(route):
        name = Path(urlparse(route.request.url).path).name
        route.fulfill(body=asset(route.request.url, name), headers={'Access-Control-Allow-Origin':'*'})
    page.route('https://trmnl.com/fonts/*', serve_font)
    page.set_content('<html><head><base href="https://trmnl.com/"></head><body class="trmnl"></body></html>')
    page.add_style_tag(content=gzip.decompress(data).decode())
    return page


def set_view(page, layout, model, portrait, html, no_bleed):
    wiki = 'wiki-title' in html
    if wiki and not page.evaluate("typeof window.terminalize === 'function'"):
        runtime = asset(f'https://trmnl.com/js/{VERSION}/plugins.min.js.gz', f'framework-{VERSION}.js.gz')
        if hashlib.sha256(runtime).hexdigest() != JS_DIGEST:
            raise ValueError('Framework JavaScript does not match the pinned release')
        page.evaluate("window.__TRMNL_FRAMEWORK_BUILD__ = true; window.__TRMNL_FRAMEWORK_PARENT_TERMINALIZE__ = false")
        page.add_script_tag(content=gzip.decompress(runtime).decode())
    view = f'<div class="view view--{layout}">{html}</div>'
    if LAYOUTS[layout]:
        view = f'<div class="mashup mashup--{LAYOUTS[layout]}">{view}</div>'
    classes = f'screen {DEVICE[model]}' + (' screen--portrait' if portrait else '') + (' screen--no-bleed' if no_bleed else '')
    page.evaluate("""async ([cls, view]) => {
        document.body.innerHTML = '<div class="'+cls+'">'+view+'</div>';
        document.body.getBoundingClientRect();
        await document.fonts.ready;
    }""", [classes, view])
    if wiki:
        page.evaluate("() => window.terminalize()")


# Check the actual line boxes. A clipped card can pass an outer-element bounds check.
CARD_BOUNDS = """() => {
    const view = document.querySelector('.view').getBoundingClientRect();
    const content = document.querySelector('.layout');
    const bar = document.querySelector('.title_bar').getBoundingClientRect();
    let overflow = 0;
    for (const [i, node] of [...content.children, ...document.querySelector('.title_bar').children].entries()) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const lines = [...range.getClientRects()].filter(r=>r.width && r.height);
        if (!lines.length || !node.textContent.trim()) throw Error('Missing card field '+i);
        const bottom = i<content.children.length ? Math.min(bar.top,view.bottom) : view.bottom;
        for (const line of lines) {
            overflow = Math.max(overflow, view.left-line.left, line.right-view.right,
                                view.top-line.top, line.bottom-bottom);
        }
        const maxLines = Number(node.dataset.clamp);
        if (maxLines && new Set(lines.map(r=>Math.round(r.top))).size>maxLines) {
            throw Error('Card text exceeds '+maxLines+' lines: '+node.textContent);
        }
    }
    return overflow;
}"""


NATIVE_BOUNDS = """() => {
    const view = document.querySelector('.view');
    const main = view.querySelector('.layout'), bar = view.querySelector('.title_bar');
    const bounds = view.getBoundingClientRect(), footer = bar.getBoundingClientRect();
    const fields = [];
    let excess = 0;
    const walker = document.createTreeWalker(view, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const text = walker.currentNode;
        if (!text.textContent.trim() || text.parentElement.closest('style,script')) continue;
        const range = document.createRange();
        range.selectNodeContents(text);
        const footerText = bar.contains(text);
        const field = text.parentElement;
        for (const line of range.getClientRects()) {
            if (!line.width || !line.height) continue;
            let top = line.top, bottom = line.bottom;
            // Linked articles may intentionally display an excerpt. Respect only a
            // real line clamp; arbitrary overflow:hidden must not conceal overlap.
            for (let el=field;el && el!==view;el=el.parentElement) {
                const css = getComputedStyle(el);
                if (Number(css.webkitLineClamp)>0 && css.overflowY==='hidden') {
                    const clip = el.getBoundingClientRect();
                    top = Math.max(top,clip.top);
                    bottom = Math.min(bottom,clip.bottom);
                }
            }
            if (bottom-top<=1) continue;
            excess = Math.max(excess, bounds.left-line.left, line.right-bounds.right,
                              bounds.top-top, bottom-(footerText?bounds.bottom:footer.top));
            for (const previous of fields) {
                if (field===previous.field) continue;
                const dx = Math.min(line.right,previous.right)-Math.max(line.left,previous.left);
                const dy = Math.min(bottom,previous.bottom)-Math.max(top,previous.top);
                excess = Math.max(excess,Math.min(dx,dy));
            }
            fields.push({left:line.left,right:line.right,top,bottom,field});
        }
    }
    if (!main.textContent.trim() || !bar.textContent.trim() || !fields.length)
        throw Error('Blank native view');
    return excess;
}"""


NATIVE_FIELDS = """([layout, data, slug]) => {
    const main = document.querySelector('.layout');
    const text = el=>el?.textContent.trim();
    function equal(actual, expected, field) {
        if (actual!==expected) throw Error(field+': expected '+JSON.stringify(expected)+', got '+JSON.stringify(actual));
    }
    if (slug==='the-space-race') {
        equal(text(main.children[1]), data.value, 'launch count');
        equal(text(main.children[2]), data.caption, 'comparison');
        const svg=main.querySelector('svg');
        equal(!!svg,!!data.chart,'launch chart');
        if (svg) {
            const lines=svg.querySelectorAll('polyline');
            equal(lines.length,2,'launch series');
            equal(lines[0].getAttribute('points'),data.chart.previous_line,'previous year');
            equal(lines[1].getAttribute('points'),data.chart.current_line,'current year');
            const rect=svg.getBoundingClientRect();
            if (rect.width<100 || rect.height<18) throw Error('Launch chart has insufficient space');
        }
        return;
    }
    const wiki = !!main.querySelector('.wiki-title');
    function clamped(el) {
        return el?.closest('[data-clamp]') || el?.querySelector('[data-clamp]');
    }
    function field(el) {
        const clamp=clamped(el);
        if (!clamp) return text(el);
        const original=clamp.getAttribute('data-clamp-original');
        if (clamp.getBoundingClientRect().width && !original) throw Error('Native clamp did not run');
        if (original && !text(clamp)) throw Error('Native clamp hid an entire field');
        return original || text(el);
    }
    equal(field(main.querySelector(wiki?'.wiki-title':'.value,.title')),data.value,'headline');
    equal(field(main.querySelector(wiki?'.wiki-caption':'.description')),data.caption,'explanation');
    if (document.querySelector('fieldnotes-check')) throw Error('Unescaped text became markup');
    if (!document.querySelector('.view').textContent.includes(data.stamp)) throw Error('Missing date or time zone');
    if (slug==='nearby-exoplanet-atlas') {
        equal(main.querySelector('.atlas-name').getAttribute('href'),data.article_url,'archive link');
        const plot=main.querySelector('.atlas-figure svg');
        if (!plot || plot.getBoundingClientRect().height<55 || !plot.querySelector('path[d^="M"]')) throw Error('Missing Galactic map');
        for (const key of ['distance','height','radius','discovery']) {
            if (data.rows[0][key] && !main.textContent.includes(data.rows[0][key])) throw Error('Missing planet measurement: '+key);
        }
        return;
    }
    if (slug==='asteroid-census') {
        const svg=main.querySelector('svg');
        equal(!!svg,!!data.chart,'discovery chart');
        if (svg) {
            const lines=svg.querySelectorAll('polyline');
            equal(lines.length,2,'census series');
            equal(lines[0].getAttribute('points'),data.chart.all,'all known');
            equal(lines[1].getAttribute('points'),data.chart.large,'140-m group');
            const graph=svg.getBoundingClientRect(), next=svg.nextElementSibling.getBoundingClientRect();
            if (graph.width<100 || graph.height<18 || graph.bottom>next.top+1) throw Error('Census chart does not fit');
            for (const row of data.rows) {
                if (['full','half_vertical'].includes(layout) && !main.textContent.includes(row.detail)) throw Error('Missing census statistic');
            }
        }
    } else if (wiki) {
        if (layout==='full' && ((slug==='born-on-this-day' && data.value.length>32) ||
                               (slug==='todays-observances' && data.value.length>40))) {
            equal(text(main.querySelector('.wiki-title')),data.value,'complete full-screen name');
        }
        equal(main.querySelector('.wiki-title a')?.getAttribute('href'),data.article_url,'lead URL');
        if (data.birth_year && !main.textContent.includes('Born '+data.birth_year)) throw Error('Missing birth year');
        const links = main.querySelectorAll('.wiki-credit a');
        equal(links.length,2,'source and licence links');
        equal(links[0].getAttribute('href'),data.calendar_url || 'https://en.wikipedia.org/wiki/List_of_days_of_the_year','day URL');
        equal(links[1].getAttribute('href'),'https://creativecommons.org/licenses/by-sa/4.0/','licence URL');
        const rows = main.querySelectorAll('.wiki-secondary');
        const history=slug==='archive-day';
        equal(rows.length,layout==='full' || history?data.rows.length:0,'secondary rows');
        rows.forEach((row,i)=>{
            const a=row.querySelector('a');
            equal(a.getAttribute('href'),data.rows[i].url,'secondary URL');
            const lg=!!document.querySelector('.screen--lg');
            const portrait=!!document.querySelector('.screen--portrait');
            const visible=layout==='full' || (history && lg && (layout!=='quadrant' || portrait));
            equal(row.getClientRects().length>0,visible,'secondary visibility');
            if (visible) {
                const expected=data.rows[i];
                const original=field(row);
                if (!original.includes(expected.detail) || !row.textContent.includes(expected.label)) throw Error('Incomplete secondary row');
            }
        });
    } else if (slug==='frizz-watch' && ['half_vertical','quadrant'].includes(layout)) {
        const blocks = [...main.querySelectorAll('.frizz-block')];
        equal(blocks.length,data.rows.length,'forecast blocks');
        const compact = layout==='quadrant' && !document.querySelector('.screen--lg');
        blocks.forEach((block,i)=>{
            const visible = block.getClientRects().length>0;
            equal(visible,!compact || i===0,'block visibility');
            const [label,detail] = block.children;
            equal(text(label),data.rows[i].label,'forecast time range');
            equal(text(detail),data.rows[i].detail,'forecast risk and dew point');
            if (!visible) return;
            const lines = [label,detail].map(el=>{
                const range = document.createRange();
                range.selectNodeContents(el);
                const rects = [...range.getClientRects()].filter(rect=>rect.width && rect.height);
                equal(rects.length,1,'forecast field line count');
                return rects[0];
            });
            if (lines[1].top<lines[0].bottom-1) throw Error('Forecast reading must sit below its time range');
        });
        for (const el of [main.lastElementChild,document.querySelector('.title_bar .title')]) {
            if (!el.getBoundingClientRect().height || !text(el)) throw Error('Hidden source or title');
        }
    } else {
        const rows=main.querySelectorAll('tr');
        equal(rows.length,data.rows.length,'table rows');
        rows.forEach((row,i)=>{
            equal(text(row.cells[0]),data.rows[i].label,'row label');
            equal(text(row.cells[1]),data.rows[i].detail,'row detail');
        });
    }
}"""
