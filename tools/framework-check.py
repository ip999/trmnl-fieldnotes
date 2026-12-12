"""Exercise shipped Liquid renders inside a pinned official TRMNL screen + mashup."""
import json
import yaml
from playwright.sync_api import sync_playwright
from framework_render import ROOT, VERSION, LAYOUTS, DEVICE, CARD_BOUNDS, NATIVE_BOUNDS, framework_page, set_view

def main():
    rows = json.loads((ROOT/'tools/index.json').read_text())
    checked = 0
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = framework_page(browser)
        for layout in LAYOUTS:
            for row in rows:
                slug = row['slug']
                source = ROOT/'recipes'/slug/'src'
                settings = yaml.safe_load((source/'settings.yml').read_text(encoding='utf-8'))
                shared = (source/'shared.liquid').exists()
                html = (ROOT/'.renders'/f'{slug}-{layout}.html').read_text(encoding='utf-8')
                for model in DEVICE:
                    for portrait in [False, True]:
                        set_view(page,layout,model,portrait,html,settings['no_screen_padding']=='yes')
                        if shared:
                            measure = CARD_BOUNDS if slug in {'did-you-know','learn-ai'} else NATIVE_BOUNDS
                            overflow = page.evaluate(measure)
                            assert overflow < 2, (slug,layout,model,portrait,overflow)
                            checked += 1
                            continue
                        bounds=page.evaluate("""() => {
                            const box=s=>document.querySelector(s).getBoundingClientRect();
                            const main=box('.fn-main'), value=box('.fn-value'), caption=box('.fn-caption');
                            const view=box('.view'), frame=box('.fn-page'), foot=box('footer');
                            return [view.width,view.height,Math.max(main.top-value.top, caption.bottom-main.bottom,
                                foot.bottom-view.bottom, frame.right-view.right, frame.bottom-view.bottom)];
                        }""")
                        assert bounds[0]>100 and bounds[1]>100 and bounds[2]<2, (slug,layout,model,portrait,bounds)
                        checked+=1
        browser.close()
    print(f'{checked} official Framework {VERSION} viewport checks passed.')

if __name__ == '__main__':
    main()
