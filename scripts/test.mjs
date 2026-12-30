import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, access, cp, mkdtemp, writeFile, rm } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const root=fileURLToPath(new URL('../',import.meta.url));
const out=resolve(root,'site');
const readRecords=async(dir)=>(await Promise.all((await readdir(resolve(root,dir))).filter(f=>f.endsWith('.json')).map(async f=>JSON.parse(await readFile(resolve(root,dir,f),'utf8')))));
const allProjects=await readRecords('content/projects');
const allEntries=await readRecords('content/entries');
const projects=allProjects.filter(x=>!x.draft);
const entries=allEntries.filter(x=>!x.draft);
const pages=[resolve(out,'index.html'),...projects.map(p=>resolve(out,'work',p.slug,'index.html')),...entries.map(p=>resolve(out,'entries',p.slug,'index.html'))];
const home=await readFile(pages[0],'utf8');
test('published cases match content and have evidence and limitations',async()=>{
  assert.equal((await readdir(resolve(out,'work'))).length,projects.length);
  for(const p of projects){
    const html=await readFile(resolve(out,'work',p.slug,'index.html'),'utf8');
    for(const heading of ['My role','Source evidence','The problem','What I contributed','Result and interpretation','Limitations','Next step'])assert.ok(html.includes(heading),p.slug+' missing '+heading);
    assert.ok(home.includes('work/'+p.slug+'/index.html'));
  }
});
test('draft records have no generated pages or homepage links',async()=>{
  for(const [path,list] of [['work',allProjects],['entries',allEntries]])for(const p of list.filter(x=>x.draft)){
    assert.ok(!home.includes(path+'/'+p.slug+'/index.html'));
    await assert.rejects(access(resolve(out,path,p.slug,'index.html')));
  }
});
test('every generated page has metadata, one h1 and valid local links',async()=>{
  for(const path of pages){
    const html=await readFile(path,'utf8');
    assert.equal((html.match(/<h1>/g)||[]).length,1,path);
    assert.ok(html.includes('name="viewport"')&&html.includes('id="main"'));
    for(const match of html.matchAll(/href="([^"]+)"/g)){
      const href=match[1];if(/^https:\/\//.test(href))continue;
      const [file,anchor]=href.split('#');
      const target=file?resolve(dirname(path),file):path;
      assert.ok(target.startsWith(out+'/'));
      await access(target);
      if(anchor)assert.ok((await readFile(target,'utf8')).includes('id="'+anchor+'"'),href);
    }
  }
});
test('additional content is generated and draft and invalid entries are handled',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'portfolio-test-'));
  try{
    for(const name of ['content','scripts','src'])await cp(resolve(root,name),resolve(dir,name),{recursive:true});
    const record={slug:'sample-credential',collection:'credential',draft:false,order:1,title:'Sample credential',subtitle:'Example issuer',date:'Example date',summary:'Test fixture',details:['Verified fixture'],evidence:[{label:'Reference',url:'https://example.org/'}]};
    const filepath=resolve(dir,'content/entries/sample-credential.json');
    const build=()=>execFileSync(process.execPath,[resolve(dir,'scripts/build.mjs')],{stdio:'pipe'});
    await writeFile(filepath,JSON.stringify(record));build();
    let html=await readFile(resolve(dir,'site/index.html'),'utf8');
    assert.ok(html.includes('Credentials')&&html.includes('entries/sample-credential/index.html'));
    html=await readFile(resolve(dir,'site/entries/sample-credential/index.html'),'utf8');
    assert.ok(html.includes('Sample credential')&&html.includes('Source evidence'));
    await writeFile(filepath,JSON.stringify({...record,draft:true}));build();
    await assert.rejects(access(resolve(dir,'site/entries/sample-credential/index.html')));
    await writeFile(filepath,JSON.stringify({...record,evidence:[]}));
    assert.throws(build,/HTTPS evidence required/);
  }finally{await rm(dir,{recursive:true,force:true})}
});
