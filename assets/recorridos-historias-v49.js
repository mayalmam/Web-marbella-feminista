(function(){
const originals=new Map([...document.querySelectorAll('article.stop[id^="parada-"]')].map(e=>[Number(e.id.split('-')[1]),e]));
// Galería v87: imagen activa en el centro y miniaturas navegables a ambos lados.
document.querySelectorAll('.archive-photo-grid').forEach((grid, galleryIndex)=>{
 const slides=[...grid.querySelectorAll(':scope > .archive-photo')];if(slides.length<2){grid.classList.add('gallery-single');return;}
 const items=slides.map(figure=>{
   const img=figure.querySelector('img'),link=figure.querySelector('a');
   return {src:img.getAttribute('src'),alt:img.alt,href:link?.getAttribute('href')||img.getAttribute('src'),
     caption:figure.querySelector('figcaption')?.textContent.trim()||img.alt,linkLabel:link?.getAttribute('aria-label')||'Abrir fotografía original: '+img.alt};
 });
 grid.classList.add('gallery-focus-v87');grid.tabIndex=0;
 grid.setAttribute('role','region');grid.setAttribute('aria-label','Galería de fotografías. Usa las flechas o selecciona una miniatura.');
 const controls=document.createElement('div');controls.className='route-photo-controls gallery-controls-v87';
 const prev=document.createElement('button'),next=document.createElement('button'),status=document.createElement('span'),caption=document.createElement('p');
 prev.type=next.type='button';prev.textContent='←';next.textContent='→';prev.setAttribute('aria-label','Fotografía anterior');next.setAttribute('aria-label','Fotografía siguiente');
 status.className='gallery-status';status.setAttribute('aria-live','polite');caption.className='gallery-caption-v87';caption.id='gallery-caption-'+galleryIndex;
 controls.append(prev,status,next);const print=document.createElement('div');print.className='gallery-print-v87';print.append(...slides);grid.after(caption,controls,print);
 let selected=0,observer=null,touch=null,swipedAt=0;
 function image(item){const im=document.createElement('img');im.loading='lazy';im.src=item.src;im.alt=item.alt;im.decoding='async';im.draggable=false;return im;}
 function go(i,focus=false){selected=(i+items.length)%items.length;render();if(focus)grid.focus({preventScroll:true});}
 function render(){
   if(observer){observer.disconnect();observer=null;}
   const item=items[selected], n=items.length;
   const slots=[-2,-1,0,1,2].map(offset=>{
     const slot=document.createElement('div');slot.className='gallery-slot gallery-slot-'+(offset<0?'left':offset>0?'right':'center')+(Math.abs(offset)===2?' gallery-far':'');
     if(offset===0){
       const link=document.createElement('a');link.className='gallery-active';link.href=item.href;link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',item.linkLabel);link.setAttribute('aria-describedby',caption.id);
       const im=image(item);link.append(im);slot.append(link);
       function size(){const h=im.getBoundingClientRect().height;if(h>0)grid.style.setProperty('--gallery-active-height',h+'px');}
       im.addEventListener('load',size);if('ResizeObserver'in window){observer=new ResizeObserver(size);observer.observe(im);}requestAnimationFrame(size);
     }else{
       // Mantener la imagen seleccionada centrada; sin repetir miniaturas.
       let idx=selected+offset;
       if(n===2){if((selected===0&&offset===1)||(selected===1&&offset===-1))idx=1-selected;else idx=-1;}
       else if(n===3){if(offset===-1)idx=(selected+n-1)%n;else if(offset===1)idx=(selected+1)%n;else idx=-1;}
       else if(n===4){if(offset===-1)idx=(selected+n-1)%n;else if(offset===1)idx=(selected+1)%n;else if(offset===2)idx=(selected+2)%n;else idx=-1;}
       else idx=(selected+offset+n)%n;
       if(idx<0||idx>=n){slot.setAttribute('aria-hidden','true');}
       else{
         const button=document.createElement('button');button.type='button';button.className='gallery-thumb';
         button.setAttribute('aria-label','Ver fotografía '+(idx+1)+': '+items[idx].caption);
         const im=image(items[idx]);im.alt='';button.append(im);button.addEventListener('click',()=>go(idx,true));slot.append(button);
       }
     }
     return slot;
   });
   grid.replaceChildren(...slots);caption.textContent=item.caption;status.textContent=(selected+1)+' de '+items.length;
 }
 prev.addEventListener('click',()=>go(selected-1));next.addEventListener('click',()=>go(selected+1));
 grid.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(selected+(e.key==='ArrowRight'?1:-1),true);}});
 grid.addEventListener('touchstart',e=>{if(e.touches.length===1)touch=[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});
 grid.addEventListener('touchend',e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];touch=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5){swipedAt=Date.now();go(selected+(dx<0?1:-1));}},{passive:true});
 grid.addEventListener('click',e=>{if(Date.now()-swipedAt<350){e.preventDefault();e.stopPropagation();}},true);
 render();
});
function refreshStamps(){document.querySelectorAll('[data-route-stamp]').forEach(b=>{const marked=document.getElementById('passport-'+b.dataset.routeStamp)?.dataset.stamped==='true';b.dataset.marked=String(marked);b.textContent=marked?'✓ Sello descubierto · Ver pasaporte':'Añadir sello al pasaporte';});}
document.querySelectorAll('[data-route-stamp]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.marked==='true'){location.hash='pasaporte';return;}const d=originals.get(Number(b.dataset.routeStamp))?.querySelector('details');if(d)d.open=true;}));
document.querySelectorAll('[data-route-audio]').forEach(b=>b.addEventListener('click',()=>originals.get(Number(b.dataset.routeAudio))?.querySelector('.listen')?.click()));
document.querySelectorAll('[data-ruta-panel]').forEach(route=>route.addEventListener('click',e=>{const a=e.target.closest('.leaflet-popup-content a[href^="#parada-"]');if(!a)return;const target=document.getElementById(route.id+'-'+a.getAttribute('href').slice(1));if(!target)return;e.preventDefault();e.stopPropagation();target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});},true));
const passport=document.getElementById('pasaporte');if(passport)new MutationObserver(refreshStamps).observe(passport,{subtree:true,attributes:true,attributeFilter:['data-stamped']});refreshStamps();
})();