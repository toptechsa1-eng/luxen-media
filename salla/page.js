/* LXK page (#lxk): runs only where the #كم_رقمك page block exists */
!function(){function run(){if(!document.getElementById('lxk'))return;
LXR=document.getElementById('lxk');LXR.querySelectorAll('.trk').forEach(function(t){t.innerHTML+=t.innerHTML});
var LXR=document.getElementById('lxk')||document;window.LX_VIDEOS=[{"k": "c02", "n": "952", "name": "ريتاج المطيري"}, {"k": "c03", "n": "154", "name": "فاطمه عبدالله"}, {"k": "c04", "n": "365", "name": "في"}, {"k": "c05", "n": "656", "name": "مشاعل"}, {"k": "c06", "n": "651", "name": "ابرار محمد"}, {"k": "c07", "n": "522", "name": "فاطمه"}, {"k": "c08", "n": "981", "name": "ميرال"}, {"k": "c09", "n": "415", "name": "ام الريم"}, {"k": "c10", "n": "104", "name": "الهنوف"}, {"k": "c11", "n": "66", "name": "رولا"}, {"k": "c13", "n": "889", "name": "بشاير"}, {"k": "c14", "n": "600", "name": "فاطمه"}, {"k": "c15", "n": "828", "name": "عبير"}, {"k": "c17", "n": "807", "name": "Byari"}, {"k": "c19", "n": "535", "name": "مي"}, {"k": "athar", "n": "247", "name": "اثر"}, {"k": "hanay", "n": "285", "name": "هناي"}, {"k": "salwa", "n": "173", "name": "سلوى"}, {"k": "c25", "n": "253", "name": "نسرين"}, {"k": "c27", "n": "754", "name": "بتول"}, {"k": "raghad", "n": "698", "name": "رغد"}, {"k": "c31", "n": "927", "name": "ليان محمد"}, {"k": "c32", "n": "433", "name": "العنود"}, {"k": "c33", "n": "398", "name": "عايشه ناصر"}, {"k": "october", "n": "861", "name": "منال"}, {"k": "c35", "n": "198", "name": "ليان سلطان"}, {"k": "c37", "n": "45", "name": "اللولو عبدالوهاب"}, {"k": "c39", "n": "407", "name": "اميره"}, {"k": "c40", "n": "461", "name": "سجى"}, {"k": "c42", "n": "912", "name": "هنادي عبدالله"}, {"k": "c43", "n": "436", "name": "يارا"}, {"k": "c46", "n": "291", "name": "ريما عبدالعزيز"}, {"k": "c47", "n": "459", "name": "اسرار"}, {"k": "c48", "n": "185", "name": "جواهر"}, {"k": "riyadh", "n": "511", "name": "أسماء"}, {"k": "c28", "n": null, "name": "عفاف الغامدي"}, {"k": "tota", "n": null, "name": "جنى القحطاني"}];window.LX_REVIEWS=[{"img": "rv_new", "t": "أظافري صارت هاند موديل بسبب السيروم!", "who": "أفنان علي"}, {"img": "rv_hanan", "t": "واقسم بالله الزيت اسطوري ويطول الاظافر صدق", "who": "حنان السويلم · الرياض"}, {"img": "rv_hajar", "t": "في اقل من ١٠ ايام والله طولي اضافري بشكل!", "who": "هاجر · جدة"}, {"img": "rv_r", "t": "تقريبا لي اسبوع وخيالي المنتج اظافري صارت اقوى وفيها لمعه صحية", "who": "R · الخبر"}, {"img": "rv_shoug", "t": "شكراً لوكسين منجد المنتج يستاهل كل ريال", "who": "شوق · جدة"}];
var LXR=document.getElementById('lxk')||document;(function(){
const REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>LXR.querySelector(s);
/* rolling number */
const roll=$('#roll');if(roll){const D=[...roll.querySelectorAll('.st')],N=30;D.forEach(st=>{let h='';for(let k=0;k<N;k++)h+='<i>'+(k%10)+'</i>';st.innerHTML=h+'<i class="qm">؟</i>';});
const go=(st,i,dur)=>{st.style.transition=dur?`transform ${dur}ms cubic-bezier(.16,1,.3,1)`:'none';st.style.transform=`translateY(${-i*1.1}em)`;};
let on=false,tm=[];const cycle=()=>{tm.forEach(clearTimeout);tm=[];roll.classList.remove('done');D.forEach(st=>go(st,0,0));void roll.offsetWidth;
D.forEach((st,k)=>{const land=19+Math.floor(Math.random()*10);tm.push(setTimeout(()=>go(st,land,1400+k*280),30));tm.push(setTimeout(()=>go(st,N,520),2500+k*240));});
tm.push(setTimeout(()=>roll.classList.add('done'),3300));tm.push(setTimeout(()=>{if(on)cycle();},6800));};
if(matchMedia('(prefers-reduced-motion: reduce)').matches){D.forEach(st=>go(st,N,0));roll.classList.add('done');}
else new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!on){on=true;cycle();}else if(!v){on=false;}},{threshold:.5}).observe(roll);}

/* ---- colonnade: serum, cream, file, bag ---- */
(function(){const cols=[...LXR.querySelectorAll('.col')],heads=[...LXR.querySelectorAll('.head')];if(!cols.length)return;
 const CAN_HOVER=matchMedia('(hover: hover) and (pointer: fine)').matches;const n=cols.length;let active=null;
 const media=cols.map(c=>c.querySelector('.col__media'));
 function armReset(el){el.addEventListener('transitionend',e=>{if(e.propertyName!=='transform'||!el.classList.contains('-out'))return;el.style.transition='none';el.classList.remove('-out');void el.offsetWidth;el.style.transition='';});}
 function enter(el){if(el.classList.contains('-out')){el.style.transition='none';el.classList.remove('-out');void el.offsetWidth;el.style.transition='';}el.classList.add('-in');}
 function exit(el){el.classList.remove('-in');el.classList.add('-out');}
 media.forEach(armReset);heads.forEach(armReset);
 function set(i,focus){if(i===active)return;const p=active;active=i;
  if(p!==null){cols[p].classList.remove('-active');cols[p].setAttribute('aria-selected','false');exit(media[p]);exit(heads[p]);}
  cols[i].classList.add('-active');cols[i].setAttribute('aria-selected','true');enter(media[i]);enter(heads[i]);if(focus)cols[i].focus();}
 cols.forEach((c,i)=>{if(CAN_HOVER)c.addEventListener('pointerenter',()=>set(i));c.addEventListener('click',()=>set(i));c.addEventListener('focus',()=>set(i));
  c.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowDown'){set((i+1)%n,true);e.preventDefault();}else if(e.key==='ArrowRight'||e.key==='ArrowUp'){set((i-1+n)%n,true);e.preventDefault();}});});
 requestAnimationFrame(()=>requestAnimationFrame(()=>set(0)));
 /* gently walk through the four on phones until the visitor touches it */
 let touched=false;const box=$('.coln');box.addEventListener('pointerdown',()=>touched=true);
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting&&!CAN_HOVER&&!REDUCE&&!box.__t){box.__t=setInterval(()=>{if(touched){clearInterval(box.__t);return;}set((active+1)%n);},3200);}}),{threshold:.5});io.observe(box);
})();

/* ---- video coverflow ---- */
const V=window.LX_VIDEOS||[],N=V.length;
const vsec=$('.vsec'),stage=$('#stage'),deck=$('#deck'),halo=$('.halo'),count=$('#vcount');
const M=$('#vmodal'),F=M.querySelector('video'),cap=M.querySelector('p');
const GLOWS=['#C9A15B','#8E3B4F','#EED9A4','#5C1A2B'];
const GEO={gap:150,rotate:38,depth:150,drop:22,shrink:0.14,fade:0.26,dim:0.2,visible:3};
let scale=1;
function layout(){const f=Math.max(0.8,Math.min(1,innerWidth/1180));GEO.gap=innerWidth<600?118:150;vsec.style.setProperty('--cw',Math.round(220*f)+'px');vsec.style.setProperty('--chh',Math.round(390*f)+'px');vsec.style.setProperty('--persp',Math.max(1050,1680*f)+'px');scale=f;}
addEventListener('resize',()=>{layout();paint();});layout();
let moved=false;
const cards=V.map((v,i)=>{const el=document.createElement('button');el.type='button';el.className='vc';
 el.setAttribute('aria-label',v.name+(v.n?' رقمها '+v.n:'')+' — فيديو '+(i+1)+' من '+N);
 el.innerHTML=`<span class="in"><img src="https://toptechsa1-eng.github.io/luxen-media/v/${v.k}.jpg" alt="" loading="lazy" decoding="async" draggable="false"><span class="sc"></span><span class="nm">${v.name}</span><span class="ft"><span class="num">${v.n?'رقمها '+v.n:'كرتها معها'}</span><span class="gt">✓ عندها ضمان دبل</span></span><span class="pl">▶</span></span>`;
 el.addEventListener('click',()=>{if(moved)return;const a=((Math.round(pos)%N)+N)%N;if(a===i)openV(v);else go(i);});
 deck.appendChild(el);return el;});
let pos=0,target=0;const wrap=o=>{o=((o%N)+N)%N;return o>N/2?o-N:o;};
function paint(){const{gap,rotate,depth,drop,shrink,fade,dim,visible}=GEO;
 for(let i=0;i<N;i++){const o=wrap(i-pos),ao=Math.abs(o),el=cards[i];
  if(ao>visible+0.5){el.style.opacity='0';el.style.pointerEvents='none';el.style.visibility='hidden';continue;}
  el.style.visibility='visible';
  const sc=Math.max(0.4,1-ao*shrink);
  el.style.transform=`translateX(${-o*gap*scale}px) translateY(${ao*drop*scale}px) translateZ(${-ao*depth*scale}px) rotateY(${o*rotate}deg) scale(${sc})`;
  el.style.opacity=String(Math.max(0,1-ao*fade));el.style.filter=`brightness(${Math.max(0.3,1-ao*dim)})`;el.style.zIndex=String(Math.round(100-ao*10));el.style.pointerEvents='auto';}
}
/* only the centre card plays its muted loop */
let playing=-1,inView=false;
function syncPlay(a){if(a===playing)return;if(playing>=0){const pv=cards[playing].querySelector('video');if(pv){pv.pause();pv.remove();}cards[playing].classList.remove('on');}
 playing=a;const c=cards[a];c.classList.add('on');if(!inView||!M.hidden)return;
 const vid=document.createElement('video');vid.muted=true;vid.loop=true;vid.playsInline=true;vid.setAttribute('playsinline','');vid.preload='auto';vid.src='https://toptechsa1-eng.github.io/luxen-media/v/'+V[a].k+'_loop.mp4';
 c.querySelector('.in').insertBefore(vid,c.querySelector('.sc'));const p=vid.play();p&&p.catch(()=>{});}
let dragging=false,lastX=0,startX=0,vel=0;
function frame(){requestAnimationFrame(frame);if(!inView)return;
 if(!dragging){if(REDUCE)pos=target;else{pos+=(target-pos)*0.14;if(Math.abs(target-pos)<0.001)pos=target;}}
 paint();const a=((Math.round(pos)%N)+N)%N;
 if(a!==lastA){lastA=a;halo.style.setProperty('--halo',GLOWS[a%GLOWS.length]);count.textContent=(a+1)+' / '+N;}
 if(Math.abs(target-pos)<0.02)syncPlay(a);}
let lastA=-1;
function go(i){const cur=Math.round(target);target=cur+wrap(i-cur);}
const next=()=>{target+=1;},prev=()=>{target-=1;};
stage.addEventListener('pointerdown',e=>{dragging=true;moved=false;lastX=startX=e.clientX;vel=0;stage.classList.add('-drag');});
addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-lastX;lastX=e.clientX;if(Math.abs(e.clientX-startX)>5)moved=true;const d=dx*0.0072;pos+=d;vel=d;paint();});
function release(){if(!dragging)return;dragging=false;stage.classList.remove('-drag');target=Math.round(pos+vel*8);vel=0;syncAuto();}
addEventListener('pointerup',release);addEventListener('pointercancel',release);
vsec.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){next();e.preventDefault();}else if(e.key==='ArrowRight'){prev();e.preventDefault();}});
let hovering=false,timer=null;
function syncAuto(){clearInterval(timer);timer=null;if(!REDUCE&&!hovering&&!dragging&&!document.hidden&&inView&&M.hidden)timer=setInterval(next,3600);}
stage.addEventListener('mouseenter',()=>{hovering=true;syncAuto();});stage.addEventListener('mouseleave',()=>{hovering=false;syncAuto();});
document.addEventListener('visibilitychange',syncAuto);
new IntersectionObserver(es=>es.forEach(en=>{inView=en.isIntersecting;if(!inView&&playing>=0){const pv=cards[playing].querySelector('video');if(pv)pv.pause();}else if(inView){const pv=playing>=0&&cards[playing].querySelector('video');if(pv)pv.play().catch(()=>{});}syncAuto();}),{rootMargin:'100px'}).observe(vsec);
paint();requestAnimationFrame(frame);
function openV(v){F.src='https://toptechsa1-eng.github.io/luxen-media/v/'+v.k+'.mp4';F.poster='https://toptechsa1-eng.github.io/luxen-media/v/'+v.k+'.jpg';cap.textContent=v.name+(v.n?' · كرت رقم '+v.n:'')+' · عندها ضمان دبل لو ما فرق معها';
 M.hidden=false;document.body.classList.add('vm');const pv=playing>=0&&cards[playing].querySelector('video');if(pv)pv.pause();syncAuto();const p=F.play();p&&p.catch(()=>{});}
function closeV(){F.pause();F.removeAttribute('src');F.load();M.hidden=true;document.body.classList.remove('vm');const pv=playing>=0&&cards[playing].querySelector('video');if(pv)pv.play().catch(()=>{});syncAuto();}
M.querySelector('.vx').addEventListener('click',closeV);M.addEventListener('click',e=>{if(e.target===M)closeV();});addEventListener('keydown',e=>{if(e.key==='Escape'&&!M.hidden)closeV();});

/* ---- review photo belt ---- */
(function(){const RV=window.LX_REVIEWS||[];const slip=$('.slip'),stg=slip.querySelector('.stg'),belt=slip.querySelector('.belt');
 const P={slots:9,ratio:1.75,tilt:-32,spacing:0.3,cardY:0.6,auto:0.22,drag:0.9,damp:0.92,fadeFar:0.24,nearHide:0.4};
 const els=[];for(let i=0;i<P.slots;i++){const r=RV[i%RV.length];const c=document.createElement('article');c.className='card';
  c.innerHTML=`<div class="card__inner"><div class="ph"><img src="https://toptechsa1-eng.github.io/luxen-media/img/${r.img}.webp" alt="أظافر ${r.who}" draggable="false" loading="lazy" decoding="async"></div><div class="cap"><h3 class="card__title">${r.t}</h3><p class="card__meta">${r.who}</p></div></div>`;belt.appendChild(c);els.push(c);}
 let CW=230,STEP=220,SPAN=1980;
 function lay(){const vw=innerWidth;CW=Math.min(250,Math.max(168,vw*0.16));STEP=CW*(1+P.spacing);SPAN=STEP*P.slots;stg.style.setProperty('--cw2',CW+'px');stg.style.setProperty('--ch2',CW*P.ratio+'px');stg.style.setProperty('--cy',P.cardY*100+'%');stg.style.setProperty('--tilt',P.tilt+'deg');stg.style.perspective=Math.max(800,vw*0.9)+'px';}
 const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};const vis=f=>Math.min(ss(-0.5,-0.5+P.fadeFar,f),1-ss(P.nearHide,0.5,f));
 let p=0,v=0,dr=false,lx=0,iv=false,hov=null,lp=NaN;
 function place(){const h=SPAN/2;els.forEach((el,i)=>{let x=((i*STEP+p)%SPAN+SPAN)%SPAN;if(x>h)x-=SPAN;const op=vis(x/SPAN);el.style.transform='translateX('+x.toFixed(1)+'px)';el.style.opacity=op.toFixed(3);el.style.visibility=op<0.008?'hidden':'visible';});}
 addEventListener('resize',()=>{lay();place();});
 const CH=matchMedia('(hover: hover) and (pointer: fine)').matches;
 function sh(c){if(c===hov)return;if(hov)hov.classList.remove('-active');hov=c;if(c)c.classList.add('-active');}
 stg.addEventListener('pointerdown',e=>{dr=true;lx=e.clientX;v=0;sh(null);stg.classList.add('-drag');});
 stg.addEventListener('pointermove',e=>{if(dr){const d=(e.clientX-lx)*P.drag;lx=e.clientX;p+=d;v=d;}else if(CH){const el=document.elementFromPoint(e.clientX,e.clientY);sh(el?el.closest('.card'):null);}});
 const end=()=>{dr=false;stg.classList.remove('-drag');};stg.addEventListener('pointerup',end);stg.addEventListener('pointercancel',end);stg.addEventListener('pointerleave',()=>{end();sh(null);});
 new IntersectionObserver(es=>es.forEach(en=>iv=en.isIntersecting)).observe(slip);
 (function t(){requestAnimationFrame(t);if(!iv)return;if(!dr){if(!hov){p+=v;if(!REDUCE)p-=P.auto;}v*=P.damp;}if(p!==lp){place();lp=p;}})();lay();place();
})();
LXR.querySelectorAll('.mqr').forEach(m=>{m.addEventListener('pointerdown',()=>m.classList.add('hold'));addEventListener('pointerup',()=>m.classList.remove('hold'));});
/* before/after */
LXR.querySelectorAll('.ba').forEach(b=>{const r=b.querySelector('input');const s=()=>b.style.setProperty('--x',r.value+'%');r.addEventListener('input',s);s();});
/* buy bar */
const bar=$('.bar'),off=$('[data-offer]');new IntersectionObserver(es=>es.forEach(en=>bar.classList.toggle('show',!en.isIntersecting&&en.boundingClientRect.top<0))).observe(off);
})();

/* box tally */
(function(){var rows=LXR.querySelectorAll('#bxl .row');if(!rows.length)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.35});rows.forEach(function(r,i){r.style.transitionDelay=(i*.12)+'s';io.observe(r)});var bx=document.getElementById('bxm');new IntersectionObserver(function(es,o){if(es[0].isIntersecting){bx.querySelector('.track i').style.width=(199/436*100)+'%';bx.querySelector('.track em').style.width=(237/436*100)+'%';o.disconnect()}},{threshold:.5}).observe(bx)})();

}var n=0,t=setInterval(function(){if(document.getElementById('lxk')){clearInterval(t);try{run()}catch(e){console.error('LXK',e)}}else if(++n>300)clearInterval(t)},100);}();