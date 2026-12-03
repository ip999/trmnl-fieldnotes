"""Exercise shipped Liquid renders inside a pinned official TRMNL screen + mashup."""
from pathlib import Path
import gzip
import hashlib
import json
import subprocess
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
VERSION = '3.4.7'
DIGEST = '2258bcc915e52fb9dbb2c23b43316540893289c3525685197121cd68f414cf65'
URL = f'https://trmnl.com/css/{VERSION}/plugins.min.css.gz'
LAYOUTS = {'full': '', 'half_horizontal': '1Tx1B', 'half_vertical': '1Lx1R', 'quadrant': '2x2'}

def stylesheet():
    cache = ROOT / '.renders' / f'framework-{VERSION}.css.gz'
    if not cache.exists():
        cache.parent.mkdir(exist_ok=True)
        subprocess.run(['curl', '--fail', '--location', '--silent', '--show-error', URL, '-o', str(cache)], check=True)
    data = cache.read_bytes()
    if hashlib.sha256(data).hexdigest() != DIGEST:
        raise ValueError('Framework archive does not match the pinned release')
    return gzip.decompress(data).decode()

def main():
    rows = json.loads((ROOT/'tools/index.json').read_text())
    css = stylesheet()
    checked = 0
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page()
        page.route('**/*', lambda route: route.abort())
        page.set_content('<html><head></head><body class="trmnl"></body></html>')
        page.add_style_tag(content=css)
        for layout, mashup in LAYOUTS.items():
            for row in rows:
                slug = row['slug']
                html = (ROOT/'.renders'/f'{slug}-{layout}.html').read_text()
                view = f'<div class="view view--{layout}">{html}</div>'
                if mashup:
                    view = f'<div class="mashup mashup--{mashup}">{view}</div>'
                page.evaluate("(markup) => document.body.innerHTML = '<div id=\"screen\">'+markup+'</div>'", view)
                for model in ['og', 'v2']:
                    for portrait in [False, True]:
                        classes=f'screen screen--{model} screen--no-bleed'+(' screen--portrait' if portrait else '')
                        bounds=page.evaluate("""cls => {
                            document.querySelector('#screen').className=cls;
                            const box=s=>document.querySelector(s).getBoundingClientRect();
                            const main=box('.fn-main'), value=box('.fn-value'), caption=box('.fn-caption');
                            const view=box('.view'), frame=box('.fn-page'), foot=box('footer');
                            return [view.width,view.height,Math.max(main.top-value.top, caption.bottom-main.bottom,
                                foot.bottom-view.bottom, frame.right-view.right, frame.bottom-view.bottom)];
                        }""", classes)
                        assert bounds[0]>100 and bounds[1]>100 and bounds[2]<2, (slug,layout,classes,bounds)
                        checked+=1
        browser.close()
    print(f'{checked} official Framework {VERSION} viewport checks passed.')

if __name__ == '__main__':
    main()
