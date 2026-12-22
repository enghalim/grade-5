// Shared engine: draws the home page (no SUBJECT) or a subject page (SUBJECT comes from its data.js).
{
const X=typeof SUBJECT=='undefined'?null:SUBJECT,ROOT=X?'../':'./',$=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k,d){try{return localStorage.getItem(k)??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const json=(s,d)=>{try{return JSON.parse(s)||d}catch(e){return d}};
let sex=store.get('g5-sex','f'),snd=store.get('g5-snd','1')!='0';

// All text is written to a girl. g() turns it into the masculine for a boy.
const MW={راجعي:'راجع',اضحكي:'اضحك',العبي:'العب',اختاري:'اختار',اكتبي:'اكتب',اسمعي:'اسمع',اقري:'اقرا',جمّعي:'جمّع',كمّلي:'كمّل',شوفي:'شوف',خلّصتي:'خلّصت',سيبي:'سيب',ابدأي:'ابدأ',صلّحي:'صلّح',اتأكدي:'اتأكد',جرّبي:'جرّب',ارجعي:'ارجع',اركبي:'اركب',اسألي:'اسأل',انطقي:'انطق',دوّري:'دوّر',بصّي:'بصّ',فكّري:'فكّر',افتكري:'افتكر',افتحي:'افتح',تسمحي:'تسمح',ركّزي:'ركّز',خدي:'خد',خلّي:'خلّي',اسقيها:'اسقيها',شايفة:'شايف',نايمة:'نايم',شفتي:'شفت',تقدري:'تقدر',تعدّيها:'تعدّها',ماتنسيش:'ماتنساش',ماتقوليش:'ماتقولش',ماتشوفيهوش:'ماتشوفهوش',ماتستعجليش:'ماتستعجلش',إنتي:'إنت',بتنقلي:'بتنقل',بتلعبي:'بتلعب',هتبقي:'هتبقى',خبيرة:'خبير',بطلة:'بطل',شاطرة:'شاطر',عصفورة:'عصفور',وصلتي:'وصلت',تخلّصي:'تخلّص',خلّصي:'خلّص',صلّحيها:'صلّحها',صلّحي:'صلّح',دوسي:'دوس',تشوفي:'تشوف',تعرفي:'تعرف',لبّسي:'لبّس',سجّلي:'سجّل',لقيتيها:'لقيتها'};
const him=w=>MW[w]||(/^[وف]/.test(w)&&MW[w.slice(1)]?w[0]+MW[w.slice(1)]:w),g=s=>sex=='m'?s.replace(/[\p{L}\p{M}]+/gu,him):s;
// Arabic text for the page: right to left, with every English piece kept whole and in its own order
const ar=s=>esc(g(s)).replace(/&#39;/g,"'").replace(/[A-Za-z0-9½](?:[A-Za-z0-9½’'.,\/+=→\- ]*[A-Za-z0-9½%])?/g,m=>`<bdi dir="ltr"${m.length<24?' class="nb"':''}>${m}</bdi>`);
// Pages with <html lang="en" dir="ltr"> get English headings and buttons; Arabic hints stay right to left inside them.
const EN=document.documentElement.lang=='en',tr=(a,e)=>EN?e:g(a),A='dir="rtl" lang="ar-EG"';
// Egyptian counting: 3 دروس, 15 درس
const count=(n,[one,two,few,many,hund])=>{const r=n%100;return n==1?one:n==2?two:n+' '+(r>2&&r<11?few:r>10?many:hund)};
const LES=['درس واحد','درسين','دروس','درس','درس'],QUE=['سؤال واحد','سؤالين','أسئلة','سؤال','سؤال'];

const ic=(p,x='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${p}</svg>`;
const I={on:ic('<path d="M4 9v6h4l5 4V5L8 9Z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'),off:ic('<path d="M4 9v6h4l5 4V5L8 9Z"/><path d="M17 9.5l5 5M22 9.5l-5 5"/>'),next:ic('<path d="M14 6l-6 6 6 6"/>','class="flip"'),prev:ic('<path d="M10 6l6 6-6 6"/>','class="flip"'),x:ic('<path d="M6 6l12 12M18 6L6 18"/>'),bulb:ic('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.2.9 2.1h5.2c0-.9.3-1.6.9-2.1A6 6 0 0 0 12 3Z"/>'),exam:ic('<path d="M6 3h9l4 4v14H6Z"/><path d="M9.5 13l2 2 4-4.5"/>'),fix:ic('<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4.5h4.5"/>'),play:ic('<path d="M16 5l-10 7 10 7Z" fill="currentColor"/>','class="flip"'),check:ic('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),map:ic('<path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.300"/>'),shirt:ic('<path d="M8 4l-5 3 2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0Z"/>'),lock:ic('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),mic:ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4"/>'),stop:ic('<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>'),del:ic('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'),star:ic('<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.500 9.700l5.9-.8Z"/>')};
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
function hub(){draw(`<div class="hero">${scene}<div class="wrap"><div class="tx"><h1>${g('راجعي دروسك واضحكي مع فصيح')}</h1><p>${g('ألعاب مراجعة قصيرة لخامسة ابتدائي. اختاري مادة، وفصيح هيساعدك بتلميحات وشرح بالمصري.')}</p><a class="btn hot" href="${SUBJECTS[0].id}/">${I.play}${g('يلا العبي')}</a></div><div class="cm">${camelFull('happy',Object.values(json(store.get('g5-'+SUBJECTS[0].id+'-wear'),{}).on||{}))}</div></div></div>
<div class="wrap"><section class="s"><h2>المواد</h2><div class="subs">${SUBJECTS.map(s=>{const n=solved(s.id);return `<a class="card sub" href="${s.id}/"><div class="hd"><span class="badge" style="--c:${s.color}">${s.badge}</span><div><h3>${s.name}</h3><p>${s.topic}</p></div></div><p>${count(s.lessons,LES)}، ${count(s.questions,QUE)}، وامتحان مختلط</p><div><div class="meter"><i style="width:${n/s.questions*100}%"></i></div><span class="num">${n} / ${s.questions}</span></div></a>`}).join('')}
<div class="card sub soon"><div class="hd"><span class="badge">+</span><div><h3>مواد جديدة</h3><p>جاية في السكة، فصيح بيذاكرها دلوقتي!</p></div></div></div></div></section>
<section class="s"><h2>${g('بتلعبي إزاي؟')}</h2><div class="steps"><div>${I.bulb}<span><h3>${g('اقري القاعدة')}</h3><p>كل درس بيبدأ بكارت صغير وحيلة تفكّرك.</p></span></div><div>${I.play}<span><h3>${g('العبي جولة')}</h3><p>عشر أسئلة في كل جولة، ومعاهم تلميح وشرح.</p></span></div><div>${I.star}<span><h3>${g('جمّعي الهدايا')}</h3><p>كل إجابة صح بتقرّب فصيح من نضارته وتاجه.</p></span></div></div></section></div>`,'مراجعة خامسة ابتدائي مع فصيح')}

if(!X){window.route=hub;hub()}else{
// ---------- subject data ----------
const KEY='g5-'+X.id,Q={};
for(const t of X.lessons){t.q=[];for(const k of['m','w'])(t[k]||'').split('\n').filter(Boolean).forEach((l,i)=>{const[s,a,b,r]=l.split('|'),id=t.id+k+i;Q[id]=k=='m'?{id,t,s,k,a:[a],o:[a,...b.split(';')],r}:{id,t,s,k,br:a,a:b.split(';'),r};t.q.push(id)});
 (t.x||'').split('\n').filter(Boolean).forEach((l,i)=>{const[s,a,b,r]=l.split('|'),id=t.id+'b'+i;Q[id]={id,t,s,k:'b',a:[a],o:[a,...b.split(';')],r}})}
const all=Object.keys(Q).filter(i=>Q[i].k!='b'),bugs=Object.keys(Q).filter(i=>Q[i].k=='b'),L=id=>X.lessons.find(t=>t.id==id),qd=`class="q" dir="${X.dir}" lang="${X.lang}"`;
let P=json(store.get(KEY),{}),B=json(store.get(KEY+'-bugs'),{}),S=null,cur,tries,done;
try{S=json(sessionStorage.getItem(KEY),null)}catch(e){}if(S&&!(S.ids||[]).every(i=>Q[i]))S=null;
const save=()=>{store.set(KEY,JSON.stringify(P));store.set(KEY+'-bugs',JSON.stringify(B));keep()},keep=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const right=ids=>ids.filter(i=>P[i]===1).length,won=()=>right(all),bad=()=>all.filter(i=>P[i]===0);
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},one=a=>a[Math.random()*a.length|0];
// gifts are spread over the subject: early ones come quickly
const G=ITEMS.map(([id,a,e,slot,p])=>[tr(a,e),Math.max(1,Math.round(p*all.length)),id,slot]);
const gifts=(n=won())=>G.filter(x=>n>=x[1]).length;
// what he wears: one item per slot; a newly won item goes on by itself
let W=json(store.get(KEY+'-wear'),{});W.on=W.on||{};W.seen=W.seen||[];
const keepW=()=>store.set(KEY+'-wear',JSON.stringify(W)),wear=()=>{let c=0;for(const x of G.slice(0,gifts()))if(!W.seen.includes(x[2])){W.seen.push(x[2]);W.on[x[3]]=x[2];c=1}if(c)keepW();return Object.values(W.on)};
const cam=m=>camel(m,wear()),big=(m,at)=>camelFull(m,wear(),at);
const stop=t=>STOPS[X.lessons.indexOf(t)%STOPS.length],place=t=>tr(stop(t)[0],stop(t)[1]),whole=t=>right(t.q)==t.q.length;
const col=t=>['#0b6b63','#1f5a96','#7a2a5e','#a3420f','#4b3fa3','#2c6a2a'][X.lessons.indexOf(t)%6];
const tag=t=>`<span class="badge" style="--c:${col(t)};--k:${t.badge.length>4?.68:t.badge.length>3?.8:1}">${t.badge}</span>`,name=t=>`<bdi lang="${X.lang}" dir="${X.dir}">${t.t.replace(/ \//g,'\u00a0/')}</bdi>`;

const okL=['يا سلام! ده حتى السنام بتاعي بيسقّف لك!','إجابة أحلى من طبق كشري بالدقة!','كنت هقول نفس الإجابة… غالبًا يعني!','وقّفت مضغ من كتر الإعجاب!','صح! هقول لكل جمال الصحرا!','بطلة! خدي بُق ميّه من السنام… بهزّر!','الله عليك! أسرع من جمل متأخر على المدرسة!'],
noL=['هممم… مضغت الإجابة دي وطعمها ماعجبنيش.','أوبس! أنا كمان غلطت فيها مرتين… أو عشرين.','ولا يهمك! الجمل بيقع ويقوم.','قرّبنا! الإجابة دي عطشانة، اسقيها بالتلميح.'],
stL=['يلا، ورّيني الشطارة!','ركّزي إنتي… وأنا هركّز في الأكل.','أنا عارف الإجابة، بس مش هقول!','سؤال لطيف زي رموشي الطويلة.','براحتك خالص، الجمال مابتستعجلش.'];

const bugL=['أنا اللي كاتب الجملة دي بنفسي، تمام كده؟','الجملة دي صح مية في المية… يمكن!','المدرّسة هتنبهر بالجملة دي!','كتبتها وأنا نايم، بس أكيد صح!'],bugNo=['لأ، الكلمة دي صح! دي أكتر كلمة أنا فاهمها.','سيبي دي في حالها، دي صح!','بصّي كويس، الغلطة في حتة تانية!'],bugOk=['آآآه! دلوقتي فهمت. شكرًا!','يا نهار! كنت بكتبها غلط من زمان!','إنتي أشطر من المدرّسة بتاعتي!'];

// ---------- your own voice: recordings stay in this browser ----------
const DB=()=>new Promise((ok,no)=>{const q=indexedDB.open('faseeh',1);q.onupgradeneeded=()=>q.result.createObjectStore('voice');q.onsuccess=()=>ok(q.result);q.onerror=no});
const db=async(mode,f)=>{const d=await DB();return new Promise((ok,no)=>{const q=f(d.transaction('voice',mode).objectStore('voice'));q.onsuccess=()=>ok(q.result);q.onerror=no})};
const REC={},LINES=()=>[...okL,...noL,...stL,...bugL];if(window.indexedDB)db('readonly',o=>o.getAllKeys()).then(async k=>{for(const i of k)REC[i]=await db('readonly',o=>o.get(i));if(location.hash=='#faseeh')route(true)}).catch(()=>{});
let au;const play=t=>new Promise(ok=>{if(!snd||!REC[t])return setTimeout(ok,800);if(au)au.pause();const u=URL.createObjectURL(REC[t]);au=new Audio(u);const end=()=>{URL.revokeObjectURL(u);ok()};au.onended=au.onerror=end;au.play().catch(end)});

// ---------- he falls asleep after a minute alone ----------
let last0=Date.now(),nap=null;const wake=()=>{last0=Date.now();if(!nap)return;const n=nap;nap=null;if(!n.e.isConnected)return;n.e.innerHTML=n.h;if(n.b)n.b.innerHTML=ar('إيه! مين صحّاني؟ أنا كنت بفكّر… مش نايم!')};
for(const e of['pointerdown','keydown','scroll'])addEventListener(e,wake,{passive:true,capture:true});
setInterval(()=>{const e=$('cm');if(nap||!e||document.hidden||Date.now()-last0<60000)return;const b=$('bub');nap={e,b,h:e.innerHTML};e.innerHTML=e.dataset.full?big('sleep'):cam('sleep');if(b)b.innerHTML=ar('خخخخ… صحّيني لما تخلّصي!')},5000);

// ---------- subject page ----------
function home(){const n=won(),k=gifts(),nx=G[k],last=L(store.get(KEY+'-last','')),open=t=>t&&right(t.q)<t.q.length,to=open(last)?last:X.lessons.find(open)||X.lessons[0],b=bad().length;
draw(`<div class="hero">${scene}<div class="wrap"><div class="tx"><h1>${X.title}${EN?'':':'} ${X.topic}</h1><p ${A}>${ar(X.intro)}</p><a class="btn hot" href="#${to.id}">${I.play}<span>${n?tr('كمّلي','Continue'):tr('ابدأي','Start')}: <bdi>${to.t}</bdi></span></a>
<div class="gift">${nx?`<div><span>${tr('الهدية الجاية','Next gift')}: ${nx[0]}</span><span class="num">${n} / ${nx[1]}</span></div><div class="meter"><i style="width:${n/nx[1]*100}%"></i></div>`:`<p ${A}>خلّصنا كل الأسئلة! فصيح بقى ملك المادة بفضلك.</p>`}</div></div><button class="cm poke" id="cm" data-full="1" data-poke="1" aria-label="${tr('فصيح','Faseeh')}">${big(n?'happy':'idle')}</button></div></div>
<div class="wrap"><div class="tools"><button class="card tool" data-go="x">${I.exam}<span><strong>${tr('امتحان مختلط','Mixed exam')}</strong>${tr(count(Math.min(20,all.length),QUE)+' من كل الدروس، من غير تلميحات',Math.min(20,all.length)+' questions from all lessons, no hints')}</span></button><button class="card tool" data-go="f" ${b?'':'disabled'}>${I.fix}<span><strong>${tr('صلّحي غلطاتك','Fix my mistakes')}</strong>${b?tr(count(b,QUE)+' مستنيينك',b+(b==1?' question':' questions')+' to try again'):tr('مافيش غلطات دلوقتي','No mistakes right now')}</span></button>
${bugs.length?`<button class="card tool bt" data-go="b">${bird()}<span><strong>${tr('صلّحي للخبطة','Fix Lakhbata')}</strong>${tr('هدهد بيغلط في كل جملة','A bird who gets every sentence wrong')}</span></button>`:''}
<a class="card tool" href="#map">${I.map}<span><strong>${tr('رحلة فصيح','Journey map')}</strong>${tr('فصيح دلوقتي في '+place(to),'Faseeh is in '+place(to))}</span></a>
<a class="card tool" href="#faseeh">${I.shirt}<span><strong>${tr('دولاب فصيح','Wardrobe')}</strong>${tr('لبّسي فصيح على مزاجك',k+' of '+G.length+' items won')}</span></a></div>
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
 else if(mode=='b'){const l=bugs.filter(i=>B[i]!==1);ids=mix(l.length?l:bugs).slice(0,8)}
 else{const a=mix(X.lessons).map(t=>mix(t.q)),n=Math.min(20,all.length);ids=[];for(let r=0;ids.length<n;r++)for(const x of a)if(ids.length<n&&x[r])ids.push(x[r]);ids=mix(ids)}
 if(!ids.length)return location.hash='';
 S={mode,tid,ids,i:0,log:[],had:gifts(),whole:mode=='t'&&whole(L(tid))};keep();if(location.hash=='#quiz')show();else location.hash='quiz'}
const full=(q,a)=>{a=a||q.a[0];if(q.k=='b')return q.s.replace(/\[.+?\]/,()=>a);if(!q.s.includes('_'))return q.s+' '+a;if(q.s[0]=='_')a=a[0].toUpperCase()+a.slice(1);return q.s.replace('_',()=>a)};
const optB=q=>`<div class="opts" dir="${X.dir}">${mix(q.o).map((o,i)=>`<button data-v="${esc(o)}"><kbd aria-hidden="true">${i+1}</kbd><span lang="${X.lang}">${esc(o)}</span></button>`).join('')}</div>`;
const words=s=>s.match(/\[[^\]]+\]\S*|\S+/g).map(w=>{const m=w.match(/^\[(.+)\](.*)$/);return m?`<button class="wd" data-w="1">${esc(m[1])}</button>${esc(m[2])}`:w.replace(/^("?)(.+?)([.,?!"]*)$/,(_,a,b,c)=>esc(a)+`<button class="wd" data-w="">${esc(b)}</button>`+esc(c))}).join(' ');
function show(){cur=Q[S.ids[S.i]];tries=0;done=false;const q=cur,bg=q.k=='b',ex=S.mode=='x',N=S.ids.length;
draw(`<div class="wrap qz"><div class="qt"><a class="icon" href="#${S.mode=='t'?S.tid:''}" aria-label="${tr("خروج","Exit")}">${I.x}</a><div class="dots" aria-hidden="true">${S.ids.map((_,i)=>`<i class="${i<S.i?ex?'x':S.log[i][1]?'g':'r':i==S.i?'n':''}"></i>`).join('')}</div><span class="num" aria-label="${tr("السؤال "+(S.i+1)+" من "+N,"Question "+(S.i+1)+" of "+N)}">${S.i+1} / ${N}</span>${sndB()}</div>
<div class="qb"><div class="card qc"><h1 class="chip">${ex?tr('امتحان مختلط','Mixed exam'):EN?name(q.t):q.t.ar}</h1>${bg?`<div class="says">${bird()}<p class="bub" id="bb" ${A}>${ar(one(bugL))}</p></div>`:''}<p class="ask" id="ask">${bg?tr('دوسي على الكلمة الغلط','Tap the wrong word'):g(X.ask[q.k])}</p><p class="sen q" dir="${X.dir}" lang="${X.lang}">${bg?words(q.s):esc(q.s).replace('_','<u>&nbsp;</u>')}</p>
${bg?'<div id="fix"></div>':q.k=='m'?optB(q):`<form class="fm" dir="${X.dir}" autocomplete="off"><input id="ans" lang="${X.lang}" aria-label="${tr('اكتبي الإجابة','Write your answer')}" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button class="btn hot">${tr('اتأكدي','Check')}</button></form>`}
<div id="fb" aria-live="polite"></div><div class="acts">${ex?'':`<button class="btn" id="hint">${I.bulb}${tr('تلميح','Hint')}</button>`}${voice?`<button class="btn" id="read">${I.on}${tr('اسمعي','Listen')}</button>`:''}<button class="btn hot" id="nx" hidden></button></div></div>
<div class="pal"><div class="cm" id="cm"></div><p class="bub" id="bub" ${A}></p></div></div></div>`,tr('سؤال','Question')+' '+(S.i+1)+' | فصيح',true);
 if(q.br){const u=$('app').querySelector('.sen u');const e=document.createElement('em');e.textContent=' ('+q.br+')';u?u.after(e):$('app').querySelector('.sen').append(e)}
 mood('idle',ex?'امتحان! أنا هسكت خالص… أو هحاول يعني.':one(stL));if(q.k=='w'&&matchMedia('(hover:hover)').matches)$('ans').focus({preventScroll:true})}
function mood(m,txt,c=''){nap=null;const e=$('cm');e.innerHTML=cam(m);e.className='cm';void e.offsetWidth;e.className='cm '+c;$('bub').innerHTML=ar(txt)}
function fb(c,h,t){$('fb').innerHTML=`<div class="fb ${c}" ${A}><strong>${h}</strong><p>${ar(t)}</p></div>`}
// same answer in different typing: capitals, curly quotes, short forms, Arabic digits and vowel marks
const norm=s=>s.toLowerCase().replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/٫/g,'.').replace(/[\u064b-\u0652ـ]/g,'').replace(/[أإآ]/g,'ا').replace(/[’‘`´]/g,"'").replace(/n't\b/g,' not').replace(/[.?!,،؟](?!\d)/g,'').replace(/\s+/g,' ').trim();
function tip(){const q=cur;let h=q.t.R[q.r][0];if(q.k=='w'&&tries>1)h+=' أول حرف '+q.a[0][0]+' وعدد الحروف '+q.a[0].replace(/[^\p{L}\p{N}]/gu,'').length+'.';fb(tries?'r':'',tries?'مش دي. تلميح:':'تلميح:',h)}
function answer(v,btn){if(done||!v.trim())return;const q=cur,hit=q.a.find(a=>norm(a)==norm(v)),app=$('app');
 if(!tries){(q.k=='b'?B:P)[q.id]=hit!=null?1:0;S.log[S.i]=[q.id,hit!=null?1:0,v];save()}tries++;
 const lock=()=>app.querySelectorAll('.opts button,.fm *,.wd').forEach(b=>b.disabled=true);
 if(S.mode=='x'){done=true;fx.tick();if(btn)btn.classList.add('pick');lock();return setTimeout(()=>{if(cur==q&&location.hash=='#quiz')next()},350)}
 if(hit!=null||(q.k=='w'&&tries>2)){done=true;lock();const a=hit??q.a[0],u=app.querySelector('.sen u,.wd.bad');if(u){u.textContent=q.s[0]=='_'?a[0].toUpperCase()+a.slice(1):a;u.className='k'}if(btn)btn.classList.add('k');
  fb(hit!=null?'g':'r',hit!=null?'صح!':'الإجابة: <bdi class="nb">'+esc(a)+'</bdi>',q.t.R[q.r][1]);if($('hint'))$('hint').hidden=true;
  if(hit!=null){fx.ok();const l=one(okL);mood('happy',l,'jump');if($('bb'))$('bb').innerHTML=ar(one(bugOk));play(l).then(()=>{if(snd&&done&&cur==q&&location.hash=='#quiz')speak(full(q,a))})}else{fx.no();mood('sad','دي صعبة شوية، هنرجع لها سوا بعدين!','shake')}
  const d=app.querySelector('.dots .n');d.className=S.log[S.i][1]?'g':'r';const n=$('nx');n.hidden=false;n.innerHTML=(S.i+1<S.ids.length?tr('التالي','Next'):tr('النتيجة','See result'))+I.next;n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'});return}
 fx.no();if(btn){btn.disabled=true;btn.classList.add('no')}else $('ans').select();const l=one(noL);mood('sad',l,'shake');play(l);tip()}
// step one of a Lakhbata sentence: find the wrong word
function tap(b){const q=cur;if(done||$('fix').firstChild)return;if(b.dataset.w){b.classList.add('bad');fx.pop();$('fix').innerHTML=optB(q);$('ask').textContent=tr('لقيتيها! اختاري الكلمة الصح','You found it! Choose the correct word');$('fb').innerHTML='';return}
 if(!tries){B[q.id]=0;S.log[S.i]=[q.id,0,b.textContent];save()}tries++;b.disabled=true;fx.no();$('bb').innerHTML=ar(one(bugNo));mood('sad','بصّي تاني على الجملة كلها.','shake');tip()}
function next(){if(++S.i<S.ids.length){keep();return show()}keep();location.replace('#result')}

// ---------- result ----------
function result(){const N=S.ids.length,n=S.log.filter(l=>l[1]).length,p=n/N,m=S.log.filter(l=>!l[1]),k=gifts(),lt=S.mode=='t'&&L(S.tid),fin=lt&&whole(lt)&&!S.whole;
draw(`<div class="wrap res"><div class="card rs"><div class="cm${p>=.8?' dance':''}">${big(p<.5?'idle':'happy')}</div><div><p class="big">${n} / ${N}</p><h1 ${A}>${g(p==1?'الدرجة النهائية! فصيح بيرقص دلوقتي، والأحسن ماتشوفيهوش.':p>=.8?'برافو عليك! فصيح فخور جدًا.':p>=.5?'شغل حلو! جولة كمان وهتبقي خبيرة.':'بداية جدعة! اقري القاعدة وجرّبي تاني.')}</h1>${k>S.had?`<p class="new">${tr('هدية جديدة لفصيح','New gift for the camel')}: ${G[k-1][0]}!</p>`:''}${fin?`<p class="new">${tr('خلّصتي الدرس! فصيح كمّل رحلته من '+place(lt)+'.','Lesson complete! Faseeh moves on from '+place(lt)+'.')} <a href="#map">${tr('شوفي الخريطة','See the map')}</a></p>`:''}
<div class="acts">${S.mode=='f'&&!bad().length?'':`<button class="btn hot" data-go="${S.mode}" data-id="${S.tid||''}">${I.fix}${tr('جولة كمان','Another round')}</button>`}<a class="btn" href="#">${tr('كل الدروس','All lessons')}</a></div></div></div>
${m.length?`<section class="s"><h2>${tr('تعالوا نتعلم من دي','Learn from these')}</h2><div class="miss">${m.map(l=>{const q=Q[l[0]];return `<div class="card"><b ${qd}>${esc(full(q))}</b><p>${tr('إجابتك','Your answer')}: <s><bdi>${esc(l[2])}</bdi></s></p><p ${A}>${ar(q.t.R[q.r][1])}</p></div>`}).join('')}</div></section>`:''}</div>`,tr('النتيجة','Result')+' | فصيح');if(!S.seen){S.seen=1;keep();fx.win()}}

// ---------- journey map ----------
let sel;function map(){const T=X.lessons,here=Math.max(0,T.findIndex(t=>!whole(t))),all1=T.every(whole),n=Math.min(T.length,STOPS.length),at=i=>mapXY(STOPS[i][2],STOPS[i][3]),cur=all1?n-1:Math.min(here,n-1);if(sel==null||sel>=n)sel=cur;
const was=Math.min(+store.get(KEY+'-pos',cur),n-1),tf=i=>{const[x,y]=at(i);return `translate(${Math.min(x-42,630)}px,${y-86}px)`};
draw(`<div class="wrap"><a class="back" href="#">${I.prev}${tr('كل الدروس','All lessons')}</a><div class="mp"><div class="card mw"><svg viewBox="0 -62 720 702" role="group" aria-label="${tr('خريطة الرحلة','Journey map')}">${MAP}
<path d="${T.slice(0,n).map((_,i)=>(i?'L':'M')+at(i)).join('')}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/><path d="${T.slice(0,cur+1).map((_,i)=>(i?'L':'M')+at(i)).join('')}" fill="none" stroke="#cf1259" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>
${T.slice(0,n).map((t,i)=>{const[x,y]=at(i),d=whole(t),q=STOPS[i][5];return `<g class="pin${i==sel?' on':''}" role="button" tabindex="0" data-stop="${i}" aria-label="${i+1} ${tr(STOPS[i][0],STOPS[i][1])}"><circle cx="${x}" cy="${y}" r="24" fill="transparent"/><circle cx="${x}" cy="${y}" r="16" fill="${d?'#17743a':i==cur?'#cf1259':'#3d1c0a'}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+6}" text-anchor="middle" fill="#fff" font-size="17">${i+1}</text> <text class="lb" x="${x+q*23}" y="${y+6}" text-anchor="${q>0?'start':'end'}" direction="ltr">${tr(STOPS[i][0],STOPS[i][1])}</text></g>`}).join('')}
<g class="mv" style="transform:${tf(was)}">${big('happy','width="86" height="81"')}</g></svg></div><div class="mi" id="mi"></div></div></div>`,tr('رحلة فصيح','Journey map')+' | فصيح');info();
store.set(KEY+'-pos',cur);const v=$('app').querySelector('.mv');if(was!=cur){v.classList.add('walk');setTimeout(()=>{if(v.isConnected)v.style.transform=tf(cur)},400);setTimeout(()=>v.classList.remove('walk'),3600)}}
function info(){const t=X.lessons[sel],s=STOPS[sel],d=whole(t);$('mi').innerHTML=`<div class="card mc"><p class="chip">${tr('محطة','Stop')} ${sel+1} / ${Math.min(X.lessons.length,STOPS.length)}</p><h1>${tr(s[0],s[1])}</h1><p class="fact" ${A}>${d?ar(s[4]):ar('خلّصي الدرس ده عشان تعرفي سر المكان!')}</p><div class="ml">${tag(t)}<div><h2>${name(t)}</h2><span class="num">${right(t.q)} / ${t.q.length}</span></div></div><a class="btn hot" href="#${t.id}">${I.play}${tr('افتحي الدرس','Open lesson')}</a></div>`;
 $('app').querySelectorAll('.pin').forEach((p,i)=>p.classList.toggle('on',i==sel))}

// ---------- wardrobe and voice ----------
let rec;function closet(){const n=won(),on=wear(),can=window.MediaRecorder&&navigator.mediaDevices&&window.indexedDB;
draw(`<div class="wrap"><a class="back" href="#">${I.prev}${tr('كل الدروس','All lessons')}</a><div class="cl"><div class="card st"><p class="bub" id="bub" ${A}>${ar('دوسي عليّا وشوفي هعمل إيه!')}</p><button class="cm poke" id="cm" data-full="1" data-poke="1" aria-label="${tr('فصيح','Faseeh')}">${big('happy')}</button></div>
<div><h1>${tr('دولاب فصيح','Faseeh’s wardrobe')}</h1><div class="its">${G.map(([nm,need,id])=>{const ok=n>=need;return `<button class="card it" data-item="${id}" aria-pressed="${on.includes(id)}" ${ok?'':'disabled'}><span class="pv">${ok?'':I.lock}${camelFull('idle',[id],'class="mini" aria-hidden="true"')}</span><strong>${nm}</strong><span class="num">${ok?(on.includes(id)?tr('لابسها','Wearing'):tr('جاهزة','Won')):n+' / '+need}</span></button>`}).join('')}</div></div></div>
<details class="card vo"${rec?' open':''}><summary>${I.mic}<span><strong>${tr('صوت فصيح','Give Faseeh a voice')}</strong><small>${tr('سجّلي كلام فصيح بصوتك','Record his lines in your own voice')}</small></span></summary>${can?`<p ${A}>${ar('التسجيلات بتفضل على الجهاز ده بس، ومش بتتبعت لأي حد. بعد التسجيل، فصيح هيتكلم بصوتك وإنتي بتلعبي.')}</p><ul ${A}>${LINES().map((l,i)=>`<li><span>${ar(l)}</span><span class="vb">${rec&&rec.i==i?`<button class="icon hotb" data-rec="${i}" aria-label="${tr('وقف التسجيل','Stop')}">${I.stop}</button>`:`<button class="icon" data-rec="${i}" aria-label="${tr('تسجيل','Record')}">${I.mic}</button>`}${REC[l]?`<button class="icon" data-hear="${i}" aria-label="${tr('سماع','Play')}">${I.play}</button><button class="icon" data-del="${i}" aria-label="${tr('مسح','Delete')}">${I.del}</button>`:''}</span></li>`).join('')}</ul>`:`<p>${tr('المتصفح ده مابيسجّلش صوت.','This browser cannot record sound.')}</p>`}<p id="vm" role="status"></p></details></div>`,tr('دولاب فصيح','Wardrobe')+' | فصيح')}
const lists=()=>{const o=$('app').querySelector('.vo')?.open,y=scrollY;closet();$('app').querySelector('.vo').open=o;scrollTo(0,y)};
async function record(i){if(rec){const was=rec.i;rec.m.stop();if(was==i)return}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),m=new MediaRecorder(st),c=[],l=LINES()[i];rec={i,m};m.ondataavailable=e=>c.push(e.data);
 m.onstop=async()=>{st.getTracks().forEach(t=>t.stop());clearTimeout(end);if(rec&&rec.m==m)rec=null;REC[l]=new Blob(c,{type:m.mimeType});try{await db('readwrite',o=>o.put(REC[l],l))}catch(e){}if(location.hash=='#faseeh')lists()};
 m.start();const end=setTimeout(()=>m.state=='recording'&&m.stop(),10000);lists()}catch(e){rec=null;$('vm').textContent=tr('لازم تسمحي للمتصفح يستخدم الميكروفون.','Please allow the browser to use the microphone.')}}
function poke(b){const l=one([...stL,...okL]),e=$('cm');if($('bub'))$('bub').innerHTML=ar(l);e.classList.remove('dance');void e.offsetWidth;e.classList.add('dance');fx.pop();play(l);setTimeout(()=>e.classList.remove('dance'),2400)}

// ---------- events and routes (#lesson, #quiz, #result), so the phone's Back button works ----------
const pin=e=>{const p=e.target.closest('[data-stop]');if(p){sel=+p.dataset.stop;fx.pop();info();return 1}};
$('app').onkeydown=e=>{if((e.key=='Enter'||e.key==' ')&&pin(e))e.preventDefault()};
$('app').onclick=e=>{if(pin(e))return;const b=e.target.closest('button');if(!b)return;const D=b.dataset;
 if(D.poke)return poke(b);if(D.w!=null)return tap(b);if(D.rec)return record(+D.rec);if(D.hear){fx.tick();return play(LINES()[D.hear])}
 if(D.del){const l=LINES()[D.del];delete REC[l];db('readwrite',o=>o.delete(l)).catch(()=>{});return lists()}
 if(D.item){const x=G.find(y=>y[2]==D.item);W.on[x[3]]==x[2]?delete W.on[x[3]]:W.on[x[3]]=x[2];keepW();fx.pop();lists();$('app').querySelector(`[data-item=${D.item}]`).focus({preventScroll:true});return}
 if(b.dataset.go){fx.pop();begin(b.dataset.go,b.dataset.id)}else if(b.dataset.v!=null)answer(b.dataset.v,b);
 else if(b.id=='hint'){if(!tries)mood('idle','وشوشتك بالتلميح… ماتقوليش لحد!');tip();fx.pop()}
 else if(b.id=='read')speak(done?full(cur):cur.k=='b'?cur.s.replace(/[\[\]]/g,''):cur.s.replace('_',X.lang=='en'?'... blank ...':'...'));else if(b.id=='nx')next()};
$('app').onsubmit=e=>{e.preventDefault();answer($('ans').value)};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.target.tagName=='INPUT'||location.hash!='#quiz')return;const b=document.querySelectorAll('.opts button')[e.key-1];if(b&&!b.disabled)b.click()});
window.route=stay=>{const h=location.hash.slice(1),t=L(h);if(voice)speechSynthesis.cancel();
 if(rec&&h!='faseeh')rec.m.stop();if(au)au.pause();if(h!='map')sel=null;
 if(t)lesson(t);else if(h=='map')map();else if(h=='faseeh')closet();else if(h=='quiz'&&S&&S.i<S.ids.length)show();else if(h=='result'&&S&&S.i>=S.ids.length)result();else home();
 if(stay!==true){scrollTo(0,0);if(stay)$('app').focus({preventScroll:true})}};
addEventListener('hashchange',()=>route(1));route()}
}
