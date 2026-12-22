// Shared engine: draws the home page (no SUBJECT) or a subject page (SUBJECT comes from its data.js).
{
const X=typeof SUBJECT=='undefined'?null:SUBJECT,ROOT=X?'../':'./',$=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k,d){try{return localStorage.getItem(k)??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const json=(s,d)=>{try{return JSON.parse(s)||d}catch(e){return d}};
let sex=store.get('g5-sex','f'),snd=store.get('g5-snd','1')!='0';

// All text is written to a girl. g() turns it into the masculine for a boy.
const MW={راجعي:'راجع',اضحكي:'اضحك',العبي:'العب',اختاري:'اختار',اكتبي:'اكتب',اسمعي:'اسمع',اقري:'اقرا',جمّعي:'جمّع',كمّلي:'كمّل',ابدأي:'ابدأ',صلّحي:'صلّح',اتأكدي:'اتأكد',جرّبي:'جرّب',ارجعي:'ارجع',اركبي:'اركب',اسألي:'اسأل',انطقي:'انطق',دوّري:'دوّر',بصّي:'بصّ',فكّري:'فكّر',افتكري:'افتكر',ركّزي:'ركّز',خدي:'خد',خلّي:'خلّي',اسقيها:'اسقيها',شايفة:'شايف',نايمة:'نايم',شفتي:'شفت',تقدري:'تقدر',تعدّيها:'تعدّها',ماتنسيش:'ماتنساش',ماتقوليش:'ماتقولش',ماتشوفيهوش:'ماتشوفهوش',ماتستعجليش:'ماتستعجلش',إنتي:'إنت',بتنقلي:'بتنقل',بتلعبي:'بتلعب',هتبقي:'هتبقى',خبيرة:'خبير',بطلة:'بطل',شاطرة:'شاطر',عصفورة:'عصفور',وصلتي:'وصلت'};
const him=w=>MW[w]||(/^[وف]/.test(w)&&MW[w.slice(1)]?w[0]+MW[w.slice(1)]:w),g=s=>sex=='m'?s.replace(/[\p{L}\p{M}]+/gu,him):s;
// Arabic text for the page: right to left, with every English piece kept whole and in its own order
const ar=s=>esc(g(s)).replace(/&#39;/g,"'").replace(/[A-Za-z0-9½](?:[A-Za-z0-9½’'.,\/+=→\- ]*[A-Za-z0-9½%])?/g,m=>`<bdi dir="ltr"${m.length<24?' class="nb"':''}>${m}</bdi>`);
// Pages with <html lang="en" dir="ltr"> get English headings and buttons; Arabic hints stay right to left inside them.
const EN=document.documentElement.lang=='en',tr=(a,e)=>EN?e:g(a),A='dir="rtl" lang="ar-EG"';
// Egyptian counting: 3 دروس, 15 درس
const count=(n,[one,two,few,many,hund])=>{const r=n%100;return n==1?one:n==2?two:n+' '+(r>2&&r<11?few:r>10?many:hund)};
const LES=['درس واحد','درسين','دروس','درس','درس'],QUE=['سؤال واحد','سؤالين','أسئلة','سؤال','سؤال'];

const ic=(p,x='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${p}</svg>`;
const I={on:ic('<path d="M4 9v6h4l5 4V5L8 9Z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'),off:ic('<path d="M4 9v6h4l5 4V5L8 9Z"/><path d="M17 9.5l5 5M22 9.5l-5 5"/>'),next:ic('<path d="M14 6l-6 6 6 6"/>','class="flip"'),prev:ic('<path d="M10 6l6 6-6 6"/>','class="flip"'),x:ic('<path d="M6 6l12 12M18 6L6 18"/>'),bulb:ic('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.2.9 2.1h5.2c0-.9.3-1.6.9-2.1A6 6 0 0 0 12 3Z"/>'),exam:ic('<path d="M6 3h9l4 4v14H6Z"/><path d="M9.5 13l2 2 4-4.5"/>'),fix:ic('<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4.5h4.5"/>'),play:ic('<path d="M16 5l-10 7 10 7Z" fill="currentColor"/>','class="flip"'),check:ic('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),star:ic('<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.500 9.700l5.9-.8Z"/>')};
const scene=`<svg class="sc" viewBox="0 0 1200 420" preserveAspectRatio="xMinYMax slice" aria-hidden="true"><circle cx="470" cy="92" r="46" fill="#fff1c2"/><path d="M-40 380L130 190L300 380Z" fill="#edaa55"/><path d="M130 190L300 380H176Z" fill="#d1833b"/><path d="M250 380L410 218L570 380Z" fill="#e79a45"/><path d="M410 218L570 380H456Z" fill="#cb7a33"/><path d="M0 352Q300 312 600 350T1200 330V420H0Z" fill="#f0b254"/><path d="M0 390Q320 360 640 390T1200 380V420H0Z" fill="#2f9fbd"/><path d="M0 408Q320 390 640 408T1200 400V420H0Z" fill="#2387a3"/></svg>`;

// ---------- sound ----------
let ac;function tone(list){if(!snd)return;try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();let t=ac.currentTime+.02;for(const[f,e,d,w]of list){const o=ac.createOscillator(),v=ac.createGain();o.type=w||'triangle';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(e,t+d);v.gain.setValueAtTime(.18,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d);t+=d*.8}}catch(e){}}
const fx={ok:()=>tone([[523,523,.13],[659,659,.13],[784,1046,.28]]),no:()=>tone([[150,95,.22,'sawtooth'],[115,70,.38,'sawtooth']]),win:()=>tone([[523,523,.15],[523,523,.1],[659,659,.15],[784,784,.15],[1046,1046,.5]]),pop:()=>tone([[420,760,.09]]),tick:()=>tone([[500,500,.06]])};
const voice='speechSynthesis'in window;
function speak(s){if(voice)try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang=X.voice;u.rate=.85;speechSynthesis.speak(u)}catch(e){}}

// ---------- shell ----------
const sndB=()=>`<button class="icon" id="snd" aria-pressed="${snd}" aria-label="${tr("الصوت","Sound")}">${snd?I.on:I.off}</button>`;
function shell(quiz){
 $('top').innerHTML=`<header class="bar${quiz?' inq':''}"><div class="wrap"><a class="logo" href="${ROOT}">${camel()}<span>فصيح</span><small>${tr("مراجعة خامسة ابتدائي","Grade 5 review")}</small></a>${quiz?'':`<div class="seg" role="group" aria-label="${tr("مين بيلعب؟","Who is playing?")}"><button data-sex="f" aria-pressed="${sex=='f'}">${tr("بنت","Girl")}</button><button data-sex="m" aria-pressed="${sex=='m'}">${tr("ولد","Boy")}</button></div>`}${quiz?"":sndB()}</div></header>`;
 $('end').innerHTML=quiz?'':`<footer><div class="wrap"><span>${tr("لعبة مراجعة مجانية لخامسة ابتدائي","A free Grade 5 review game")}</span><span>${tr("تقدّمك متسجّل على الجهاز ده بس","Your progress is saved on this device only")}</span></div></footer>`}
document.addEventListener('click',e=>{const b=e.target.closest('#snd,[data-sex]');if(!b)return;
 if(b.id=='snd'){snd=!snd;store.set('g5-snd',snd?'1':'0');if(!snd&&voice)speechSynthesis.cancel();b.innerHTML=snd?I.on:I.off;b.setAttribute('aria-pressed',snd);fx.pop()}
 else{sex=b.dataset.sex;store.set('g5-sex',sex);fx.pop();route(true);document.querySelector(`[data-sex=${sex}]`).focus()}});
function draw(html,title,quiz){shell(quiz);$('app').innerHTML=html;document.title=title}

// ---------- home page ----------
const solved=id=>Object.values(json(store.get('g5-'+id),{})).filter(v=>v===1).length;
function hub(){draw(`<div class="hero">${scene}<div class="wrap"><div class="tx"><h1>${g('راجعي دروسك واضحكي مع فصيح')}</h1><p>${g('ألعاب مراجعة قصيرة لخامسة ابتدائي. اختاري مادة، وفصيح هيساعدك بتلميحات وشرح بالمصري.')}</p><a class="btn hot" href="${SUBJECTS[0].id}/">${I.play}${g('يلا العبي')}</a></div><div class="cm">${camel('happy')}</div></div></div>
<div class="wrap"><section class="s"><h2>المواد</h2><div class="subs">${SUBJECTS.map(s=>{const n=solved(s.id);return `<a class="card sub" href="${s.id}/"><div class="hd"><span class="badge" style="--c:${s.color}">${s.badge}</span><div><h3>${s.name}</h3><p>${s.topic}</p></div></div><p>${count(s.lessons,LES)}، ${count(s.questions,QUE)}، وامتحان مختلط</p><div><div class="meter"><i style="width:${n/s.questions*100}%"></i></div><span class="num">${n} / ${s.questions}</span></div></a>`}).join('')}
<div class="card sub soon"><div class="hd"><span class="badge">+</span><div><h3>مواد جديدة</h3><p>جاية في السكة، فصيح بيذاكرها دلوقتي!</p></div></div></div></div></section>
<section class="s"><h2>${g('بتلعبي إزاي؟')}</h2><div class="steps"><div>${I.bulb}<span><h3>${g('اقري القاعدة')}</h3><p>كل درس بيبدأ بكارت صغير وحيلة تفكّرك.</p></span></div><div>${I.play}<span><h3>${g('العبي جولة')}</h3><p>عشر أسئلة في كل جولة، ومعاهم تلميح وشرح.</p></span></div><div>${I.star}<span><h3>${g('جمّعي الهدايا')}</h3><p>كل إجابة صح بتقرّب فصيح من نضارته وتاجه.</p></span></div></div></section></div>`,'مراجعة خامسة ابتدائي مع فصيح')}

if(!X){window.route=hub;hub()}else{
// ---------- subject data ----------
const KEY='g5-'+X.id,Q={};
for(const t of X.lessons){t.q=[];for(const k of['m','w'])(t[k]||'').split('\n').filter(Boolean).forEach((l,i)=>{const[s,a,b,r]=l.split('|'),id=t.id+k+i;Q[id]=k=='m'?{id,t,s,k,a:[a],o:[a,...b.split(';')],r}:{id,t,s,k,br:a,a:b.split(';'),r};t.q.push(id)})}
const all=Object.keys(Q),L=id=>X.lessons.find(t=>t.id==id),qd=`class="q" dir="${X.dir}" lang="${X.lang}"`;
let P=json(store.get(KEY),{}),S=null,cur,tries,done;
try{S=json(sessionStorage.getItem(KEY),null)}catch(e){}if(S&&!(S.ids||[]).every(i=>Q[i]))S=null;
const save=()=>{store.set(KEY,JSON.stringify(P));keep()},keep=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const right=ids=>ids.filter(i=>P[i]===1).length,won=()=>right(all),bad=()=>all.filter(i=>P[i]===0);
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},one=a=>a[Math.random()*a.length|0];
// gifts are spread over the subject: early ones come quickly
const G=[[tr('نضارة شمس','sunglasses'),.022],[tr('بابيون','bow tie'),.11],[tr('طربوش','tarboosh'),.26],[tr('سماعات','headphones'),.54],[tr('تاج الملك','royal crown'),1]].map(([n,p])=>[n,Math.max(1,Math.round(p*all.length))]);
const gifts=(n=won())=>G.filter(x=>n>=x[1]).length,cam=m=>camel(m,gifts());
const col=t=>['#0b6b63','#1f5a96','#7a2a5e','#a3420f','#4b3fa3','#2c6a2a'][X.lessons.indexOf(t)%6];
const tag=t=>`<span class="badge" style="--c:${col(t)};--k:${t.badge.length>4?.68:t.badge.length>3?.8:1}">${t.badge}</span>`,name=t=>`<bdi lang="${X.lang}" dir="${X.dir}">${t.t.replace(/ \//g,'\u00a0/')}</bdi>`;

const okL=['يا سلام! ده حتى السنام بتاعي بيسقّف لك!','إجابة أحلى من طبق كشري بالدقة!','كنت هقول نفس الإجابة… غالبًا يعني!','وقّفت مضغ من كتر الإعجاب!','صح! هقول لكل جمال الصحرا!','بطلة! خدي بُق ميّه من السنام… بهزّر!','الله عليك! أسرع من جمل متأخر على المدرسة!'],
noL=['هممم… مضغت الإجابة دي وطعمها ماعجبنيش.','أوبس! أنا كمان غلطت فيها مرتين… أو عشرين.','ولا يهمك! الجمل بيقع ويقوم.','قرّبنا! الإجابة دي عطشانة، اسقيها بالتلميح.'],
stL=['يلا، ورّيني الشطارة!','ركّزي إنتي… وأنا هركّز في الأكل.','أنا عارف الإجابة، بس مش هقول!','سؤال لطيف زي رموشي الطويلة.','براحتك خالص، الجمال مابتستعجلش.'];

// ---------- subject page ----------
function home(){const n=won(),k=gifts(),nx=G[k],last=L(store.get(KEY+'-last','')),open=t=>t&&right(t.q)<t.q.length,to=open(last)?last:X.lessons.find(open)||X.lessons[0],b=bad().length;
draw(`<div class="hero">${scene}<div class="wrap"><div class="tx"><h1>${X.title}${EN?'':':'} ${X.topic}</h1><p ${A}>${ar(X.intro)}</p><a class="btn hot" href="#${to.id}">${I.play}<span>${n?tr('كمّلي','Continue'):tr('ابدأي','Start')}: <bdi>${to.t}</bdi></span></a>
<div class="gift">${nx?`<div><span>${tr('الهدية الجاية','Next gift')}: ${nx[0]}</span><span class="num">${n} / ${nx[1]}</span></div><div class="meter"><i style="width:${n/nx[1]*100}%"></i></div>`:`<p ${A}>خلّصنا كل الأسئلة! فصيح بقى ملك المادة بفضلك.</p>`}</div></div><div class="cm">${cam(n?'happy':'idle')}</div></div></div>
<div class="wrap"><div class="tools"><button class="card tool" data-go="x">${I.exam}<span><strong>${tr('امتحان مختلط','Mixed exam')}</strong>${tr(count(Math.min(20,all.length),QUE)+' من كل الدروس، من غير تلميحات',Math.min(20,all.length)+' questions from all lessons, no hints')}</span></button><button class="card tool" data-go="f" ${b?'':'disabled'}>${I.fix}<span><strong>${tr('صلّحي غلطاتك','Fix my mistakes')}</strong>${b?tr(count(b,QUE)+' مستنيينك',b+(b==1?' question':' questions')+' to try again'):tr('مافيش غلطات دلوقتي','No mistakes right now')}</span></button></div>
${X.parts.map((p,i)=>`<section class="s"><h2>${p}</h2><div class="les">${X.lessons.filter(t=>t.b==i+1).map(t=>{const r=right(t.q);return `<a class="card le${r==t.q.length?' done':''}${t==to?' now':''}" href="#${t.id}">${tag(t)}<span class="tx"><h3>${name(t)}</h3><span class="ar" ${A}>${t.ar}</span><span class="pr"><span class="meter"><i style="width:${r/t.q.length*100}%"></i></span><span class="num">${r==t.q.length?I.check:''}${r} / ${t.q.length}</span></span></span></a>`}).join('')}</div></section>`).join('')}</div>`,`${X.title}: ${X.topic} | فصيح`)}

// ---------- lesson page ----------
function lesson(t){const i=X.lessons.indexOf(t),a=X.lessons[i-1],b=X.lessons[i+1],r=right(t.q);
draw(`<div class="wrap"><a class="back" href="#">${I.prev}${tr('كل الدروس','All lessons')}</a><div class="lh">${tag(t)}<div><h1>${name(t)}</h1><p ${A}>${t.ar}</p></div></div>
<div class="two"><div class="card rules">${t.rows.map(([e,x])=>`<div><b ${qd}>${e.replace(/ → /g,'\u00a0→\u00a0')}</b><span ${/[ء-ي]/.test(x)?A:qd}>${/[ء-ي]/.test(x)?ar(x):x}</span></div>`).join('')}</div>
<div class="side"><div class="tip">${cam()}<p ${A}>${ar(t.tip)}</p></div><div><div class="meter"><i style="width:${r/t.q.length*100}%"></i></div><span class="num">${r} / ${t.q.length}</span></div><p class="go"><button class="btn hot" data-go="t" data-id="${t.id}">${I.play}${r&&r<t.q.length?tr('كمّلي الأسئلة','Continue'):r?tr('العبي تاني','Play again'):tr('ابدأي الأسئلة','Start questions')}</button></p></div></div>
<nav class="pn" aria-label="${tr("التنقل بين الدروس","Lessons")}">${a?`<a class="back" href="#${a.id}">${I.prev}<bdi>${a.t}</bdi></a>`:'<span></span>'}${b?`<a class="back" href="#${b.id}"><bdi>${b.t}</bdi>${I.next}</a>`:''}</nav></div>`,`${t.t} | فصيح`)}

// ---------- quiz ----------
function begin(mode,tid){let ids;
 if(mode=='t'){const q=L(tid).q,left=q.filter(i=>P[i]!==1);ids=(left.length?left:mix(q)).slice(0,10);store.set(KEY+'-last',tid)}
 else if(mode=='f')ids=mix(bad()).slice(0,10);
 else{const a=mix(X.lessons).map(t=>mix(t.q)),n=Math.min(20,all.length);ids=[];for(let r=0;ids.length<n;r++)for(const x of a)if(ids.length<n&&x[r])ids.push(x[r]);ids=mix(ids)}
 if(!ids.length)return location.hash='';
 S={mode,tid,ids,i:0,log:[],had:gifts()};keep();if(location.hash=='#quiz')show();else location.hash='quiz'}
const full=(q,a)=>{a=a||q.a[0];if(!q.s.includes('_'))return q.s+' '+a;if(q.s[0]=='_')a=a[0].toUpperCase()+a.slice(1);return q.s.replace('_',()=>a)};
function show(){cur=Q[S.ids[S.i]];tries=0;done=false;const q=cur,ex=S.mode=='x',N=S.ids.length;
draw(`<div class="wrap qz"><div class="qt"><a class="icon" href="#${S.mode=='t'?S.tid:''}" aria-label="${tr("خروج","Exit")}">${I.x}</a><div class="dots" aria-hidden="true">${S.ids.map((_,i)=>`<i class="${i<S.i?ex?'x':S.log[i][1]?'g':'r':i==S.i?'n':''}"></i>`).join('')}</div><span class="num" aria-label="${tr("السؤال "+(S.i+1)+" من "+N,"Question "+(S.i+1)+" of "+N)}">${S.i+1} / ${N}</span>${sndB()}</div>
<div class="qb"><div class="card qc"><h1 class="chip">${ex?tr('امتحان مختلط','Mixed exam'):EN?name(q.t):q.t.ar}</h1><p class="ask">${g(X.ask[q.k])}</p><p class="sen q" dir="${X.dir}" lang="${X.lang}">${esc(q.s).replace('_','<u>&nbsp;</u>')}</p>
${q.k=='m'?`<div class="opts" dir="${X.dir}">${mix(q.o).map((o,i)=>`<button data-v="${esc(o)}"><kbd aria-hidden="true">${i+1}</kbd><span lang="${X.lang}">${esc(o)}</span></button>`).join('')}</div>`:`<form class="fm" dir="${X.dir}" autocomplete="off"><input id="ans" lang="${X.lang}" aria-label="${tr('اكتبي الإجابة','Write your answer')}" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button class="btn hot">${tr('اتأكدي','Check')}</button></form>`}
<div id="fb" aria-live="polite"></div><div class="acts">${ex?'':`<button class="btn" id="hint">${I.bulb}${tr('تلميح','Hint')}</button>`}${voice?`<button class="btn" id="read">${I.on}${tr('اسمعي','Listen')}</button>`:''}<button class="btn hot" id="nx" hidden></button></div></div>
<div class="pal"><div class="cm" id="cm"></div><p class="bub" id="bub" ${A}></p></div></div></div>`,tr('سؤال','Question')+' '+(S.i+1)+' | فصيح',true);
 if(q.br){const u=$('app').querySelector('.sen u');const e=document.createElement('em');e.textContent=' ('+q.br+')';u?u.after(e):$('app').querySelector('.sen').append(e)}
 mood('idle',ex?'امتحان! أنا هسكت خالص… أو هحاول يعني.':one(stL));if(q.k=='w'&&matchMedia('(hover:hover)').matches)$('ans').focus({preventScroll:true})}
function mood(m,txt,c=''){const e=$('cm');e.innerHTML=cam(m);e.className='cm';void e.offsetWidth;e.className='cm '+c;$('bub').innerHTML=ar(txt)}
function fb(c,h,t){$('fb').innerHTML=`<div class="fb ${c}" ${A}><strong>${h}</strong><p>${ar(t)}</p></div>`}
// same answer in different typing: capitals, curly quotes, short forms, Arabic digits and vowel marks
const norm=s=>s.toLowerCase().replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/٫/g,'.').replace(/[\u064b-\u0652ـ]/g,'').replace(/[أإآ]/g,'ا').replace(/[’‘`´]/g,"'").replace(/n't\b/g,' not').replace(/[.?!,،؟](?!\d)/g,'').replace(/\s+/g,' ').trim();
function tip(){const q=cur;let h=q.t.R[q.r][0];if(q.k=='w'&&tries>1)h+=' أول حرف '+q.a[0][0]+' وعدد الحروف '+q.a[0].replace(/[^\p{L}\p{N}]/gu,'').length+'.';fb(tries?'r':'',tries?'مش دي. تلميح:':'تلميح:',h)}
function answer(v,btn){if(done||!v.trim())return;const q=cur,hit=q.a.find(a=>norm(a)==norm(v)),app=$('app');
 if(!tries){P[q.id]=hit!=null?1:0;S.log[S.i]=[q.id,hit!=null?1:0,v];save()}tries++;
 const lock=()=>app.querySelectorAll('.opts button,.fm *').forEach(b=>b.disabled=true);
 if(S.mode=='x'){done=true;fx.tick();if(btn)btn.classList.add('pick');lock();return setTimeout(()=>{if(cur==q&&location.hash=='#quiz')next()},350)}
 if(hit!=null||(q.k=='w'&&tries>2)){done=true;lock();const a=hit??q.a[0],u=app.querySelector('.sen u');if(u){u.textContent=q.s[0]=='_'?a[0].toUpperCase()+a.slice(1):a;u.className='k'}if(btn)btn.classList.add('k');
  fb(hit!=null?'g':'r',hit!=null?'صح!':'الإجابة: <bdi class="nb">'+esc(a)+'</bdi>',q.t.R[q.r][1]);if($('hint'))$('hint').hidden=true;
  if(hit!=null){fx.ok();mood('happy',one(okL),'jump');if(snd)setTimeout(()=>{if(done&&cur==q&&location.hash=='#quiz')speak(full(q,a))},800)}else{fx.no();mood('sad','دي صعبة شوية، هنرجع لها سوا بعدين!','shake')}
  const d=app.querySelector('.dots .n');d.className=S.log[S.i][1]?'g':'r';const n=$('nx');n.hidden=false;n.innerHTML=(S.i+1<S.ids.length?tr('التالي','Next'):tr('النتيجة','See result'))+I.next;n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'});return}
 fx.no();if(btn){btn.disabled=true;btn.classList.add('no')}else $('ans').select();mood('sad',one(noL),'shake');tip()}
function next(){if(++S.i<S.ids.length){keep();return show()}keep();location.replace('#result')}

// ---------- result ----------
function result(){const N=S.ids.length,n=S.log.filter(l=>l[1]).length,p=n/N,m=S.log.filter(l=>!l[1]),k=gifts();
draw(`<div class="wrap res"><div class="card rs"><div class="cm">${cam(p<.5?'idle':'happy')}</div><div><p class="big">${n} / ${N}</p><h1 ${A}>${g(p==1?'الدرجة النهائية! فصيح بيرقص دلوقتي، والأحسن ماتشوفيهوش.':p>=.8?'برافو عليك! فصيح فخور جدًا.':p>=.5?'شغل حلو! جولة كمان وهتبقي خبيرة.':'بداية جدعة! اقري القاعدة وجرّبي تاني.')}</h1>${k>S.had?`<p class="new">${tr('هدية جديدة لفصيح','New gift for the camel')}: ${G[k-1][0]}!</p>`:''}
<div class="acts">${S.mode=='f'&&!bad().length?'':`<button class="btn hot" data-go="${S.mode}" data-id="${S.tid||''}">${I.fix}${tr('جولة كمان','Another round')}</button>`}<a class="btn" href="#">${tr('كل الدروس','All lessons')}</a></div></div></div>
${m.length?`<section class="s"><h2>${tr('تعالوا نتعلم من دي','Learn from these')}</h2><div class="miss">${m.map(l=>{const q=Q[l[0]];return `<div class="card"><b ${qd}>${esc(full(q))}</b><p>${tr('إجابتك','Your answer')}: <s><bdi>${esc(l[2])}</bdi></s></p><p ${A}>${ar(q.t.R[q.r][1])}</p></div>`}).join('')}</div></section>`:''}</div>`,tr('النتيجة','Result')+' | فصيح');if(!S.seen){S.seen=1;keep();fx.win()}}

// ---------- events and routes (#lesson, #quiz, #result), so the phone's Back button works ----------
$('app').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.go){fx.pop();begin(b.dataset.go,b.dataset.id)}else if(b.dataset.v!=null)answer(b.dataset.v,b);
 else if(b.id=='hint'){if(!tries)mood('idle','وشوشتك بالتلميح… ماتقوليش لحد!');tip();fx.pop()}
 else if(b.id=='read')speak(done?full(cur):cur.s.replace('_',X.lang=='en'?'... blank ...':'...'));else if(b.id=='nx')next()};
$('app').onsubmit=e=>{e.preventDefault();answer($('ans').value)};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.target.tagName=='INPUT'||location.hash!='#quiz')return;const b=document.querySelectorAll('.opts button')[e.key-1];if(b&&!b.disabled)b.click()});
window.route=stay=>{const h=location.hash.slice(1),t=L(h);if(voice)speechSynthesis.cancel();
 if(t)lesson(t);else if(h=='quiz'&&S&&S.i<S.ids.length)show();else if(h=='result'&&S&&S.i>=S.ids.length)result();else home();
 if(stay!==true){scrollTo(0,0);if(stay)$('app').focus({preventScroll:true})}};
addEventListener('hashchange',()=>route(1));route()}
}
