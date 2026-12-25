import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, access } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const out=resolve(root,'site');
const files=(await readdir(resolve(root,'content/projects'))).filter(f=>f.endsWith('.json'));
const projects=(await Promise.all(files.map(async f=>JSON.parse(await readFile(resolve(root,'content/projects',f),'utf8'))))).filter(x=>!x.draft);
const pages=[resolve(out,'index.html'),...projects.map(p=>resolve(out,'work',p.slug,'index.html'))];
test('published cases match content and have evidence and limitations',async()=>{
  assert.equal((await readdir(resolve(out,'work'))).length,projects.length);
  for(const p of projects){
    const html=await readFile(resolve(out,'work',p.slug,'index.html'),'utf8');
    for(const heading of ['My role','Source evidence','The problem','What I contributed','Result and interpretation','Limitations','Next step']) assert.ok(html.includes(heading),p.slug+' missing '+heading);
  }
});
test('every generated page has metadata, one h1 and valid local links',async()=>{
  for(const path of pages){
    const html=await readFile(path,'utf8');
    assert.equal((html.match(/<h1>/g)||[]).length,1,path);
    assert.ok(html.includes('name="viewport"')&&html.includes('id="main"'));
    for(const match of html.matchAll(/href="([^"]+)"/g)){
      const href=match[1]; if(/^https:\/\//.test(href)) continue;
      const [file,anchor]=href.split('#');
      const target=file?resolve(dirname(path),file):path;
      assert.ok(target.startsWith(out+'/'));
      await access(target);
      if(anchor) assert.ok((await readFile(target,'utf8')).includes('id="'+anchor+'"'),href);
    }
  }
});
