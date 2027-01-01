const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('ovillo-lila-relieve.html','utf8'),code=html.match(/<script>([\s\S]*)<\/script>/)[1];new Function(code);
function fixture(webgl=true,reduced=false){
 const events={},nodes={},frames=new Map();let sequence=0,now=100,captured=null,lastRotation;
 const node=id=>nodes[id]??=( {setAttribute(k,v){this[k]=v},classList:{toggle(){}},style:{},hidden:false,disabled:false,textContent:'',width:640,height:640,clientWidth:400,addEventListener(type,fn){events[id+':'+type]=fn},getBoundingClientRect(){return {width:400,height:400}},click(){this.onclick?.()},setPointerCapture(id){captured=id},hasPointerCapture(id){return captured===id},releasePointerCapture(){captured=null}} );
 const gl=new Proxy({getShaderParameter(){return true},getProgramParameter(){return true},getAttribLocation(){return 0},getUniformLocation(_p,n){return n},uniform4fv(_loc,q){lastRotation=Array.from(q)}},{get(t,k){return t[k]??(()=>({}))}});
 node('yarn').getContext=()=>webgl?gl:null;
 class Image{}
 const context={Image,window:{addEventListener(type,fn){events['window:'+type]=fn},ResizeObserver:null},innerWidth:390,devicePixelRatio:2,document:{hidden:false,getElementById:node,querySelector(){return node("stage")},addEventListener(type,fn){events['document:'+type]=fn}},matchMedia(){return {matches:reduced,addEventListener(type,fn){events['motion:'+type]=fn}}},performance:{now:()=>now},requestAnimationFrame(fn){const id=++sequence;frames.set(id,fn);return id},cancelAnimationFrame(id){frames.delete(id)}};
 vm.createContext(context);vm.runInContext(code,context);
 function event(type,overrides={}){now+=16;events['yarn:'+type]({pointerId:1,isPrimary:true,button:0,clientX:100,clientY:100,preventDefault(){},...overrides})}
 return {nodes,events,event,frames,rotation:()=>lastRotation,context};
}
const f=fixture();const initial=f.rotation();f.nodes.compare.click();assert.equal(f.nodes.compare['aria-pressed'],'true');assert.deepEqual(f.rotation(),initial);f.nodes.compare.click();assert.equal(f.nodes.compare['aria-pressed'],'false');assert.deepEqual(f.rotation(),initial);f.event('pointerdown');f.event('pointermove',{clientX:170,clientY:135});const turned=f.rotation();assert.notDeepEqual(turned,initial);assert(Math.abs(Math.hypot(...turned)-1)<1e-8);f.event('pointerup');assert.equal(f.frames.size,1);f.nodes.stop.click();assert.equal(f.frames.size,0);f.nodes.reset.click();assert.deepEqual(f.rotation(),initial);
f.event('keydown',{key:'ArrowUp'});assert.notDeepEqual(f.rotation(),initial);f.event('keydown',{key:'Home'});assert.deepEqual(f.rotation(),initial);
f.event('pointerdown');f.event('pointermove',{clientX:190});f.event('pointercancel');assert.equal(f.frames.size,0);
f.event('pointerdown');f.event('pointermove',{clientX:160});f.event('pointerup');f.context.document.hidden=true;f.events['document:visibilitychange']();assert.equal(f.frames.size,0);
const r=fixture(true,true);r.event('pointerdown');r.event('pointermove',{clientX:180});r.event('pointerup');assert.equal(r.frames.size,0);
const no=fixture(false);assert(no.nodes.yarn.hidden);assert(!no.nodes.fallback.hidden);assert(no.nodes.reset.disabled);
f.event('webglcontextlost');assert(f.nodes.status.textContent.includes('interrompue')||f.nodes.status.textContent.includes('interrumpido'));
const geometryContext={};vm.createContext(geometryContext);vm.runInContext(code.split('(()=>{\n const canvas=')[0]+';this.G=YarnGeometry;',geometryContext);const G=geometryContext.G,m=G.build(64,96);assert(m.length%27===0);for(let i=0;i<m.length;i+=9){for(let j=0;j<9;j++)assert(Number.isFinite(m[i+j]));assert(Math.abs(Math.hypot(m[i+3],m[i+4],m[i+5])-1)<1e-5)}let q=[0,0,0,1];for(let i=0;i<10000;i++)q=G.rotate(q,.017,-.011);assert(Math.abs(Math.hypot(...q)-1)<1e-12);
console.log('PASS: geometry, unit normals, stable free rotation, pointer drag/cancel, inertia stop, keyboard/reset, hidden-tab pause, reduced motion, no-WebGL fallback and context loss.');
