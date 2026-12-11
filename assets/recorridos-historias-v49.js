(function(){
const originals=new Map([...document.querySelectorAll('article.stop[id^="parada-"]')].map(e=>[Number(e.id.split('-')[1]),e]));
document.querySelectorAll('.archive-photo-grid').forEach(grid=>{
 const slides=[...grid.querySelectorAll(':scope > .archive-photo')];if(slides.length<2)return;
 grid.tabIndex=0;grid.setAttribute('aria-label','Galería horizontal de fotografías');
 const controls=document.createElement('div');controls.className='route-photo-controls';
 const prev=document.createElement('button'),next=document.createElement('button'),status=document.createElement('span');
 prev.type=next.type='button';prev.textContent='←';next.textContent='→';prev.setAttribute('aria-label','Fotografía anterior');next.setAttribute('aria-label','Fotografía siguiente');status.setAttribute('aria-live','polite');controls.append(prev,status,next);grid.after(controls);
 function current(){return slides.reduce((best,e,i)=>Math.abs(e.offsetLeft-slides[0].offsetLeft-grid.scrollLeft)<Math.abs(slides[best].offsetLeft-slides[0].offsetLeft-grid.scrollLeft)?i:best,0);}
 function refresh(){const i=current();status.textContent=(i+1)+' / '+slides.length;prev.disabled=i===0;next.disabled=i===slides.length-1;}
 function go(i){i=Math.max(0,Math.min(slides.length-1,i));grid.scrollTo({left:slides[i].offsetLeft-slides[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
 grid.style.position='relative';prev.addEventListener('click',()=>go(current()-1));next.addEventListener('click',()=>go(current()+1));grid.addEventListener('scroll',refresh,{passive:true});grid.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(current()+(e.key==='ArrowRight'?1:-1));}});refresh();
});
function refreshStamps(){document.querySelectorAll('[data-route-stamp]').forEach(b=>{const marked=document.getElementById('passport-'+b.dataset.routeStamp)?.dataset.stamped==='true';b.dataset.marked=String(marked);b.textContent=marked?'✓ Sello descubierto · Ver pasaporte':'Añadir sello al pasaporte';});}
document.querySelectorAll('[data-route-stamp]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.marked==='true'){location.hash='pasaporte';return;}const d=originals.get(Number(b.dataset.routeStamp))?.querySelector('details');if(d)d.open=true;}));
document.querySelectorAll('[data-route-audio]').forEach(b=>b.addEventListener('click',()=>originals.get(Number(b.dataset.routeAudio))?.querySelector('.listen')?.click()));
document.querySelectorAll('[data-ruta-panel]').forEach(route=>route.addEventListener('click',e=>{const a=e.target.closest('.leaflet-popup-content a[href^="#parada-"]');if(!a)return;const target=document.getElementById(route.id+'-'+a.getAttribute('href').slice(1));if(!target)return;e.preventDefault();e.stopPropagation();target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});},true));
const passport=document.getElementById('pasaporte');if(passport)new MutationObserver(refreshStamps).observe(passport,{subtree:true,attributes:true,attributeFilter:['data-stamped']});refreshStamps();
})();