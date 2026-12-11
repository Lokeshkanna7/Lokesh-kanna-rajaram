import * as T from 'three';
import { featured } from './profile.js';
import { drawArt } from './art.js';
import { bounds, integrate, newBall, origin, radius, timeStep } from './physics.js';

const keymap = {
  w:'forward', ArrowUp:'forward', a:'left', ArrowLeft:'left',
  s:'back', ArrowDown:'back', d:'right', ArrowRight:'right',
};
const layout = [
  [-10,-.7,.16,6.65],[-2.6,-2,.06,6.6],[4.9,-2,-.08,6.6],
  [12.6,-.7,-.22,6.65],[-17.9,2.8,.32,5.2],[20.2,2.8,-.30,5.2],
];

function texture(width,height,paint) {
  const canvas = document.createElement('canvas');
  canvas.width=width;
  canvas.height=height;
  paint(canvas.getContext('2d'));
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  return map;
}

function color(value) {
  return new T.MeshBasicMaterial({color:value});
}

function standingSign(scene, project, index) {
  const [x,z,turn,width]=layout[index];
  const height=width*.55;
  const group = new T.Group();
  group.position.set(x,0,z);
  group.rotation.y=turn;
  scene.add(group);
  const border=color(project.accent);
  const metal=new T.MeshStandardMaterial({color:0x23354c,metalness:.48,roughness:.58});
  function box(w,h,d,material,px,py,pz=0) {
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),material);
    mesh.position.set(px,py,pz);
    mesh.castShadow=true;
    group.add(mesh);
    return mesh;
  }
  box(width*.75,.14,1.55,metal,0,.08,0);
  box(.27,2,.26,metal,-width*.29,1,0);
  box(.27,2,.26,metal,width*.29,1,0);
  box(width+.16,height+.16,.24,border,0,2+height/2);
  const map=texture(640,350,ctx=>{
    const shade=ctx.createLinearGradient(0,0,640,350);
    shade.addColorStop(0,'#142640');
    shade.addColorStop(1,'#0a1223');
    ctx.fillStyle=shade;
    ctx.fillRect(0,0,640,350);
    ctx.fillStyle=project.accent;
    ctx.fillRect(22,29,7,8);
    ctx.font='500 19px monospace';
    ctx.fillText(project.cat.toUpperCase(),42,38);
    ctx.fillStyle='#f1f7ff';
    ctx.font='bold 47px sans-serif';
    ctx.fillText(project.sign,24,96,590);
    drawArt(ctx,project.art,24,119,592,158,project.accent);
    ctx.fillStyle='#acbdd7';
    ctx.font='500 17px monospace';
    ctx.fillText('VIEW PROJECT',24,326);
    ctx.fillStyle=project.accent;
    ctx.fillText('↗',594,326);
  });
  const face=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map}));
  face.position.set(0,2+height/2,.127);
  face.userData.project=project;
  face.userData.frame=border;
  group.add(face);

  const decal=new T.Mesh(new T.RingGeometry(width*.48,width*.485,48),new T.MeshBasicMaterial({
    color:project.accent,transparent:true,opacity:.33,side:T.DoubleSide,depthWrite:false,
  }));
  decal.rotation.x=-Math.PI/2;
  decal.position.y=.018;
  group.add(decal);
  return face;
}

function createSky(scene, low) {
  const globe = new T.Mesh(new T.SphereGeometry(175,28,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 vP;
      void main() { vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader:`varying vec3 vP;
      void main() {
        vec3 p=normalize(vP);
        float horizon=exp(-abs(p.y+.025)*7.0);
        float blue=pow(max(0.0,dot(p,normalize(vec3(.56,.05,-1.0)))),10.0);
        float lilac=pow(max(0.0,dot(p,normalize(vec3(-.72,.13,-1.0)))),18.0);
        vec3 col=vec3(.024,.037,.071)+horizon*vec3(.022,.043,.088)+blue*vec3(.029,.061,.116)+lilac*vec3(.038,.029,.072);
        gl_FragColor=vec4(col,1.0);
      }`,
  }));
  scene.add(globe);
  let state = 139;
  function random() {
    state = (Math.imul(state,1664525)+1013904223) >>> 0;
    return state/4294967296;
  }
  const count = low ? 540 : 1280;
  const points = new Float32Array(count*3);
  const colors = new Float32Array(count*3);
  for(let i=0;i<count;i++){
    const z=random()*2-1, a=random()*Math.PI*2, r=Math.sqrt(1-z*z)*145;
    points.set([Math.cos(a)*r,z*145,Math.sin(a)*r],i*3);
    const b=.25+random()*.63;
    colors.set([b*.83,b*.9,b],i*3);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(points,3));
  geometry.setAttribute('color',new T.BufferAttribute(colors,3));
  scene.add(new T.Points(geometry,new T.PointsMaterial({size:.34,vertexColors:true,transparent:true,opacity:.79,depthWrite:false})));

  const glow=texture(256,256,ctx=>{
    const g=ctx.createRadialGradient(128,128,1,128,128,128);
    g.addColorStop(0,'rgba(245,245,255,1)');
    g.addColorStop(.03,'rgba(182,215,255,.9)');
    g.addColorStop(.14,'rgba(122,164,255,.28)');
    g.addColorStop(.47,'rgba(99,120,244,.08)');
    g.addColorStop(1,'rgba(99,120,244,0)');
    ctx.fillStyle=g;
    ctx.fillRect(0,0,256,256);
    ctx.strokeStyle='rgba(150,195,255,.32)';
    ctx.beginPath();ctx.moveTo(63,128);ctx.lineTo(193,128);ctx.moveTo(128,88);ctx.lineTo(128,168);ctx.stroke();
  });
  const flare=new T.Sprite(new T.SpriteMaterial({map:glow,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));
  flare.position.set(30,13,-83);
  flare.scale.set(21,21,1);
  scene.add(flare);
  const satelliteMap=texture(512,256,ctx=>{
    const base=ctx.createLinearGradient(0,0,0,256);
    for(const [at,tint] of [[0,'#293b60'],[.23,'#6b7799'],[.39,'#434c71'],[.52,'#8499b4'],[.62,'#596488'],[.76,'#444c70'],[1,'#2c3c5c']]) base.addColorStop(at,tint);
    ctx.fillStyle=base;
    ctx.fillRect(0,0,512,256);
    for(let i=0;i<90;i++) {
      ctx.fillStyle=i%2?'rgba(180,200,241,.08)':'rgba(28,36,69,.14)';
      ctx.fillRect(0,random()*255,512,random()*2+1);
    }
  });
  const satellite=new T.Group();
  satellite.position.set(13,4,-63);
  satellite.rotation.set(.3,.17,.42);
  const body=new T.Mesh(new T.SphereGeometry(2.65,36,24),new T.MeshStandardMaterial({
    map:satelliteMap,roughness:1,emissive:0x0a1022,emissiveIntensity:.65,
  }));
  satellite.add(body);
  const rings=new T.Mesh(new T.RingGeometry(3.2,4.65,70),new T.MeshBasicMaterial({
    color:0xa8beeb,side:T.DoubleSide,transparent:true,opacity:.43,depthWrite:false,
  }));
  rings.rotation.x=Math.PI/2.22;
  satellite.add(rings);
  scene.add(satellite);

}

function createFloor(scene) {
  const floorSize = bounds*2;
  const ground = new T.Mesh(new T.BoxGeometry(floorSize,.46,floorSize),new T.MeshStandardMaterial({
    color:0x192838,metalness:.25,roughness:.84,
  }));
  ground.position.y=-.23;
  ground.receiveShadow=true;
  scene.add(ground);
  const grid = new T.GridHelper(floorSize,24,0x486685,0x3e5874);
  grid.position.y=.007;
  grid.material.transparent=true;
  grid.material.opacity=.56;
  scene.add(grid);
  const edge=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(floorSize,.55,floorSize)),new T.LineBasicMaterial({color:0x4e759d}));
  edge.position.y=-.13;
  scene.add(edge);
  const trim = new T.MeshStandardMaterial({color:0x15273a,metalness:.4,roughness:.6});
  for (const side of [-1,1]) {
    const railZ = new T.Mesh(new T.BoxGeometry(floorSize,.35,.28),trim);
    railZ.position.set(0,.17,bounds*side);
    const railX = new T.Mesh(new T.BoxGeometry(.28,.35,floorSize),trim);
    railX.position.set(bounds*side,.17,0);
    scene.add(railZ,railX);
  }
  const ringMat = new T.MeshBasicMaterial({color:0x6b9fcb,transparent:true,opacity:.5,side:T.DoubleSide,depthWrite:false});
  for(const size of [2.67,3.33,4.06]){
    const circle = new T.Mesh(new T.RingGeometry(size-.025,size,72),ringMat);
    circle.rotation.x=-Math.PI/2;
    circle.position.set(origin.x,.019,origin.z);
    scene.add(circle);
  }
}

export function startWorld({onSelect,onFailure,onReady}) {
  const mount=document.querySelector('#viewport');
  const mobile=matchMedia('(max-width: 630px)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const low=mobile.matches || (navigator.hardwareConcurrency || 8) < 6;
  const world = new T.Scene();
  const camera = new T.PerspectiveCamera(42,1,.1,330);
  const renderer = new T.WebGLRenderer({antialias:!low,alpha:false,powerPreference:'low-power'});
  let pixelRatio=Math.min(devicePixelRatio,low ? 1.2 : 1.65);
  renderer.setPixelRatio(pixelRatio);
  renderer.shadowMap.enabled=!low;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.needsUpdate=true;
  renderer.domElement.setAttribute('aria-hidden','true');
  mount.append(renderer.domElement);

  const sun=new T.DirectionalLight(0xaed5ff,2.7);
  sun.position.set(-12,26,14);
  sun.castShadow=!low;
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.camera.left=-29;
  sun.shadow.camera.right=29;
  sun.shadow.camera.top=25;
  sun.shadow.camera.bottom=-25;
  sun.shadow.camera.far=74;
  sun.shadow.normalBias=.04;
  world.add(sun,new T.HemisphereLight(0xb8d5ff,0x1b2d4c,2));
  createSky(world,low);
  createFloor(world);
  const signs=featured.map((project,index)=>standingSign(world,project,index));

  let disposed=false;
  const material=new T.MeshStandardMaterial({color:0x528acc,roughness:.54,metalness:.07});
  const ball=new T.Mesh(new T.SphereGeometry(radius,low?30:48,low?21:32),material);
  world.add(ball);
  const map=new T.TextureLoader().load(`${import.meta.env.BASE_URL}assets/globe.webp`,loaded=>{
    if (disposed) return;
    loaded.colorSpace=T.SRGBColorSpace;
    material.map=loaded;
    material.color.set(0xffffff);
    material.needsUpdate=true;
    invalidate();
  },undefined,()=>{});
  const halo = new T.Mesh(new T.SphereGeometry(radius*1.075,32,24),new T.ShaderMaterial({
    side:T.BackSide,transparent:true,depthWrite:false,
    vertexShader:`varying vec3 vN; varying vec3 vView;
      void main() { vec4 p=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vView=normalize(-p.xyz);gl_Position=projectionMatrix*p; }`,
    fragmentShader:`varying vec3 vN; varying vec3 vView;
      void main(){float light=pow(1.-abs(dot(normalize(vN),normalize(vView))),2.5);gl_FragColor=vec4(.34,.67,1.,light*.63);}`,
  }));
  ball.add(halo);
  const shadowMap=texture(128,128,ctx=>{
    const shadow=ctx.createRadialGradient(64,64,2,64,64,64);
    shadow.addColorStop(0,'#010306c8');shadow.addColorStop(1,'#01030600');
    ctx.fillStyle=shadow;ctx.fillRect(0,0,128,128);
  });
  const shadow=new T.Mesh(new T.PlaneGeometry(5,5),new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;
  shadow.position.y=.011;
  world.add(shadow);

  const player=newBall();
  const input = new Map();
  const directions=new Set();
  const controller=new AbortController();
  const raycaster=new T.Raycaster();
  const canvas=renderer.domElement;
  const pad=[...document.querySelectorAll('[data-move]')];
  let animation=0, last=0, accumulator=0, running=false, ready=false, hover;
  let frameCount=0, frameDuration=0;
  const aim = new T.Vector3();
  const target = new T.Vector3();
  const axis = new T.Vector3();
  const pointer = new T.Vector2();

  function track(blend) {
    const small=mobile.matches;
    target.set(player.x,small?13.3:16.5,player.z+(small?22.5:26.5));
    aim.set(player.x,small?3.2:3.0,player.z-(small?7:8.5));
    camera.position.lerp(target,blend);
    camera.lookAt(aim);
  }
  function resize() {
    if (!mount.clientWidth || !mount.clientHeight) return;
    camera.aspect=mount.clientWidth/mount.clientHeight;
    camera.fov=mobile.matches?52:41;
    camera.updateProjectionMatrix();
    renderer.setSize(mount.clientWidth,mount.clientHeight,false);
    track(1);
    invalidate();
  }
  const observer=new ResizeObserver(resize);
  observer.observe(mount);
  resize();

  function invalidate() {
    if (running && !animation && !document.hidden) animation=requestAnimationFrame(frame);
  }
  function frame(now) {
    animation=0;
    if (!running || document.hidden || disposed) return;
    const elapsed=last?now-last:0;
    const delta=Math.min(.05,elapsed/1000);
    if (elapsed && pixelRatio>.7) {
      frameCount++;
      frameDuration+=elapsed;
      if (frameCount===9) {
        if (frameDuration/frameCount>33) {
          pixelRatio=Math.max(.7,pixelRatio*.78);
          renderer.setPixelRatio(pixelRatio);
        }
        frameCount=0;
        frameDuration=0;
      }
    }
    last=now;
    accumulator+=delta;
    const oldX=player.x,oldZ=player.z;
    while (accumulator>=timeStep) {
      integrate(player,directions,timeStep);
      accumulator-=timeStep;
    }
    const dx=player.x-oldX,dz=player.z-oldZ;
    if (dx || dz) {
      axis.set(dz,0,-dx).normalize();
      ball.rotateOnWorldAxis(axis,Math.hypot(dx,dz)/radius);
    }
    ball.position.set(player.x,radius,player.z);
    shadow.position.x=player.x;
    shadow.position.z=player.z;
    track(reduced.matches?1:1-Math.exp(-delta*5));
    renderer.render(world,camera);
    canvas.dataset.position=`${player.x.toFixed(2)},${player.z.toFixed(2)}`;
    if (!ready) {
      canvas.dataset.ready='true';
      ready=true;
      onReady();
    }
    if (directions.size || Math.hypot(player.vx,player.vz)>.025 || camera.position.distanceToSquared(target)>.0001) invalidate();
    else last=0;
  }
  function clearInput() {
    input.clear();
    directions.clear();
    for (const button of pad) button.classList.remove('is-active');
  }
  function updateInput(key,direction) {
    if (direction) input.set(key,direction);
    else input.delete(key);
    directions.clear();
    for (const value of input.values()) directions.add(value);
    for (const button of pad) button.classList.toggle('is-active',directions.has(button.dataset.move));
    invalidate();
  }
  function pause() {
    running=false;
    clearInput();
    cancelAnimationFrame(animation);
    animation=0;
    last=0;
    accumulator=0;
    frameCount=0;
    frameDuration=0;
  }
  function resume() {
    running=true;
    resize();
    invalidate();
  }
  function listen(el,type,callback) {
    el.addEventListener(type,callback,{signal:controller.signal});
  }
  function moveKey(event) {
    const key=event.key.length===1?event.key.toLowerCase():event.key;
    const direction=keymap[key];
    if (!direction) return;
    if (event.type==='keyup') {
      updateInput(key);
    } else if (running && !document.querySelector('dialog[open]') && !event.altKey && !event.ctrlKey && !event.metaKey && !event.target.closest('input,select,textarea')) {
      event.preventDefault();
      updateInput(key,direction);
    }
  }
  listen(window,'keydown',moveKey);
  listen(window,'keyup',moveKey);
  listen(window,'blur',clearInput);
  listen(document,'visibilitychange',()=>{
    if (document.hidden) {
      clearInput();
      cancelAnimationFrame(animation);
      animation=0;
      last=0;
    } else if (running) resume();
  });
  for (const button of pad) {
    listen(button,'pointerdown',event=>{
      button.setPointerCapture(event.pointerId);
      updateInput(event.pointerId,button.dataset.move);
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture']) listen(button,event,e=>updateInput(e.pointerId));
    listen(button,'click',event => {
      if (event.detail === 0 && running) {
        const next=new Set([button.dataset.move]);
        for (let i=0;i<32;i++) integrate(player,next,timeStep);
        invalidate();
      }
    });
  }
  function pick(event) {
    const rect=canvas.getBoundingClientRect();
    pointer.set((event.clientX-rect.left)/rect.width*2-1,1-(event.clientY-rect.top)/rect.height*2);
    raycaster.setFromCamera(pointer,camera);
    return raycaster.intersectObjects(signs,false)[0]?.object;
  }
  function setHover(next) {
    if(hover===next) return;
    if(hover) {
      hover.userData.frame.color.set(hover.userData.project.accent);
      document.querySelector(`[data-station="${hover.userData.project.id}"]`)?.classList.remove('is-hovered');
    }
    hover=next;
    if(hover) {
      hover.userData.frame.color.set(0xffffff);
      document.querySelector(`[data-station="${hover.userData.project.id}"]`)?.classList.add('is-hovered');
    }
    canvas.style.cursor=hover?'pointer':'default';
    invalidate();
  }
  listen(canvas,'pointermove',event=>setHover(pick(event)));
  listen(canvas,'pointerleave',()=>setHover());
  listen(canvas,'click',event=>{
    const sign=pick(event);
    if(sign) onSelect(sign.userData.project,document.querySelector(`[data-station="${sign.userData.project.id}"]`));
  });
  listen(canvas,'webglcontextlost',event=>{
    event.preventDefault();
    onFailure();
  });
  resume();
  return {pause,resume,clearInput,reset(){
    Object.assign(player,newBall());
    ball.quaternion.identity();
    track(1);
    clearInput();
    invalidate();
  },dispose(){
    disposed=true;
    pause();
    observer.disconnect();
    controller.abort();
    const resources=new Set([map]);
    world.traverse(object=>{
      if(object.geometry) resources.add(object.geometry);
      if(object.material){
        resources.add(object.material);
        if(object.material.map) resources.add(object.material.map);
      }
    });
    resources.forEach(resource=>resource.dispose());
    renderer.dispose();
    canvas.remove();
  }};
}
