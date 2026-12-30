import { readFile, readdir, mkdir, writeFile, rm, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = async p => JSON.parse(await readFile(resolve(root,p),'utf8'));
const collectionLabels = {
  experience:'Experience', education:'Education', credential:'Credentials',
  research:'Research & experiments', contribution:'Contributions', article:'Technical notes',
  demonstration:'Demonstrations'
};
const readCollection = async dir => {
  const files = (await readdir(resolve(root,dir))).filter(f=>f.endsWith('.json'));
  return (await Promise.all(files.map(f=>read(dir+'/'+f)))).filter(p=>!p.draft)
    .sort((a,b)=>a.order-b.order || a.slug.localeCompare(b.slug));
};
const profile = await read('content/profile.json');
const projects = await readCollection('content/projects');
const entries = await readCollection('content/entries');
const required=(obj,keys)=>{for(const k of keys)if(typeof obj[k]!=='string'||!obj[k].trim())throw Error('Missing '+k+' in '+(obj.slug||'profile'))};
const stringList=(v,label)=>{if(!Array.isArray(v)||!v.length||v.some(x=>typeof x!=='string'||!x.trim()))throw Error('Invalid '+label)};
const safeUrl=url=>{try{return new URL(url).protocol==='https:'}catch{return false}};
const evidenceCheck=p=>{if(!Array.isArray(p.evidence)||!p.evidence.length||p.evidence.some(x=>!x.label||!safeUrl(x.url)))throw Error('HTTPS evidence required for '+p.slug)};
const seen=new Set();
function record(p){
  required(p,['slug','title']);
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)||seen.has(p.slug))throw Error('Invalid or duplicate slug '+p.slug);
  seen.add(p.slug);
  if(!Number.isFinite(p.order))throw Error('Invalid order '+p.slug);
  evidenceCheck(p);
}
required(profile,['name','headline','intro','about','education','github']);
if(!safeUrl(profile.github))throw Error('Invalid GitHub URL');
stringList(profile.interests,'interests');
for(const a of profile.approach)required(a,['title','body']);
for(const p of projects){
  record(p);
  required(p,['category','kind','status','summary','role','problem','outcome','limitations','next']);
  for(const k of ['work','tags'])stringList(p[k],k);
  if(p.metrics&&(!p.metrics.title||!p.metrics.note||!p.metrics.rows?.length||p.metrics.rows.some(x=>!x.label||!/^\d+(?:\.\d+)?%$/.test(x.value)||parseFloat(x.value)>100)))throw Error('Metrics require context and valid percentages');
  if(p.visual){
    required(p.visual,['type','title','note']);
    if(p.visual.type!=='flow'||!Array.isArray(p.visual.steps)||p.visual.steps.length<2)throw Error('Invalid visual');
    p.visual.steps.forEach(s=>required(s,['label','detail']));
  }
}
for(const p of entries){
  record(p);
  if(!Object.hasOwn(collectionLabels,p.collection))throw Error('Unsupported collection '+p.collection);
  required(p,['subtitle','date','summary']);
  stringList(p.details,'details');
}
for(const c of profile.competencies){required(c,['title','description','project']);if(!projects.some(p=>p.slug===c.project))throw Error('Competency evidence must be a published project: '+c.project)}
const e = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tags = list=>'<ul class="tags">'+list.map(t=>'<li>'+e(t)+'</li>').join('')+'</ul>';
const link = (url,label,cls='')=>'<a class="'+cls+'" href="'+e(url)+'">'+e(label)+' <span aria-hidden="true">↗</span></a>';
const para=s=>'<p>'+e(s)+'</p>';
const projectHref=(p,prefix='')=>prefix+'work/'+p.slug+'/index.html';
const entryHref=(p,prefix='')=>prefix+'entries/'+p.slug+'/index.html';
const publishedGroups=Object.entries(collectionLabels).map(([key,label])=>({key,label,items:entries.filter(p=>p.collection===key)})).filter(g=>g.items.length);
const header = prefix=>'<a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="wrap masthead"><a class="brand" href="'+prefix+'index.html">'+e(profile.name)+'</a><nav aria-label="Main navigation"><a href="'+prefix+'index.html#work">Work</a><a href="'+prefix+'index.html#about">About</a>'+(publishedGroups.length?'<a href="'+prefix+'index.html#more">More</a>':'')+'<a href="'+prefix+'index.html#contact">Contact</a>'+link(profile.github,'GitHub')+'</nav></div></header>';
const footer=()=>'<footer class="site-footer"><div class="wrap footer"><span>'+e(profile.name)+'</span>'+link(profile.github,'GitHub')+'</div></footer>';
const layout=(title,description,prefix,main)=>'<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="'+e(description)+'"><meta name="theme-color" content="#101010"><title>'+e(title)+'</title><link rel="stylesheet" href="'+prefix+'styles.css"></head><body>'+header(prefix)+'<main id="main">'+main+'</main>'+footer()+'</body></html>\n';
const metricVisual=m=>'<figure class="visual data-visual"><figcaption><strong>'+e(m.title)+'</strong><span>Reported experiment results</span></figcaption><div class="bar-chart">'+m.rows.map(r=>'<div class="bar-row"><span>'+e(r.label)+'</span><div class="bar-track" aria-hidden="true"><div class="bar" style="width:'+parseFloat(r.value)+'%"></div></div><strong>'+e(r.value)+'</strong></div>').join('')+'</div><p class="visual-note">'+e(m.note)+'</p></figure>';
const flowVisual=v=>'<figure class="visual flow-visual"><figcaption><strong>'+e(v.title)+'</strong><span>Implementation overview</span></figcaption><ol class="flow">'+v.steps.map(s=>'<li><strong>'+e(s.label)+'</strong><span>'+e(s.detail)+'</span></li>').join('')+'</ol><p class="visual-note">'+e(v.note)+'</p></figure>';
const visual=p=>p.metrics?metricVisual(p.metrics):p.visual?flowVisual(p.visual):'';
const card = (p,i)=>'<article class="project'+(i%2?' reversed':'')+'"><div class="project-copy"><div class="project-meta"><span>'+e(p.category)+'</span><span>'+e(p.kind)+'</span></div><h3><a href="'+projectHref(p)+'">'+e(p.title)+'</a></h3><p class="summary">'+e(p.summary)+'</p><p class="role"><strong>My role:</strong> '+e(p.role)+'</p><p class="status"><span aria-hidden="true" class="status-dot"></span>'+e(p.status)+'</p><a class="text-link" href="'+projectHref(p)+'">Read case study <span aria-hidden="true">↗</span></a></div>'+(visual(p)||'<div class="visual plain-visual"><p>'+e(p.outcome)+'</p></div>')+'</article>';
const hero='<section class="dark hero"><div class="wrap hero-grid"><div><p class="eyebrow">B.Tech Computer Science & Engineering · 2027</p><h1><span class="hero-name">'+e(profile.name)+'</span><span class="hero-title">'+e(profile.headline)+'</span></h1><p class="hero-intro">'+e(profile.intro)+'</p><div class="actions"><a class="button primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a>'+link(profile.github,'GitHub profile','button secondary')+'</div></div><aside class="hero-aside"><p class="eyebrow">Areas of interest</p><ul>'+profile.interests.map(t=>'<li>'+e(t)+'</li>').join('')+'</ul></aside></div></section>';
const work='<section class="wrap work" id="work"><div class="section-heading"><h2>Selected work</h2><p>Research experiments and individual engineering contributions, with the evidence and limitations behind each.</p></div><div class="projects">'+projects.map(card).join('')+'</div></section>';
const about='<section class="dark about" id="about"><div class="wrap"><div class="section-heading"><h2>About me</h2><p>'+e(profile.about)+'</p></div><div class="about-grid"><div><h3>How I work</h3><div class="approach-list">'+profile.approach.map(a=>'<article><h4>'+e(a.title)+'</h4>'+para(a.body)+'</article>').join('')+'</div></div><div><h3>Evidence of my work</h3><div class="approach-list">'+profile.competencies.map(c=>'<article><h4>'+e(c.title)+'</h4>'+para(c.description)+'<a href="'+projectHref({slug:c.project})+'" class="inline-link">Related case study <span aria-hidden="true">↗</span></a></article>').join('')+'</div></div></div><div class="education"><h3>Education</h3><p>'+e(profile.education)+'</p></div></div></section>';
const extra=publishedGroups.length?'<section class="wrap extra" id="more"><h2>More work and achievements</h2>'+publishedGroups.map(g=>'<section class="entry-group"><h3>'+e(g.label)+'</h3><div class="entry-grid">'+g.items.map(p=>'<article class="entry-card"><p class="eyebrow">'+e(p.date)+'</p><h4><a href="'+entryHref(p)+'">'+e(p.title)+'</a></h4>'+para(p.subtitle)+para(p.summary)+'<a class="text-link" href="'+entryHref(p)+'">View details <span aria-hidden="true">↗</span></a></article>').join('')+'</div></section>').join('')+'</section>':'';
const contact='<section class="wrap contact" id="contact"><div><h2>Let’s connect.</h2><p>Open to early-career opportunities and collaboration in software, data and applied AI.</p></div>'+link(profile.github,'Find me on GitHub','button dark-button')+'</section>';
const section=(title,html)=>'<section class="case-section"><h2>'+e(title)+'</h2>'+html+'</section>';
const evidence=p=>'<ul class="evidence">'+p.evidence.map(x=>'<li>'+link(x.url,x.label)+'</li>').join('')+'</ul>';
const metrics=m=>'<figure class="metric-panel"><figcaption>'+e(m.title)+'</figcaption><table><thead><tr><th scope="col">Model</th><th scope="col">Balanced accuracy</th></tr></thead><tbody>'+m.rows.map(r=>'<tr><th scope="row">'+e(r.label)+'</th><td>'+e(r.value)+'</td></tr>').join('')+'</tbody></table>'+para(m.note)+'</figure>';
const detail=p=>'<div class="dark detail-hero"><div class="wrap"><a class="back" href="../../index.html#work">← All work</a><p class="eyebrow">'+e(p.category)+' · '+e(p.kind)+'</p><h1>'+e(p.title)+'</h1><p class="hero-intro">'+e(p.summary)+'</p><p class="status">'+e(p.status)+'</p>'+tags(p.tags)+'</div></div><div class="wrap case-layout"><aside class="case-aside"><h2>My role</h2>'+para(p.role)+'<h2>Source evidence</h2>'+evidence(p)+'</aside><div class="case-body">'+section('The problem',para(p.problem))+section('What I contributed','<ul class="work-list">'+p.work.map(x=>'<li>'+e(x)+'</li>').join('')+'</ul>'+(p.visual?flowVisual(p.visual):''))+section('Result and interpretation',para(p.outcome)+(p.metrics?metrics(p.metrics):''))+section('Limitations','<div class="limitations">'+para(p.limitations)+'</div>')+section('Next step',para(p.next))+'</div></div>';
const entryDetail=p=>'<div class="dark detail-hero"><div class="wrap"><a class="back" href="../../index.html#more">← More work</a><p class="eyebrow">'+e(collectionLabels[p.collection])+' · '+e(p.date)+'</p><h1>'+e(p.title)+'</h1><p class="hero-intro">'+e(p.subtitle)+'</p></div></div><div class="wrap case-layout"><aside class="case-aside"><h2>Source evidence</h2>'+evidence(p)+'</aside><div class="case-body">'+section('Overview',para(p.summary))+section('Details','<ul class="work-list">'+p.details.map(x=>'<li>'+e(x)+'</li>').join('')+'</ul>')+'</div></div>';
const out=resolve(root,'site');
await rm(out,{recursive:true,force:true});
await mkdir(resolve(out,'work'),{recursive:true});
await copyFile(resolve(root,'src/styles.css'),resolve(out,'styles.css'));
await writeFile(resolve(out,'.nojekyll'),'');
await writeFile(resolve(out,'index.html'),layout(profile.name+' — '+profile.headline,profile.intro,'',hero+work+about+extra+contact));
for(const p of projects){const dir=resolve(out,'work',p.slug);await mkdir(dir,{recursive:true});await writeFile(resolve(dir,'index.html'),layout(p.title+' — '+profile.name,p.summary,'../../',detail(p)))}
for(const p of entries){const dir=resolve(out,'entries',p.slug);await mkdir(dir,{recursive:true});await writeFile(resolve(dir,'index.html'),layout(p.title+' — '+profile.name,p.summary,'../../',entryDetail(p)))}
console.log('Built home + '+projects.length+' case studies + '+entries.length+' additional entries.');
