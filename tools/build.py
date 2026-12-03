"""Generate self-contained plugin sources and deterministic flat import archives."""
from pathlib import Path
import json, zipfile, yaml
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT/'src'
LAYOUTS = ['full', 'half_horizontal', 'half_vertical', 'quadrant']
WEATHER = {'weather-verdict','frizz-watch','garden-chill','dark-sky-window','aurora-watch'}
def field(key, name, default, kind='string', **extra):
    return dict(keyname=key, name=name, field_type=kind, default=str(default), **extra)

FEEDS=json.loads((SRC/'feeds.json').read_text())
def fields(slug):
    if (SRC/'decks'/f'{slug}.tsv').exists():
        options=[field('offset','Start at card offset',0,'number',min=0,max=len((SRC/'decks'/f'{slug}.tsv').read_text().splitlines())-1)]
        if slug.startswith('learn-'):
            options.extend([field('rhythm','Learning pace','spaced','select',options=[{'New lesson and one-week review':'spaced'},{'New lesson every day':'daily'},{'Original three lessons, one review':'classic'}]),field('mode','Answer display','fact','select',options=[{'Fact card':'fact'},{'Scheduled reveal':'scheduled'}]),field('reveal','Reveal hour (local, 0–23)',16,'number',min=0,max=23)])
        return options
    loc = [field('latitude','Latitude',51.5,'number',min=-90,max=90,step=0.001),field('longitude','Longitude',-0.12,'number',min=-180,max=180,step=0.001)]
    result = loc if slug in WEATHER | {'air-and-pollen','daylight-ledger'} else []
    extra = {
        'weather-verdict':[field('focus','Lead question','umbrella','select',options=['Umbrella','Laundry','Layers','Jog'])],
        'garden-chill':[field('threshold','Cover plants at or below (°C)',3,'number',min=-20,max=30)],
        'travel-wallet':[field('currency','Home currency','gbp','select',options=['GBP','USD','EUR','CAD']),field('budget','Trip budget',100,'number',min=1,max=1000000)],
        'holiday-bridge':[field('region','UK division','england-and-wales','select',options=[{'England and Wales':'england-and-wales'},{'Scotland':'scotland'},{'Northern Ireland':'northern-ireland'}])],
        'reading-room':[field('edition','Wikipedia edition','en','select',options=[{'English':'en'},{'Deutsch':'de'},{'Français':'fr'},{'Español':'es'}])],
        'river-trace':[field('measure','EA level measure ID','3400TH-level-stage-i-15_min-mASD')],
        'rain-ledger':[field('measure','EA quarter-hour rainfall measure ID','E7050-rainfall-tipping_bucket_raingauge-t-15_min-mm')],
        'air-and-pollen':[dict(keyname='api_key',name='Commercial Open-Meteo key',field_type='password',optional=True,description='Free endpoint for non-commercial use. For commercial use enter an entitled <a href="https://open-meteo.com/en/pricing">customer key</a>.')],
        'tide-turn':[field('station','NOAA tide station ID','8518750',description='Choose a seven-digit station with high/low predictions from <a href="https://tidesandcurrents.noaa.gov/">NOAA</a>.')],
        'bird-notebook':[field('region','eBird region code','GB-ENG'),dict(keyname='api_key',name='Personal eBird key',field_type='password',description='Request a key from <a href="https://ebird.org/api/keygen">eBird</a>.')],
    }
    return result + extra.get(slug,[])

def read_cards(path):
    cards = [line.split('\t') for line in path.read_text().splitlines()]
    questions = set()
    for i, card in enumerate(cards, 1):
        if len(card) != 5 or any(not part.strip() for part in card):
            raise ValueError(f'{path.name}:{i} needs topic, question, answer, source label and URL')
        url = urlsplit(card[4])
        if url.scheme != 'https' or not url.hostname or any(ch.isspace() for ch in card[4]):
            raise ValueError(f'{path.name}:{i} invalid source URL')
        question = ' '.join(card[1].casefold().split())
        if question in questions:
            raise ValueError(f'{path.name}:{i} duplicate question')
        questions.add(question)
    return cards


def card_index(cards, target):
    with target.open('w') as out:
        out.write('# Card index\n\nNumbers match the learning screen. Use the source beside each answer to read further.\n')
        for start in range(0, len(cards), 25):
            group = cards[start:start+25]
            out.write(f'\n## Cards {start+1}–{start+len(group)}\n\n')
            for num, (topic, question, answer, label, url) in enumerate(group, start+1):
                out.write(f'{num}. **{question}** {answer} [{label}]({url})\n')


def build():
    index=[]
    for line in (SRC/'catalogue.tsv').read_text().splitlines():
        slug,title,credit,url,interval,blurb,query=line.split('\t')
        if '{count}' in blurb:
            count=len((SRC/'decks'/f'{slug}.tsv').read_text().splitlines())
            blurb=blurb.format(count=count)
        folder=ROOT/'recipes'/slug
        out=folder/'src'
        out.mkdir(parents=True,exist_ok=True)
        config=dict(name=title,strategy='static',static_data='{}',refresh_interval=int(interval),no_screen_padding='yes',dark_mode='no',custom_fields=[dict(keyname='author_bio',name='About this recipe',field_type='author_bio',description=blurb+' Source: '+credit+'.',learn_more_url=url,github_url='https://github.com/ip999/trmnl-fieldnotes/tree/main/recipes/'+slug)]+fields(slug))
        (out/'settings.yml').write_text(yaml.safe_dump(config,allow_unicode=True,sort_keys=False))
        deck=SRC/'decks'/f'{slug}.tsv'
        extra=''
        if deck.exists():
            cards=read_cards(deck)
            sources=list(dict.fromkeys(tuple(card[3:]) for card in cards if len(card)==5))
            encoded=[card[:3]+([sources.index(tuple(card[3:]))] if len(card)==5 else []) for card in cards]
            extra='const SOURCES = '+json.dumps(sources,ensure_ascii=False)+';\nconst DECK = [\n'+',\n'.join(json.dumps(card,ensure_ascii=False) for card in encoded)+'\n]'+';\nconst LEARNING = '+json.dumps(slug.startswith('learn-'))+';\nconst ACTION = '+json.dumps(slug=='safer-setting')+';\n'
            logic=SRC/'cards.js'
        elif slug in FEEDS:
            extra='const FEED = '+json.dumps(FEEDS[slug])+';\n'
            logic=SRC/'news.js'
        else:
            logic=SRC/'observers'/f'{slug}.js'
        code=[SRC/'common.js']+([SRC/'weather.js'] if slug in WEATHER else [])+[logic]
        transform=extra+'\n'.join(p.read_text() for p in code)
        if len(transform.encode()) >= 100_000:
            raise ValueError(f'{slug} exceeds the TRMNL file-size limit')
        (out/'transform.js').write_text(transform)
        icon_name=json.loads((SRC/'icons/index.json').read_text())[slug]
        glyph=(SRC/'icons'/f'{icon_name}.svg').read_text()
        (folder/'icon.svg').write_text(glyph)
        for layout in LAYOUTS:
            template=(SRC/'screen.liquid').read_text()
            if deck.exists():
                template=template.replace('<header class="fn-head">__TITLE__</header>', '<header class="fn-head">__TITLE__ · {{ topic | escape }}</header>').replace('__CREDIT__</span>', '{% if link %}<a href="{{ link | escape }}">{{ source | escape }}</a>{% else %}{{ source | default: "__CREDIT__" | escape }}{% endif %}</span>')
            if slug in FEEDS or deck.exists():
                template=template.replace('<div class="fn-page">','<div class="fn-page fn-editorial">')
            for key,val in dict(SLUG=slug,VIEW=layout,TITLE=title,CREDIT=credit).items():
                template=template.replace('__'+key+'__',val)
            template=template.replace('<header class="fn-head">','<header class="fn-head">'+glyph)
            template+='\n{% comment %}'+(SRC/'icons/LICENSE').read_text()+'{% endcomment %}\n'
            (out/f'{layout}.liquid').write_text(template)
        with zipfile.ZipFile(ROOT/'dist'/f'{slug}.zip','w') as archive:
            for p in sorted(out.iterdir()):
                entry=zipfile.ZipInfo(p.name)
                archive.writestr(entry,p.read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
        settingdoc='\n'.join('- '+f['name']+' — '+('default `'+f['default']+'`' if 'default' in f else ('optional' if f.get('optional') else 'required')) for f in fields(slug)) or 'Runs immediately with the built-in settings.'
        (folder/'README.md').write_text(f'# {title}\n\n{blurb}\n\n![Full screen](screen.png)\n\n## Install\n\nImport [the ZIP](https://raw.githubusercontent.com/ip999/trmnl-fieldnotes/main/dist/{slug}.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.\n\n{settingdoc}\n\n## Listing and data\n\nUse the opening paragraph as the listing description. Refresh every {interval} minutes. Source and attribution: [{credit}]({url}). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.\n')
        if deck.exists():
            with (folder/'README.md').open('a') as doc:
                doc.write('\n## Deck\n\nThe first successful refresh anchors day one in saved state. Cards advance at local midnight. The offset changes the starting card.\n\n')
                if slug.startswith('learn-'):
                    card_index(cards, folder/'CARDS.md')
                    doc.write(f'{len(cards)} sourced lessons cover {len(cards)*2} calendar days before the first new lesson repeats at the default pace. On alternate days recall a previous lesson. From day eight each review returns to the question introduced one week earlier. Choose Daily to see a new lesson each day. Scheduled reveal keeps the topic and reference hidden with the answer. Earlier installations carry their place forward.\n\n')
                    doc.write('[Read all questions, answers and sources](CARDS.md). On e-ink, use the displayed card number to look it up.\n\n### Scheduled recall view\n\n![Question before the scheduled answer reveal](recall.png)\n')
                else:
                    for topic, question, answer, label, link in cards:
                        doc.write(f'- **{question}** {answer} [{label}]({link})\n')
        index.append(dict(slug=slug,title=title,query=query))
    (ROOT/'tools/index.json').write_text(json.dumps(index,indent=2)+'\n')
if __name__=='__main__': build()
