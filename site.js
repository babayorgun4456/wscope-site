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
// Kaynak ağı: seçilen kaynağın bağları turuncu yanar
D.querySelectorAll('.capraz').forEach(c=>{const ag=c.querySelector('.ag'),d=[...ag.querySelectorAll('.dugum')],l=[...ag.querySelectorAll('line')];
 const sec=k=>{ag.classList.add('secim');const y=new Set();l.forEach(x=>{const v=x.dataset.a===k||x.dataset.b===k;x.classList.toggle('bagli',v);if(v){y.add(x.dataset.a);y.add(x.dataset.b)}});
  d.forEach(x=>{x.setAttribute('aria-pressed',x.dataset.k===k);x.classList.toggle('bagli',y.has(x.dataset.k)&&x.dataset.k!==k)});c.querySelectorAll('.kaynak').forEach(x=>x.classList.toggle('secili',x.id==='ck-'+k))};
 d.forEach(x=>{x.addEventListener('click',()=>sec(x.dataset.k));x.addEventListener('mouseenter',()=>sec(x.dataset.k));x.addEventListener('focus',()=>sec(x.dataset.k))});sec(d[0].dataset.k)});
const ilk=D.querySelector('.acilis');
const ciz=()=>{u.classList.toggle('indi',scrollY>40);if(az)return;if(ilk)ilk.style.setProperty('--k',Math.min(1,scrollY/innerHeight));};
let b=0;addEventListener('scroll',()=>{if(!b){b=1;requestAnimationFrame(()=>{b=0;ciz()})}},{passive:true});addEventListener('resize',ciz);ciz();
const g=D.querySelectorAll('.ust-bas');
const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('geldi');o.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
g.forEach(x=>{if(x.getBoundingClientRect().top>innerHeight*.9&&!x.closest('[role=tabpanel]')){x.classList.add('gel');o.observe(x)}});
})();
