"""Verify every layout in two model geometries and orientations. Save OG listing previews."""
from pathlib import Path
import json
import os
from framework_render import CARD_BOUNDS, NATIVE_BOUNDS, NATIVE_FIELDS, DEVICE, framework_page, set_view
from zipfile import ZipFile
import yaml
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
def main():
    rows=json.loads((ROOT/'tools/index.json').read_text(encoding='utf-8'))
    selection=os.environ.get('ONLY')
    if selection:
        rows=[row for row in rows if row['slug'] in selection.split(',')]
    slugs={row['slug'] for row in rows}
    checked=0
    native_checks=0
    errors=[]
    cases=json.loads((ROOT/'.renders/cards.json').read_text(encoding='utf-8'))
    cases=[case for case in cases if case['slug'] in slugs]
    # Catalogue examples use stable card numbers; published settings stay shuffled.
    examples={'did-you-know':2,'learn-ai':8}
    preview_cards={case['slug']:case['layouts']['full'] for case in cases
                   if examples.get(case['slug'])==case['offset']+1}
    with sync_playwright() as pw:
        browser=pw.chromium.launch(args=['--no-sandbox'])
        page=browser.new_page()
        framed=framework_page(browser)
        previews=os.environ.get('PREVIEW_SLUGS')
        for row in rows:
            slug=row['slug']
            shared=(ROOT/'recipes'/slug/'src/shared.liquid').exists()
            save_preview=previews is None or slug in previews.split(',')
            with ZipFile(ROOT/'dist'/f'{slug}.zip') as archive:
                layouts=['full','half_horizontal','half_vertical','quadrant']
                expected={'settings.yml','transform.js',*(s+'.liquid' for s in layouts)}
                if shared: expected.add('shared.liquid')
                assert set(archive.namelist())==expected
                for name in archive.namelist():
                    content=archive.read(name)
                    local=(ROOT/'recipes'/slug/'src'/name).read_text(encoding='utf-8')
                    assert content.decode('utf-8').replace('\r\n','\n')==local and len(content)<100_000
                settings=yaml.safe_load(archive.read('settings.yml'))
                assert settings['name']==row['title']
            for layout in layouts:
                html=(ROOT/'.renders'/f'{slug}-{layout}.html').read_text(encoding='utf-8')
                if shared:
                    variants=[] if slug in examples else json.loads((ROOT/'.renders'/f'{slug}-native.json').read_text(encoding='utf-8'))
                    for model in DEVICE:
                        for portrait in [False,True]:
                            set_view(framed,layout,model,portrait,html,settings['no_screen_padding']=='yes')
                            measure = CARD_BOUNDS if slug in examples else NATIVE_BOUNDS
                            overflow=framed.evaluate(measure)
                            if overflow>2: errors.append((slug,layout,model,portrait,overflow))
                            for variant in variants:
                                set_view(framed,layout,model,portrait,variant['layouts'][layout],settings['no_screen_padding']=='yes')
                                try:
                                    framed.evaluate(NATIVE_FIELDS,[layout,variant['data'],slug])
                                    overflow=framed.evaluate(NATIVE_BOUNDS)
                                except Exception as exc:
                                    raise AssertionError((slug,variant['name'],layout,model,portrait)) from exc
                                if overflow>2: errors.append((slug,variant['name'],layout,model,portrait,overflow))
                                native_checks+=1
                            if save_preview and (layout,model,portrait)==('full','og',False):
                                set_view(framed,layout,model,portrait,preview_cards.get(slug,html),settings['no_screen_padding']=='yes')
                                framed.locator('.screen').screenshot(path=str(ROOT/'recipes'/slug/'screen.png'))
                            checked+=1
                    continue
                page.set_content('<style>*{box-sizing:border-box}html,body{width:100%;height:100%;margin:0}</style>'+html)
                for w,h in [(800,480),(480,800),(1040,780),(780,1040)]:
                    width=w//2-2 if layout in ('half_vertical','quadrant') else w
                    height=h//2-2 if layout in ('half_horizontal','quadrant') else h
                    page.set_viewport_size(dict(width=width,height=height))
                    bounds=page.evaluate("""() => {
                      const box=s=>document.querySelector(s).getBoundingClientRect();
                      const main=box('.fn-main'), cap=box('.fn-caption'), value=box('.fn-value'), foot=box('footer');
                      return Math.max(main.top-value.top,cap.bottom-main.bottom,foot.bottom-innerHeight,document.body.scrollWidth-innerWidth);
                    }""")
                    if bounds>2:errors.append((slug,layout,width,height,round(bounds,1)))
                    if save_preview and (layout,w,h)==('full',800,480):
                        page.screenshot(path=str(ROOT/'recipes'/slug/'screen.png'))
                    checked+=1
        for slug,example in [('anthropic-news','long-headline'),('aisi-news','aisi-news-long-summary'),('metr-news','metr-news-long-summary')]:
            if slug not in slugs: continue
            page.set_content('<style>*{box-sizing:border-box}html,body{width:100%;height:100%;margin:0}</style>'+(ROOT/'.renders'/f'{example}.html').read_text(encoding='utf-8'))
            for w,h in [(800,480),(480,398),(385,225),(225,385)]:
                page.set_viewport_size(dict(width=w,height=h))
                bounds=page.evaluate("""() => {
                    const rect=s=>document.querySelector(s).getBoundingClientRect();
                    return Math.max(rect('.fn-main').top-rect('.fn-value').top,rect('.fn-caption').bottom-rect('.fn-main').bottom);
                }""")
                if bounds>2:errors.append((example,w,h,round(bounds,1)))
        for slug in examples.keys() & slugs:
            deck=[case for case in cases if case['slug']==slug]
            for layout in layouts:
                samples=[[case['offset']+1,case['layouts'][layout]] for case in deck]
                for model in DEVICE:
                    for portrait in [False, True]:
                        set_view(framed,layout,model,portrait,samples[0][1],False)
                        # Reuse the loaded fonts and device wrapper across the whole deck.
                        failures=framed.evaluate('''samples => {
                            const measure = '''+CARD_BOUNDS+''';
                            const view = document.querySelector('.view');
                            const failures = [];
                            for (const [card, html] of samples) {
                                view.innerHTML = html;
                                const overflow = measure();
                                if (overflow>2) failures.push([card,overflow]);
                            }
                            return failures;
                        }''',samples)
                        errors.extend((slug,card,layout,model,portrait,round(overflow,1)) for card,overflow in failures)
        for case in cases:
            if 'layouts' in case:
                continue
            for w,h in [(225,385),(385,225)]:
                page.set_viewport_size(dict(width=w,height=h))
                page.set_content('<style>html,body{width:100%;height:100%;margin:0}</style>'+case['html'])
                overflow=page.evaluate("""() => {
                  const bounds=s=>document.querySelector(s).getBoundingClientRect();
                  return Math.max(bounds('.fn-main').top-bounds('.fn-value').top,bounds('.fn-caption').bottom-bounds('.fn-main').bottom);
                }""")
                if overflow>2: errors.append((case['slug'],case['offset'],w,h,round(overflow,1)))
        browser.close()
    print('Checked',checked,'layout geometries,',native_checks,'native variant renders,',len(rows),'ZIPs and',
          sum(len(c.get('layouts',{}))*len(DEVICE)*2 for c in cases),'framework card renders.')
    if errors:raise AssertionError(errors)
if __name__=='__main__':main()
