(()=>{
const D=document,u=D.querySelector('.ust'),ac=D.querySelector('.menu-ac'),azIster=matchMedia('(prefers-reduced-motion:reduce)').matches,ist=()=>{try{return localStorage.getItem('hareket')}catch{return null}},az=azIster&&ist()==='0';
// Hareket herkeste oynar. Sistemi az hareket isteyen kişi sahnedeki düğmeyle durdurabilir, seçimi saklanır
D.documentElement.classList.toggle('dur',az);
{const s=azIster&&D.querySelector('.sistem .tuval');if(s){const b=D.createElement('button');b.type='button';b.className='hareket';b.textContent=az?'Hareketi oynat':'Hareketi durdur';b.onclick=()=>{try{localStorage.setItem('hareket',az?'1':'0')}catch{}location.reload()};s.append(b)}}
D.documentElement.classList.add('js');
// Tekerlek yumuşatma yalnız fareli masaüstünde yüklenir
if(!az&&matchMedia('(hover:hover) and (pointer:fine)').matches){const k=D.createElement('script');k.src=D.currentScript.src.replace('site.js','kaydir.js');D.head.append(k)}
ac.addEventListener('click',()=>{const a=u.classList.toggle('acildi');ac.setAttribute('aria-expanded',a);ac.textContent=a?'Kapat':'Menü'});
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&u.classList.contains('acildi')){ac.click();ac.focus()}});
D.querySelectorAll('[role=tablist]').forEach(l=>{const b=[...l.querySelectorAll('[role=tab]')];
 const sec=t=>b.forEach(x=>{const a=x===t;x.setAttribute('aria-selected',a);x.tabIndex=a?0:-1;D.getElementById(x.getAttribute('aria-controls')).hidden=!a});
 b.forEach((x,i)=>{x.addEventListener('click',()=>sec(x));x.addEventListener('keydown',e=>{const y={ArrowRight:1,ArrowLeft:-1}[e.key];if(y){e.preventDefault();const n=b[(i+y+b.length)%b.length];sec(n);n.focus()}})})});
// Alan şeritleri
D.querySelectorAll('.alanlar').forEach(a=>{const b=[...a.children],sec=x=>b.forEach(y=>y.setAttribute('aria-expanded',y===x));b.forEach(x=>{x.addEventListener('click',()=>sec(x));x.addEventListener('focus',()=>{if(x.matches(':focus-visible'))sec(x)})})});
// Sahne betikleri: ortak motor bir kez iner, sayfanın sahneleri ardından gelir. data-yakin varsa yaklaşınca yüklenir
{const h=D.querySelector('.sistem[data-sahne]');if(h){
 // Yazılar sahneyle aynı yerde durur, kaydırma adımı seçer. Motor gelene kadar (hiç gelmezse de) adımı burası değiştirir
 const tv=h.querySelector('.tuval'),me=h.querySelector('.metinler'),bo=D.createElement('div'),bl=[...h.querySelectorAll('.blok')],n=bl.length-.6;bo.className='bosluk';bo.style.setProperty('--n',n);me.before(bo);tv.append(me);h.classList.add('adimli');
 const sec=()=>{const i=Math.max(0,Math.min(bl.length-1,Math.floor(.3-h.getBoundingClientRect().top/(bo.offsetHeight/n))));bl.forEach((x,j)=>x.classList.toggle('acik',i===j))};addEventListener('scroll',sec,{passive:true});sec();h.birak=()=>removeEventListener('scroll',sec);
 // Yükleme ekranı: yüzde gerçek işten gelir. İki dosyanın inişi ilk dörtte biri, hazırlanan sahneler kalanıdır
 let inen=0;const kok=D.currentScript.src.replace('site.js',''),al=()=>['motor3b.js',h.dataset.sahne+'3b.js'].forEach(a=>{const k=D.createElement('script');k.src=kok+a;k.async=false;k.onload=()=>inen++;k.onerror=()=>inen=-9;D.body.append(k)}),
 kapi=()=>{const e=D.documentElement,y=D.getElementById('yukle');if(!y||!e.classList.contains('yukleniyor'))return;
  const cu=y.querySelector('u'),sa=y.querySelector('b'),t0=performance.now(),dur=v=>v.preventDefault(),tus=v=>{if(/^(Arrow|Page|Home|End| )/.test(v.key))v.preventDefault()};let g=0,on=0;
  for(const a of['wheel','touchmove'])y.addEventListener(a,dur,{passive:false});addEventListener('keydown',tus);
  const bit=()=>{y.classList.add('bitti');removeEventListener('keydown',tus);setTimeout(()=>{e.classList.remove('yukleniyor');y.remove()},560)};
  const f=t=>{const n=bl.length,gec=t-t0,bitti=h.tamam||inen<0||h.classList.contains('duz')||gec>8000,he=bitti?1:Math.min(.97,inen>=2?.25+.72*((h.kurulan||0)*.6+(h.hazirSahne||0)*.4)/n:inen*.12+.12*(1-Math.exp(-gec/900)));
   g+=(he-g)*(1-Math.exp(-Math.min(80,t-(on||t-16))/90));on=t;if(bitti&&g>.985)g=1;cu.style.transform=`scaleX(${g.toFixed(3)})`;const s=Math.round(g*100);sa.textContent='%'+s;y.setAttribute('aria-valuenow',s);g<1?requestAnimationFrame(f):bit()};requestAnimationFrame(f)},bas=()=>requestAnimationFrame(()=>setTimeout(al,0));
 kapi();if(!('yakin' in h.dataset))D.readyState==='complete'?bas():addEventListener('DOMContentLoaded',bas,{once:true});else{const o=new IntersectionObserver(e=>{if(e[e.length-1].isIntersecting){o.disconnect();al()}},{rootMargin:'120% 0px'});o.observe(h)}}}
const ilk=D.querySelector('.acilis');
const ciz=()=>{u.classList.toggle('indi',scrollY>40);if(az)return;if(ilk)ilk.style.setProperty('--k',Math.min(1,scrollY/innerHeight));};
let b=0;addEventListener('scroll',()=>{if(!b){b=1;requestAnimationFrame(()=>{b=0;ciz()})}},{passive:true});addEventListener('resize',ciz);ciz();
const g=D.querySelectorAll('.ust-bas');
const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('geldi');o.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
g.forEach(x=>{if(x.getBoundingClientRect().top>innerHeight*.9&&!x.closest('[role=tabpanel]')){x.classList.add('gel');o.observe(x)}});
})();
