/* LXK page (#lxk): runs only where the #كم_رقمك page block exists */
!function(){function run(){if(!document.getElementById('lxk'))return;
LXR=document.getElementById('lxk');LXR.querySelectorAll('.trk').forEach(function(t){t.innerHTML+=t.innerHTML});
/* English version of the #lxk page: runs only when the store is in English (/en) */
(function(){
var EN=document.documentElement.lang==='en'||/^\/en(\/|$)/.test(location.pathname);
window.LXK_EN=EN;if(!EN)return;
var D={
'أظافرك قوية وطويلة أو ترجع فلوسك دبل':'Strong, long nails or 2× your money back',
'كل صندوق فيه كرت برقمك ورقمك هو ضمانك':'Your numbered card is your guarantee',
'نتيجة عميلة حقيقية بدون فلتر':'A real customer, no filter',
'سيروم لوكسين للأظافر 15 مل':'LUXEN Nail Serum 15 ml',
'+ كريم ومبرد زجاجي وشنطة مجانًا':'+ free cream, glass file and bag',
'199 ريال':'199 SAR',
'وفّرتي 237 ريال':'You save 237 SAR',
'اطلبي الحين ووفّري 237 ريال':'Order now and save 237 SAR',
'★★★★★ 4.9 · أكثر من 35 ألف طلب · أو 4 دفعات 49.75 ريال':'★★★★★ 4.9 · 35,000+ orders · or 4 × 49.75 SAR',
'لكل مشكلة ولها حل':'Every problem has a fix',
'كذا كانت قبل السيروم':'Before the serum',
'المشكلة':'The problem',
'مع السيروم':'With the serum',
'تتكسر':'They break',
'من الشغل والصابون والجل':'From chores, soap and gel',
'تصير أقوى':'They get stronger',
'من أول 3 أيام':'From the first 3 days',
'ما تطول':'They won’t grow',
'كل ما طولت انكسرت':'They break as soon as they grow',
'تطول وتثبت':'They grow and stay',
'الفرق الحقيقي بعد 14 يوم':'The real change after 14 days',
'الجلدة ناشفة':'Dry cuticles',
'تتشقق وتوجع':'They crack and hurt',
'ترطيب فوري':'Instant moisture',
'من أول مرة':'From the first use',
'باهتة':'Dull',
'شكلها تعبان بدون طلاء':'They look tired without polish',
'لمعة طبيعية':'Natural shine',
'كأنك طالعة من الصالون':'Like you just left the salon',
'4 مشاكل في حل واحد':'4 problems, one solution',
'وإذا ما انحلت فلوسك ترجع دبل':'If it doesn’t work, you get double your money back',
'النتيجة':'The result',
'قبل وبعد':'Before & after',
'اسحبي الخط · صور عميلة حقيقية':'Drag the line · real customer photos',
'قبل':'Before','بعد':'After',
'#كم_رقمك':'#WhatsYourNumber',
'طلع لهم الكرت وضمنوا الضمان':'They got their card and their guarantee',
'رقم كرتك':'Your card number',
'= رقم ضمانك الدبل':'= your double guarantee number',
'مترددة؟ دام معك الكرت ضمانك يحميك':'Not sure? Your card protects you',
'ما فرق معك خلال 30 يوم؟':'No difference within 30 days?',
'نرجّع لك فلوسك دبل':'We refund you double',
'احسبيها معنا':'Do the math',
'سيروم و3 هدايا مجانًا':'Serum + 3 free gifts',
'سيروم لوكسين 15 مل':'LUXEN Serum 15 ml',
'غذاء يوصل لجذور الظفر':'Nourishes down to the nail root',
'كريم 50 مل':'Cream 50 ml',
'ترطيب ليدك وجسمك كله':'Moisture for your hands and whole body',
'مجانًا':'Free',
'69 ريال':'69 SAR','19 ريال':'19 SAR','49 ريال':'49 SAR','436 ريال':'436 SAR',
'المبرد الزجاجي':'Glass nail file',
'شكّلي أظافرك قبل السيروم':'Shape your nails before the serum',
'الشنطة العنّابية':'Burgundy bag',
'روتينك معك وين ما رحتي':'Your routine, wherever you go',
'قيمة الصندوق':'Box value',
'تدفعين 199':'You pay 199',
'وفّرتي 237':'You save 237',
'المطلوب منك':'You pay',
'★★★★★ 4.9 · أكثر من 35 ألف طلب':'★★★★★ 4.9 · 35,000+ orders',
'وش قالوا البنات؟':'What customers say',
'ضمان دبل':'Double guarantee',
'جرّبيه 30 يوم، ما شفتي فرق؟':'Try it for 30 days. No difference?',
'نرجّع لك فلوسك دبل · يعني ما عندك شي تخسرينه':'We refund you double, so you have nothing to lose',
'1 · أول يوم':'Day 1',
'صوّري أظافرك قبل ما تبدين':'Photo your nails before you start',
'2 · بعد 30 يوم':'Day 30',
'صوّريها مرة ثانية':'Photo them again',
'3 · واتساب':'WhatsApp',
'ارسلي الصورتين ورقم كرتك ونرجّع فلوسك دبل':'Send both photos and your card number',
'مطالبة الضمان على واتساب':'Claim the guarantee on WhatsApp',
'أسئلة تجيك الحين':'Questions you may have',
'متى أشوف نتيجة؟':'When will I see results?',
'تبان النتيجة من أول 3 أيام والفرق الحقيقي يبدأ بعد 14 يوم. ومع الاستمرار لين 45 يوم تصير أظافرك طويلة وقوية ولامعة':'You see results from the first 3 days, and the real change starts after 14 days. Keep going to 45 days for long, strong, shiny nails.',
'كيف أستخدمه؟':'How do I use it?',
'3 مرات يومياً على أظافر نظيفة وجافة. شكّلي بالمبرد وحطي السيروم بالفرشاة وكمّلي بالكريم':'3 times a day on clean, dry nails. Shape them with the file, apply the serum with the brush, then finish with the cream.',
'يمنع الوضوء؟':'Does it block wudu?',
'لا ما يمنع الوضوء':'No, it doesn’t block wudu.',
'آمن للحامل والمرضع؟':'Is it safe in pregnancy and breastfeeding?',
'إيه آمن للحامل والمرضع ومرخّص من هيئة الغذاء والدواء':'Yes, it’s safe in pregnancy and breastfeeding, and it’s licensed by the SFDA.',
'متى يوصلني؟':'When will it arrive?',
'داخل السعودية بكرة أو بعده والتوصيل مجاني. ونشحن لدول الخليج':'In Saudi Arabia, tomorrow or the day after, with free delivery. We also ship to the Gulf.',
'أقدر أقسّط؟':'Can I pay in instalments?',
'إيه قسّميها على 4 دفعات مع تابي أو تمارا بدون فوائد أو رسوم':'Yes, split it into 4 payments with Tabby or Tamara, with no interest or fees.',
'كيف أطالب بالضمان؟':'How do I claim the guarantee?',
'صوّري أظافرك أول يوم وبعد 30 يوم، وارسلي الصورتين مع رقم كرتك على واتساب 0568642599، ولو ما فرق معك نرجّع لك فلوسك دبل':'Photograph your nails on day one and after 30 days, then send both photos with your card number on WhatsApp 0568642599. If there’s no difference, we refund you double.',
'بدل':'was',
'أبغى أطلب وأضمن الكرت':'Order now and get your card',
'إغلاق':'Close',
'أظافر عميلة بعد السيروم':'A customer’s nails after the serum',
'سيروم LUXEN':'LUXEN serum',
'طرق الدفع':'Payment methods',
'مدى':'mada','فيزا وماستركارد':'Visa and Mastercard','مدفوع':'Madfu','تابي':'Tabby','تمارا':'Tamara',
'أظافر مكسورة قبل السيروم':'Broken nails before the serum',
'اسحبي للمقارنة':'Drag to compare',
'اسحبي يمين ويسار وشوفي فيديوهات العميلات':'Swipe to watch customer videos',
'سيروم LUXEN للأظافر':'LUXEN nail serum',
'كريم LUXEN':'LUXEN cream',
'شنطة LUXEN':'LUXEN bag',
'صور أظافر عميلاتنا':'Our customers’ nails',
'صور البنات':'Customer photos',
'←':'→',
'مو متأكدة؟ اعرفي وش يحتاج ظفرك في 30 ثانية':'Not sure? Find out what your nails need in 30 seconds',
'اختبار الأظافر':'Nail quiz','اختبار 30 ثانية':'30-second quiz','وش نوع أظافرك؟':'What type are your nails?',
'جاوبي على 3 أسئلة ونقولك وش يحتاج ظفرك، ونرسل لك روتين 30 يوم على الواتساب مجانًا':'Answer 3 questions and we will tell you what your nails need, and send you a free 30-day routine on WhatsApp',
'ابدئي الاختبار':'Start the quiz','رجوع':'Back','سؤال 1 من 3':'Question 1 of 3','سؤال 2 من 3':'Question 2 of 3','سؤال 3 من 3':'Question 3 of 3',
'وش أكثر شي يضايقك في أظافرك؟':'What bothers you most about your nails?','تتكسر بسرعة':'They break easily',
'ركّبتي جل أو أكريليك آخر 6 شهور؟':'Gel or acrylic in the last 6 months?','إيه، باستمرار':'Yes, regularly','كل شهر تقريبًا':'About every month',
'مرة أو مرتين':'Once or twice','في المناسبات':'For occasions','لا':'No','أظافري طبيعية':'My nails are natural',
'كم مرة يدك في الماي باليوم؟':'How often are your hands in water each day?','كثير':'A lot','شغل بيت، وضوء، غسيل':'Housework, wudu, washing',
'متوسط':'Average','الوضوء والأساسيات':'Wudu and the basics','قليل':'Rarely','نادرًا':'Hardly ever',
'نتيجتك':'Your result','ارسلي لي الروتين على الواتساب':'Send me the routine on WhatsApp','أعيدي الاختبار':'Retake the quiz',
'أ':'A','ب':'B','ج':'C','د':'D','بعد الجل ظفرك يحتاج 30 يوم متواصلة، والمبرد الزجاجي يجيك هدية مع الصندوق':'After gel your nails need 30 days without a break, and the glass file comes free in the box','ضمانك الدبل يبدأ بصورة لأظافرك أول يوم، وبعد 30 يوم تقارنين':'Your double guarantee starts with a photo of your nails on day one, then you compare after 30 days'

};
var AI='٠١٢٣٤٥٦٧٨٩';
function norm(s){return s.replace(/[٠-٩]/g,function(c){return AI.indexOf(c)}).replace(/\s+/g,' ').trim();}
function tx(s){var k=norm(s);if(D.hasOwnProperty(k))return D[k];var m=k.match(/^(.*?)\s*←$/);if(m&&D[m[1]])return D[m[1]]+' →';return null;}
function walk(root){if(!root)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentNode&&n.parentNode.closest&&n.parentNode.closest('.trk,.belt')?2:1;}}),n,list=[];
 while(n=w.nextNode())list.push(n);
 list.forEach(function(n){if(!/\S/.test(n.nodeValue))return;var t=tx(n.nodeValue);if(t!=null){var lead=n.nodeValue.match(/^\s*/)[0],tr=n.nodeValue.match(/\s*$/)[0];n.nodeValue=lead+t+tr;}});
 root.querySelectorAll('[alt],[aria-label]').forEach(function(e){['alt','aria-label'].forEach(function(a){var v=e.getAttribute(a);if(v){var t=tx(v);if(t!=null)e.setAttribute(a,t);}});});}
window.LXK_TR=walk;
LXR.setAttribute('dir','ltr');LXR.setAttribute('lang','en');
walk(LXR);
})();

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
 el.innerHTML=`<span class="in"><img src="https://toptechsa1-eng.github.io/luxen-media/v/${v.k}.jpg" alt="" loading="lazy" decoding="async" draggable="false"><span class="sc"></span><span class="nm">${v.name}</span><span class="ft"><span class="num">${v.n?(window.LXK_EN?'Card No. ':'رقمها ')+v.n:(window.LXK_EN?'Has her card':'كرتها معها')}</span><span class="gt">${window.LXK_EN?'✓ Double guarantee':'✓ عندها ضمان دبل'}</span></span><span class="pl">▶</span></span>`;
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
function openV(v){F.src='https://toptechsa1-eng.github.io/luxen-media/v/'+v.k+'.mp4';F.poster='https://toptechsa1-eng.github.io/luxen-media/v/'+v.k+'.jpg';cap.textContent=window.LXK_EN?v.name+(v.n?' · Card No. '+v.n:'')+' · double money back if she sees no difference':v.name+(v.n?' · كرت رقم '+v.n:'')+' · عندها ضمان دبل لو ما فرق معها';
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
/* quiz: «وش نوع أظافرك؟» bottom sheet. Opens from the link under the offer, or (for half the visitors) when she hesitates. Never after a buy click. */
(function(){var Q=LXR.querySelector('#lxq');if(!Q)return;var EN=!!window.LXK_EN,B=document.body,s=0,ans=[],opened=false,bought=false;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function tk(ev,p){try{window.ttq&&ttq.track(ev,p||{})}catch(e){}}
var ab=ls('lxq_ab');if(!ab){ab=Math.random()<.5?'A':'B';ls('lxq_ab',ab)}
if(ls('lxq_buy'))bought=true;
var R=EN?[['Your nails are weak and need strength','Your nails break because they are dry inside, and water and soap make it worse.'],['Your nails need nourishing from the root','Your nails grow, but break before they reach the length you want.'],['Your cuticles need daily moisture','The skin around the nail is dry, and that affects how the whole nail looks.'],['Your nails need a natural shine','Your nails are healthy but have lost their shine and look tired without polish.']]
:[['أظافرك ضعيفة وتحتاج تقوية','ظفرك ينكسر لأنه ناشف من الداخل، والماي والصابون يزيدونه.'],['أظافرك تحتاج تغذية من الجذر','الظفر يطول بس ينكسر قبل ما يوصل الطول اللي تبينه.'],['جلدتك تحتاج ترطيب يومي','الجلدة حول الظفر ناشفة، وهذا يأثر على شكل الظفر كله.'],['أظافرك تحتاج لمعة طبيعية','الظفر صحي بس فاقد لمعته، ويبان تعبان بدون طلاء.']];
function show(n){s=n;Q.querySelectorAll('.qs').forEach(function(d){d.hidden=+d.getAttribute('data-s')!==n});var c=Q.querySelector('.qcard');if(c)c.scrollTop=0}
var P=EN?[['Serum + double guarantee','Stronger from the first 3 days, and if you see no difference within 30 days we refund you double'],['LUXEN serum','The real change starts after 14 days, and keep going to 45 days for long, strong nails'],['Free cream, 50 ml (worth 69 SAR)','It moisturises your hands and whole body, and it comes free with the serum'],['LUXEN serum','A natural shine, like you just left the salon, without polish']]:[['السيروم + الضمان الدبل','ظفرك يقوى من أول 3 أيام، وإذا ما فرق معك خلال 30 يوم نرجّع لك فلوسك دبل'],['سيروم LUXEN','الفرق الحقيقي يبدأ بعد 14 يوم، ومع الاستمرار لين 45 يوم تطول وتقوى'],['الكريم 50 مل هدية (قيمته 69 ريال)','يرطّب يدك وجسمك كله، وتاخذينه مجانًا مع السيروم'],['سيروم LUXEN','لمعة طبيعية كأنك طالعة من الصالون، بدون طلاء']];var KEY=['Break','Grow','Cuticle','Dull'];function result(){var i=ans[0]||0,r=R[i],gel=ans[1]===0||ans[1]===1;Q.querySelector('.qrt').textContent=r[0];Q.querySelector('.qrw').textContent=r[1];Q.querySelectorAll('.qpi').forEach(function(im){im.hidden=im.getAttribute('data-k')!==(i===2?'cream':'serum')});Q.querySelector('.qpb').textContent=P[i][0];Q.querySelector('.qpt').textContent=P[i][1];Q.querySelector('.qgel').hidden=!gel;tk('LX_Q_'+KEY[i],{ab:ab});if(gel)tk('LX_Q_Gel',{ab:ab});
var st=EN?['Shape your nails with the glass file','Serum 3 times a day on clean, dry nails',gel?'After gel: keep going 30 days without a break':'Finish with the cream for hands and cuticles']:['شكّلي أظافرك بالمبرد الزجاجي','السيروم 3 مرات يوميًا على ظفر نظيف وجاف',gel?'بعد الجل: كمّلي 30 يوم بدون انقطاع':'كمّلي بالكريم لليد والجلدة'];
var ol=Q.querySelector('.qrs');ol.textContent='';st.forEach(function(t){var li=document.createElement('li');li.textContent=t;ol.appendChild(li)});
var msg=EN?'Hi LUXEN, I took the nail quiz. My result: '+r[0]+'. Please send me the 30-day routine':'السلام عليكم، سويت اختبار الأظافر ونتيجتي: '+r[0]+'. أبغى روتين الـ30 يوم';
show(4);tk('LX_Quiz_Done',{content_name:r[0],ab:ab})}
function open(why){if(Q.hidden===false)return;opened=true;ls('lxq_seen','1');Q.hidden=false;B.classList.add('qm');show(0);tk('LX_Quiz_Open',{trigger:why,ab:ab})}
function close(){Q.hidden=true;B.classList.remove('qm')}
Q.addEventListener('click',function(e){var a=e.target.closest('[data-q],[data-a]');if(!a)return;var q=a.getAttribute('data-q');
if(q==='close')close();else if(q==='start'){ans=[];show(1)}else if(q==='back'){ans.pop();show(s-1)}else if(q==='restart'){ans=[];show(1)}
else if(a.hasAttribute('data-a')){ans[s-1]=+a.getAttribute('data-a');if(s<3)show(s+1);else result()}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!Q.hidden)close()});
var lk=LXR.querySelector('.qlink [data-q=open]');if(lk)lk.addEventListener('click',function(){open('link')});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-x=lxbuy]')){bought=true;ls('lxq_buy','1')}},true);
function may(){return false&&ab==='A'&&!bought&&!opened&&!ls('lxq_seen')&&!B.classList.contains('vm')&&!/checkout/.test(location.pathname)}
var faq=LXR.querySelector('#faq');if(faq&&'IntersectionObserver'in window){var fo=new IntersectionObserver(function(es){if(es[0].isIntersecting){fo.disconnect();setTimeout(function(){if(may())open('faq')},1500)}},{threshold:.3});fo.observe(faq)}
var idle;function rs(){clearTimeout(idle);idle=setTimeout(function(){if(may())open('idle')},60000)}['pointerdown','keydown'].forEach(function(ev){document.addEventListener(ev,rs,{passive:true})});rs();
var hid=0;document.addEventListener('visibilitychange',function(){if(document.hidden)hid=Date.now();else if(hid&&Date.now()-hid>5000&&may())setTimeout(function(){if(may())open('return')},600)});
})();

/* digital salesperson (Lahiq v0): reads what she does on the page and answers the doubt she has, in place. Half the visitors (holdout B) see nothing, so the lift can be measured. */
(function(){var N=LXR.querySelector('#lxn');if(!N)return;var EN=!!window.LXK_EN,B=document.body,shown=0,last=0,bought=false,done={};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function tk(ev,p){try{window.ttq&&ttq.track(ev,p||{})}catch(e){}}
var ab=ls('lxn_ab');if(!ab){ab=Math.random()<.5?'A':'B';ls('lxn_ab',ab)}
if(ls('lxq_buy'))bought=true;
var M=EN?{
price:['Split it into 4 payments','4 × 49.75 SAR with Tabby or Tamara, no interest or fees'],
back:['Your double guarantee','Try it for 30 days. No difference? We refund you double, so you have nothing to lose'],
end:['Still deciding?','Serum + 3 free gifts for 199 SAR instead of 299, with a double money-back guarantee'],
video:['You can have nails like hers','Strong from the first 3 days, and the real change after 14 days']
}:{
price:['قسّميها على 4 دفعات','4 × 49.75 ريال مع تابي أو تمارا، بدون فوائد أو رسوم'],
back:['ضمانك الدبل','جرّبيه 30 يوم، ما فرق معك؟ نرجّع لك فلوسك دبل. يعني ما عندك شي تخسرينه'],
end:['للحين محتارة؟','السيروم و3 هدايا مجانًا بـ199 ريال بدل 299، ومعها ضمان دبل'],
video:['تقدرين يصير عندك مثلها','تقوى من أول 3 أيام، والفرق الحقيقي بعد 14 يوم']
};
function ok(k){return ab==='A'&&!bought&&!done[k]&&shown<2&&Date.now()-last>25000&&N.hidden&&!B.classList.contains('vm')&&!B.classList.contains('qm')&&!/checkout/.test(location.pathname)}
function show(k){if(!ok(k))return;done[k]=1;shown++;last=Date.now();N.querySelector('.nt').textContent=M[k][0];N.querySelector('.np').textContent=M[k][1];N.setAttribute('data-k',k);N.hidden=false;B.classList.add('nm');tk('LX_Nudge_Show',{type:k,ab:ab})}
function hide(){N.hidden=true;B.classList.remove('nm')}
N.querySelector('.nx').setAttribute('aria-label',EN?'Close':'إغلاق');
N.addEventListener('click',function(e){if(e.target.closest('.nx'))hide();else if(e.target.closest('.nb')){tk('LX_Nudge_Click',{type:N.getAttribute('data-k'),ab:ab})}});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-x=lxbuy]')){bought=true;ls('lxq_buy','1');setTimeout(hide,300)}},true);
/* 1. she stays on the price box without buying */
var off=LXR.querySelector('[data-offer]'),pt;if(off&&'IntersectionObserver'in window){new IntersectionObserver(function(es){if(es[0].isIntersecting){pt=setTimeout(function(){show('price')},7000)}else clearTimeout(pt)},{threshold:.6}).observe(off)}
/* 2. she leaves the page and comes back */
var hid=0;document.addEventListener('visibilitychange',function(){if(document.hidden)hid=Date.now();else if(hid&&Date.now()-hid>5000)setTimeout(function(){show('back')},800)});
/* 3. she reaches the questions at the end without buying */
var fq=LXR.querySelector('#faq');if(fq&&'IntersectionObserver'in window){var fo=new IntersectionObserver(function(es){if(es[0].isIntersecting){fo.disconnect();setTimeout(function(){show('end')},4000)}},{threshold:.25});fo.observe(fq)}
/* 4. she closes a customer's video */
var vx=LXR.querySelector('#vmodal .vx');if(vx)vx.addEventListener('click',function(){setTimeout(function(){show('video')},700)});
/* FAQ: when she opens a question, the answer gets its own buy button right under it */
var href=(LXR.querySelector('[data-x=lxbuy]')||{}).href;LXR.querySelectorAll('#faq details').forEach(function(d){d.addEventListener('toggle',function(){if(!d.open||d.querySelector('.fqb')||!href)return;var a=document.createElement('a');a.className='fqb';a.setAttribute('data-x','lxbuy');a.href=href;a.textContent=EN?'Order now and save 237 SAR':'اطلبي الحين ووفّري 237 ريال';d.appendChild(a);tk('LX_FAQ_Open',{q:(d.querySelector('summary')||{}).textContent,ab:ab})})});
})();

(function(){var f=document.getElementById('lxkf');if(!f){f=document.createElement('div');f.id='lxkf';document.body.appendChild(f);}f.setAttribute('dir',LXR.getAttribute('dir'));f.setAttribute('lang',LXR.getAttribute('lang'));['.bar','#vmodal','#lxq','#lxn'].forEach(function(s){var e=LXR.querySelector(s);if(e)f.appendChild(e);});})();
}var n=0,t=setInterval(function(){if(document.getElementById('lxk')){clearInterval(t);try{run()}catch(e){console.error('LXK',e)}}else if(++n>300)clearInterval(t)},100);}();