/* v84: escena de maqueta para recorrido 1. Los demás recorridos conservan su mapa. */
(function(){
"use strict";
function init(){
  var host=document.querySelector('#inicio .ovillo-intro'),stage=host&&host.querySelector('.tejido-stage');
  if(!stage||host.querySelector('.maqueta-v84'))return;
  var stops=[{"name":"Cortijo de Miraflores – El Trapiche","photo":"fotosrevista/paradas/01%20Cortijo%20de%20Miraflores%20%E2%80%93%20El%20Trapiche/1_el_cortijo_miraflores.jpg","memory":"fotosrevista/paradas/01%20Cortijo%20de%20Miraflores%20%E2%80%93%20El%20Trapiche/DSC_0050.jpg","model":"ovillo/relieves/cortijo-edificio-v78.webp"},{"name":"Calle Ancha – Plaza del Santo Cristo – Calle Lobatas","photo":"fotosrevista/paradas/02%20Calle%20Ancha%20%E2%80%93%20Plaza%20del%20Santo%20Cristo%20%E2%80%93%20Calle%20Lobatas/2_calle_ancha.jpg","memory":"fotosrevista/Retrato%20urbano%20junto%20al%20caf%C3%A9.png","model":""},{"name":"Plaza de la Victoria","photo":"fotosrevista/paradas/03%20Plaza%20de%20la%20Victoria/3_plaza_victoria.jpg","memory":"","model":""},{"name":"Plaza de los Naranjos – Ayuntamiento","photo":"fotosrevista/paradas/04%20Plaza%20de%20los%20Naranjos%20%E2%80%93%20Ayuntamiento/4_Plaza_naranjos.jpg","memory":"fotosrevista/paradas/04%20Plaza%20de%20los%20Naranjos%20%E2%80%93%20Ayuntamiento/DSC_0132.jpg","model":""},{"name":"Fuente – Ermita de Santiago","photo":"fotosrevista/paradas/05%20Fuente%20%E2%80%93%20Ermita%20de%20Santiago/5_ermita_santiago.jpg","memory":"fotosrevista/paradas/05%20Fuente%20%E2%80%93%20Ermita%20de%20Santiago/DSC_0133.jpg","model":""}];
  var desktop=window.matchMedia('(min-width: 760px) and (orientation: landscape)');
  var coords=[[36.51608,-4.88933],[36.51221,-4.88508],[36.51009,-4.88606],[36.51044,-4.88516],[36.509998,-4.885156]];
  var scene=document.createElement('section');scene.className='maqueta-v84';scene.hidden=true;scene.setAttribute('aria-label','Maqueta textil interactiva del recorrido 1');
  scene.innerHTML='<picture><source media="(min-width: 760px) and (orientation: landscape)" srcset="ovillo/maqueta-v84-horizontal.webp"><img class="maqueta-fondo" src="ovillo/maqueta-v84-vertical.webp" alt="Maqueta artística de Marbella en ganchillo, junto al mar" width="941" height="1672"></picture><svg class="maqueta-hilo" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path class="maqueta-hilo-sombra"/><path class="maqueta-hilo-trazo"/><path class="maqueta-hilo-guia"/><path class="maqueta-hilo-ficha"/></svg><div class="maqueta-puntos" role="group" aria-label="Cinco paradas del recorrido 1"></div><article class="maqueta-ficha" aria-live="polite" hidden><div class="maqueta-capas"><img class="maqueta-memoria" alt=""><img class="maqueta-edificio" alt=""></div><div class="maqueta-ficha-texto"><strong></strong><a>Ver parada →</a><button type="button" class="maqueta-cerrar" aria-label="Cerrar imagen">×</button></div></article>';
  stage.before(scene);
  var ficha=scene.querySelector('.maqueta-ficha'),photo=scene.querySelector('.maqueta-edificio'),memory=scene.querySelector('.maqueta-memoria'),link=ficha.querySelector('a');
  var buttons=stops.map(function(s,i){var b=document.createElement('button');b.type='button';b.className='maqueta-punto';b.innerHTML='<span>'+String(i+1).padStart(2,'0')+'</span>';b.setAttribute('aria-label','Parada '+(i+1)+': '+s.name);b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){openStop(i);});scene.querySelector('.maqueta-puntos').append(b);return b;});
  var selected=0;
  function fit(){
    if(scene.hidden||!scene.clientWidth)return;
    var w=scene.clientWidth,h=scene.clientHeight,wide=desktop.matches;
    // Rotación y proyección coherentes de las coordenadas del recorrido sobre la ilustración.
    // La imagen de ganchillo no es una cartografía topográfica.
    var angle=(wide?-43:-20)*Math.PI/180,cs=Math.cos(angle),sn=Math.sin(angle),origin=wide?[w*.35,h*.49]:[w*.23,h*.41];
    var scale=w*(wide?.31:.38)/(wide?.0066015:.0052327);
    var points=coords.map(function(c){var x=(c[1]-coords[0][1])*Math.cos(36.51*Math.PI/180),y=coords[0][0]-c[0];return [origin[0]+(x*cs-y*sn)*scale,origin[1]+(x*sn+y*cs)*scale*.82];});
    var delta=wide?[[0,0],[0,0],[-13,17],[14,-22],[27,18]]:[[0,0],[0,0],[-23,13],[15,-25],[28,20]];
    var anchors=points.map(function(p,i){return [p[0]+delta[i][0],p[1]+delta[i][1]]});
    buttons.forEach(function(b,i){b.style.left=anchors[i][0]+'px';b.style.top=anchors[i][1]+'px';});
    var svg=scene.querySelector('.maqueta-hilo');svg.setAttribute('viewBox','0 0 '+w+' '+h);
    var d=points.map(function(p,i){return (i?'L':'M')+p.join(' ');}).join(' ');
    svg.querySelectorAll('.maqueta-hilo-sombra,.maqueta-hilo-trazo').forEach(function(path){path.setAttribute('d',d);});
    svg.querySelector('.maqueta-hilo-guia').setAttribute('d',points.map(function(p,i){return 'M'+p.join(' ')+' L'+anchors[i].join(' ')}).join(' '));
    var guide=svg.querySelector('.maqueta-hilo-ficha');
    if(selected<0||ficha.hidden){guide.setAttribute('d','');return;}
    var p=anchors[selected],side=selected%2===0,down=selected===2||selected===4||(wide&&selected===0);
    ficha.classList.toggle('memoria-lateral',side);
    ficha.classList.toggle('memoria-superior',!side);
    ficha.classList.toggle('ficha-debajo',down);
    var fw=ficha.offsetWidth,fh=ficha.offsetHeight;
    var x=side?p[0]-fw*(ficha.classList.contains('tiene-memoria')?(selected===0&&wide?.60:.73):.50):p[0]-fw*.5;
    if(wide&&!side)x=p[0]+34;
    var y=down?p[1]+22:p[1]-fh-16;
    // En móvil el encabezado tiene su propia zona, y todas las tarjetas permanecen dentro del mapa.
    x=Math.max(9,Math.min(w-fw-9,x));y=Math.max(wide?78:h*.22,Math.min(h-fh-12,y));
    ficha.style.left=x+'px';ficha.style.top=y+'px';
    var endX=Math.max(x+10,Math.min(x+fw-10,p[0])),endY=down?y:y+fh;
    guide.setAttribute('d','M'+p.join(' ')+' L'+endX+' '+endY);
  }
  function openStop(i){
    selected=i;var s=stops[i];buttons.forEach(function(b,k){b.setAttribute('aria-pressed',String(k===i));});ficha.hidden=false;ficha.classList.toggle('memoria-lateral',i%2===0);ficha.classList.toggle('memoria-superior',i%2!==0);
    photo.src=s.model||s.photo;photo.alt=s.model?'Recreación artística del Cortijo de Miraflores':'Imagen de '+s.name;
    ficha.classList.toggle('tiene-maqueta',!!s.model);ficha.classList.toggle('tiene-memoria',!!s.memory);
    memory.hidden=!s.memory;
    if(s.memory){memory.src=s.memory;memory.alt='Otra fotografía del mismo lugar en blanco y negro';}else memory.removeAttribute('src');
    ficha.querySelector('strong').textContent=String(i+1).padStart(2,'0')+' · '+s.name;
    link.href='#parada-'+(i+1);fit();
  }
  ficha.querySelector('.maqueta-cerrar').addEventListener('click',function(){var old=selected;selected=-1;ficha.hidden=true;buttons.forEach(function(b){b.setAttribute('aria-pressed','false');});if(old>=0)buttons[old].focus({preventScroll:true});fit();});
  link.addEventListener('click',function(){var n=selected+1;setTimeout(function(){var panel=document.getElementById('paradas-contenido');if(panel)panel.hidden=false;var target=document.getElementById('parada-'+n);if(!target)return;var toggle=target.querySelector('.parada-toggle');if(toggle&&toggle.getAttribute('aria-expanded')==='false')toggle.click();var details=target.querySelector('details');if(details)details.open=true;target.scrollIntoView({block:'start'});},220);});
  var eyebrow=document.querySelector('#inicio .municipal-home-intro .municipal-eyebrow'),oldEyebrow=eyebrow&&eyebrow.textContent;function activate(i){var on=i===0;host.classList.toggle('maqueta-activa',on);scene.hidden=!on;if(eyebrow)eyebrow.textContent=on?'Marbella Diversa':oldEyebrow;if(on){if(selected<0)openStop(0);else fit();}}
  host.querySelectorAll('[data-tejido-route]').forEach(function(b){b.addEventListener('click',function(){activate(Number(b.dataset.tejidoRoute));});});
  var replay=host.querySelector('#tejido-replay');if(replay)replay.addEventListener('click',function(){if(scene.hidden)return;scene.classList.remove('maqueta-replay');void scene.offsetWidth;scene.classList.add('maqueta-replay');openStop(0);});
  if(desktop.addEventListener)desktop.addEventListener('change',fit);else desktop.addListener(fit);
  photo.addEventListener('load',fit);memory.addEventListener('load',fit);openStop(0);activate(0);if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(scene);else window.addEventListener('resize',fit);var credit=host.querySelector('.tejido-credit');if(credit)credit.textContent='Maqueta artística de Marbella · Posición relativa orientativa de las paradas; consulta el recorrido real en su ficha.';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();