"""Verify every layout in two model geometries and orientations. Save OG listing previews."""
from pathlib import Path
import json
from zipfile import ZipFile
import yaml
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
def main():
    rows=json.loads((ROOT/'tools/index.json').read_text())
    checked=0
    errors=[]
    with sync_playwright() as pw:
        browser=pw.chromium.launch(args=['--no-sandbox'])
        page=browser.new_page()
        for row in rows:
            slug=row['slug']
            with ZipFile(ROOT/'dist'/f'{slug}.zip') as archive:
                layouts=['full','half_horizontal','half_vertical','quadrant']
                assert set(archive.namelist())=={'settings.yml','transform.js',*(s+'.liquid' for s in layouts)}
                for name in archive.namelist():
                    content=archive.read(name)
                    assert content==(ROOT/'recipes'/slug/'src'/name).read_bytes() and len(content)<100_000
                assert yaml.safe_load(archive.read('settings.yml'))['name']==row['title']
            for layout in layouts:
                html=(ROOT/'.renders'/f'{slug}-{layout}.html').read_text()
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
                    if (layout,w,h)==('full',800,480):
                        page.screenshot(path=str(ROOT/'recipes'/slug/'screen.png'))
                    checked+=1
        for slug in ['learn-ai','learn-cyber']:
            page.set_viewport_size(dict(width=800,height=480))
            page.set_content('<style>html,body{width:100%;height:100%;margin:0}</style>'+(ROOT/'.renders'/f'{slug}-recall.html').read_text())
            page.screenshot(path=str(ROOT/'recipes'/slug/'recall.png'))
        page.set_content('<style>html,body{width:100%;height:100%;margin:0}</style>'+(ROOT/'.renders/long-headline.html').read_text())
        for w,h in [(800,480),(385,225),(225,385)]:
            page.set_viewport_size(dict(width=w,height=h))
            bounds=page.evaluate('''() => {
                const rect=s=>document.querySelector(s).getBoundingClientRect();
                return Math.max(rect('.fn-main').top-rect('.fn-value').top,rect('.fn-caption').bottom-rect('.fn-main').bottom);
            }''')
            if bounds>2:errors.append(('long-headline',w,h,round(bounds,1)))
        for case in json.loads((ROOT/'.renders/cards.json').read_text()):
            for w,h in [(225,385),(385,225)]:
                page.set_viewport_size(dict(width=w,height=h))
                page.set_content('<style>html,body{width:100%;height:100%;margin:0}</style>'+case['html'])
                overflow=page.evaluate("""() => {
                  const bounds=s=>document.querySelector(s).getBoundingClientRect();
                  return Math.max(bounds('.fn-main').top-bounds('.fn-value').top,bounds('.fn-caption').bottom-bounds('.fn-main').bottom);
                }""")
                if overflow>2: errors.append((case['slug'],case['offset'],w,h,round(overflow,1)))
        browser.close()
    print('Checked',checked,'layout geometries and',len(rows),'ZIPs.')
    if errors:raise AssertionError(errors)
if __name__=='__main__':main()
