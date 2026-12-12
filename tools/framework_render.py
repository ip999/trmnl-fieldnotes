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
