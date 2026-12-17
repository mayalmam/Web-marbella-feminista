/* v84: escena de maqueta para recorrido 1. Los demás recorridos conservan su mapa. */
(function(){
"use strict";
function init(){
  var host=document.querySelector('#inicio .ovillo-intro'),stage=host&&host.querySelector('.tejido-stage');
  if(!stage||host.querySelector('.maqueta-v84'))return;
  var stops=[{"name":"Cortijo de Miraflores – El Trapiche","photo":"fotosrevista/paradas/01%20Cortijo%20de%20Miraflores%20%E2%80%93%20El%20Trapiche/1_el_cortijo_miraflores.jpg","memory":"fotosrevista/paradas/01%20Cortijo%20de%20Miraflores%20%E2%80%93%20El%20Trapiche/DSC_0050.jpg","model":"ovillo/relieves/cortijo-edificio-v78.webp"},{"name":"Calle Ancha – Plaza del Santo Cristo – Calle Lobatas","photo":"fotosrevista/paradas/02%20Calle%20Ancha%20%E2%80%93%20Plaza%20del%20Santo%20Cristo%20%E2%80%93%20Calle%20Lobatas/2_calle_ancha.jpg","memory":"fotosrevista/Retrato%20urbano%20junto%20al%20caf%C3%A9.png","model":""},{"name":"Plaza de la Victoria","photo":"fotosrevista/paradas/03%20Plaza%20de%20la%20Victoria/3_plaza_victoria.jpg","memory":"","model":""},{"name":"Plaza de los Naranjos – Ayuntamiento","photo":"fotosrevista/paradas/04%20Plaza%20de%20los%20Naranjos%20%E2%80%93%20Ayuntamiento/4_Plaza_naranjos.jpg","memory":"fotosrevista/paradas/04%20Plaza%20de%20los%20Naranjos%20%E2%80%93%20Ayuntamiento/DSC_0132.jpg","model":""},{"name":"Fuente – Ermita de Santiago","photo":"fotosrevista/paradas/05%20Fuente%20%E2%80%93%20Ermita%20de%20Santiago/5_ermita_santiago.jpg","memory":"fotosrevista/paradas/05%20Fuente%20%E2%80%93%20Ermita%20de%20Santiago/DSC_0133.jpg","model":""}];
  var desktop=window.matchMedia('(min-width: 760px) and (orientation: landscape)');
  var geometry={"wide":{"size":[1672,941],"points":[[44.44689,10.74832],[63.25852,39.31234],[60.90112,58.10325],[64.3495,53.54773],[64.61869,58.11053]],"route":[[44.44689,10.74832],[44.48947,9.00113],[44.6821,8.94892],[44.86693,9.09128],[45.53954,10.4294],[45.8685,10.14195],[45.92721,10.0906],[46.08972,9.983],[46.12192,10.06364],[46.16707,10.1217],[46.2199,10.15294],[46.27577,10.15341],[46.32857,10.12172],[46.37315,10.0633],[46.40516,9.98248],[46.42138,9.88732],[46.58406,9.77657],[46.72389,9.68024],[46.91725,9.47509],[48.79012,6.92867],[48.93325,6.70811],[49.05995,6.81498],[49.30696,6.94324],[50.1606,7.87158],[50.23486,7.99098],[51.13609,9.4401],[51.25726,9.63617],[51.35902,9.80805],[51.54291,9.57397],[51.66273,9.76938],[51.8818,10.13217],[52.44489,11.03476],[52.65599,11.37905],[52.86967,11.76497],[53.53258,12.87555],[53.90555,13.55567],[54.07916,13.82798],[54.66338,14.87505],[55.26042,15.97855],[55.77646,17.06094],[56.05339,17.65435],[57.65905,22.82627],[58.6645,26.42032],[58.6918,26.52755],[59.00883,27.75416],[60.02781,32.17792],[60.62321,35.30407],[61.3354,35.05158],[62.20233,34.73279],[62.71536,38.34543],[62.77479,38.31866],[62.79696,38.52015],[62.93947,38.61555],[62.98671,39.35882],[63.2584,39.31224],[62.98671,39.35882],[62.93947,38.61555],[62.79696,38.52015],[62.77479,38.31866],[62.71536,38.34543],[62.79085,38.97535],[62.83863,39.65758],[62.85316,40.69755],[62.9112,42.99368],[62.92434,45.11248],[62.93583,45.9928],[62.97648,48.36738],[62.98372,48.71632],[62.97362,49.68911],[62.91756,49.88217],[62.86547,49.96426],[63.16194,50.79494],[62.93597,51.28232],[63.1348,52.01742],[63.36569,53.06384],[63.1637,53.14848],[63.60617,55.50761],[63.31158,55.6073],[61.98125,56.37551],[61.18554,57.00904],[61.09623,56.81112],[60.81822,57.04982],[60.86035,57.20157],[60.7182,57.36613],[60.51347,57.6027],[60.66515,57.97377],[60.90105,58.10294],[60.66515,57.97377],[60.51347,57.6027],[60.7182,57.36613],[60.86035,57.20157],[60.81822,57.04982],[61.09623,56.81112],[61.18554,57.00904],[61.98125,56.37551],[63.31158,55.6073],[63.60617,55.50761],[63.1637,53.14848],[63.36569,53.06384],[63.91246,52.68028],[64.02574,52.56422],[64.3498,53.54747],[64.02574,52.56422],[63.91246,52.68028],[63.36569,53.06384],[63.1637,53.14848],[63.60617,55.50761],[63.55483,55.60137],[63.68931,56.314],[63.77638,56.76896],[63.92172,57.54836],[64.10157,57.79473],[64.47014,57.57871],[64.54667,57.6944],[64.61869,58.11053]]},"portrait":{"size":[941,1672],"points":[[21.21555,23.27722],[64.08483,43.17722],[59.20608,56.59344],[66.84851,53.27746],[67.55357,56.51662]],"route":[[21.21555,23.27722],[21.27264,22.03367],[21.70402,21.99229],[22.12215,22.08946],[23.66193,23.02631],[24.39425,22.81461],[24.52492,22.7768],[24.88745,22.69669],[24.96152,22.75332],[25.0642,22.79362],[25.18351,22.81467],[25.30897,22.81378],[25.42682,22.79007],[25.52564,22.74754],[25.59573,22.68936],[25.63004,22.62132],[25.99289,22.53896],[26.30473,22.46737],[26.73436,22.3172],[30.8835,20.46486],[31.20002,20.30484],[31.48686,20.37805],[32.04433,20.46382],[33.98153,21.10523],[34.15091,21.18851],[36.20649,22.19926],[36.48288,22.33603],[36.71517,22.45603],[37.1229,22.28549],[37.39625,22.42183],[37.89615,22.67502],[39.18042,23.30452],[39.66201,23.54473],[40.1503,23.81448],[41.66328,24.58971],[42.51574,25.0652],[42.91157,25.25503],[44.24647,25.98683],[45.61138,26.75848],[46.79396,27.5169],[47.42888,27.93283],[51.14827,31.57572],[53.48515,34.10965],[53.54881,34.18531],[54.28773,35.05069],[56.67331,38.17442],[58.07915,40.38463],[59.67272,40.18935],[61.61228,39.9435],[62.84391,42.50152],[62.97677,42.48117],[63.031,42.62398],[63.35309,42.68869],[63.47554,43.21626],[64.08457,43.17714],[63.47554,43.21626],[63.35309,42.68869],[63.031,42.62398],[62.97677,42.48117],[62.84391,42.50152],[63.0273,42.94786],[63.14965,43.43201],[63.20521,44.17133],[63.38617,45.80307],[63.46242,47.30969],[63.50763,47.93552],[63.65128,49.62344],[63.67524,49.87145],[63.67401,50.56353],[63.5524,50.70207],[63.43726,50.7616],[64.12126,51.34585],[63.62463,51.69746],[64.08729,52.21588],[64.62881,52.95501],[64.17714,53.01967],[65.22268,54.68773],[64.56341,54.76513],[61.59327,55.34084],[59.82057,55.80896],[59.61567,55.67017],[58.9967,55.84606],[59.09464,55.95306],[58.77909,56.07323],[58.3246,56.246],[58.67337,56.50656],[59.20592,56.59322],[58.67337,56.50656],[58.3246,56.246],[58.77909,56.07323],[59.09464,55.95306],[58.9967,55.84606],[59.61567,55.67017],[59.82057,55.80896],[61.59327,55.34084],[64.56341,54.76513],[65.22268,54.68773],[64.17714,53.01967],[64.62881,52.95501],[65.84805,52.67016],[66.09985,52.58512],[66.84918,53.27727],[66.09985,52.58512],[65.84805,52.67016],[64.62881,52.95501],[64.17714,53.01967],[65.22268,54.68773],[65.10948,54.75555],[65.42715,55.25941],[65.63269,55.58107],[65.97623,56.13217],[66.38548,56.30343],[67.20831,56.14166],[67.38269,56.22225],[67.55357,56.51662]]},"coordinates":[[36.51608,-4.88933],[36.5122086,-4.885071],[36.51009,-4.88606],[36.51052,-4.88508],[36.5099811,-4.8851036]]};
  var directions=["right","left","upper-right","lower-right","lower-left","upper-left"];
  // Barajado reproducible durante la visita: las fotos no saltan al cambiar de parada.
  for(var k=directions.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=directions[k];directions[k]=directions[j];directions[j]=t;}
  var scene=document.createElement('section');scene.className='maqueta-v84';scene.hidden=true;scene.setAttribute('aria-label','Maqueta textil interactiva del recorrido 1');
  scene.innerHTML='<picture><source media="(min-width: 760px) and (orientation: landscape)" srcset="ovillo/maqueta-v89-horizontal.webp"><img class="maqueta-fondo" src="ovillo/maqueta-v89-vertical.webp" alt="Maqueta textil de Marbella basada en calles, edificios y costa de OpenStreetMap" width="941" height="1672"></picture><svg class="maqueta-hilo" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path class="maqueta-hilo-sombra"/><path class="maqueta-hilo-trazo"/><path class="maqueta-hilo-guia"/><path class="maqueta-hilo-ficha"/><g class="maqueta-anclas"/></svg><div class="maqueta-puntos" role="group" aria-label="Cinco paradas del recorrido 1"></div><article class="maqueta-ficha" aria-live="polite" hidden><div class="maqueta-capas"><img class="maqueta-memoria" alt=""><img class="maqueta-edificio" alt=""></div><div class="maqueta-ficha-texto"><strong></strong><a>Ver parada →</a><button type="button" class="maqueta-cerrar" aria-label="Cerrar imagen">×</button></div></article>';
  stage.before(scene);
  var ficha=scene.querySelector('.maqueta-ficha'),photo=scene.querySelector('.maqueta-edificio'),memory=scene.querySelector('.maqueta-memoria'),link=ficha.querySelector('a');
  var buttons=stops.map(function(s,i){var b=document.createElement('button');b.type='button';b.className='maqueta-punto';b.innerHTML='<span>'+String(i+1).padStart(2,'0')+'</span>';b.setAttribute('aria-label','Parada '+(i+1)+': '+s.name);b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){openStop(i);});scene.querySelector('.maqueta-puntos').append(b);return b;});
  var selected=0;
  function fit(){
    if(scene.hidden||!scene.clientWidth)return;
    var w=scene.clientWidth,h=scene.clientHeight,wide=desktop.matches;
    var map=wide?geometry.wide:geometry.portrait;
    var scale=Math.max(w/map.size[0],h/map.size[1]),iw=map.size[0]*scale,ih=map.size[1]*scale;
    var project=function(p){return [(w-iw)/2+p[0]*iw/100,(h-ih)/2+p[1]*ih/100]};
    var points=map.points.map(project);
    // Las etiquetas se separan de los anclajes verdaderos solo cuando se solapan.
    var delta=wide?[[0,0],[0,0],[-24,22],[10,-28],[35,25]]:[[0,0],[0,0],[-25,15],[11,-24],[29,24]];
    var anchors=points.map(function(p,i){return [p[0]+delta[i][0],p[1]+delta[i][1]]});
    buttons.forEach(function(b,i){b.style.left=anchors[i][0]+'px';b.style.top=anchors[i][1]+'px';});
    var svg=scene.querySelector('.maqueta-hilo');svg.setAttribute('viewBox','0 0 '+w+' '+h);
    var d=map.route.map(project).map(function(p,i){return (i?'L':'M')+p.join(' ');}).join(' ');
    svg.querySelectorAll('.maqueta-hilo-sombra,.maqueta-hilo-trazo').forEach(function(path){path.setAttribute('d',d);});
    svg.querySelector('.maqueta-hilo-guia').setAttribute('d',points.map(function(p,i){return 'M'+p.join(' ')+' L'+anchors[i].join(' ')}).join(' '));
    svg.querySelector('.maqueta-anclas').innerHTML=points.map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="#68366d" stroke="#fff9ee" stroke-width="1"/>'}).join('');
    var guide=svg.querySelector('.maqueta-hilo-ficha');
    if(selected<0||ficha.hidden){guide.setAttribute('d','');return;}
    var p=anchors[selected],fw=ficha.offsetWidth,fh=ficha.offsetHeight,gap=24;
    var options=[[p[0]+gap,p[1]-fh/2],[p[0]-fw-gap,p[1]-fh/2],[p[0]+gap,p[1]-fh-gap],[p[0]+gap,p[1]+gap],[p[0]-fw-gap,p[1]+gap],[p[0]-fw-gap,p[1]-fh-gap]];
    var title=document.querySelector('#inicio .municipal-home-intro'),sr=scene.getBoundingClientRect(),tr=title&&title.getBoundingClientRect();
    var box=tr?[tr.left-sr.left,tr.top-sr.top,tr.right-sr.left,tr.bottom-sr.top]:[0,0,0,0];
    var best=null,score=Infinity;
    options.forEach(function(q,k){
      var x=Math.max(9,Math.min(w-fw-9,q[0])),y=Math.max(8,Math.min(h-fh-12,q[1]));
      var sc=Math.hypot(x-q[0],y-q[1])*2+(k===directions.indexOf(ficha.dataset.direction)?0:8);
      var ov=Math.max(0,Math.min(x+fw,box[2])-Math.max(x,box[0]))*Math.max(0,Math.min(y+fh,box[3])-Math.max(y,box[1]));
      sc+=ov*.1;
      anchors.forEach(function(a){if(a[0]>x-20&&a[0]<x+fw+20&&a[1]>y-20&&a[1]<y+fh+20)sc+=300});
      if(sc<score){score=sc;best=[x,y];}
    });
    var x=best[0],y=best[1];ficha.style.left=x+'px';ficha.style.top=y+'px';
    var endX=Math.max(x,Math.min(x+fw,p[0])),endY=Math.max(y,Math.min(y+fh,p[1]));
    guide.setAttribute('d','M'+p.join(' ')+' L'+endX+' '+endY);
  }
  function openStop(i){
    selected=i;var s=stops[i];buttons.forEach(function(b,k){b.setAttribute('aria-pressed',String(k===i));});ficha.hidden=false;ficha.dataset.direction=directions[i];
    photo.src=s.model||s.photo;photo.alt=s.model?'Recreación artística del Cortijo de Miraflores':'Imagen de '+s.name;
    ficha.classList.toggle('tiene-maqueta',!!s.model);ficha.classList.toggle('tiene-memoria',!!s.memory);
    memory.hidden=!s.memory;
    if(s.memory){memory.src=s.memory;memory.alt='Fotografía de memoria en blanco y negro';}else memory.removeAttribute('src');
    ficha.querySelector('strong').textContent=String(i+1).padStart(2,'0')+' · '+s.name;
    link.href='#parada-'+(i+1);fit();
  }
  ficha.querySelector('.maqueta-cerrar').addEventListener('click',function(){var old=selected;selected=-1;ficha.hidden=true;buttons.forEach(function(b){b.setAttribute('aria-pressed','false');});if(old>=0)buttons[old].focus({preventScroll:true});fit();});
  link.addEventListener('click',function(){var n=selected+1;setTimeout(function(){var panel=document.getElementById('paradas-contenido');if(panel)panel.hidden=false;var target=document.getElementById('parada-'+n);if(!target)return;var toggle=target.querySelector('.parada-toggle');if(toggle&&toggle.getAttribute('aria-expanded')==='false')toggle.click();var details=target.querySelector('details');if(details)details.open=true;target.scrollIntoView({block:'start'});},220);});
  var eyebrow=document.querySelector('#inicio .municipal-home-intro .municipal-eyebrow'),oldEyebrow=eyebrow&&eyebrow.textContent;function activate(i){var on=i===0;host.classList.toggle('maqueta-activa',on);scene.hidden=!on;if(eyebrow)eyebrow.textContent=on?'Marbella Diversa':oldEyebrow;if(on){if(selected<0)openStop(0);else fit();}}
  host.querySelectorAll('[data-tejido-route]').forEach(function(b){b.addEventListener('click',function(){activate(Number(b.dataset.tejidoRoute));});});
  var replay=host.querySelector('#tejido-replay');if(replay)replay.addEventListener('click',function(){if(scene.hidden)return;scene.classList.remove('maqueta-replay');void scene.offsetWidth;scene.classList.add('maqueta-replay');openStop(0);});
  if(desktop.addEventListener)desktop.addEventListener('change',fit);else desktop.addListener(fit);
  photo.addEventListener('load',fit);memory.addEventListener('load',fit);openStop(0);activate(0);if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(scene);else window.addEventListener('resize',fit);var credit=host.querySelector('.tejido-credit');if(credit)credit.innerHTML='Maqueta textil sobre cartografía de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> · Trayecto peatonal calculado, pendiente de validación presencial.';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

