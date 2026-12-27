/* 3D home shares the existing farm, kitchen, wardrobe, household and wallet. */
(()=>{
 const classic=renderHomeland,stopClassic=stopHomeGame,W=GardenWalk44;
 let active=null,serial=0,loading=null;
 function engine(){
  if(window.THREE)return Promise.resolve(window.THREE);
  if(!loading)loading=new Promise((resolve,reject)=>{
   const s=document.createElement('script');s.src='three160.js';
   s.onload=()=>resolve(window.THREE);s.onerror=()=>{loading=null;s.remove();reject(Error('3D 资源加载失败'))};document.head.append(s);
  });
  return loading;
 }
 function switchMode(mode){
  stopHomeGame();homeland.view44=mode;homeStore();renderHomeland();
 }
 function traditional(){
  classic();
  const side=screen.querySelector('.game-side');
  if(side){
   const b=document.createElement('button');b.textContent='3D';b.ariaLabel='切换到 3D 家园';
   b.onclick=()=>switchMode('3d');side.prepend(b);
  }
 }
 stopHomeGame=function(){
  serial++;active?.destroy();active=null;stopClassic();
 };
 renderHomeland=function(){
  if(tab!=='homeland')return;
  if(active){active.refresh();return}
  stopHomeGame();
  homeland=PalaisHome.normalize(homeland,Date.now());
  if(homeland.view44==='classic')return traditional();
  const ticket=serial;
  screen.innerHTML='<div class="garden44 wait44"><button>先玩经典家园</button></div>';
  screen.querySelector('.wait44 button').onclick=()=>switchMode('classic');
  const outfits=Wardrobe45.atlas().catch(()=>null);
  engine().then(async T=>{
   const atlas=await Promise.race([outfits,new Promise(resolve=>setTimeout(()=>resolve(null),1400))]);
   if(ticket!==serial||tab!=='homeland')return;
   active=game(T,atlas);active.start();
   if(!atlas)outfits.then(img=>{
    if(ticket!==serial||!active)return;
    if(img)active.setAtlas(img);else toast('衣橱图片未加载，点衣架重试');
   });
  }).catch(err=>{
   if(ticket!==serial||tab!=='homeland')return;
   console.warn('家园 3D',err);switchMode('classic');toast('暂时无法开启 3D，已打开经典家园');
  });
 };
 function game(T,atlas){
  screen.innerHTML=`<section class="garden44" aria-label="3D 家园">
   <canvas aria-label="点地面走动，点菜地种菜，点餐桌吃饭"></canvas>
   <div class="tags44"></div><div class="hud44">
   <button aria-label="返回手机桌面">‹</button><span><b></b><small></small></span>
   <button aria-label="打开衣橱" class="hanger45"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9.4 6.8a2.6 2.6 0 1 1 3.9 2.3Q12 9.8 12 11L2.7 17q-1.5 1.5.7 1.5h17.2q2.2 0 .7-1.5L12 11"/></svg></button>
   <button aria-label="调整视野">−</button><button aria-label="家园菜单">•••</button></div>
   <button class="stick44" aria-label="拖动摇杆行走"><i></i></button>
   <button class="act44"></button><span class="ate44" hidden>♥</span></section>`;
  const el=screen.querySelector('.garden44'),q=s=>el.querySelector(s),canvas=q('canvas');
  const [back,hanger,zoom,more]=el.querySelectorAll('.hud44 button'),stick=q('.stick44'),act=q('.act44');
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(1.65,devicePixelRatio||1));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
  const art=GardenArt44.make(T),camera=new T.OrthographicCamera(-5,5,8,-8,.1,65);
  const ray=new T.Raycaster(),floor=new T.Plane(new T.Vector3(0,1,0),0),point=new T.Vector3();
  const abort=new AbortController(),on=(o,name,fn)=>o.addEventListener(name,fn,{signal:abort.signal});
  const keys=new Set(),joy={x:0,z:0},p={x:0,z:0};
  let trees=[],width,height,scene,sun,layout,hero,cast,actors=[],cropMesh,cropID,marks=[],inside;
  let angle=0,direction=0,path=[],dest='',target=null,dirty=true,anim=0,last=0,next=0,pointer=null;
  let moving=false,view=0,heartEnd=0,step=0,zoomLevel=0;
  const observer=new ResizeObserver(size);
  function size(){
   width=el.clientWidth;height=el.clientHeight;if(!width||!height)return;
   renderer.setSize(width,height,false);
   view=Math.max((inside?[7.35,11.3,4.8]:[10.2,14.9,5.3])[zoomLevel],width/height*10);
   camera.left=-view/2;camera.right=view/2;camera.top=view*height/width/2;camera.bottom=-camera.top;
   camera.updateProjectionMatrix();dirty=true;
  }
  function release(o){
   o?.traverse(v=>{if(v.isInstancedMesh)v.dispose()});o?.removeFromParent();
  }
  function save(){
   if(!hero)return;
   homeland.garden44={inside,x:p.x,z:p.z,angle};homeStore();
  }
  function reset(){
   pointer=null;keys.clear();joy.x=joy.z=0;stick.firstChild.style.transform='';
  }
  function halt(){path=[];dest='';target=null;reset()}
  function build(room,initial){
   halt();dropPeople();release(scene);sun?.shadow.dispose();inside=room;size();layout=W.world(room);
   scene=new T.Scene();scene.background=new T.Color(room?0xffedf1:0xc8edb1);
   scene.add(new T.HemisphereLight(0xfffaff,0xffecdc,1.85));
   sun=new T.DirectionalLight(0xfff6eb,1.88);sun.position.set(-6,11,5);sun.castShadow=true;
   sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.025;sun.shadow.bias=-.0004;
   Object.assign(sun.shadow.camera,{left:-11,right:11,bottom:-11,top:11,near:.1,far:32});sun.shadow.camera.updateProjectionMatrix();scene.add(sun);
   const model=new T.Group();(room?art.kitchen:art.yard)(model);
   trees=[];
   for(const [i,[id,x,z,w,d]] of layout.props.entries()){
    if(id==='tree'){
     const tree=new T.Group();art.prop(tree,id,w,d,i);
     const obj=art.batch(tree);obj.position.set(x,0,z);obj.scale.setScalar(.79);
     scene.add(obj);trees.push(obj);
    }else art.prop(art.group(model,x,0,z),id,w,d,i);
   }
   scene.add(art.batch(model));
   const pos=initial&&layout.clear(initial.x,initial.z)?initial:layout.spawn;
   p.x=pos.x;p.z=pos.z;direction=angle=Number.isFinite(pos.angle)?pos.angle:0;
   cast='';actors=[];hero=null;cropMesh=null;cropID='';moving=false;
   q('.hud44 b').textContent=room?'小屋':'花园';
   q('.tags44').replaceChildren();
   marks=(room?['stove','table','door']:['house','table',...W.plots.map((_,i)=>'plot'+i)]).map(id=>{
    const [,x,z]=layout.props.find(o=>o[0]===id)||[id,0,4];
    const b=document.createElement('button');q('.tags44').append(b);b.onclick=()=>walkTo(id);
    const y=id.startsWith('plot')?.84:id==='door'?.23:id==='house'?1.5:1.73;
    return {id,b,station:W.station(id,inside),at:new T.Vector3(x,y,id==='house'?-3.3:z)};
   });
   refresh();
  }
  function dropPeople(){
   for(const a of [hero,...actors])if(a){if(a.dispose)a.dispose();else a.root.removeFromParent()}
   actors=[];hero=null;
  }
  function person(id,look){
   const custom=mediaCache.get('chibi:'+id);
   if(custom)return Wardrobe45.photo(T,scene,custom,()=>{dirty=true});
   return atlas?Wardrobe45.create(T,scene,atlas,look,homeland.paper45===true):art.actor(scene,look);
  }
  function people(){
   const guests=living.guests.filter(id=>roles.some(r=>r.id===id)).slice(0,4);
   const looks=['me',...guests].map(id=>DollV17.defaults(id)),pet=homeland.pet?.kind;
   const uploads=['me',...guests].map(id=>mediaCache.get('chibi:'+id));
   const key=JSON.stringify([guests,looks,pet,homeland.paper45,!!atlas]);
   if(cast?.key===key&&uploads.every((value,i)=>value===cast.uploads[i]))return;
   for(let i=layout.props.length-1;i>=0;i--)if(layout.props[i][0]==='visitor')layout.props.splice(i,1);
   cast={key,uploads};dropPeople();
   hero=person('me',looks[0]);
   const spots=inside?[[2.8,-1.4],[-2.5,-1],[2.65,1.9],[-2.22,2.72],[1.65,3.08],[.14,-1.9]]:[[1.81,-1.6],[-2.73,-1.68],[5.76,1.03],[-5.4,2.5],[.9,4.14],[.95,2.07]];
   const members=guests.map((id,i)=>({id,look:looks[i+1]}));if(pet)members.push({pet});
   for(const m of members){
    const slot=spots.findIndex(([x,z])=>layout.clear(x,z)&&Math.hypot(x-p.x,z-p.z)>1.24);if(slot<0)continue;
    const [x,z]=spots.splice(slot,1)[0],a=m.pet?art.actor(scene,null,m.pet):person(m.id,m.look);
    layout.props.push(['visitor',x,z,m.pet?.58:1,m.pet?.58:1]);
    a.root.position.set(x,0,z);a.root.rotation.y=x>0?-.52:.52;a.face?.(a.root.rotation.y);actors.push({...a,...m});
   }
  }
  function growth(){
   const now=Date.now(),plots=homeland.plots.slice(0,W.plots.length);
   const progress=plots.map(o=>!o?null:[o.crop,PalaisHome.ready(o,now)?3:!o.watered?0:(now-o.planted)/PalaisHome.crops[o.crop].time<.6?1:2]);
   const key=JSON.stringify(progress);
   if(!inside&&key!==cropID){
    release(cropMesh);cropID=key;
    const g=new T.Group();
    progress.forEach((state,i)=>{if(state){const [x,z]=W.plots[i];art.crop(art.group(g,x,0,z),...state)}});
    cropMesh=art.batch(g);scene.add(cropMesh);dirty=true;
   }
   const names={house:'进屋',stove:'做饭',table:'吃饭',door:'出门'};
   for(const m of marks){
    let label=names[m.id],title=label;
    if(!label){
     const o=plots[+m.id.slice(4)],c=o&&PalaisHome.crops[o.crop];
     label=!o?'播种':PalaisHome.ready(o,now)?'收获':!o.watered?'浇水':Math.ceil(Math.max(0,c.time-now+o.planted)/1000)+' 秒';
     title=o?c.name+' · '+label:label;
    }
    if(m.label!==label){m.b.textContent=label;m.label=label}
    if(m.b.title!==title)m.b.title=title;
   }
   context();
  }
  function refresh(){
   q('.hud44 small').textContent='¥ '+PalaisWallet.money(wallet.balance);people();growth();dirty=true;
  }
  function dinner(){
   const meals=Object.entries(PalaisLiving.recipes).map(([id,r])=>['meal:'+id,r.name]);
   meals.push(['carrot','奶油胡萝卜'],['berry','玫瑰草莓']);
   const list=meals.filter(([id])=>wallet.inventory?.[id]>0);list.push(['','家常饭']);
   const d=homePanel('<h2>开饭啦</h2><div class="choices44">'+list.map(([id,name])=>'<button>'+name+'<small>'+(id?'剩 '+wallet.inventory[id]+' 份':'免费')+'</small></button>').join('')+'</div>');
   d.querySelectorAll('.choices44 button').forEach((b,i)=>b.onclick=()=>{
    const [id,name]=list[i];
    try{
     const nextWallet=id?W.eat(wallet,id):wallet;
     livingCommit(nextWallet,livingEvent(living,profile.name+'在餐桌旁吃了'+name+'。'));
     d.close();heartEnd=performance.now()+1650;dirty=true;toast('吃完了'+name);
    }catch(e){toast(e.message)}
   });
  }
  function interact(id){
   halt();
   if(id==='house'||id==='door'){build(!inside,inside?{...W.station('house',false),angle:0}:null);save();return}
   const [,x,z]=layout.props.find(o=>o[0]===id);
   angle=direction=Math.atan2(x-p.x,z-p.z);dirty=true;
   if(id==='table')dinner();
   else if(id==='stove')openLivingKitchen();
   else homePlot(+id.slice(4));
  }
  function walkTo(id,goal=W.station(id,inside)){
   halt();path=layout.route(p,goal);target=goal;dest=id;context();
  }
  function closest(items=marks){
   return items.reduce((a,b)=>W.dist(p,a.station)<W.dist(p,b.station)?a:b);
  }
  function context(){
   const m=closest(),near=W.dist(m.station,p)<.9;
   const label=path.length?'停下':near?m.label:(inside?'去吃饭':'去菜地');
   if(act.textContent!==label)act.textContent=label;
  }
  act.onclick=()=>{
   if(path.length){halt();context();return}
   const m=closest();walkTo(W.dist(m.station,p)<.9?m.id:inside?'table':closest(marks.filter(o=>o.id.startsWith('plot'))).id);
  };
  function wardrobe(){
   halt();context();
   if(!atlas)Wardrobe45.atlas().then(img=>{if(!abort.signal.aborted){atlas=img;refresh()}}).catch(e=>toast(e.message));
   const ids=['me',...roles.map(r=>r.id)];
   const d=homePanel(`<div class="closet45">
    <h2>我的衣橱</h2>
    <div class="modes45"><button aria-pressed="${!homeland.paper45}">立体穿搭</button><button aria-pressed="${!!homeland.paper45}">原画穿搭</button></div>
    <p>${homeland.paper45?'保留原画细节，人物正面显示，走路时会迈步。':'人物跟随方向转身，衣服按身形贴合，背面和侧面会有简化。'}</p>
    <div class="closetList45">${ids.map((id,i)=>`<button>${chibiAvatar(id)}<strong>${escapeHtml(i?roles[i-1].name:profile.name)}</strong><small>${!i?'我':living.guests.includes(id)?'做客中':'好友'} · 换装 ›</small></button>`).join('')}</div>
   </div>`);
   d.querySelectorAll('.modes45 button').forEach((b,i)=>b.onclick=()=>{
    const old=homeland.paper45;homeland.paper45=!!i;
    if(!homeStore()){homeland.paper45=old;return}
    refresh();d.close();toast(i?'已切换为原画穿搭':'已切换为立体穿搭');
   });
   d.querySelectorAll('.closetList45 button').forEach((b,i)=>b.onclick=()=>openChibiEditor(ids[i]));
  }
  hanger.onclick=wardrobe;
  more.onclick=()=>{
   halt();context();
   const actions=[['去吃饭',()=>walkTo('table')],inside?['去做饭',()=>walkTo('stove')]:['进小屋',()=>walkTo('house')],
    ['换装',wardrobe],['宠物',()=>openHomePanel('pet')],['邀请好友',openLivingInvites],['每日任务',()=>openHomePanel('tasks')],
    ['经典家园',()=>switchMode('classic')]];
   const d=homePanel('<h2>家园</h2><p class="section-note">拖动摇杆，或轻点想去的地方。点菜地、餐桌和房门，小人会自己走过去。</p><div class="choices44">'+actions.map(([name])=>'<button>'+name+'</button>').join('')+'</div>');
   d.querySelectorAll('.choices44 button').forEach((b,i)=>b.onclick=()=>{d.close();actions[i][1]()});
  };
  zoom.onclick=()=>{zoomLevel=(zoomLevel+1)%3;zoom.textContent=['−','＋','↺'][zoomLevel];size()};
  back.onclick=()=>{current=null;go('home')};

  function guest(id){
   const r=roles.find(o=>o.id===id);if(!r)return;
   const d=homePanel('<h2>'+escapeHtml(r.name)+'</h2><div class="choices44"><button>一起做饭</button><button>换装</button><button>家园记录</button><button>经典家园聊天</button></div>');
   const actions=[()=>openLivingKitchen(id),()=>openChibiEditor(id),openLivingHistory,()=>switchMode('classic')];
   d.querySelectorAll('.choices44 button').forEach((b,i)=>b.onclick=()=>{d.close();actions[i]()});
  }
  function tap(ev){
   const r=canvas.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;
   for(const a of actors){
    const v=a.root.position.clone();v.y=a.pet?.55:1.18;v.project(camera);
    if(Math.hypot((v.x+1)*width/2-x,(1-v.y)*height/2-y)<Math.max(23,width/view*.72)){
     halt();if(a.pet)openHomePanel('pet');else guest(a.id);return;
    }
   }
   ray.setFromCamera({x:2*x/width-1,y:1-2*y/height},camera);
   if(!ray.ray.intersectPlane(floor,point))return;
   for(const [id,cx,cz,w,d] of layout.props){
    if(!marks.some(m=>m.id===id))continue;
    const drop=id==='house'?0:id.startsWith('plot')?.15:.7;
    if(Math.abs(point.x-cx)<=w/2&&Math.abs(point.z+drop-cz)<=d/2){walkTo(id);return}
   }
   walkTo('',{x:W.clamp(point.x,-layout.bounds[0],layout.bounds[0]),z:W.clamp(point.z,-layout.bounds[1],layout.bounds[1])});
  }
  function axis(e){
   if(pointer!==e.pointerId)return;
   const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,z=e.clientY-r.top-r.height/2;
   const n=Math.max(29,Math.hypot(x,z));joy.x=x/n;joy.z=z/n;
   stick.firstChild.style.transform='translate('+joy.x*27+'px,'+joy.z*27+'px)';
  }
  function bind(){
   on(canvas,'click',tap);
   on(stick,'pointerdown',e=>{halt();pointer=e.pointerId;stick.setPointerCapture(pointer);axis(e)});
   on(stick,'pointermove',axis);
   for(const k of ['pointerup','pointercancel','lostpointercapture'])on(stick,k,e=>{if(pointer===e.pointerId)reset()});
   on(window,'keydown',e=>{
    if(document.querySelector('dialog[open]')||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyW','KeyS','KeyA','KeyD'].includes(e.code))return;
    e.preventDefault();path=[];target=null;keys.add(e.code);
   });
   on(window,'keyup',e=>keys.delete(e.code));on(window,'blur',()=>{halt();context()});
   on(document,'visibilitychange',()=>{halt();if(document.hidden)save();else refresh()});
   on(window,'pagehide',save);
   on(canvas,'webglcontextlost',e=>{e.preventDefault();switchMode('classic');toast('图形连接中断，已切换到经典家园')});
  }
  function draw(now){
   if(!width||!height)return;
   const fx=p.x*(zoomLevel===2?1:inside?.7:.91),fz=zoomLevel===2?p.z-.55:inside?p.z*.46-1.18:p.z*.77;
   camera.position.set(fx,12,fz+13);camera.lookAt(fx,0,fz);camera.updateMatrixWorld();
   hero.root.position.set(p.x,0,p.z);hero.root.rotation.set(0,angle,0);hero.face?.(angle);
   const eating=now<heartEnd;
   hero.root.rotation.x+=eating?Math.sin((heartEnd-now)*.012)*.1:0;
   function project(node,v){
    v.project(camera);const x=(v.x+1)*width/2,y=(1-v.y)*height/2;
    node.hidden=x<20||x>width-20||y<92||y>height-50;
    node.style.left=x+'px';node.style.top=y+'px';
   }
   for(const m of marks){
    project(m.b,m.at.clone());
    // Hide only the chip covering the player; the contextual action stays available.
    const dx=Math.abs(p.x-m.at.x),dy=(p.z-m.at.z)*.678+(m.at.y-1.16)*.735;
    if(dx<.74+23*view/width&&Math.abs(dy)<(homeland.paper45?2.03:1.12)+12*view/width)m.b.hidden=true;
   }
   q('.ate44').hidden=!eating;
   if(eating)project(q('.ate44'),new T.Vector3(p.x,3.5-(heartEnd-now)*.00026,p.z));
   for(const tree of trees){
    const dz=tree.position.z-p.z;
    tree.visible=!(Math.abs(tree.position.x-p.x)<2.05&&dz>-.2&&dz<4.45);
   }
   renderer.render(scene,camera);dirty=eating;
  }
  function tick(now){
   anim=requestAnimationFrame(tick);
   const dt=Math.min(.06,(now-last)/1000);last=now;
   if(document.hidden)return;
   if(now>next){growth();next=now+1000}
   if((moving||pointer!=null||path.length||keys.size)&&document.querySelector('dialog[open]'))halt();
   const down=(a,b)=>Number(keys.has(a)||keys.has(b));
   let x=joy.x+down('ArrowRight','KeyD')-down('ArrowLeft','KeyA'),z=joy.z+down('ArrowDown','KeyS')-down('ArrowUp','KeyW');
   let stride=dt*3.32;
   if(path.length){
    const to=path[0];x=to.x-p.x;z=to.z-p.z;stride=Math.min(stride,Math.hypot(x,z));
   }
   const len=Math.hypot(x,z),before={...p};
   if(len>(path.length?0:.09)){
    direction=Math.atan2(x,z);
    if(!path.length)stride*=Math.min(1,len);
    layout.move(p,x/len*stride,z/len*stride);
   }
   const travelled=W.dist(before,p),walking=travelled>.0001;
   if(path.length){
    if(W.dist(p,path[0])<.012)path.shift();
    else if(!walking&&dt>0)path=[];
   }
   if(walking||moving){
    step+=travelled/3.32;hero.walk(step,walking?1:0);moving=walking;dirty=true;context();
   }
   const d=direction-angle,delta=Math.atan2(Math.sin(d),Math.cos(d));
   if(Math.abs(delta)>.003){angle+=delta*Math.min(1,dt*15);dirty=true}
   if(!path.length&&target){
    const id=dest,ok=W.dist(p,target)<.12;target=null;dest='';
    if(id&&ok)interact(id);
    else if(id)toast('前面被挡住了，换个位置试试');
    context();
   }
   if(dirty)draw(now);
  }
  return {
   start(){
    const state=homeland.garden44;
    build(state?.inside===true,state);size();bind();observer.observe(el);draw(performance.now());anim=requestAnimationFrame(tick);
   },refresh,setAtlas(img){atlas=img;refresh()},
   destroy(){
    cancelAnimationFrame(anim);abort.abort();observer.disconnect();save();
    dropPeople();release(scene);sun?.shadow.dispose();art.dispose();renderer.dispose();renderer.forceContextLoss();
   }
  };
 }
})();
