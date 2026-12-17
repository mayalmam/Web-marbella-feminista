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
  scene.innerHTML='<picture><source media="(min-width: 760px) and (orientation: landscape)" srcset="ovillo/maqueta-v84-horizontal.webp"><img class="maqueta-fondo" src="ovillo/maqueta-v84-vertical.webp" alt="" aria-hidden="true" width="941" height="1672"></picture><div class="maqueta-geografia" aria-label="Plano geográfico de Marbella"><div class="maqueta-realmap"></div><div class="maqueta-grano"></div><small class="maqueta-atribucion">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></small></div><svg class="maqueta-hilo" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path class="maqueta-hilo-sombra"/><path class="maqueta-hilo-trazo"/><path class="maqueta-guia-pins"/></svg><div class="maqueta-puntos" role="group" aria-label="Cinco paradas del recorrido 1"></div><article class="maqueta-ficha" aria-live="polite" hidden><div class="maqueta-capas"><img class="maqueta-memoria" alt=""><img class="maqueta-edificio" alt=""></div><div class="maqueta-ficha-texto"><strong></strong><a>Ver parada →</a><button type="button" class="maqueta-cerrar" aria-label="Cerrar imagen">×</button></div></article>';
  stage.before(scene);
  var ficha=scene.querySelector('.maqueta-ficha'),photo=scene.querySelector('.maqueta-edificio'),memory=scene.querySelector('.maqueta-memoria'),link=ficha.querySelector('a');
  var buttons=stops.map(function(s,i){var b=document.createElement('button');b.type='button';b.className='maqueta-punto';b.innerHTML='<span>'+String(i+1).padStart(2,'0')+'</span>';b.setAttribute('aria-label','Parada '+(i+1)+': '+s.name);b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){openStop(i);});scene.querySelector('.maqueta-puntos').append(b);return b;});
  var selected=0,map=null,area=scene.querySelector('.maqueta-geografia'),canvas=scene.querySelector('.maqueta-realmap'),mapReady=false;
  if(window.L){map=L.map(canvas,{zoomControl:false,attributionControl:false,dragging:false,scrollWheelZoom:false,doubleClickZoom:false,boxZoom:false,keyboard:false,touchZoom:false,zoomSnap:0,zoomAnimation:false,fadeAnimation:false});L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).on('tileload',function(){mapReady=true;scene.classList.add('geo-ready');}).addTo(map);}

  function fit(){
    if(scene.hidden||!scene.clientWidth)return;
    var w=scene.clientWidth,h=scene.clientHeight,aw=area.clientWidth,ah=area.clientHeight,wide=desktop.matches;
    var angle=wide?-32:-12,rad=angle*Math.PI/180,cos=Math.cos(rad),sin=Math.sin(rad),pitch=.90;
    var size=Math.ceil(Math.hypot(aw,ah)*1.35);
    var cx=aw*(wide?.48:.50),cy=ah*(wide?.43:.43);
    canvas.style.width=canvas.style.height=size+'px';canvas.style.left=cx+'px';canvas.style.top=cy+'px';canvas.style.transform='translate(-50%,-50%) rotate('+angle+'deg) scaleY('+pitch+')';
    var center=[36.5122,-4.8867],points=[];
    // Leaflet Web Mercator, with the same transform applied to the map and all anchors.
    function project(c){var R=6378137;return [R*c[1]*Math.PI/180,-R*Math.log(Math.tan(Math.PI/4+c[0]*Math.PI/360))];}
    var c0=project(center),geo=coords.map(function(c){var p=project(c),x=p[0]-c0[0],y=(p[1]-c0[1])*pitch;return [cos*x-sin*y,sin*x+cos*y];});
    var spanX=Math.max(...geo.map(p=>Math.abs(p[0]))),spanY=Math.max(...geo.map(p=>Math.abs(p[1])));
    var scale=Math.min(aw*.34/spanX,ah*(wide?.31:.25)/spanY)*.84;
    var zoom=Math.log2(scale*2*Math.PI*6378137/256);
    if(map){map.invalidateSize({pan:false,animate:false});map.setView(center,zoom,{animate:false});}
    var left=area.offsetLeft,top=area.offsetTop;
    points=geo.map(p=>[left+cx+p[0]*scale,top+cy+p[1]*scale]);
    var offsets=wide?[[0,0],[0,0],[-22,25],[20,-17],[29,27]]:[[0,0],[0,0],[-19,27],[20,-18],[24,27]];
    var anchors=points.map(function(p,i){return [p[0]+offsets[i][0],p[1]+offsets[i][1]]});
    buttons.forEach(function(b,i){b.style.left=anchors[i][0]+'px';b.style.top=anchors[i][1]+'px';});
    var svg=scene.querySelector('.maqueta-hilo');svg.setAttribute('viewBox','0 0 '+w+' '+h);
    var d=points.map(function(p,i){return (i?'L':'M')+p.join(' ');}).join(' ');
    svg.querySelectorAll('.maqueta-hilo-sombra,.maqueta-hilo-trazo').forEach(path=>path.setAttribute('d',d));
    svg.querySelector('.maqueta-guia-pins').setAttribute('d',points.map((p,i)=>'M'+p.join(' ')+' L'+anchors[i].join(' ')).join(' '));
    if(!map)scene.classList.add('geo-unavailable');
  }
  function openStop(i){
    selected=i;var s=stops[i];buttons.forEach(function(b,k){b.setAttribute('aria-pressed',String(k===i));});ficha.hidden=false;
    photo.src=s.model||s.photo;photo.alt=s.model?'Recreación artística del Cortijo de Miraflores':'Imagen de '+s.name;
    ficha.classList.toggle('tiene-maqueta',!!s.model);ficha.classList.toggle('tiene-memoria',!!s.memory);
    memory.hidden=!s.memory;
    if(s.memory){memory.src=s.memory;memory.alt='Otra fotografía del mismo lugar en blanco y negro';}else memory.removeAttribute('src');
    ficha.querySelector('strong').textContent=String(i+1).padStart(2,'0')+' · '+s.name;
    link.href='#parada-'+(i+1);fit();
  }
  ficha.querySelector('.maqueta-cerrar').addEventListener('click',function(){var old=selected;selected=-1;ficha.hidden=true;buttons.forEach(function(b){b.setAttribute('aria-pressed','false');});if(old>=0)buttons[old].focus({preventScroll:true});});
  link.addEventListener('click',function(){var n=selected+1;setTimeout(function(){var panel=document.getElementById('paradas-contenido');if(panel)panel.hidden=false;var target=document.getElementById('parada-'+n);if(!target)return;var toggle=target.querySelector('.parada-toggle');if(toggle&&toggle.getAttribute('aria-expanded')==='false')toggle.click();var details=target.querySelector('details');if(details)details.open=true;target.scrollIntoView({block:'start'});},220);});
  var eyebrow=document.querySelector('#inicio .municipal-home-intro .municipal-eyebrow'),oldEyebrow=eyebrow&&eyebrow.textContent;function activate(i){var on=i===0;host.classList.toggle('maqueta-activa',on);scene.hidden=!on;if(eyebrow)eyebrow.textContent=on?'Marbella Diversa':oldEyebrow;if(on){if(selected<0)openStop(0);else fit();}}
  host.querySelectorAll('[data-tejido-route]').forEach(function(b){b.addEventListener('click',function(){activate(Number(b.dataset.tejidoRoute));});});
  var replay=host.querySelector('#tejido-replay');if(replay)replay.addEventListener('click',function(){if(scene.hidden)return;scene.classList.remove('maqueta-replay');void scene.offsetWidth;scene.classList.add('maqueta-replay');openStop(0);});
  if(desktop.addEventListener)desktop.addEventListener('change',fit);else desktop.addListener(fit);
  openStop(0);activate(0);if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(scene);else window.addEventListener('resize',fit);var credit=host.querySelector('.tejido-credit');if(credit)credit.textContent='Plano geográfico · Referencias de las paradas; el hilo une los puntos, no es un itinerario peatonal validado.';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();