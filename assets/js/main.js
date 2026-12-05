(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let lang=get('lang');if(!T[lang])lang='kk';let idx=0;
const reduceMQ=matchMedia('(prefers-reduced-motion: reduce)');
function renderName(name){const h=$('#heroName');h.setAttribute('aria-label',name);let n=0;
 h.replaceChildren(...name.split(' ').flatMap((w,j)=>{const word=document.createElement('b');word.append(...[...w].map(c=>{const s=document.createElement('span');s.textContent=c;s.setAttribute('aria-hidden','true');s.style.animationDelay=(n++*60)+'ms';return s}));return j?[' ',word]:[word]}))}
function applyLang(l){lang=l;set('lang',l);document.documentElement.lang=l;
 $$('[data-i18n]').forEach(e=>e.textContent=T[l][e.dataset.i18n]);
 $$('[data-i18n-alt]').forEach(e=>e.setAttribute('aria-label',T[l][e.dataset.i18nAlt]));
 $$('img[data-alt]').forEach(im=>im.alt=T[l][im.dataset.alt]);
 document.title=T[l].name;const md=document.querySelector('meta[name=description]');if(md)md.content=T[l].meta_desc;renderName(T[l].name);
 $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
 $('#ok').textContent='';['eName','eEmail','eMsg'].forEach(i=>$('#'+i).textContent='');slide(idx)}
// Суреттің кеңейтімі әртүрлі болуы мүмкін; хостинг бас/кіші әріпті ажыратады
const EXT=['jpg','JPG','png','PNG','jpeg','JPEG','webp','WEBP'],found={};
function findImg(name){return found[name]||(found[name]=new Promise(res=>{let i=0;const next=()=>{if(i>=EXT.length)return res(null);const src='assets/img/'+name+'.'+EXT[i++],im=new Image();im.onload=()=>res(src);im.onerror=next;im.src=src};next()}))}
const SLIDES=[[['ships'],'⚓'],[['whales'],'🐋'],[['space'],'🚀'],[['japanese'],'🎷'],[['games','reading'],'♞'],[['guitar','badminton','archery','hiking'],'🎸']],N=SLIDES.length;
function makeImg(src,key){const im=document.createElement('img');im.src=src;im.dataset.alt=key;im.alt=T[lang][key];return im}
const calm=()=>document.body.classList.contains('reduce')||reduceMQ.matches;
let ticket=0,running=[];
function stopAnim(){running.forEach(a=>a.cancel());running=[]}
// dir: 1 = келесі, -1 = алдыңғы, 0 = анимациясыз (тіл ауыстыру, алғашқы көрсету)
function slide(i,dir=0){idx=(i+N)%N;const cur=idx,mine=++ticket,[names,icon]=SLIDES[cur];
 Promise.all(names.map(findImg)).then(list=>{if(mine!==ticket)return;stopAnim();
  const box=$('#photos');box.dataset.count=list.filter(Boolean).length;
  box.replaceChildren(...list.map((src,j)=>src&&makeImg(src,'img_'+names[j])).filter(Boolean));
  $('#slideTitle').textContent=T[lang]['i'+(cur+1)];$('#slideDesc').textContent=T[lang]['d'+(cur+1)];$('#dots').textContent=(cur+1)+' / '+N;
  $('#fx').replaceChildren(...[0,1].map(()=>{const s=document.createElement('span');s.textContent=icon;return s}));
  if(!dir||calm())return;
  running=[box,$('#slideTitle'),$('#slideDesc')].map((el,k)=>el.animate([{opacity:0,transform:`translateX(${dir*28}px)`},{opacity:1,transform:'translateX(0)'}],{duration:380,delay:k*45,easing:'cubic-bezier(0.22, 1, 0.36, 1)',fill:'backwards'}))})}
let portraitSrc=null;
function loadPortrait(){findImg('profile').then(s=>s||findImg('portrait')).then(src=>{if(!src)return;portraitSrc=src;$('#portrait').replaceChildren(makeImg(src,'alt_photo'))})}
$$('.lang button').forEach(b=>b.onclick=()=>applyLang(b.dataset.lang));
$('#prev').onclick=()=>slide(idx-1,-1);$('#next').onclick=()=>slide(idx+1,1);
let sx=0;$('#slides').addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
$('#slides').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50){const s=d<0?1:-1;slide(idx+s,s)}});
document.addEventListener('keydown',e=>{if(e.target.closest('#interests')){if(e.key==='ArrowRight')slide(idx+1,1);if(e.key==='ArrowLeft')slide(idx-1,-1)}});
$$('.track').forEach(t=>{[...t.children].forEach(c=>{const n=c.cloneNode(true);n.setAttribute('aria-hidden','true');n.tabIndex=-1;t.appendChild(n)})});
$('#pauseBtn').onclick=e=>{const p=document.body.classList.toggle('paused');e.currentTarget.setAttribute('aria-pressed',p)};
function setReduce(on){document.body.classList.toggle('reduce',on);if(on)stopAnim();$('#motionBtn').setAttribute('aria-pressed',on);set('reduce',on?'1':'0')}
const saved=get('reduce');setReduce(saved===null?reduceMQ.matches:saved==='1');$('#motionBtn').onclick=()=>setReduce(!document.body.classList.contains('reduce'));
$('#burger').onclick=()=>{const o=$('#menu').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.35});
$$('#eduBox,.reveal').forEach(e=>io.observe(e));
const star=$('#star');
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)star.style.top=(e.target.offsetTop+8)+'px'}),{threshold:.6});$$('#road li').forEach(l=>io2.observe(l));star.style.top='8px';
$('#form').onsubmit=e=>{e.preventDefault();const n=$('#fName').value.trim(),m=$('#fEmail').value.trim(),g=$('#fMsg').value.trim();
 const bad=[[!n,'eName','e_name'],[!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m),'eEmail','e_mail'],[g.length<5,'eMsg','e_msg']];let ok=true;
 bad.forEach(([f,id,k])=>{$('#'+id).textContent=f?T[lang][k]:'';if(f)ok=false});
 $('#ok').textContent=ok?T[lang].e_ok:'';if(ok)$('#form').reset()};
const pl=$('#preloader');let seen=false;try{seen=sessionStorage.getItem('pl')}catch(e){}
// Прелоадер: ақ сызықтар экран шетінен ортаға қарай пайызбен бірге өседі (тек transform/opacity)
function makeStreaks(){const box=document.createElement('div');box.className='streaks';box.setAttribute('aria-hidden','true');const n=72;
 for(let i=0;i<n;i++){const s=document.createElement('i'),a=i*360/n+(i%2?1.2:-1.2),d=[0,.22,.1,.3,.16,.06][i%6];
  s.style.cssText=`--a:${a.toFixed(1)}deg;--d:${d};--h:${i%4===0?2:1}px;--o:${i%3?0.55:0.95};${i%9===0?'--c:#9cc9ff;':''}`;box.appendChild(s)}
 pl.prepend(box)}
function hide(ms=700){pl.classList.add('done');try{sessionStorage.setItem('pl','1')}catch(e){}setTimeout(()=>pl.remove(),ms)}
applyLang(lang);loadPortrait();
// Бөлім фондары: assets/img/bg-hero.* , bg-about.* т.б. қойсаң, --bg-… айнымалысы автоматты қосылады
const BG={hero:[['bg-hero','hero-bg'],'.hero'],about:[['bg-about','bg-education'],'#bandAbout'],interests:[['bg-interests'],'#interests'],projects:[['bg-projects'],'#projects'],vision:[['bg-vision'],'#vision'],contact:[['bg-contact'],'#contact']};
Object.entries(BG).forEach(([k,[names,sel]])=>names.reduce((p,n)=>p.then(s=>s||findImg(n)),Promise.resolve(null)).then(src=>{if(!src)return;
 document.documentElement.style.setProperty('--bg-'+k,`url("${new URL(src,document.baseURI).href}")`);$(sel).classList.add('has-photo')}));
// Слайд суреттерін алдын ала жүктеу
SLIDES.forEach(([n])=>n.forEach(findImg));
// Эмоджилер тек көрініп тұрған бөлімде қозғалады
const decoIO=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)));$$('.deco').forEach(d=>decoIO.observe(d));
if(seen||calm())pl.remove();else{makeStreaks();let p=0,over=false;
 const set=v=>{$('#plNum').textContent=v;pl.style.setProperty('--p',v/100)};set(0);
 const finish=()=>{if(over)return;over=true;pl.classList.add('meet');setTimeout(hide,260)};
 const t=setInterval(()=>{p=Math.min(100,p+3);set(p);if(p>=100){clearInterval(t);finish()}},40);
 $('#plSkip').onclick=()=>{clearInterval(t);over=true;pl.classList.add('instant');hide(160)}}
})();
(()=>{const b=document.body,road=document.querySelector('#road');let t=0;
const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.6});
document.querySelectorAll('.sec h2').forEach(h=>{h.classList.add('reveal');o.observe(h)});
const o2=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{threshold:.7});
road.querySelectorAll('li').forEach(l=>o2.observe(l));
function upd(){t=0;if(b.classList.contains('reduce')){road.style.setProperty('--prog',1);return}
b.style.setProperty('--py',scrollY);const r=road.getBoundingClientRect();road.style.setProperty('--prog',Math.min(1,Math.max(0,(innerHeight*.65-r.top)/r.height)))}
addEventListener('scroll',()=>{if(!t)t=requestAnimationFrame(upd)},{passive:true});upd();
})();
