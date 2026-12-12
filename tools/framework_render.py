"""Render the exported views with TRMNL's device classes, stylesheet and fonts."""
from pathlib import Path
from urllib.parse import urlparse
import gzip
import hashlib
import subprocess

ROOT = Path(__file__).resolve().parents[1]
VERSION = '3.4.7'
DIGEST = '2258bcc915e52fb9dbb2c23b43316540893289c3525685197121cd68f414cf65'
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
    view = f'<div class="view view--{layout}">{html}</div>'
    if LAYOUTS[layout]:
        view = f'<div class="mashup mashup--{LAYOUTS[layout]}">{view}</div>'
    classes = f'screen {DEVICE[model]}' + (' screen--portrait' if portrait else '') + (' screen--no-bleed' if no_bleed else '')
    page.evaluate("""async ([cls, view]) => {
        document.body.innerHTML = '<div class="'+cls+'">'+view+'</div>';
        document.body.getBoundingClientRect();
        await document.fonts.ready;
    }""", [classes, view])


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
    const wiki = !!main.querySelector('.wiki-title');
    equal(text(main.querySelector(wiki?'.wiki-title':'.value,.title')),data.value,'headline');
    equal(text(main.querySelector(wiki?'.wiki-caption':'.description')),data.caption,'explanation');
    if (document.querySelector('fieldnotes-check')) throw Error('Unescaped text became markup');
    if (!document.querySelector('.view').textContent.includes(data.stamp)) throw Error('Missing date or time zone');
    if (wiki) {
        equal(main.querySelector('.wiki-title a')?.getAttribute('href'),data.article_url,'lead URL');
        if (data.birth_year && !main.textContent.includes('Born '+data.birth_year)) throw Error('Missing birth year');
        const links = main.querySelectorAll('.wiki-credit a');
        equal(links.length,2,'source and licence links');
        equal(links[0].getAttribute('href'),data.calendar_url || 'https://en.wikipedia.org/wiki/List_of_days_of_the_year','day URL');
        equal(links[1].getAttribute('href'),'https://creativecommons.org/licenses/by-sa/4.0/','licence URL');
        const rows = main.querySelectorAll('.wiki-secondary');
        equal(rows.length,layout==='full'?data.rows.length:0,'secondary rows');
        rows.forEach((row,i)=>{
            const a=row.querySelector('a');
            equal(text(a),data.rows[i].detail,'secondary text');
            equal(a.getAttribute('href'),data.rows[i].url,'secondary URL');
            if (!row.textContent.includes(data.rows[i].label)) throw Error('Missing secondary label');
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
