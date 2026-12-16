
/* v79 · Maqueta tridimensional experimental del Cortijo de Miraflores. */
(function(){
"use strict";
var current=null;
var moduleURL=new URL('vendor/three-r160.module.min.js',document.currentScript.src).href;
var figureURL=new URL('relieves/cortijo-nina-v78.webp',document.currentScript.src).href;
var fallbackURL=new URL('relieves/cortijo-edificio-v78.webp',document.currentScript.src).href;
function addDialog(panel){
  var dialog=document.createElement('dialog');dialog.className='cortijo3d-dialog';dialog.setAttribute('aria-labelledby','cortijo3d-title');
  dialog.innerHTML='<header class="cortijo3d-head"><div><h2 id="cortijo3d-title">Cortijo de Miraflores en 3D</h2><p>Maqueta artística inspirada en el edificio real.</p></div><button type="button" class="cortijo3d-close" aria-label="Cerrar maqueta">×</button></header><div class="cortijo3d-view" tabindex="0" aria-label="Maqueta 3D. Arrastra para girar. Usa las flechas y los botones para explorar."><div class="cortijo3d-loading" role="status">Preparando la maqueta…</div></div><div class="cortijo3d-instructions">Arrastra para girar · Pellizca o usa +/− para acercarte</div><div class="cortijo3d-controls" role="group" aria-label="Controles de la maqueta"><button data-c3d="left" aria-label="Girar a la izquierda">↶</button><button data-c3d="right" aria-label="Girar a la derecha">↷</button><button data-c3d="in" aria-label="Acercar">+</button><button data-c3d="out" aria-label="Alejar">−</button><button data-c3d="reset">Restablecer vista</button></div><div class="cortijo3d-actions"><button data-c3d="building">Descubrir la parada</button><button data-c3d="story">Leer el relato de la niña</button></div>';
  panel.appendChild(dialog);
  dialog.addEventListener('keydown',function(e){if(e.key==='Escape')e.stopPropagation();});
  dialog.querySelector('.cortijo3d-close').addEventListener('click',function(){dialog.close();});
  dialog.addEventListener('click',function(e){if(e.target===dialog){var r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',function(){if(current){current.dispose();current=null;}dialog.querySelector('.cortijo3d-view').replaceChildren();panel.querySelector('.cortijo-3d-open')?.focus();});
  return dialog;
}
function navigate(dialog,key){
  dialog.close();
  if(key==='building'){document.querySelector('.cortijo-stop-link')?.click();}
  else{document.querySelector('.cortijo-story[data-open-relato="5"]')?.click();}
}
async function open(button){
  var panel=button.closest('.cortijo-panel');if(!panel)return;
  var dialog=panel.querySelector('.cortijo3d-dialog')||addDialog(panel);
  if(dialog.open)return;
  var viewport=dialog.querySelector('.cortijo3d-view');
  viewport.innerHTML='<div class="cortijo3d-loading" role="status">Preparando la maqueta…</div>';
  dialog.showModal();
  var token={cancelled:false,dispose:function(){this.cancelled=true;}};current=token;
  try{
    var T=await import(moduleURL);
    if(token.cancelled||!dialog.open)return;
    current=build(T,dialog,viewport);
  }catch(err){
    if(token.cancelled||!dialog.open)return;
    viewport.innerHTML='<div class="cortijo3d-fallback"><img src="'+fallbackURL+'" alt="Miniatura artística del Cortijo"><p>No se ha podido iniciar WebGL en este dispositivo. Puedes seguir viendo el relieve del mapa y consultar los relatos.</p></div>';
    console.warn('Maqueta 3D no disponible:',err);
  }
  dialog.querySelector('[data-c3d="building"]').onclick=function(){navigate(dialog,'building');};
  dialog.querySelector('[data-c3d="story"]').onclick=function(){navigate(dialog,'story');};
}

/* CPU renderer: projects the same 3D meshes onto Canvas 2D when WebGL is not available. */
function softwareRenderer(T){
  var canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false}),width=1,height=1,dpr=1,frame=0,dead=false,sceneRef=null,cameraRef=null;
  if(!ctx)throw Error('Canvas 2D no disponible');
  var mvp=new T.Matrix4(),pv=new T.Matrix4(),world=new T.Vector3(),p=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),normal=new T.Vector3(),edge=new T.Vector3(),light=new T.Vector3(-.5,.9,.6).normalize(),tone=new T.Color(),right=new T.Vector3(),up=new T.Vector3(),corner=new T.Vector3();
  function screen(v){return {x:(v.x+1)*width/2,y:(1-v.y)*height/2,z:v.z};}
  function project(v,camera){return screen(v.clone().project(camera));}
  function renderNow(){
    frame=0;if(dead||!sceneRef||!cameraRef)return;var scene=sceneRef,camera=cameraRef;
    scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);camera.matrixWorldInverse.copy(camera.matrixWorld).invert();pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#f1e8d8';ctx.fillRect(0,0,width,height);
    var faces=[];
    scene.traverse(function(o){
      if(!o.visible)return;
      if(o.isSprite){
        var im=o.material.map&&o.material.map.image;if(!im||!o.material.opacity)return;
        world.setFromMatrixPosition(o.matrixWorld);right.setFromMatrixColumn(camera.matrixWorld,0).multiplyScalar(o.scale.x/2);up.setFromMatrixColumn(camera.matrixWorld,1).multiplyScalar(o.scale.y/2);
        var center=project(world,camera),tl=project(corner.copy(world).sub(right).add(up),camera),br=project(corner.copy(world).add(right).sub(up),camera);
        faces.push({z:center.z,sprite:im,x:tl.x,y:tl.y,w:br.x-tl.x,h:br.y-tl.y});return;
      }
      if(!o.isMesh||!o.geometry||!o.material||o.geometry.type==='PlaneGeometry')return;
      var g=o.geometry,attr=g.attributes.position,index=g.index,material=Array.isArray(o.material)?o.material[0]:o.material;
      if(!attr||!material.color||material.opacity===0)return;
      // Cache projected vertices for each mesh.
      mvp.multiplyMatrices(pv,o.matrixWorld);
      var sx=new Float32Array(attr.count),sy=new Float32Array(attr.count),sz=new Float32Array(attr.count),wx=new Float32Array(attr.count),wy=new Float32Array(attr.count),wz=new Float32Array(attr.count);
      for(var i=0;i<attr.count;i++){
        p.fromBufferAttribute(attr,i);world.copy(p).applyMatrix4(o.matrixWorld);wx[i]=world.x;wy[i]=world.y;wz[i]=world.z;p.applyMatrix4(mvp);sx[i]=(p.x+1)*width/2;sy[i]=(1-p.y)*height/2;sz[i]=p.z;
      }
      var count=index?index.count:attr.count,swatches={};
      for(var j=0;j<count;j+=3){
        var i0=index?index.getX(j):j,i1=index?index.getX(j+1):j+1,i2=index?index.getX(j+2):j+2;
        var x0=sx[i0],y0=sy[i0],x1=sx[i1],y1=sy[i1],x2=sx[i2],y2=sy[i2];
        var area=(x1-x0)*(y2-y0)-(y1-y0)*(x2-x0);if(Math.abs(area)<.06||(area>0&&material.side!==T.DoubleSide))continue;
        if(Math.max(x0,x1,x2)<0||Math.min(x0,x1,x2)>width||Math.max(y0,y1,y2)<0||Math.min(y0,y1,y2)>height)continue;
        a.set(wx[i0],wy[i0],wz[i0]);b.set(wx[i1],wy[i1],wz[i1]);c.set(wx[i2],wy[i2],wz[i2]);normal.subVectors(b,a).cross(edge.subVectors(c,a)).normalize();if(area>0)normal.negate();
        var shade=Math.round((.62+.49*Math.max(0,normal.dot(light)))*12)/12;
        var color=swatches[shade];if(!color){tone.copy(material.color);if(material.map)tone.set(0xddc9aa);tone.multiplyScalar(shade);color='#'+tone.getHexString(T.SRGBColorSpace);swatches[shade]=color;}
        faces.push({z:(sz[i0]+sz[i1]+sz[i2])/3,x0:x0,y0:y0,x1:x1,y1:y1,x2:x2,y2:y2,color:color});
      }
    });
    faces.sort(function(f,g){return g.z-f.z;});
    for(var k=0;k<faces.length;k++){var f=faces[k];if(f.sprite){ctx.drawImage(f.sprite,f.x,f.y,f.w,f.h);continue;}ctx.beginPath();ctx.moveTo(f.x0,f.y0);ctx.lineTo(f.x1,f.y1);ctx.lineTo(f.x2,f.y2);ctx.closePath();ctx.fillStyle=f.color;ctx.fill();ctx.strokeStyle=f.color;ctx.lineWidth=.55;ctx.stroke();}
  }
  return {domElement:canvas,shadowMap:{},setPixelRatio:function(v){dpr=Math.min(v,1.5);},setClearColor:function(){},setSize:function(w,h){width=w;height=h;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);},render:function(scene,camera){sceneRef=scene;cameraRef=camera;if(!frame)frame=requestAnimationFrame(renderNow);},dispose:function(){dead=true;cancelAnimationFrame(frame);},forceContextLoss:function(){}};
}

function build(T,dialog,viewport){
  var renderer;try{renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});}catch(e){renderer=softwareRenderer(T);dialog.querySelector('.cortijo3d-instructions').textContent='Modo compatible · Arrastra para girar · Pellizca o usa +/− para acercarte';}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.setClearColor(0xf1e8d8);renderer.domElement.setAttribute('aria-hidden','true');
  viewport.replaceChildren(renderer.domElement);
  var scene=new T.Scene();scene.background=new T.Color(0xf1e8d8);
  var camera=new T.PerspectiveCamera(42,1,.1,80);
  var target=new T.Vector3(0,1.05,0),yaw=.65,elev=.56,dist=12.8;
  var ambient=new T.HemisphereLight(0xfff9ed,0x9b8270,2.4);scene.add(ambient);
  var sun=new T.DirectionalLight(0xffe6c8,3.0);sun.position.set(-5,9,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-6;sun.shadow.camera.right=6;sun.shadow.camera.top=6;sun.shadow.camera.bottom=-6;sun.shadow.normalBias=.035;scene.add(sun);
  function mat(c,rough){return new T.MeshStandardMaterial({color:c,roughness:rough===undefined?.85:rough});}
  var white=mat(0xf4e7d2),trim=mat(0xe4cba3),dark=mat(0x302625),wood=mat(0x754f35),terra=mat(0xb16035),terraLight=mat(0xd08b4f),terraDark=mat(0x98502c),sand=mat(0xbea380),cream=mat(0xe2ceb1);
  function mesh(geo,material,parent,x,y,z){var m=new T.Mesh(geo,material);m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;(parent||scene).add(m);return m;}
  function box(w,h,d,m,p,x,y,z){return mesh(new T.BoxGeometry(w,h,d),m,p,x,y,z);}
  function cyl(rt,rb,h,m,p,x,y,z,segments){return mesh(new T.CylinderGeometry(rt,rb,h,segments||24),m,p,x,y,z);}
  function ellipsoid(x,y,z,m,p,px,py,pz){var ob=mesh(new T.SphereGeometry(1,12,8),m,p,px,py,pz);ob.scale.set(x,y,z);return ob;}
  var ground=mesh(new T.PlaneGeometry(200,200),mat(0xf1e8d8),scene,0,-.22,0);ground.rotation.x=-Math.PI/2;ground.castShadow=false;
  var base=new T.Group();scene.add(base);
  cyl(4.05,4.14,.36,mat(0xb39c80),base,0,-.02,0,96);
  cyl(4.07,4.07,.10,cream,base,0,.19,0,96);
  var tileCanvas=document.createElement('canvas');tileCanvas.width=tileCanvas.height=256;var cx=tileCanvas.getContext('2d');cx.fillStyle='#ddc9aa';cx.fillRect(0,0,256,256);
  for(var v=0;v<256;v+=16){cx.strokeStyle='#c9b18f';cx.lineWidth=7;cx.beginPath();cx.moveTo(0,v+2);cx.lineTo(256,v+2);cx.stroke();cx.strokeStyle='#eee0c8';cx.lineWidth=4;cx.beginPath();cx.moveTo(0,v);cx.lineTo(256,v);cx.stroke();}
  for(var u=0;u<256;u+=16){for(var v2=0;v2<256;v2+=32){cx.strokeStyle='#bba784';cx.lineWidth=5;cx.beginPath();cx.moveTo(u+2,v2+((u/16)%2)*16);cx.lineTo(u+2,v2+((u/16)%2)*16+14);cx.stroke();cx.strokeStyle='#f0e2cb';cx.lineWidth=3;cx.beginPath();cx.moveTo(u,v2+((u/16)%2)*16);cx.lineTo(u,v2+((u/16)%2)*16+14);cx.stroke();}}
  var tex=new T.CanvasTexture(tileCanvas);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(4,4);
  var disk=mesh(new T.CircleGeometry(4.04,96),new T.MeshStandardMaterial({map:tex,roughness:1}),base,0,.245,0);disk.rotation.x=-Math.PI/2;disk.castShadow=false;
  for(var i=0;i<80;i++){var a=i*Math.PI*2/80;var stitch=ellipsoid(.045,.044,.105,cream,base,4.07*Math.cos(a),.02,4.07*Math.sin(a));stitch.rotation.y=-a;}
  // Architectural volume. Local x = long facade; facade faces positive z.
  var building=new T.Group();building.userData.destination='building';building.position.set(-.35,.25,-.65);scene.add(building);
  box(5.5,.15,2.85,sand,building,0,.075,.15);
  box(5.12,2.32,2.16,white,building,0,1.31,0);
  box(5.27,.09,2.23,trim,building,0,.19,0);box(5.26,.15,2.26,trim,building,0,2.46,0);
  // Triangular gables, enclosed by the two sloping roof planes.
  var shape=new T.Shape();shape.moveTo(-1.08,0);shape.lineTo(1.08,0);shape.lineTo(0,.66);shape.closePath();
  [-2.56,2.56].forEach(function(x){var gable=mesh(new T.ShapeGeometry(shape),new T.MeshStandardMaterial({color:0xf4e7d2,side:T.DoubleSide}),building,x,2.47,0);gable.rotation.y=Math.PI/2;});
  var rise=.70,half=1.23,slope=Math.atan2(rise,half),rooflen=Math.hypot(rise,half);
  [1,-1].forEach(function(side){
    var roof=new T.Group();roof.position.set(0,2.84,side*half/2);roof.rotation.x=side*slope;building.add(roof);
    box(5.49,.12,rooflen,terra,roof,0,0,0);
    for(var k=0;k<34;k++){
      var tx=-2.65+k*.16;var ridge=cyl(.052,.052,rooflen+.015,k%3===0?terraDark:k%3===1?terraLight:terra,roof,tx,.09,0,9);ridge.rotation.x=Math.PI/2;
    }
    for(var z=-rooflen*.36;z<=rooflen*.38;z+=rooflen*.24)box(5.43,.013,.024,terraDark,roof,0,.083,z);
  });
  var ridge=cyl(.105,.105,5.55,terraDark,building,0,3.22,0,12);ridge.rotation.z=Math.PI/2;
  var windowXs=[-1.80,-.60,.60,1.80];
  windowXs.forEach(function(x,j){
    // Ground floor iron-grilled windows and upper wooden balcony doors.
    var groundDoor=j===3;
    box(groundDoor?.54:.49,groundDoor?.89:.80,.055,trim,building,x,groundDoor?.60:.74,1.105);
    box(groundDoor?.43:.37,groundDoor?.79:.69,.06,dark,building,x,groundDoor?.60:.74,1.14);
    if(groundDoor){box(.40,.75,.03,wood,building,x,.60,1.179);box(.018,.73,.01,dark,building,x,.60,1.20);}
    else{
      for(var l=-2;l<=2;l++)box(.022,.76,.023,dark,building,x+l*.092,.74,1.19);
      [-.32,.00,.32].forEach(function(y){box(.48,.025,.02,dark,building,x,.74+y,1.192);});
    }
    box(.49,.83,.06,trim,building,x,1.86,1.11);box(.37,.73,.063,wood,building,x,1.86,1.15);box(.14,.55,.013,dark,building,x-.086,1.86,1.188);box(.14,.55,.013,dark,building,x+.086,1.86,1.188);
    box(.67,.08,.28,sand,building,x,1.43,1.23);box(.65,.035,.025,dark,building,x,1.77,1.39);
    for(var t=-3;t<=3;t++)box(.023,.32,.022,dark,building,x+t*.096,1.60,1.39);
    [-.31,.31].forEach(function(dx){box(.022,.033,.25,dark,building,x+dx,1.77,1.26);box(.022,.32,.024,dark,building,x+dx,1.60,1.27);});
    // Rear windows keep the model identifiable when it is turned around.
    box(.42,.64,.04,trim,building,x,.76,-1.10);box(.31,.52,.045,dark,building,x,.76,-1.13);
    box(.41,.70,.04,trim,building,x,1.85,-1.10);box(.30,.58,.045,dark,building,x,1.85,-1.13);
  });
  // Small palm and courtyard; geometry rather than a flat background.
  var palm=new T.Group();palm.position.set(2.85,.25,.3);scene.add(palm);
  cyl(.10,.16,1.93,mat(0x8c6342),palm,0,.97,0,10);
  var leafMat=mat(0x70834a),leafMat2=mat(0x4f6734);
  for(var f=0;f<10;f++){var angle=f*Math.PI*2/10;var leaf=ellipsoid(.18,.09,.63,f%2?leafMat:leafMat2,palm,.46*Math.cos(angle),1.96,.46*Math.sin(angle));leaf.rotation.y=Math.PI/2-angle;leaf.rotation.x=.25;}
  for(var q=0;q<7;q++){var a=q*Math.PI*2/7;ellipsoid(.20,.17,.22,leafMat,palm,.31*Math.cos(a),.14,.31*Math.sin(a));}
  // The original illustration is an upright billboard, distinct from the actual 3D building.
  var girlMaterial=new T.SpriteMaterial({color:0xffffff,transparent:true,opacity:0,depthTest:true,depthWrite:false,alphaTest:.06});
  var girl=new T.Sprite(girlMaterial);girl.position.set(1.43,1.14,1.64);girl.scale.set(1.27,1.9,1);girl.userData.destination='story';scene.add(girl);
  ellipsoid(.44,.035,.23,mat(0xc8b69b),scene,1.43,.26,1.64);
  var loader=new T.TextureLoader(),dead=false;loader.load(figureURL,function(texture){if(dead){texture.dispose();return;}texture.colorSpace=T.SRGBColorSpace;girlMaterial.map=texture;girlMaterial.opacity=1;girlMaterial.needsUpdate=true;draw();});
  function draw(){
    if(dead)return;var ce=Math.cos(elev);camera.position.set(target.x+dist*Math.sin(yaw)*ce,target.y+dist*Math.sin(elev),target.z+dist*Math.cos(yaw)*ce);camera.lookAt(target);renderer.render(scene,camera);
  }
  function resize(){if(dead)return;var w=viewport.clientWidth,h=viewport.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();draw();}
  function zoom(factor){dist=Math.max(7.5,Math.min(17,dist*factor));draw();}
  var observer=new ResizeObserver(resize);observer.observe(viewport);
  var pointers=new Map(),gesture=null,last=null,ray=new T.Raycaster(),ndc=new T.Vector2();
  function pointerDown(e){renderer.domElement.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});last={x:e.clientX,y:e.clientY};if(pointers.size===1)gesture={x:e.clientX,y:e.clientY,dragged:false};else if(gesture)gesture.dragged=true;}
  function pointerMove(e){if(!pointers.has(e.pointerId))return;var old=pointers.get(e.pointerId);if(gesture&&Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>5)gesture.dragged=true;
    if(pointers.size===2){var other=Array.from(pointers.entries()).find(function(p){return p[0]!==e.pointerId;})[1];var past=Math.hypot(old.x-other.x,old.y-other.y),now=Math.hypot(e.clientX-other.x,e.clientY-other.y);if(past>8&&now>8)zoom(past/now);}
    else if(pointers.size===1){yaw-=(e.clientX-old.x)*.008;elev=Math.max(.15,Math.min(1.30,elev+(e.clientY-old.y)*.006));draw();}
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  }
  function pick(e){var r=renderer.domElement.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(ndc,camera);var hits=ray.intersectObjects([building,girl],true);if(!hits.length)return;var o=hits[0].object;while(o&&!o.userData.destination)o=o.parent;if(o)navigate(dialog,o.userData.destination);}
  function pointerUp(e){var tapped=gesture&&!gesture.dragged&&pointers.size===1&&e.type==='pointerup';pointers.delete(e.pointerId);if(!pointers.size)gesture=null;if(tapped)pick(e);}
  var canvas=renderer.domElement;
  canvas.addEventListener('pointerdown',pointerDown);canvas.addEventListener('pointermove',pointerMove);canvas.addEventListener('pointerup',pointerUp);canvas.addEventListener('pointercancel',pointerUp);canvas.addEventListener('wheel',function(e){e.preventDefault();zoom(Math.exp(e.deltaY*.001));},{passive:false});
  function control(which){if(which==='left')yaw-=.35;else if(which==='right')yaw+=.35;else if(which==='in'){zoom(.85);return;}else if(which==='out'){zoom(1.18);return;}else if(which==='reset'){yaw=.65;elev=.56;dist=12.8;}draw();}
  var controls=dialog.querySelectorAll('.cortijo3d-controls button');controls.forEach(function(b){b.onclick=function(){control(b.dataset.c3d);};});
  viewport.onkeydown=function(e){if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')control('left');else if(e.key==='ArrowRight')control('right');else if(e.key==='ArrowUp'||e.key==='+')control('in');else control('out');}};
  resize();
  return {dispose:function(){dead=true;observer.disconnect();viewport.onkeydown=null;controls.forEach(function(b){b.onclick=null;});var materials=new Set(),geometries=new Set(),textures=new Set();scene.traverse(function(o){if(o.geometry)geometries.add(o.geometry);if(o.material){var ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(function(m){materials.add(m);if(m.map)textures.add(m.map);});}});geometries.forEach(function(g){g.dispose()});materials.forEach(function(m){m.dispose()});textures.forEach(function(t){t.dispose()});renderer.dispose();renderer.forceContextLoss();}};
}
document.addEventListener('click',function(e){var b=e.target.closest('.cortijo-3d-open');if(b){e.preventDefault();open(b);}});
})();
