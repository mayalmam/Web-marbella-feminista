/* Marbella Diversa · Portada tejida interactiva v54.
   Reutiliza el plano y las coordenadas del prototipo v50.
   Sin alterar fotografías de archivo, textos o historias. */
(function(){
"use strict";
function init(){
  var host=document.querySelector('#inicio .ovillo-intro');
  if(!host||host.dataset.tejidoReady)return;
  host.dataset.tejidoReady="1";
  var pts=[[610,220],[760,400],[695,510],[755,540],[815,565],[850,650],[910,580],[960,520],[900,510],[1010,490],[780,670],[730,740],[865,745]];
  var names=[
  "Cortijo de Miraflores – El Trapiche",
  "Calle Ancha – Plaza del Santo Cristo – Calle Lobatas",
  "Plaza de la Victoria",
  "Plaza de los Naranjos – Ayuntamiento",
  "Fuente – Ermita de Santiago",
  "Capilla de San Juan de Dios – Hospitalillo",
  "Calle Pelleja – Calle Apartada – Calle Soledad",
  "Hospital de Bazán – Museo del Grabado – Convento de la Trinidad",
  "Plaza de la Iglesia",
  "Muralla – Puente de Málaga – Arroyo de la Represa",
  "Calle Miguel Cano – Alameda",
  "Avenida del Mar – Parque de los Enamorados",
  "El Fuerte"
  ];
  var relatosPorParada={"1":4,"2":1,"3":1,"4":2,"6":1,"7":2,"9":1,"11":1};
  var photos={};
  document.querySelectorAll('img[src*="fotosrevista/paradas/"]').forEach(function(img){
    var src=img.getAttribute('src')||"";
    var m=src.match(/\/paradas\/(0[1-9]|1[0-3])(?:%20|\s)/);
    if(m&&!photos[Number(m[1])])photos[Number(m[1])]=src;
  });
  var groups=[[1,2,3,4,5],[5,6,7,8,9],[9,10,11,12,13]];
  var labels=["Del Cortijo al centro histórico","Agua, cuidados y memoria social","De la plaza al mar"];
  var destinations=["#ruta-uno","#mapa-agua","#ruta-tres"];
  var thumbFallback='imagenes/mapa_marbella.png';
  function imgFor(n){return photos[n]||thumbFallback;}
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function path(ids){return ids.map(function(n,i){return (i?'L':'M')+pts[n-1][0]+' '+pts[n-1][1];}).join(' ');}
  var lines=groups.map(function(g,i){return '<path class="tejido-thread" data-thread="'+i+'" d="'+path(g)+'"/>';}).join('');
  var nodes=pts.map(function(p,i){
    var n=i+1;
    return '<g class="tejido-stop" role="link" tabindex="0" data-stop="'+n+'" style="--n:'+i+'" aria-label="Parada '+n+': '+esc(names[i])+'. Descubrir historia"><title>Parada '+n+': '+esc(names[i])+'</title><circle class="outer" cx="'+p[0]+'" cy="'+p[1]+'" r="22"/><circle class="inner" cx="'+p[0]+'" cy="'+p[1]+'" r="18"/><text x="'+p[0]+'" y="'+(p[1]+6)+'" text-anchor="middle">'+(n<10?'0':'')+n+'</text></g>';
  }).join('');
  var preview=[1,3,5].map(function(n,i){return '<div class="tejido-preview p'+(i+1)+'" aria-hidden="true"><img src="'+esc(imgFor(n))+'" alt=""></div>';}).join('');
  host.innerHTML=
    '<div class="tejido-stage" id="tejido-stage" aria-label="Mapa textil interactivo con cinco paradas de Marbella">'+
      '<svg class="tejido-map" viewBox="0 0 1664 917" preserveAspectRatio="xMidYMid slice" aria-label="Detalle del plano ilustrado de Marbella con sus cinco paradas" role="group">'+
      '<image class="tejido-base" href="ovillo/mapa-ganchillo-v55.webp" x="0" y="0" width="1664" height="917"/>'+
      
      lines+nodes+'<path class="tejido-callout" fill="none" stroke-width="5" stroke-linecap="round" visibility="hidden" pointer-events="none"/></svg>'+
      '<svg class="tejido-yarn" viewBox="0 0 120 115" aria-hidden="true"><defs><radialGradient id="tejido-ball-fill" cx=".28" cy=".2"><stop stop-color="#b98ac8"/><stop offset="1" stop-color="#68417a"/></radialGradient><clipPath id="tejido-ball-clip"><circle cx="47" cy="58" r="37"/></clipPath></defs><path d="M64 88Q93 105 111 75T119 46" fill="none" stroke="#88599a" stroke-width="4"/><circle cx="47" cy="58" r="37" fill="url(#tejido-ball-fill)"/><g clip-path="url(#tejido-ball-clip)" fill="none" stroke="#633477" stroke-width="2.7">'+
      [0,25,50,75,100,125,150].map(function(a){return '<ellipse cx="47" cy="58" rx="15" ry="38" transform="rotate('+a+' 47 58)"/>';}).join('')+
      '</g></svg>'+preview+
      '<a href="#parada-1" class="tejido-photo" id="tejido-photo" aria-live="polite"><img src="" alt=""><strong></strong><small class="tejido-relatos-count"></small><span>Descubrir la historia →</span></a>'+
      '<div class="tejido-message" id="tejido-message">Ahora te toca a ti</div>'+
    '<a class="tejido-personaje" href="#historias-relato-9" data-open-relato="9" aria-label="Leer relato de Teresita la sombrillera" hidden><svg viewBox="70 145 1070 1100" role="img" aria-label="Teresita la sombrillera con su perro y sombrilla"><defs><clipPath id="teresita-recorte"><path d="M 505 194 Q 486 153 446 165 Q 347 175 326 248 L 329 280 Q 293 262 276 305 Q 257 345 298 369 Q 274 400 316 426 Q 344 442 382 434 Q 322 460 288 514 L 244 583 L 219 633 L 194 690 Q 170 723 139 739 L 91 765 Q 78 777 92 782 L 106 779 Q 88 796 100 799 Q 115 801 135 786 Q 128 802 141 798 L 181 771 Q 218 745 241 707 L 260 734 L 254 780 L 272 802 L 235 892 L 202 951 L 192 916 Q 183 880 174 898 Q 155 933 171 976 L 186 989 L 123 1046 L 164 1088 L 128 1131 Q 117 1150 142 1174 L 159 1187 L 154 1215 Q 152 1231 178 1231 L 199 1226 L 205 1190 L 235 1210 L 245 1167 L 238 1140 L 251 1128 L 268 1156 L 251 1195 L 250 1223 Q 260 1237 286 1225 L 291 1200 L 288 1169 L 336 1164 L 370 1166 L 378 1218 Q 382 1242 411 1237 L 421 1223 L 413 1170 L 443 1168 L 462 1218 Q 469 1233 499 1230 Q 520 1224 513 1213 L 490 1195 L 474 1158 L 613 1138 L 638 1182 L 641 1215 Q 648 1236 680 1231 Q 697 1230 712 1212 L 777 1182 Q 813 1159 805 1148 Q 795 1132 773 1141 L 727 1148 L 700 1116 L 747 1101 L 729 1024 Q 811 1083 899 1079 L 907 1103 Q 915 1125 928 1111 Q 938 1099 925 1076 Q 1078 1053 1126 841 Q 1130 830 1114 830 Q 1080 827 1069 821 Q 1038 825 1019 799 L 1009 796 L 1002 807 Q 951 825 903 804 L 897 800 L 885 812 L 847 822 L 830 803 L 777 675 Q 782 668 792 660 Q 809 668 807 682 L 799 691 Q 813 705 821 681 Q 825 655 799 641 Q 787 604 757 605 Q 721 606 663 630 Q 652 548 620 482 Q 583 440 535 420 L 542 382 Q 554 368 574 362 Q 601 350 595 329 L 585 310 L 588 298 L 581 285 Q 599 268 583 259 L 551 245 Q 542 216 505 194 Z"/></clipPath></defs><image href="fotosrevista/relatos/9_Teresita_la_sombrillera.png" width="1254" height="1254" clip-path="url(#teresita-recorte)"/></svg></a><a class="tejido-personaje-ficha" href="#parada-9" data-personaje-parada hidden><img src="'+esc(imgFor(9))+'" alt="Plaza de la Iglesia" style="display:block;width:100%;height:clamp(28px,6vw,65px);object-fit:cover;border-radius:4px;margin-bottom:4px"><strong>09 · Plaza de la Iglesia</strong><span>Descubrir parada →</span></a>' + '</div>'+
    '<div class="tejido-bottom"><p id="tejido-progress" aria-live="polite">Has tejido 0 de 5 historias.</p><button id="tejido-replay" type="button">↻ Ver presentación</button></div>'+
    '<div class="tejido-routes" role="group" aria-label="Tres recorridos para explorar Marbella">'+
      labels.map(function(t,i){return '<button type="button" class="tejido-route" data-tejido-route="'+i+'" aria-pressed="false"><span>Recorrido 0'+(i+1)+'</span><small>'+esc(t)+'</small></button>';}).join('')+
    '</div>'+
    '<p class="tejido-route-detail" id="tejido-route-detail">Elige un recorrido o descubre cualquiera de las 5 paradas directamente en el mapa.</p>'+
    '<p class="tejido-credit">Mapa artístico de Marbella · Posiciones ilustrativas, no apto para orientación</p>';
  var stage=host.querySelector('#tejido-stage'),card=host.querySelector('#tejido-photo'),msg=host.querySelector('#tejido-message');
  var figura=stage.querySelector('.tejido-personaje'),ficha=stage.querySelector('.tejido-personaje-ficha');var callout=stage.querySelector('.tejido-callout');function hideLine(){callout.setAttribute('visibility','hidden');}function placeSide(el,item){var sr=stage.getBoundingClientRect(),r=item.getBoundingClientRect(),x=r.left+r.width/2-sr.left,y=r.top+r.height/2-sr.top,w=el.offsetWidth,h=el.offsetHeight,right=x<sr.width/2,left=right?sr.width-w-5:5,top=Math.max(5,Math.min(sr.height-h-5,y-h/2));el.style.transform='none';el.style.left=left+'px';el.style.top=top+'px';var end=right?left:left+w,ey=top+h/2,map=stage.querySelector('.tejido-map'),matrix=map.getScreenCTM();if(!matrix){hideLine();return;}var inverse=matrix.inverse();function mapPoint(px,py){var pt=map.createSVGPoint();pt.x=sr.left+px;pt.y=sr.top+py;var p=pt.matrixTransform(inverse);return p.x+' '+p.y;}callout.setAttribute('d','M'+mapPoint(x,y)+' C'+mapPoint((x+end)/2,y)+' '+mapPoint((x+end)/2,ey)+' '+mapPoint(end,ey));callout.setAttribute('stroke',['#805297','#536744','#527e91'][selected]);callout.setAttribute('visibility','visible');}function hidePersonaje(){hideLine();figura.hidden=true;ficha.hidden=true;}var representatives={1:5,2:7,3:12,4:11,6:10,7:1,9:9,11:8};var originalSvg=figura.querySelector('svg');var portrait=document.createElement('img');portrait.className='tejido-retrato-provisional';portrait.hidden=true;figura.appendChild(portrait);function showPersonaje(item){var n=Number(item.dataset.stop),id=representatives[n],page=document.querySelector('.cuaderno-pagina[data-pagina="'+id+'"]'),source=page&&page.querySelector('img'),title=page&&page.querySelector('h3');figura.href='#historias-relato-'+id;figura.dataset.openRelato=id;figura.setAttribute('aria-label','Leer relato: '+(title?title.textContent:id));originalSvg.style.display=id===9?'':'none';portrait.hidden=id===9;if(id!==9&&source){portrait.src=source.getAttribute('src');portrait.alt=title?title.textContent:'';}ficha.href='#parada-'+n;ficha.dataset.personajeParada=n;ficha.querySelector('img').src=imgFor(n);ficha.querySelector('img').alt=names[n-1];ficha.querySelector('strong').textContent=String(n).padStart(2,'0')+' · '+names[n-1];var sr=stage.getBoundingClientRect(),r=item.getBoundingClientRect(),x=r.left+r.width/2-sr.left,y=r.top+r.height/2-sr.top;figura.style.left=(x+(x<sr.width/2?-1:1)*sr.width*.09)+'px';figura.style.top=y+'px';ficha.style.left=Math.max(8,Math.min(sr.width-8,x))+'px';figura.hidden=false;ficha.hidden=false;figura.classList.toggle('is-provisional',id!==9);if(id!==9){var pw=figura.offsetWidth,ph=figura.offsetHeight;figura.style.left=(x<sr.width/2?pw/2+8:sr.width-pw/2-8)+'px';figura.style.top=Math.max(ph+8,Math.min(sr.height-8,y))+'px';}else{var tw=figura.offsetWidth,th=figura.offsetHeight;figura.style.left=(x<sr.width/2?tw/2+8:sr.width-tw/2-8)+'px';figura.style.top=Math.max(th+8,Math.min(sr.height-8,y))+'px';}var fw=ficha.offsetWidth,fh=ficha.offsetHeight;ficha.style.left=Math.max(4,Math.min(sr.width-fw-4,x+Math.min(sr.width*.13,115)))+'px';ficha.style.top=Math.max(4,Math.min(sr.height-fh-4,y-fh-8))+'px';}ficha.addEventListener('click',function(e){e.preventDefault();gotoStop(Number(ficha.dataset.personajeParada));});var progress=host.querySelector('#tejido-progress'),detail=host.querySelector('#tejido-route-detail'),selected=0,active=null,closeDelay=0,steps=[];

  // v77 · piloto de memoria en capas, exclusivamente en la parada 01.
  var pilotStop=host.querySelector('.tejido-stop[data-stop="1"]');
  var archive=document.querySelector('#parada-1 .archive-photo img');
  var pilotStories=[2,5,6].map(function(id){
    var p=document.querySelector('.cuaderno-pagina[data-pagina="'+id+'"]');
    var img=p&&p.querySelector('img'), title=p&&p.querySelector('h3');
    return {id:id,src:img?img.getAttribute('src'):'',title:title?title.textContent:''};
  }).filter(function(p){return p.src&&p.title;});
  function storyLink(p,kind){
    return '<a class="'+kind+'" href="#historias-relato-'+p.id+'" data-open-relato="'+p.id+'"><img src="'+esc(p.src)+'" alt="" loading="lazy"><strong>'+esc(p.title)+'</strong><span>Leer relato →</span></a>';
  }
  var svg=stage.querySelector('.tejido-map'),base=svg.querySelector('.tejido-base');
  // v82: encuadre vertical centrado en las paradas. Mantiene el sistema original de coordenadas.
  var zoomWidths=[1664,1050,760],zoomLevel=1;
  var zoomControls=document.createElement('div');zoomControls.className='tejido-zoom';zoomControls.setAttribute('role','group');zoomControls.setAttribute('aria-label','Ajustar ampliación del mapa');
  zoomControls.innerHTML='<button type="button" data-map-zoom="-1" aria-label="Alejar mapa" title="Alejar mapa">−</button><button type="button" data-map-zoom="1" aria-label="Acercar mapa" title="Acercar mapa">+</button>';
  stage.appendChild(zoomControls);
  function fitMap(){
    var w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
    var portrait=w/h<1;
    stage.classList.toggle('is-portrait-map',portrait);zoomControls.hidden=!portrait;
    if(portrait){
      var cropW=zoomWidths[zoomLevel],left=Math.max(0,Math.min(1664-cropW,810-cropW/2));
      svg.setAttribute('viewBox',[left,0,cropW,917].join(' '));
      svg.setAttribute('preserveAspectRatio','xMidYMid meet');
      stage.style.setProperty('--map-art-height',Math.min(h,917*w/cropW)+'px');
      zoomControls.querySelector('[data-map-zoom="-1"]').disabled=zoomLevel===0;
      zoomControls.querySelector('[data-map-zoom="1"]').disabled=zoomLevel===zoomWidths.length-1;
    }else{
      svg.setAttribute('viewBox','0 0 1664 917');svg.setAttribute('preserveAspectRatio','xMidYMid slice');
      stage.style.removeProperty('--map-art-height');
    }
  }
  zoomControls.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){clearSteps();reset();hideCard(true);zoomLevel=Math.max(0,Math.min(zoomWidths.length-1,zoomLevel+Number(b.dataset.mapZoom)));fitMap();});});
  fitMap();window.addEventListener('resize',fitMap);if(typeof ResizeObserver!=='undefined')new ResizeObserver(fitMap).observe(stage);
  base.insertAdjacentHTML('afterend','<defs><clipPath id="cortijo-layer-clip"><path d="M470 132 Q504 103 580 110 L660 126 Q735 142 740 216 L733 263 Q690 306 600 307 L520 285 Q467 265 460 211Z"/></clipPath></defs><g class="cortijo-lift" aria-hidden="true" pointer-events="none"><path class="cortijo-shadow" d="M470 132 Q504 103 580 110 L660 126 Q735 142 740 216 L733 263 Q690 306 600 307 L520 285 Q467 265 460 211Z"/><g class="cortijo-depth"><path class="cortijo-depth-bottom" d="M470 132 Q504 103 580 110 L660 126 Q735 142 740 216 L733 263 Q690 306 600 307 L520 285 Q467 265 460 211Z"/><path class="cortijo-depth-top" d="M470 132 Q504 103 580 110 L660 126 Q735 142 740 216 L733 263 Q690 306 600 307 L520 285 Q467 265 460 211Z"/><path class="cortijo-depth-stitch" d="M470 132 Q504 103 580 110 L660 126 Q735 142 740 216 L733 263 Q690 306 600 307 L520 285 Q467 265 460 211Z"/></g><g class="cortijo-lift-surface"><image href="'+esc(base.getAttribute('href'))+'" width="1664" height="917" clip-path="url(#cortijo-layer-clip)"/><path d="M470 132 Q504 103 580 110 L660 126 Q735 142 740 216 L733 263 Q690 306 600 307 L520 285 Q467 265 460 211Z" fill="none" stroke="#fff9ee" stroke-width="5" stroke-dasharray="9 6"/></g></g>');
  svg.insertAdjacentHTML('beforeend','<g class="cortijo-links" aria-hidden="true" pointer-events="none" fill="none" stroke="#805297" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 7"><path class="cortijo-memory-line" d="M587 207 C490 183 410 173 348 173"/><path class="cortijo-story-line" d="M634 207 C870 110 1070 172 1300 173"/></g>');
  var floats=document.createElement('div');floats.className='cortijo-floats';floats.hidden=true;
  floats.classList.add('cortijo-diorama');
  floats.innerHTML='<a class="cortijo-float-photo cortijo-model" href="#parada-1" aria-label="Descubrir el Cortijo de Miraflores"><img src="ovillo/relieves/cortijo-edificio-v78.webp" alt="Miniatura artística del Cortijo de Miraflores"><span class="cortijo-model-hint">Ver parada</span></a>'+(pilotStories.find(function(p){return p.id===5;})?'<a class="cortijo-float-story cortijo-model" href="#historias-relato-5" data-open-relato="5" aria-label="Leer De nuevo sobre la niña del cortijo"><img src="ovillo/relieves/cortijo-nina-v78.webp" alt="La niña del Cortijo"><span class="cortijo-model-hint">Leer relato</span></a>':'');
  stage.appendChild(floats);
  var panel=document.createElement('section');panel.className='cortijo-panel';panel.id='cortijo-capas';panel.hidden=true;panel.setAttribute('aria-label','Capas de memoria del Cortijo');
  panel.innerHTML='<div class="cortijo-panel-head"><div><h3>01 · Cortijo de Miraflores</h3><p>El hilo descubre la memoria del lugar.</p></div><button type="button" class="cortijo-close" aria-label="Cerrar capas del Cortijo">Cerrar ×</button></div><div class="cortijo-modes" role="group" aria-label="Capas visibles"><button type="button" data-cortijo-mode="present">Presente</button><button type="button" data-cortijo-mode="memory">Memoria</button><button type="button" data-cortijo-mode="stories">Relatos</button><button type="button" data-cortijo-mode="all">Todas las capas</button></div><button type="button" class="cortijo-3d-open" aria-haspopup="dialog">Explorar maqueta 3D</button><div class="cortijo-memory"><figure><img src="'+esc(imgFor(1))+'" alt="Vista del Cortijo de Miraflores"><figcaption>Vista del lugar en blanco y negro · <a href="#parada-1" class="cortijo-stop-link">Ver parada</a></figcaption></figure>'+(archive?'<figure><img src="'+esc(archive.getAttribute('src'))+'" alt="'+esc(archive.alt)+'" loading="lazy"><figcaption>Archivo temático rural. No se ha confirmado que sea el Cortijo.</figcaption></figure>':'')+'</div><div class="cortijo-stories">'+pilotStories.map(function(p){return storyLink(p,'cortijo-story');}).join('')+'</div><p class="cortijo-present"><a href="#parada-1" class="cortijo-stop-link">Descubrir la parada 01 →</a></p>';
  stage.insertAdjacentElement('afterend',panel);
  var pilotTrigger=document.createElement('button');pilotTrigger.type='button';pilotTrigger.className='cortijo-trigger';pilotTrigger.textContent='Explorar las capas del Cortijo';pilotTrigger.setAttribute('aria-controls',panel.id);pilotTrigger.setAttribute('aria-expanded','false');
  host.querySelector('.tejido-bottom').appendChild(pilotTrigger);
  var pilotMode='all';
  function setPilotMode(mode){
    pilotMode=mode;stage.dataset.cortijoMode=mode;panel.dataset.mode=mode;
    panel.querySelectorAll('[data-cortijo-mode]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.cortijoMode===mode));});
  }
  function closePilot(){
    stage.classList.remove('has-cortijo');panel.hidden=true;floats.hidden=true;pilotTrigger.setAttribute('aria-expanded','false');
  }
  function openPilot(){
    clearSteps();reset();hideCard(true);active=1;
    pilotStop.classList.add('is-active');setPilotMode('all');
    panel.hidden=false;floats.hidden=false;stage.classList.add('has-cortijo');pilotTrigger.setAttribute('aria-expanded','true');
  }
  pilotTrigger.addEventListener('click',function(){openPilot();});
  panel.querySelector('.cortijo-close').addEventListener('click',function(){hideCard(true);pilotTrigger.focus();});
  panel.querySelectorAll('[data-cortijo-mode]').forEach(function(b){b.addEventListener('click',function(){setPilotMode(b.dataset.cortijoMode);});});
  [floats.querySelector('.cortijo-float-photo')].concat(Array.from(panel.querySelectorAll('.cortijo-stop-link'))).forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();gotoStop(1);});});

  var touch=!!(navigator.maxTouchPoints>0||(window.matchMedia&&window.matchMedia('(any-pointer: coarse)').matches));
  function refreshMarks(){
    var marks=[];
    try{var saved=JSON.parse(localStorage.getItem('marbella-diversa-pasaporte-v1')||'[]');if(Array.isArray(saved))marks=saved.filter(function(n){return Number.isInteger(n)&&n>=1&&n<=13;});}catch(e){}
    host.querySelectorAll('.tejido-stop').forEach(function(g){g.classList.toggle('is-discovered',marks.indexOf(Number(g.dataset.stop))>=0);});
    marks=marks.filter(function(n){return groups[selected].includes(n);}); progress.textContent='Has tejido '+marks.length+' de 5 historias'+(marks.length===5?' · ¡Recorrido completo!':'.');
  }
  function hideCard(force){clearTimeout(closeDelay);if(force!==true)return;closePilot();card.classList.remove('is-shown');hidePersonaje();active=null;host.querySelectorAll('.tejido-stop').forEach(function(g){g.classList.remove('is-active');});}
  function showCard(n){
    if(n===1){openPilot();return;}closePilot();
    if(stage.classList.contains('is-intro')){clearSteps();reset();}
    clearTimeout(closeDelay);
    var item=host.querySelector('.tejido-stop[data-stop="'+n+'"]');if(!item)return;
    active=n;
    host.querySelectorAll('.tejido-stop').forEach(function(g){g.classList.toggle('is-active',Number(g.dataset.stop)===n);});
    hidePersonaje();if(representatives[n]){card.classList.remove('is-shown');showPersonaje(item);placeSide(ficha,item);return;}card.href='#parada-'+n;card.dataset.destination=String(n);
    var img=card.querySelector('img');img.src=imgFor(n);img.alt='Imagen de archivo asociada a '+names[n-1];
    card.querySelector('strong').textContent=String(n).padStart(2,'0')+' · '+names[n-1];
    var total=relatosPorParada[n]||0;var count=card.querySelector('.tejido-relatos-count');count.textContent=total?total+(total===1?' relato por descubrir':' relatos por descubrir'):'';count.hidden=!total;
    var sr=stage.getBoundingClientRect(),r=item.getBoundingClientRect();
    var x=r.left+r.width/2-sr.left,y=r.top-sr.top;
    var cardW=card.offsetWidth||160,cardH=card.offsetHeight||160;
    card.style.left=Math.max(cardW/2+12,Math.min(sr.width-cardW/2-12,x))+'px';
    card.style.top=Math.max(cardH+12,y-17)+'px';
    card.classList.add('is-shown');placeSide(card,item);
  }
  function gotoStop(n){var id='parada-'+n,target=document.getElementById(id);if(!target)return;clearSteps();reset();hideCard(true);window.location.hash=id;function reveal(){var panel=document.getElementById('paradas-contenido');if(panel)panel.hidden=false;var button=target.querySelector('.parada-toggle');if(button&&button.getAttribute('aria-expanded')==='false')button.click();var details=target.querySelector('details');if(details)details.open=true;target.scrollIntoView({block:'start',behavior:'auto'});}setTimeout(reveal,200);}
  host.querySelectorAll('.tejido-stop').forEach(function(el){
    var n=Number(el.dataset.stop);
    el.addEventListener('pointerenter',function(e){if(n!==1&&!stage.classList.contains('has-cortijo')&&e.pointerType==='mouse'&&!touch&&!stage.classList.contains('is-intro'))showCard(n);});
    el.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();clearSteps();reset();showCard(n);});
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();showCard(n);(n===1?panel.querySelector('[data-cortijo-mode]'):representatives[n]?figura:card).focus({preventScroll:true});}});
  });
  card.addEventListener('click',function(e){var n=Number(card.dataset.destination);if(!n)return;e.preventDefault();clearTimeout(closeDelay);gotoStop(n);});
  document.addEventListener('pointerdown',function(e){if(active!==null&&!card.contains(e.target)&&!ficha.contains(e.target)&&!figura.contains(e.target)&&!e.target.closest('.tejido-stop')&&!panel.contains(e.target)&&!floats.contains(e.target)&&!pilotTrigger.contains(e.target))hideCard(true);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')hideCard(true);});
  host.querySelectorAll('[data-tejido-route]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var i=Number(btn.dataset.tejidoRoute);
      clearSteps(); stage.classList.remove('is-intro'); msg.classList.remove('is-visible'); clearTimeout(closeDelay);
      selected=i; closePilot();pilotTrigger.hidden=i!==0; card.classList.remove("is-shown"); hidePersonaje(); active=null;
      host.querySelectorAll('[data-tejido-route]').forEach(function(b){b.setAttribute('aria-pressed',String(Number(b.dataset.tejidoRoute)===selected));});
      host.querySelectorAll('[data-thread]').forEach(function(line){line.classList.toggle('is-on',Number(line.dataset.thread)===selected);});
      host.querySelectorAll('.tejido-stop').forEach(function(g){g.style.display=groups[selected].includes(Number(g.dataset.stop))?'':'none';});
      host.querySelectorAll('.tejido-stop').forEach(function(g){g.classList.remove('is-active');});
      refreshMarks(); detail.replaceChildren();
      if(selected===null){detail.textContent='Explora libremente las 5 paradas o elige uno de los recorridos.';}
      else{
        detail.append(document.createTextNode('Paradas '+groups[selected][0]+'–'+groups[selected][groups[selected].length-1]+' · '));
        var a=document.createElement('a');a.href=destinations[selected];a.textContent='Ver el recorrido completo →';detail.append(a);
      }
      host.querySelectorAll('.tejido-preview img').forEach(function(img,k){img.src=imgFor(groups[selected][k*2]);});
      if(btn.dataset.initializing!=='1')intro();
    });
  });
  function clearSteps(){steps.forEach(clearTimeout);steps=[];}
  function reset(){
    stage.classList.remove('is-intro');
    msg.classList.remove('is-visible');
    host.querySelectorAll('.tejido-stop').forEach(function(g){g.style.animationDelay='';});
    host.querySelectorAll('[data-thread]').forEach(function(line){line.classList.toggle('is-on',selected!==null&&Number(line.dataset.thread)===selected);});
    hideCard();refreshMarks();
  }
  function intro(){
    clearSteps();
    if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){reset();return;}
    hideCard(true);
    stage.classList.remove('is-intro');stage.querySelectorAll('[data-thread],.tejido-stop,.tejido-preview').forEach(function(el){el.style.animation='none';});void stage.offsetWidth;stage.querySelectorAll('[data-thread],.tejido-stop,.tejido-preview').forEach(function(el){el.style.animation='';});stage.classList.add('is-intro');
    msg.classList.remove('is-visible');
    steps.push(setTimeout(function(){msg.classList.add('is-visible');},3900));
    steps.push(setTimeout(function(){msg.classList.remove('is-visible');},5550));
    steps.push(setTimeout(function(){reset();hideCard(true);},6150));
  }
  host.querySelector('#tejido-replay').addEventListener('click',intro);
  window.addEventListener('storage',refreshMarks);
  document.addEventListener('toggle',function(e){if(e.target&&e.target.matches&&e.target.matches('article.stop details'))setTimeout(refreshMarks,100);},true);
  var initial=host.querySelector('[data-tejido-route="0"]');initial.dataset.initializing='1';initial.click();delete initial.dataset.initializing;
  refreshMarks();
  // Reproducir el recorrido 01 al cargar la portada, incluso en visitas repetidas.
  var hash=location.hash;
  if(!hash||hash==='#inicio'){
    var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!reduced){
      stage.classList.add('is-awaiting-intro');
      var observer=null, pending=true, frame=0, fallback=0;
      function cancelInitial(){
        if(!pending)return;
        pending=false;
        if(observer)observer.disconnect();
        cancelAnimationFrame(frame);clearTimeout(fallback);
        stage.classList.remove('is-awaiting-intro');
      }
      function startWhenVisible(){
        if(!pending||document.hidden)return;
        var r=stage.getBoundingClientRect();
        if(r.width===0||r.height===0||r.top>=window.innerHeight||r.bottom<=0)return;
        frame=requestAnimationFrame(function(){
          if(!pending)return;
          frame=requestAnimationFrame(function(){
            if(!pending)return;
            cancelInitial();intro();
          });
        });
      }
      if('IntersectionObserver' in window){
        observer=new IntersectionObserver(function(entries){if(entries.some(function(e){return e.isIntersecting&&e.intersectionRatio>=.25;}))startWhenVisible();},{threshold:.25});
        observer.observe(stage);
      }else{
        window.addEventListener('scroll',startWhenVisible,{passive:true});
        fallback=setTimeout(startWhenVisible,500);
      }
      document.addEventListener('visibilitychange',startWhenVisible);
      host.querySelectorAll('[data-tejido-route],#tejido-replay,.tejido-stop,.cortijo-trigger').forEach(function(el){el.addEventListener('click',cancelInitial,true);el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')cancelInitial();},true);});
      window.addEventListener('hashchange',function(){if(location.hash&&location.hash!=='#inicio')cancelInitial();});
    }
  }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
