"""Generate individual course pages and the home page directory."""
from pathlib import Path
from html import escape
import json, re
from urllib.parse import quote

courses=json.loads(Path('courses.json').read_text())
news=json.loads(Path('news.json').read_text())
catalogue='https://www.unipa.it/persone/docenti/s/reza.shahbazian/?pagina=insegnamenti'
for c in courses:
    slug=c['id']
    assert re.fullmatch('[a-z-]+', slug)
    c.setdefault('current',False)
    c.setdefault('university','University of Palermo')
    links=[]
    for path in sorted((Path('materials')/slug).glob('*')):
        if path.is_file() and not path.name.startswith('.'):
            links.append([path.name,'../'+quote(path.as_posix())])
    for name,url in c.get('materials',[]):
        assert url.startswith('https://')
        links.append([name,url])
    def link(name,url):
        return f'<a target="_blank" rel="noopener noreferrer" href="{escape(url)}">{escape(name)}</a>'
    title=escape(c['title'])
    guide=c.pop('guide', None)
    if guide:
        labels={'Microsoft Teams channel':'Canale Teams','UniPa e-learning course':'Piattaforma e-learning'}
        platforms=''.join(link(labels.get(name,name),url) for name,url in links if url.startswith('https://'))
        files=''.join(f'<li>{link(name,url)}</li>' for name,url in links if url.startswith('../'))
        downloads=f'<section><h2>Materiali</h2><ul>{files}</ul></section>' if files else ''
        units=''.join(f'<li><h3>{escape(topic)}</h3><p>{escape(body)}</p></li>' for topic,body in guide['units'])
        records=[]
        for name,chair,unit in guide['refs']:
            url=catalogue.split('?')[0]+f'?idCattedra={int(chair)}&idInsegnamento={int(unit)}&pagina=insegnamento'
            records.append(f'<li>{link(name,url)}</li>')
        Path(f'courses/{slug}.html').write_text(f"""<!doctype html>
<html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Reza Shahbazian</title><link rel="stylesheet" href="../css/style.css">
<meta name="description" content="{escape(guide['lead'])}">
<body><nav class="subnav">{link('Reza Shahbazian','../index.html')}{link('Tutti i corsi','../index.html#teaching')}</nav>
<main class="lesson guide"><div class="label">Università di Palermo · 2026/27</div>
<h1>{title}</h1><p class="track">{escape(guide['subtitle'])}</p>
<p class="lead">{escape(guide['lead'])}</p>
<div class="platforms">{platforms}</div>
<section><h2>Percorso di studio</h2><ol>{units}</ol></section>
<aside><div class="label">Esempio pratico</div><h2>{escape(guide['example'])}</h2><p>{escape(guide['body'])}</p></aside>
{downloads}
<section><h2>Programma ufficiale</h2>
<p>Per il programma e le modalità d’esame, consulta la scheda di trasparenza del tuo curriculum sul portale UniPa.</p>
<ul>{''.join(records)}<li>{link('Altri curricula e anni accademici',catalogue)}</li></ul>
<p>Per domande sul corso, scrivi a {link('Reza Shahbazian','mailto:reza.shahbazian@unipa.it?subject='+quote(c['title']))}.</p></section>
</main></body></html>""")
        continue
    label='Current' if c['current'] else str(c['year'])
    university=escape(c['university'])
    tracks=''.join(f'<li>{escape(t)}</li>' for t in c.get('tracks',[]))
    listings=f'<h2>Course listings</h2><ul lang="it">{tracks}</ul>' if tracks else ''
    resources=''.join(f'<li>{link(name,url)}</li>' for name,url in links)
    materials=f'<h2>Course materials</h2><ul>{resources}</ul>' if resources else ''
    official=link('UniPa course catalogue',catalogue) if c['current'] else ''
    Path(f'courses/{slug}.html').write_text(f"""<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Reza Shahbazian</title><link rel="stylesheet" href="../css/style.css">
<body><nav class="subnav">{link('Reza Shahbazian','../index.html')}{link('All courses','../index.html#teaching')}</nav>
<main class="lesson"><div class="label">{university} · {label}</div><h1>{title}</h1>
<p>{escape(c['level'])}</p>{listings}{materials}
<section><h2>Course information</h2>{official}<p>For questions about this course or access to teaching materials, contact <a href="mailto:reza.shahbazian@unipa.it?subject={quote(title)}">Reza Shahbazian</a>.</p></section>
</main></body></html>""")
for item in news:
    assert not item['link'] or item['link'].startswith('https://')
Path('js/resources.js').write_text('const courses = '+json.dumps(courses,indent=2)+';\nconst news = '+json.dumps(news,indent=2)+';\n')
