/* v84: escena de maqueta para recorrido 1. Los demás recorridos conservan su mapa. */
(function(){
"use strict";
function init(){
  var host=document.querySelector('#inicio .ovillo-intro'),stage=host&&host.querySelector('.tejido-stage');
  if(!stage||host.querySelector('.maqueta-v84'))return;
  var stops=[{"name":"Cortijo de Miraflores – El Trapiche","photo":"fotosrevista/paradas/01%20Cortijo%20de%20Miraflores%20%E2%80%93%20El%20Trapiche/1_el_cortijo_miraflores.jpg","memory":"fotosrevista/paradas/01%20Cortijo%20de%20Miraflores%20%E2%80%93%20El%20Trapiche/DSC_0050.jpg","model":"ovillo/relieves/cortijo-edificio-v78.webp"},{"name":"Calle Ancha – Plaza del Santo Cristo – Calle Lobatas","photo":"fotosrevista/paradas/02%20Calle%20Ancha%20%E2%80%93%20Plaza%20del%20Santo%20Cristo%20%E2%80%93%20Calle%20Lobatas/2_calle_ancha.jpg","memory":"fotosrevista/Retrato%20urbano%20junto%20al%20caf%C3%A9.png","model":""},{"name":"Plaza de la Victoria","photo":"fotosrevista/paradas/03%20Plaza%20de%20la%20Victoria/3_plaza_victoria.jpg","memory":"","model":""},{"name":"Plaza de los Naranjos – Ayuntamiento","photo":"fotosrevista/paradas/04%20Plaza%20de%20los%20Naranjos%20%E2%80%93%20Ayuntamiento/4_Plaza_naranjos.jpg","memory":"fotosrevista/paradas/04%20Plaza%20de%20los%20Naranjos%20%E2%80%93%20Ayuntamiento/DSC_0132.jpg","model":""},{"name":"Fuente – Ermita de Santiago","photo":"fotosrevista/paradas/05%20Fuente%20%E2%80%93%20Ermita%20de%20Santiago/5_ermita_santiago.jpg","memory":"fotosrevista/paradas/05%20Fuente%20%E2%80%93%20Ermita%20de%20Santiago/DSC_0133.jpg","model":""}];
  var desktop=window.matchMedia('(min-width: 760px) and (orientation: landscape)');
  var pointsPortrait=[[17,72],[38,60],[55,48],[71,36],[84,23]],pointsWide=[[34,78],[47,67],[57,54],[70,39],[82,23]];
  var scene=document.createElement('section');scene.className='maqueta-v84';scene.hidden=true;scene.setAttribute('aria-label','Maqueta textil interactiva del recorrido 1');
  scene.innerHTML='<picture><source media="(min-width: 760px) and (orientation: landscape)" srcset="ovillo/maqueta-v84-horizontal.webp"><img class="maqueta-fondo" src="ovillo/maqueta-v84-vertical.webp" alt="Maqueta artística de Marbella en ganchillo, junto al mar" width="941" height="1672"></picture><svg class="maqueta-hilo" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path class="maqueta-hilo-sombra"/><path class="maqueta-hilo-trazo"/></svg><div class="maqueta-puntos" role="group" aria-label="Cinco paradas del recorrido 1"></div><article class="maqueta-ficha" aria-live="polite" hidden><div class="maqueta-capas"><img class="maqueta-memoria" alt=""><img class="maqueta-edificio" alt=""></div><div class="maqueta-ficha-texto"><strong></strong><a>Ver parada →</a><button type="button" class="maqueta-cerrar" aria-label="Cerrar imagen">×</button></div></article>';
  stage.before(scene);
  var ficha=scene.querySelector('.maqueta-ficha'),photo=scene.querySelector('.maqueta-edificio'),memory=scene.querySelector('.maqueta-memoria'),link=ficha.querySelector('a');
  var buttons=stops.map(function(s,i){var b=document.createElement('button');b.type='button';b.className='maqueta-punto';b.innerHTML='<span>'+String(i+1).padStart(2,'0')+'</span>';b.setAttribute('aria-label','Parada '+(i+1)+': '+s.name);b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){openStop(i);});scene.querySelector('.maqueta-puntos').append(b);return b;});
  var selected=0;
  function fit(){
    var points=desktop.matches?pointsWide:pointsPortrait;
    buttons.forEach(function(b,i){b.style.left=points[i][0]+'%';b.style.top=points[i][1]+'%';});
    // El hilo es una representación artística; las posiciones no son coordenadas de navegación.
    var p=points.map(function(x){return [x[0]*10,x[1]*10];});
    var d='M'+p[0].join(' ');
    for(var i=1;i<p.length;i++){var a=p[i-1],b=p[i];d+=' C'+(a[0]+(b[0]-a[0])*.25)+' '+(a[1]-62)+' '+(b[0]-38)+' '+(b[1]+35)+' '+b.join(' ');}
    scene.querySelectorAll('.maqueta-hilo path').forEach(function(path){path.setAttribute('d',d);});
    if(selected>=0){var positions=[[49,69],[62,52],[6,42],[8,28],[7,29]];ficha.style.setProperty('--pos-x',positions[selected][0]+'%');ficha.style.setProperty('--pos-y',positions[selected][1]+'%');}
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
  openStop(0);activate(0);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();