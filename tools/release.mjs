// Run before every upload: node tools/release.mjs
// Checks every question, updates the totals in subjects.js, and raises ?v= so browsers load the new files.
import fs from 'fs';import vm from 'vm';
const root=new URL('../',import.meta.url),rd=p=>fs.readFileSync(new URL(p,root),'utf8'),wr=(p,s)=>fs.writeFileSync(new URL(p,root),s);
const load=(p,n)=>vm.runInNewContext(rd(p)+';'+n);
let reg=rd('subjects.js'),bad=0;const fail=(...a)=>{bad++;console.log('ERROR',...a)};
const list=load('subjects.js','SUBJECTS').map(s=>s.id);
for(const id of[...list,'template']){const s=load(id+'/data.js','SUBJECT');let n=0,x=0;const ids=new Set();
 if(s.id!=id)fail(id,'id does not match its folder');
 for(const t of s.lessons){if(ids.has(t.id))fail(id,'repeated lesson id',t.id);ids.add(t.id);if(['map','faseeh','quiz','result'].includes(t.id))fail(id,'reserved lesson id',t.id);if(!s.parts[t.b-1])fail(id,t.id,'unknown part',t.b);const seen=new Set();for(const l of(t.e||'').split('\n').filter(Boolean))if(l.split('|').length!=2)fail(id,t.id,'check the common mistake line:',l);
  for(const l of(t.x||'').split('\n').filter(Boolean)){const p=l.split('|');x++;if((p.length!=4&&p.length!=6)||!/^[^\[]*\[[^\]]+\][^\[]*$/.test(p[0])||!t.R[p[3]]||new Set([p[1],...p[2].split(';')]).size<3)fail(id,t.id,'check the find-the-mistake line:',l)}
  for(const k of['m','w'])for(const l of(t[k]||'').split('\n').filter(Boolean)){n++;const p=l.split('|');
   if(p.length<4||p.length>6){fail(id,t.id,'needs 4 fields (5 with a passage, 6 with its own explanation):',l);continue}if(p[4]&&!(s.texts||{})[p[4]])fail(id,t.id,'unknown passage:',l);
   if(p[0].split('_').length>2)fail(id,t.id,'more than one gap:',l);if(!t.R[p[3]])fail(id,t.id,'unknown rule:',l);
   const key=k+p[0]+(p[4]||'');if(seen.has(key))fail(id,t.id,'repeated:',l);seen.add(key);
   if(k=='m'){const o=[p[1],...p[2].split(';')];if(new Set(o).size!=o.length||o.length<2)fail(id,t.id,'check the options:',l)}else if(!p[2])fail(id,t.id,'no answer:',l)}}
 console.log(id,s.lessons.length,'lessons',n,'questions',x,'find the mistake');
 reg=reg.replace(new RegExp(`(\\{id:'${id}'.*?lessons:)\\d+(,questions:)\\d+`),`$1${s.lessons.length}$2${n}`)}
if(bad){console.log(bad,'problem(s). Nothing was changed.');process.exit(1)}
wr('subjects.js',reg);const pages=['index.html','template/index.html',...list.map(i=>i+'/index.html')];
const v=1+Math.max(...pages.map(p=>+(rd(p).match(/\?v=(\d+)/)||[0,0])[1]));for(const p of pages)wr(p,rd(p).replace(/\?v=\d+/g,'?v='+v));// the list of files kept for offline use
const files=new Set();for(const p of pages.filter(p=>!p.startsWith('template'))){const d=p.replace('index.html','');files.add('./'+d);for(const m of rd(p).matchAll(/(?:src|href)="([^":]+\.(?:js|css|svg|webmanifest|png)[^"]*)"/g)){const f=(d+m[1]).replace(/[^/]+\/\.\.\//,'');files.add('./'+f)}}
for(const f of fs.readdirSync(new URL('assets/fonts/',root)))if(f.endsWith('.woff2'))files.add('./assets/fonts/'+f);
wr('sw.js',rd('sw.js').replace(/const V=.*?,FILES=\[.*?\];/s,`const V=${v},FILES=${JSON.stringify([...files])};`));console.log('version',v,files.size,'files offline');
