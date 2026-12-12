"""Generate self-contained plugin sources and deterministic flat import archives."""
from pathlib import Path
import json, zipfile, yaml
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT/'src'
LAYOUTS = ['full', 'half_horizontal', 'half_vertical', 'quadrant']
WEATHER = {'weather-verdict','frizz-watch','garden-chill','dark-sky-window','aurora-watch'}
# Views tested on both OG and X with the shortest and longest cards.
CARD_VIEWS = {
    'full': ('text--xxxlarge lg:text--mega', 'text--xlarge lg:text--xxlarge', 'label lg:label--large'),
    'half_horizontal': ('text--xlarge lg:text--xxxlarge', 'text--base lg:text--xlarge', 'label label--small lg:label--base'),
    'half_vertical': ('text--xlarge lg:text--xxxlarge lg:portrait:text--xxlarge', 'text--base lg:text--xlarge', 'label label--small lg:label--base'),
    'quadrant': ('text--large lg:text--xxlarge', 'text--small lg:text--large', 'label label--small lg:label--base'),
}
FEATURED_DECKS = {'did-you-know', 'learn-ai'}
WIKI_RECIPES = {'archive-day', 'born-on-this-day', 'todays-observances'}
UTILITY_RECIPES = {'weather-verdict', 'dark-sky-window', 'frizz-watch', 'grid-window', 'meteor-shower-watch'}
LOCATION_PICKER = {'weather-verdict', 'frizz-watch', 'dark-sky-window', 'meteor-shower-watch'}
LISTINGS = {
    'satellites-in-orbit': ('How many satellites are active?', 'nature,discovery'),
    'the-space-race': ('Orbital launches, year on year', 'education,discovery'),
    'nearby-exoplanet-atlas': ('One world within 100 light-years', 'nature,education'),
    'asteroid-census': ('How many asteroids have we found?', 'nature,education'),
    'meteor-shower-watch': ('A dark hour for the next shower', 'nature,environment'),
    'did-you-know': ('One good fact a day', 'education,nature'),
    'learn-ai': ('An AI idea a day', 'education,programming'),
    'archive-day': ('One date, three moments in history', 'education,discovery'),
    'born-on-this-day': ('Who shares today’s birthday?', 'education,discovery'),
    'todays-observances': ('What’s being marked today?', 'calendar,discovery'),
    'weather-verdict': ('Do I need an umbrella?', 'environment,life'),
    'dark-sky-window': ('When to go stargazing', 'nature,environment'),
    'frizz-watch': ('Is it a frizzy hair day?', 'life,environment'),
    'grid-window': ('A lower-carbon hour for laundry', 'environment,life'),
}

def field(key, name, default, kind='string', **extra):
    return dict(keyname=key, name=name, field_type=kind, default=str(default), **extra)

FEEDS=json.loads((SRC/'feeds.json').read_text())
def fields(slug):
    if (SRC/'decks'/f'{slug}.tsv').exists():
        length=len((SRC/'decks'/f'{slug}.tsv').read_text().splitlines())
        return [field('order','Card order','shuffle','select',options=[{'Shuffled':'shuffle'},{'Published order':'published'}]),
                field('offset','Starting offset in published order',0,'number',min=0,max=length-1)]
    loc = [field('latitude','Latitude',51.5,'number',min=-90,max=90,step=0.001),field('longitude','Longitude',-0.12,'number',min=-180,max=180,step=0.001)]
    result = loc if slug in WEATHER | {'air-and-pollen','daylight-ledger','meteor-shower-watch'} else []
    if slug in LOCATION_PICKER:
        result = [field('location', 'Location', '51.5,-0.12', 'lat_lon', description='Choose a place on the map. The example is central London.')]
    extra = {
        'asteroid-census':[field('history','Chart history','2000','select',options=[{'Since 2000':'2000'},{'Last ten years':'decade'}])],
        'frizz-watch':[field('sensitivity','Personal sensitivity','standard','select',options=['Sensitive','Standard','Tolerant'])],
        'dark-sky-window':[field('cloud_limit','Maximum hourly cloud cover (%)',35,'number',min=0,max=100)],
        'anthropic-news':[field('news_category','Newsroom category','all','select',options=['All','Announcements','Partnerships','Safeguards','Security','Product','Policy'])],
        'weather-verdict':[field('focus','Lead question','umbrella','select',options=['Umbrella','Laundry','Layers','Jog'])],
        'garden-chill':[field('threshold','Cover plants at or below (°C)',3,'number',min=-20,max=30)],
        'travel-wallet':[dict(keyname='destination',name='Destination currency',field_type='select',optional=True,options=['EUR','USD','GBP','CAD','CHF','JPY','AUD','NZD','SEK','NOK','PLN','CZK']),field('currency','Home currency','gbp','select',options=['GBP','USD','EUR','CAD']),field('budget','Trip budget',100,'number',min=1,max=1000000)],
        'holiday-bridge':[field('region','UK division','england-and-wales','select',options=[{'England and Wales':'england-and-wales'},{'Scotland':'scotland'},{'Northern Ireland':'northern-ireland'}])],
        'reading-room':[field('edition','Wikipedia edition','en','select',options=[{'English':'en'},{'Deutsch':'de'},{'Français':'fr'},{'Español':'es'}])],
        'river-trace':[field('gauge','Gauge','custom','select',options=[{'Use measure ID':'custom'},{'Kingston on Thames':'kingston'},{'Worcester on Severn':'worcester'},{'Welsh Bridge, Shrewsbury':'shrewsbury'},{'Gloucester on Severn':'gloucester'}]),field('measure','Custom EA level measure ID','3400TH-level-stage-i-15_min-mASD')],
        'rain-ledger':[field('measure','EA quarter-hour rainfall measure ID','E7050-rainfall-tipping_bucket_raingauge-t-15_min-mm')],
        'air-and-pollen':[field('access','Provider access','personal','select',options=[{'Personal non-commercial':'personal'},{'Commercial customer':'commercial'}]),dict(keyname='api_key',name='Commercial Open-Meteo key',field_type='password',optional=True,description='Free endpoint for non-commercial use. For commercial use enter an entitled <a href="https://open-meteo.com/en/pricing">customer key</a>.')],
        'tide-turn':[field('station','NOAA tide station ID','8518750',description='Choose a seven-digit station with high/low predictions from <a href="https://tidesandcurrents.noaa.gov/">NOAA</a>.')],
        'bird-notebook':[field('region','eBird region code','GB-ENG'),dict(keyname='api_key',name='Personal eBird key',field_type='password',description='Request a key from <a href="https://ebird.org/api/keygen">eBird</a>.')],
    }
    result=result+extra.get(slug,[])
    if slug in {'rain-ledger','river-trace'}:
        result.append(dict(keyname='station_label',name='Gauge name on screen',field_type='string',optional=True))
    return result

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
        out.write('# Card index\n\nNumbers match the screen in both shuffled and published order. Follow the source beside each card to read further.\n')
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
        native = None
        if slug in {'nearby-exoplanet-atlas','asteroid-census','the-space-race','satellites-in-orbit'}:
            native = SRC/'features'/f'{slug}.native.liquid'
        elif slug in WIKI_RECIPES:
            native = SRC/'features/wiki.native.liquid'
        elif slug in UTILITY_RECIPES:
            native = SRC/'features/utility.native.liquid'
        config=dict(name=title,strategy='static',static_data='{}',refresh_interval=int(interval),no_screen_padding='yes',dark_mode='no',custom_fields=[dict(keyname='author_bio',name='About this recipe',field_type='author_bio',description=blurb+' Source: '+credit+'.',learn_more_url=url,github_url='https://github.com/ip999/trmnl-fieldnotes/tree/main/recipes/'+slug)]+fields(slug))
        if slug in LISTINGS:
            config['description'], config['custom_fields'][0]['category'] = LISTINGS[slug]
            if slug in {'the-space-race','nearby-exoplanet-atlas','asteroid-census','satellites-in-orbit'} and len(config['description']) > 35:
                raise ValueError(f'{slug}: listing descriptions must be 35 characters or fewer')
        if native:
            config.update(no_screen_padding='no', serverless_language='node', framework_version='3.4.7')
        if slug in {'born-on-this-day','todays-observances','meteor-shower-watch',
                    'the-space-race','nearby-exoplanet-atlas','asteroid-census','satellites-in-orbit'}:
            config['custom_fields'][0]['github_url'] = 'https://github.com/ip999/trmnl-fieldnotes'
        if slug in FEATURED_DECKS:
            config.update(no_screen_padding='no', serverless_language='node', framework_version='3.4.7')
            bio, _, offset = config['custom_fields']
            bio.update(description=blurb, learn_more_url=f'https://github.com/ip999/trmnl-fieldnotes/blob/main/recipes/{slug}/CARDS.md')
            offset.update(name='Skip cards in published order', help_text='Leave at 0 to start with card 1. Set to 9 to start with card 10. Shuffled decks ignore this setting.')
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
        if slug in {'dark-sky-window','meteor-shower-watch','aisi-news'}:
            package, script, symbol = ('qrcode-generator','qrcode.js','qrcode') if slug=='aisi-news' else ('suncalc','suncalc.js','SunCalc')
            directory=ROOT/'node_modules'/package
            license_file=directory/'LICENSE'
            if not license_file.exists():
                license_file=SRC/'licenses'/f'{package}.txt'
            notice='/*\n'+license_file.read_text()+'\n*/\n'
            extra+=notice+f'const {symbol} = (() => {{ const module = {{exports: {{}}}}; const exports=module.exports;\n'+(directory/script).read_text()+'\nreturn module.exports; })();\n'
        transform=extra+'\n'.join(p.read_text() for p in code)
        if slug == 'nearby-exoplanet-atlas':
            transform = ('async function run(input) {\nconst planets = ' + (SRC/'nearby-planets.json').read_text()
                         + ';\n' + logic.read_text() + '\nreturn atlas(new Date(), input?.trmnl?.user?.time_zone_iana || "UTC", planets);\n}\n')
        if slug in LOCATION_PICKER:
            transform = transform.replace('async function run(input)', 'async function runAtLocation(input)', 1)
            transform += '\n' + (SRC/'location-picker.js').read_text()
        if slug in FEATURED_DECKS:
            # Initialise the deck inside TRMNL's entry point. It needs no network or location input.
            transform = ('async function run(input) {\n' + extra + 'const day = 86400000;\n'
                         + "const board = (value, caption, rows, stamp) => ({value, caption, rows, stamp});\n"
                         + logic.read_text()
                         + "\nconst t = input?.trmnl || {};\nreturn observe({now: new Date(), zone: t.user?.time_zone_iana || 'UTC', "
                         + "settings: t.plugin_settings?.custom_fields_values || {}, state: t.state || {}});\n}\n")
        if len(transform.encode()) >= 100_000:
            raise ValueError(f'{slug} exceeds the TRMNL file-size limit')
        (out/'transform.js').write_text(transform)
        icon_name=json.loads((SRC/'icons/index.json').read_text())[slug]
        glyph=(SRC/'icons'/f'{icon_name}.svg').read_text()
        (folder/'icon.svg').write_text(glyph)
        for layout in LAYOUTS:
            if native:
                chart_arg = 'chart: chart, ' if slug == 'asteroid-census' else ''
                view = ('{% render "native_screen", value: value, caption: caption, rows: rows, stamp: stamp, '
                        + chart_arg +
                        'article_url: article_url, calendar_url: calendar_url, birth_year: birth_year, '
                        'view: "' + layout + '" %}')
                if slug == 'the-space-race':
                    view = view.replace('value: value,', 'chart: chart, value: value,')
                (out/f'{layout}.liquid').write_text(view + '\n')
                continue
            if slug in FEATURED_DECKS:
                headline, body, source = CARD_VIEWS[layout]
                view = ('{% render "fact_card", headline: value, explanation: caption, url: link, credit: source, '
                        'subject: topic, card_number: stamp, '
                        f'title_size: "{headline}", body_size: "{body}", source_size: "{source}" %' + '}')
                (out/f'{layout}.liquid').write_text(view + '\n')
                continue
            template=(SRC/'screen.liquid').read_text()
            if deck.exists():
                template=template.replace('<header class="fn-head">__TITLE__</header>', '<header class="fn-head">__TITLE__ · {{ topic | escape }}</header>').replace('__CREDIT__</span>', '{% if link %}<a href="{{ link | escape }}">{{ source | escape }}</a>{% else %}{{ source | default: "__CREDIT__" | escape }}{% endif %}</span>')
            if slug in FEEDS:
                template=template.replace('{{ value | default: "Awaiting data" | escape }}','{% if article_url %}<a href="{{ article_url | escape }}" style="color:inherit;text-decoration:none">{{ value | escape }}</a>{% else %}{{ value | default: "Awaiting data" | escape }}{% endif %}')
            if slug in FEEDS or deck.exists():
                template=template.replace('<div class="fn-page">','<div class="fn-page fn-editorial">')
            if slug in {'aisi-news','metr-news'}:
                template=(SRC/'features/research-summary.liquid').read_text()+template
            if (SRC/'features'/f'{slug}.liquid').exists():
                feature=(SRC/'features'/f'{slug}.liquid').read_text()
                anchor='<div class="fn-caption">' if slug=='aisi-news' else '<div class="fn-list">'
                template=template.replace(anchor,feature+anchor)
            for key,val in dict(SLUG=slug,VIEW=layout,TITLE=title,CREDIT=credit).items():
                template=template.replace('__'+key+'__',val)
            template=template.replace('<header class="fn-head">','<header class="fn-head">'+glyph)
            template+='\n{% comment %}'+(SRC/'icons/LICENSE').read_text()+'{% endcomment %}\n'
            (out/f'{layout}.liquid').write_text(template)
        if slug in FEATURED_DECKS:
            shared = (SRC/'features/fact-card.liquid').read_text().replace('__TITLE__', title)
            (out/'shared.liquid').write_text(shared)
        elif native:
            shared = native.read_text().replace('__TITLE__', title).replace('__SLUG__', slug).replace('__CREDIT__', credit)
            if slug in UTILITY_RECIPES:
                rows = (SRC/'features/utility-rows.liquid').read_text().rstrip()
                if slug == 'frizz-watch':
                    rows = (SRC/'features/frizz-watch-rows.liquid').read_text().rstrip().replace('__WIDE_ROWS__', rows)
                shared = shared.replace('__UTILITY_ROWS__', rows)
            (out/'shared.liquid').write_text(shared)
        archive_files = ['settings.yml', 'transform.js'] + [layout + '.liquid' for layout in LAYOUTS]
        if slug in FEATURED_DECKS or native:
            archive_files.append('shared.liquid')
        with zipfile.ZipFile(ROOT/'dist'/f'{slug}.zip','w') as archive:
            for name in sorted(archive_files):
                entry=zipfile.ZipInfo(name)
                entry.create_system=3  # Keep the same ZIP bytes on Windows and Unix.
                archive.writestr(entry,(out/name).read_text(encoding='utf-8').encode('utf-8'),compress_type=zipfile.ZIP_DEFLATED)
        options = [item for item in config['custom_fields'] if item['field_type'] != 'author_bio']
        settingdoc='\n'.join('- '+f['name']+' — '+('default `'+f['default']+'`' if 'default' in f else ('optional' if f.get('optional') else 'required')) for f in options) or 'Runs immediately with the built-in settings.'
        (folder/'README.md').write_text(f'# {title}\n\n{blurb}\n\n![Full screen](screen.png)\n\n## Install\n\nImport [the ZIP](https://raw.githubusercontent.com/ip999/trmnl-fieldnotes/main/dist/{slug}.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.\n\n{settingdoc}\n\n## Listing and data\n\nUse the opening paragraph as the listing description. Refresh every {interval} minutes. Source and attribution: [{credit}]({url}). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.\n')
        if deck.exists():
            with (folder/'README.md').open('a') as doc:
                card_index(cards,folder/'CARDS.md')
                doc.write(f'\n## Daily cards\n\nAll {len(cards)} cards include their full explanation and a source on the same screen. A personal shuffle advances by local calendar date, on the next refresh. Every card appears once per cycle before the deck reshuffles. A missed day advances the sequence. Card numbers stay fixed for reference. Choose Published order to read the numbered sequence.\n\n[Browse all {len(cards)} cards and sources](CARDS.md).\n')
        if slug=='nearby-exoplanet-atlas':
            with (folder/'README.md').open('a') as doc:
                doc.write('\n[Map key, data selection and scientific credits](SOURCES.md)\n')
        if slug in {'the-space-race','nearby-exoplanet-atlas','asteroid-census','satellites-in-orbit'}:
            readme = folder/'README.md'
            readme.write_text(readme.read_text().replace(f'https://raw.githubusercontent.com/ip999/trmnl-fieldnotes/main/dist/{slug}.zip', f'../../dist/{slug}.zip?raw=true'))
        if slug in {'meteor-shower-watch','the-space-race','satellites-in-orbit'}:
            with (folder/'README.md').open('a') as doc:
                doc.write((SRC/'features'/f'{slug}.md').read_text())
        if slug=='asteroid-census':
            with (folder/'README.md').open('a') as doc:
                doc.write('\n## Reading the census\n\nThe solid line counts all known near-Earth asteroids. The dashed line counts the subset estimated to be about 140 metres or larger. Each line uses the latest observation available at the start of each quarter, plus the first and last dates on the chart. The date shown is the most recent discovery in the source series. For the year-over-year change, the comparison date is the last published observation on or before the anniversary. CNEOS estimates sizes from brightness when a measured diameter is unavailable. Data come from the [CNEOS cumulative discovery series](https://cneos.jpl.nasa.gov/stats/nea_vs_time.json), with discovery records from the Minor Planet Center.\n')
        index.append(dict(slug=slug,title=title,query=query))
    (ROOT/'tools/index.json').write_text(json.dumps(index,indent=2)+'\n')
if __name__=='__main__': build()
