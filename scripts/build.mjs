import { readFile, readdir, mkdir, writeFile, rm, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = async p => JSON.parse(await readFile(resolve(root,p),'utf8'));
const profile = await read('content/profile.json');
const files = (await readdir(resolve(root,'content/projects'))).filter(f=>f.endsWith('.json'));
const projects = (await Promise.all(files.map(f=>read('content/projects/'+f)))).filter(p=>!p.draft).sort((a,b)=>a.order-b.order || a.slug.localeCompare(b.slug));
const required=['slug','title','category','kind','status','summary','role','problem','outcome','limitations','next'];
const seen=new Set();
for(const p of projects){
  for(const k of required) if(typeof p[k]!=='string'||!p[k].trim()) throw Error('Invalid '+k+' in '+p.slug);
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)||seen.has(p.slug)) throw Error('Invalid or duplicate slug '+p.slug);
  seen.add(p.slug);
  if(!Number.isFinite(p.order)) throw Error('Invalid order '+p.slug);
  for(const k of ['work','tags']) if(!Array.isArray(p[k])||!p[k].length||p[k].some(x=>typeof x!=='string'||!x.trim())) throw Error('Invalid '+k);
  if(!Array.isArray(p.evidence)||!p.evidence.length||p.evidence.some(x=>!x.label||!/^https:\/\//.test(x.url))) throw Error('Evidence required for '+p.slug);
  if(p.metrics&&(!p.metrics.title||!p.metrics.note||!p.metrics.rows?.length||p.metrics.rows.some(x=>!x.label||!x.value))) throw Error('Metrics require context');
}
const e = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tags = list=>'<ul class="tags">'+list.map(t=>'<li>'+e(t)+'</li>').join('')+'</ul>';
const link = (url,label,cls='')=>'<a class="'+cls+'" href="'+e(url)+'">'+e(label)+' <span aria-hidden="true">↗</span></a>';
const copyright = '<footer class="wrap footer"><span>Fida P. · Evolving portfolio</span>'+link(profile.github,'GitHub')+'</footer>';
const header = prefix=>'<a class="skip" href="#main">Skip to content</a><header class="wrap masthead"><a class="brand" href="'+prefix+'index.html">Fida P<span>.</span></a><nav aria-label="Main navigation"><a href="'+prefix+'index.html#work">Work</a><a href="'+prefix+'index.html#approach">Approach</a>'+link(profile.github,'GitHub')+'</nav></header>';
const layout=(title,description,prefix,main)=>'<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="'+e(description)+'"><meta name="theme-color" content="#f7f6f1"><title>'+e(title)+'</title><link rel="stylesheet" href="'+prefix+'styles.css"></head><body>'+header(prefix)+'<main id="main">'+main+'</main>'+copyright+'</body></html>\n';
const card = p=>'<article class="project"><div class="card-top"><p class="eyebrow">'+e(p.category)+'</p><span class="status">'+e(p.status)+'</span></div><h3><a href="work/'+e(p.slug)+'/index.html">'+e(p.title)+' <span aria-hidden="true">↗</span></a></h3><p class="summary">'+e(p.summary)+'</p><p class="role"><strong>My role</strong> · '+e(p.role)+'</p>'+tags(p.tags)+'<a class="case-link" href="work/'+e(p.slug)+'/index.html">Read case study <span aria-hidden="true">→</span></a></article>';
const home='<section class="wrap hero"><div class="hero-copy"><p class="eyebrow">Computer science · Class of 2027</p><h1>'+e(profile.headline)+'</h1><p class="intro">'+e(profile.intro)+'</p><div class="actions"><a class="primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a>'+link(profile.github,'GitHub profile','secondary')+'</div></div><aside class="focus" aria-label="Focus areas"><p class="eyebrow">Areas of interest</p><ul>'+profile.interests.map(x=>'<li>'+e(x)+'</li>').join('')+'</ul><p class="education">'+e(profile.education)+'</p></aside></section><section class="wrap work" id="work"><div class="section-head"><div><p class="eyebrow">Selected work</p><h2>Problems, evidence,<br>and what I learned.</h2></div><p>Independent experiments, products and team contributions. Each case study separates my role from the wider project.</p></div><div class="projects">'+projects.map(card).join('')+'</div></section><section class="wrap approach" id="approach"><div class="section-head"><div><p class="eyebrow">How I approach work</p><h2>From understanding<br>to implementation.</h2></div><p>I’m most interested in the reasoning behind systems: cleaning and interpreting information, making decisions, and connecting technology to practical needs.</p></div><div class="approach-grid">'+profile.approach.map(a=>'<article><h3>'+e(a.title)+'</h3><p>'+e(a.body)+'</p></article>').join('')+'</div></section><section class="wrap contact"><div><h2>Let’s connect.</h2><p>Open to learning, collaboration and early-career opportunities.</p></div>'+link(profile.github,'Find me on GitHub','primary')+'</section>';
const section=(title,html)=>'<section class="case-section"><h2>'+e(title)+'</h2>'+html+'</section>';
const para=s=>'<p>'+e(s)+'</p>';
const metrics=m=>'<div class="metric-panel"><h3>'+e(m.title)+'</h3><table><thead><tr><th scope="col">Model</th><th scope="col">Balanced accuracy</th></tr></thead><tbody>'+m.rows.map(r=>'<tr><th scope="row">'+e(r.label)+'</th><td>'+e(r.value)+'</td></tr>').join('')+'</tbody></table>'+para(m.note)+'</div>';
const detail=p=>'<div class="wrap detail"><a class="back" href="../../index.html#work">← All work</a><div class="case-header"><p class="eyebrow">'+e(p.category)+' · '+e(p.kind)+'</p><h1>'+e(p.title)+'</h1><p class="intro">'+e(p.summary)+'</p><span class="status">'+e(p.status)+'</span>'+tags(p.tags)+'</div><div class="case-layout"><aside class="case-aside"><h2>My role</h2>'+para(p.role)+'<h2>Source evidence</h2><ul>'+p.evidence.map(x=>'<li>'+link(x.url,x.label)+'</li>').join('')+'</ul></aside><div class="case-body">'+section('The problem',para(p.problem))+section('What I contributed','<ul class="work-list">'+p.work.map(x=>'<li>'+e(x)+'</li>').join('')+'</ul>')+section('Result and interpretation',para(p.outcome)+(p.metrics?metrics(p.metrics):''))+section('Limitations', '<div class="limitations">'+para(p.limitations)+'</div>')+section('Next step',para(p.next))+'</div></div></div>';
const out=resolve(root,'site');
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
await copyFile(resolve(root,'src/styles.css'),resolve(out,'styles.css'));
await writeFile(resolve(out,'index.html'),layout(profile.name+' — Data, AI & Systems',profile.intro,'',home));
for(const p of projects){const dir=resolve(out,'work',p.slug);await mkdir(dir,{recursive:true});await writeFile(resolve(dir,'index.html'),layout(p.title+' — '+profile.name,p.summary,'../../',detail(p)))}
console.log('Built home + '+projects.length+' case studies.');
