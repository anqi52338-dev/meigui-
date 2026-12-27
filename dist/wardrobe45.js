/* Reuse the wardrobe atlas, layer order, ownership and saved looks from DollV17. */
const Wardrobe45=(()=>{
 let loaded=null;
 function atlas(){
  if(!loaded)loaded=new Promise((resolve,reject)=>{
   const img=new Image();
   img.onload=()=>resolve(img);
   img.onerror=()=>{loaded=null;reject(Error('衣橱图片还没加载好，请联网后重试'))};
   img.src=DollV17.data.atlas;
  });
  return loaded;
 }
 function layers(d){
  const g=DollV17.data.genders[d.gender];
  const parts=[{...g.body,cat:'body',z:1},{...g.skin,cat:'body',skin:true,z:1.2},
   {...g.head,cat:'head',z:1.5},{...g.headskin,cat:'head',skin:true,z:1.7}];
  for(const [cat,index] of Object.entries({hair:d.hair,face:d.face,...d.items})){
   for(const p of g.cats[cat][index].parts){
    if(!p.iris||d.eye)parts.push({...p,cat,z:cat==='shoes'&&d.items.set!=null?6.5:p.z});
   }
  }
  return parts.sort((a,b)=>a.z-b.z);
 }
 function canvas(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;return c;
 }
 function paint(img,d,parts){
  const g=DollV17.data.genders[d.gender],c=canvas(220,390),ctx=c.getContext('2d');
  ctx.translate(110-g.cx,42);
  for(const p of parts){
   if(!p.iris&&!p.skin){ctx.drawImage(img,...p.s,...p.d);continue}
   const [,,w,h]=p.s,tmp=canvas(w,h),a=tmp.getContext('2d');
   a.drawImage(img,...p.s,0,0,w,h);
   const pixels=a.getImageData(0,0,w,h),v=pixels.data;
   const rgb=p.skin?DollV17.data.skins[d.skin]:DollV17.data.eyes[d.eye];
   for(let i=0;i<v.length;i+=4){
    if(!v[i+3])continue;
    const light=(v[i]*.3+v[i+1]*.59+v[i+2]*.11)/128;
    for(let j=0;j<3;j++)v[i+j]=rgb[j]*(p.skin?v[i+j]/g.skin.base[j]:light);
   }
   a.putImageData(pixels,0,0);ctx.drawImage(tmp,...p.d);
  }
  return c;
 }
 // The low hair layer is the original rear drawing, including the tails.
 function backLayers(parts){
  const back=[],trim=[];
  for(const p of parts){
   if(['face','head','glasses','plush'].includes(p.cat))continue;
   if(p.cat==='hair'){if(p.z===0)trim.unshift(p);continue}
   if(['hat','headwear','headphones','earrings'].includes(p.cat)){trim.push(p);continue}
   if(p.cat==='small'&&p.z!==0&&p.d[1]<180)continue;
   if(p.z===0)trim.push(p);else back.push(p);
  }
  return {back,trim};
 }
 function rear(img,d,parts){
  const {back,trim}=backLayers(parts),c=paint(img,d,back),ctx=c.getContext('2d');
  ctx.resetTransform();
  const female=d.gender==='female';
  // Extend the side fabric across the back, hiding buttons, ties and front prints.
  const chest=ctx.getImageData(0,42+(female?118:120),220,female?46:78);
  const data=chest.data,span=female?20:29;
  for(let y=0;y<chest.height;y++){
   const mid=(y*220+110)*4;
   for(let x=1-span;x<span;x++){
    const i=mid+x*4,u=(x+span)/(2*span);
    if(!data[i+3])continue;
    for(let ch=0;ch<3;ch++){
     const a=data[mid-4*span+ch],b=data[mid+4*span+ch];
     data[i+ch]=a*(1-u)+b*u+Math.sin(Math.PI*u)*6;
    }
   }
  }
  ctx.putImageData(chest,0,42+(female?118:120));
  if(female&&(d.hair===0||d.hair===3)){
   // Braids and twin tails have open space below their parting.
   ctx.beginPath();ctx.ellipse(110,119,47,42,0,0,Math.PI*2);
   ctx.fillStyle=d.hair===0?'#76545a':'#e4bfc3';ctx.fill();
   ctx.strokeStyle=d.hair===0?'#593e47':'#b98993';ctx.stroke();
   ctx.beginPath();ctx.moveTo(110,119);ctx.lineTo(110,160);ctx.stroke();
  }
  ctx.drawImage(paint(img,d,trim),0,0);
  return c;
 }
 function facing(yaw){
  const side=Math.sin(yaw),back=Math.cos(yaw)<-.16;
  return {back,side,turn:side*(back?-.62:.62)};
 }
 // Match the orthographic camera. Keep the drawing upright in world space,
 // so a head never leans through a wall when the feet reach the threshold.
 function upright(T,root){
  const stand=new T.Group();
  stand.matrixAutoUpdate=false;
  stand.matrix.elements[6]=12/13;
  root.add(stand);
  return stand;
 }
 function create(T,parent,img,d){
  const g=DollV17.data.genders[d.gender],parts=layers(d),female=d.gender==='female';
  const root=new T.Group(),body=new T.Group(),legs=[],panels=[];
  upright(T,root).add(body);parent.add(root);
  const sole=female?334:322,hip=g.crotch,scale=2.8/sole;
  function fabric(c){
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
   return new T.MeshBasicMaterial({map,alphaTest:.32,side:T.DoubleSide});
  }
  const front=fabric(paint(img,d,parts)),back=fabric(rear(img,d,parts));
  function panel(node,left,right,top,bottom){
   const geo=new T.PlaneGeometry((right-left)*scale,(bottom-top)*scale);
   const uv=geo.getAttribute('uv');
   for(let i=0;i<uv.count;i++){
    const x=uv.getX(i)?right:left,y=uv.getY(i)?top:bottom;
    uv.setXY(i,(110+x)/220,1-(42+y)/390);
   }
   const mesh=new T.Mesh(geo,front);
   mesh.position.set((left+right)*.5*scale-node.position.x,(sole-(top+bottom)*.5)*scale-node.position.y,0);
   mesh.castShadow=true;node.add(mesh);panels.push(mesh);
  }
  panel(body,-110,110,-42,hip);
  for(const k of [-1,1]){
   const leg=new T.Group();leg.position.set(k*17*scale,(sole-hip)*scale,0);
   legs.push(leg);body.add(leg);
   panel(leg,k<0?-110:0,k<0?0:110,hip,sole+8);
  }
  let side=0;
  return {root,walk(t,speed){
   const swing=Math.sin(t*10)*speed;
   body.position.y=Math.abs(swing)*.032;
   legs.forEach((limb,i)=>{
    const stride=(i?-1:1)*swing;
    limb.rotation.z=stride*(.09+.2*Math.abs(side));
    limb.position.y=(sole-hip)*scale+Math.max(0,stride)*.085;
   });
  },face(yaw){
   const pose=facing(yaw);side=pose.side;
   root.rotation.set(-Math.atan2(12,13),0,0);
   body.rotation.y=pose.turn;
   body.scale.x=pose.back?-1:1;
   for(const panel of panels)panel.material=pose.back?back:front;
  },dispose(){
   root.removeFromParent();
   for(const panel of panels)panel.geometry.dispose();
   for(const mat of [front,back]){mat.map.dispose();mat.dispose()}
  }};
 }
 function photo(T,parent,src,redraw){
  const root=new T.Group(),map=new T.TextureLoader().load(src,texture=>{
   const scale=Math.min(1.88/texture.image.width,2.7/texture.image.height);
   mesh.scale.set(texture.image.width*scale,texture.image.height*scale,1);
   mesh.position.y=mesh.scale.y/2;redraw();
  });
  map.colorSpace=T.SRGBColorSpace;
  const geo=new T.PlaneGeometry(1,1),mat=new T.MeshBasicMaterial({map,alphaTest:.25,side:T.DoubleSide});
  const mesh=new T.Mesh(geo,mat);upright(T,root).add(mesh);parent.add(root);
  return {root,face(yaw){root.rotation.set(-Math.atan2(12,13),0,0);mesh.rotation.y=facing(yaw).turn},
   walk(t,speed){mesh.position.y=mesh.scale.y/2+Math.abs(Math.sin(t*10))*.045*speed},
   dispose(){root.removeFromParent();map.dispose();geo.dispose();mat.dispose()}};
 }
 return {atlas,layers,backLayers,facing,create,photo};
})();

