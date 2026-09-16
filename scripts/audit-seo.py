#!/usr/bin/env python3
# Raw HTTP, metadata, schema, asset, and redirect checks for the production build.
import concurrent.futures
import html.parser
import http.client
import json
import struct
import sys
import urllib.request
import urllib.error
import urllib.parse
import xml.etree.ElementTree as ET
from pathlib import Path

base = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:3000'
canonical = 'https://www.futuresoftware.ai'
routes = ['/', '/services', '/work', '/work/future-transportation', '/capabilities', '/about', '/contact', '/privacy', '/accessibility']

class Page(html.parser.HTMLParser):
 def __init__(self):
  super().__init__(); self.in_head = False; self.in_title = False; self.script = None; self.script_text = ''; self.title = ''; self.meta = {}; self.links = []; self.h1 = 0; self.schemas = []; self.anchors = []; self.text = []; self.hidden = 0
 def handle_starttag(self, tag, attrs):
  d = dict(attrs)
  if tag == 'head': self.in_head = True
  if tag == 'title': self.in_title = True
  if tag == 'meta': self.meta.setdefault(d.get('name') or d.get('property'), []).append(d.get('content'))
  if tag == 'link': self.links.append(d)
  if tag == 'h1': self.h1 += 1
  if tag == 'a': self.anchors.append(d.get('href',''))
  if tag in ['script','style']: self.hidden += 1
  if tag == 'script': self.script = d.get('type'); self.script_text = ''
 def handle_endtag(self, tag):
  if tag == 'head': self.in_head = False
  if tag == 'title': self.in_title = False
  if tag == 'script':
   if self.script == 'application/ld+json': self.schemas.append(json.loads(self.script_text))
   self.script = None
  if tag in ['script','style']: self.hidden = max(0,self.hidden-1)
 def handle_data(self,data):
  if self.in_title: self.title += data
  if self.script == 'application/ld+json': self.script_text += data
  if not self.in_head and not self.hidden: self.text.append(data)

def get(url, headers=None):
 try: res=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0',**(headers or {})}),timeout=20)
 except urllib.error.HTTPError as error:res=error
 return res.status, dict(res.headers), res.read()

def page_check(route):
 status, headers, raw=get(base+route)
 p=Page(); p.feed(raw.decode())
 canon=[x['href'] for x in p.links if x.get('rel')=='canonical']
 types=[obj.get('@type') for schema in p.schemas for obj in schema.get('@graph',[schema])]
 expected = canonical + route
 checks={
  'status_200':status==200,
  'one_h1':p.h1==1,
  'canonical':len(canon)==1 and canon[0].rstrip('/')==expected.rstrip('/'),
  'unique_title_present':bool(p.title),
  'description_present':len(p.meta.get('description',[]))==1,
  'indexable':not any('noindex' in x for x in p.meta.get('robots',[]) if x),
  'og_url':len(p.meta.get('og:url',[]))==1 and p.meta['og:url'][0].rstrip('/')==expected.rstrip('/'),
  'og_image':all(x.startswith(canonical+'/brand/') for x in p.meta.get('og:image',[])) and bool(p.meta.get('og:image')),
  'og_alt':bool(p.meta.get('og:image:alt')),
  'twitter_large':p.meta.get('twitter:card')==['summary_large_image'],
  'twitter_alt':bool(p.meta.get('twitter:image:alt')),
  'theme_color':p.meta.get('theme-color')==['#f5f2eb'],
  'schema':set(['Organization','WebSite'] if route=='/' else ['BreadcrumbList']).issubset(types),
  'ssr_company_text':'Future Software' in ''.join(p.text),
  'security_headers':all(k.lower() in {key.lower() for key in headers} for k in ['x-content-type-options','referrer-policy','permissions-policy','content-security-policy']),
 }
 if route=='/work/future-transportation': checks['case_creative_work']='CreativeWork' in types
 Path('.audit/refine/raw-html').mkdir(parents=True,exist_ok=True)
 Path('.audit/refine/raw-html/'+('home' if route=='/' else route.strip('/').replace('/','-'))+'.html').write_bytes(raw)
 return {'route':route,'checks':checks,'title':p.title,'description':p.meta.get('description'),'canonical':canon,'schema_types':types,'h1':p.h1,'robots':p.meta.get('robots'),'bytes':len(raw)}

pages=list(concurrent.futures.ThreadPoolExecutor(max_workers=5).map(page_check,routes))
status,headers,robots=get(base+'/robots.txt')
robot_text=robots.decode()
robot_result={'status_200':status==200,'allow_all':'User-Agent: *\nAllow: /' in robot_text,'sitemap':canonical+'/sitemap.xml' in robot_text,'no_block':'Disallow:' not in robot_text,'body':robot_text}
status,headers,xml=get(base+'/sitemap.xml')
urls=[e.text for e in ET.fromstring(xml).findall('{http://www.sitemaps.org/schemas/sitemap/0.9}url/{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
sitemap_result={'status_200':status==200,'exact_routes':set(urls)=={canonical+x for x in routes},'no_fake_dates':b'lastmod' not in xml,'urls':urls}
status,headers,llms=get(base+'/llms.txt')
llms_result={'status_200':status==200,'text_type':any(k.lower()=='content-type' and 'text/plain' in v for k,v in headers.items()),'all_routes':all(canonical+x in llms.decode() for x in routes),'bytes':len(llms)}
assets=[]
for asset,dimensions in [('/favicon.ico',None),('/icon.png',(512,512)),('/apple-icon.png',(180,180)),('/brand/future-software-mark.png',(512,512)),('/brand/future-software-social.png',(1200,630)),('/brand/future-transportation-social.png',(1200,630))]:
 status,headers,raw=get(base+asset)
 checks={'status_200':status==200,'nonempty':bool(raw)}
 if dimensions and raw.startswith(b'\x89PNG'): checks['dimensions']=struct.unpack('>II',raw[16:24])==dimensions
 if asset.endswith('.ico'):
  checks['ico_header']=raw[:4]==b'\0\0\1\0'
  count=struct.unpack('<H',raw[4:6])[0]; sizes=[raw[6+16*i] or 256 for i in range(count)]
  checks['ico_frames']=sizes==[16,32,48,128,256]
 assets.append({'path':asset,'checks':checks,'bytes':len(raw)})

host_results=[]
parsed=urllib.parse.urlparse(base)
for host in ['futuresoftware.ai','futuresoftware.vercel.app','www.futuresoftware.ai','preview-testing.vercel.app','futuresoftwareXai']:
 for route in ['/','/work/future-transportation?source=canonical-audit&test=a%20b']:
  conn=http.client.HTTPConnection(parsed.hostname,parsed.port or 80,timeout=10)
  conn.request('GET',route,headers={'Host':host,'User-Agent':'Mozilla/5.0'})
  response=conn.getresponse(); location=response.getheader('Location');response.read();conn.close()
  alternate=host in ['futuresoftware.ai','futuresoftware.vercel.app']
  passed=response.status==308 and urllib.parse.unquote(location or '').rstrip('/')==urllib.parse.unquote(canonical+route).rstrip('/') if alternate else response.status==200 and location is None
  host_results.append({'host':host,'path':route,'status':response.status,'location':location,'pass':passed})

status,headers,raw=get(base+'/not-a-real-public-page')
p=Page();p.feed(raw.decode())
notfound={'status_404':status==404,'noindex':any('noindex' in x for x in p.meta.get('robots',[]) if x),'one_h1':p.h1==1,'return_link':'/' in p.anchors}
status,headers,image=get(base+'/_next/image?url=%2Fbrand%2Ffuture-software-mark.png&w=256&q=75',{'Accept':'image/webp'})
image_optimizer={'legitimate_png':status==200 and len(image)>0,'bytes':len(image)}
status,headers,raw=get(base+'/_next/image?url=https%3A%2F%2Fexample.com%2Funtrusted.avif&w=256&q=75')
image_optimizer['unconfigured_remote_denied']=status==400

result={'base':base,'pages':pages,'titles_unique':len({x['title'] for x in pages})==len(pages),'descriptions_unique':len({x['description'][0] for x in pages})==len(pages),'robots':robot_result,'sitemap':sitemap_result,'llms':llms_result,'assets':assets,'host_redirects':host_results,'notfound':notfound,'image_optimizer':image_optimizer}
Path('.audit/refine/seo-final.json').write_text(json.dumps(result,indent=2)+'\n')
fails=[]
for key in ['titles_unique', 'descriptions_unique']:
 if not result[key]: fails.append(('pages', key))
for row in pages+assets:
 for key,value in row['checks'].items():
  if value is False:fails.append((row.get('route',row.get('path')),key))
for name in ['robots','sitemap','llms','notfound','image_optimizer']:
 for key,value in result[name].items():
  if value is False:fails.append((name,key))
for row in host_results:
 if not row['pass']: fails.append(('host',row))
print(json.dumps({'pages':len(pages),'assets':len(assets),'host_checks':len(host_results),'failures':fails,'report':'.audit/refine/seo-final.json'},indent=2))
if fails:sys.exit(1)
