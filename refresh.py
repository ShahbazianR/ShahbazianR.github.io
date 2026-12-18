"""Refresh the static publication cache. Only accept records linked to my ORCID."""
import json, sys, re, html
from pathlib import Path
from urllib.request import urlopen

oid = '0000-0002-2313-6002'
url = f'https://api.crossref.org/works?filter=orcid:{oid},type:journal-article&rows=100'
with open(sys.argv[1]) if len(sys.argv)>1 else urlopen(url, timeout=45) as source:
    feed=json.load(source)['message']
if not feed['items'] or feed['total-results']>len(feed['items']):
    raise ValueError('Missing or incomplete Crossref response')
papers={}
for x in feed['items']:
    if not any(a.get('ORCID','').endswith('/'+oid) for a in x.get('author',[])):
        continue
    doi=x['DOI'].lower()
    title=re.sub('<[^>]*>','',x['title'][0])
    year=x['published']['date-parts'][0][0]
    journal=html.unescape(x["container-title"][0])
    authors=[(a.get('given','')+' '+a.get('family',a.get('name',''))).strip() for a in x['author']]
    bibjournal=journal.replace("&",r"\&")
    bib=f"@article{{shahbazian{year}_{doi.split('/')[-1]}, title={{{title}}}, author={{{' and '.join(authors)}}}, journal={{{bibjournal}}}, year={{{year}}}, doi={{{doi}}}}}"
    papers[doi]=dict(title=title,authors=', '.join(authors),journal=journal,doi=doi,year=year,bib=bib,count=x['is-referenced-by-count'])
if not papers:
    raise ValueError('No verified papers')
for p in json.loads(Path('selected.json').read_text()):
    doi=p['doi'].lower()
    papers[doi]={**papers.get(doi,{}),**p,'selected':True}
for doi, repo in json.loads(Path('repositories.json').read_text()).items():
    if doi in papers:
        papers[doi]['code']='https://github.com/ShahbazianR/'+repo
Path('js/papers.js').write_text('const papers = '+json.dumps(list(papers.values()),indent=2)+';\n')
