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
 function create(T,parent,img,d,flat){
  const g=DollV17.data.genders[d.gender],parts=layers(d),female=d.gender==='female';
  const root=new T.Group(),body=new T.Group(),resources=[],legs=[],arms=[];
  const own=o=>{resources.push(o);return o};
  const sole=female?334:322,hip=g.crotch;
  const joint=(base,x,y,z)=>{const part=new T.Group();part.position.set(x,y,z);base.add(part);return part};
  root.add(body);
  function fabric(c,paper=false){
   const map=own(new T.CanvasTexture(c));map.colorSpace=T.SRGBColorSpace;
   const opts={map,alphaTest:.26,side:T.DoubleSide};
   return own(paper?new T.MeshBasicMaterial(opts):new T.MeshLambertMaterial(opts));
  }
  function surface(node,mat,pos,uv,indices){
   const geo=own(new T.BufferGeometry());
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   geo.setIndex(indices);geo.computeVertexNormals();
   const mesh=new T.Mesh(geo,mat);mesh.castShadow=true;node.add(mesh);
   return mesh;
  }
  function panel(node,mat,x0,x1,y0,y1,z,scale){
   const pos=[],uv=[];
   for(const y of [y0,y1])for(const x of [x0,x1]){
    pos.push(x*scale-node.position.x,(sole-y)*scale-node.position.y,z);
    uv.push((110+x)/220,1-(42+y)/390);
   }
   surface(node,mat,pos,uv,[0,2,1,1,2,3]);
  }
  if(flat){
   const mat=fabric(paint(img,d,parts),true),s=2.72/sole;
   panel(body,mat,-110,110,-42,hip,0,s);
   for(const k of [-1,1]){
    const leg=joint(body,k*17*s,(sole-hip)*s,0);legs.push(leg);
    panel(leg,mat,k<0?-110:0,k<0?0:110,hip,sole+8,0,s);
   }
  }else{
   // Draw the garment front onto rounded cross sections. The same UVs wrap around
   // the back of clothes. Hair has a separate back illustration in the atlas.
   const headPart=p=>['hair','face','head','hat','headwear','headphones','glasses','earrings'].includes(p.cat)||
     (['other','small'].includes(p.cat)&&p.d[1]<95);
   const extra=p=>['plush','bag','small','other'].includes(p.cat)&&!headPart(p);
   const torso=paint(img,d,parts.filter(p=>!headPart(p)&&!extra(p)));
   const thread=fabric(torso);
   const front=fabric(paint(img,d,parts.filter(headPart)));
   const back=fabric(paint(img,d,parts.filter(p=>p.cat==='hair'&&p.z===0||['hat','headphones'].includes(p.cat))));
   function wrap(node,mat,from,to,rows,shape,rear=false){
    const pos=[],uv=[],idx=[],n=20;
    for(let i=0;i<=rows;i++){
     const y=from+(to-from)*i/rows;
     const [cx,cy,cz,rx,rz,u0,u1,texY=y]=shape(y,i/rows);
     for(let j=0;j<=n;j++){
      const a=(j/n-.5)*Math.PI,t=Math.sin(a);
      pos.push(cx+t*rx-node.position.x,cy-node.position.y,cz+Math.cos(a)*rz*(rear?-1:1)-node.position.z);
      uv.push((110+u0+(u1-u0)*(t+1)/2)/220,1-(42+texY)/390);
      if(i&&j){
       const h=i*(n+1)+j,b=h-n-2;
       if(rear)idx.push(b,b+1,h-1,h-1,b+1,h);
       else idx.push(b,h-1,b+1,h-1,h,b+1);
      }
     }
    }
    surface(node,mat,pos,uv,idx);
   }
   function round(node,mat,y1,y2,rows,fn){
    wrap(node,mat,y1,y2,rows,fn);wrap(node,mat,y1,y2,rows,fn,true);
   }
   const skin=new T.Color().setRGB(...DollV17.data.skins[d.skin].map(x=>x/255),T.SRGBColorSpace);
   function solid(base,color,x,y,z,w,h,depth){
    const mesh=new T.Mesh(own(new T.SphereGeometry(1,20,14)),own(new T.MeshLambertMaterial({color})));
    mesh.scale.set(w,h,depth);mesh.position.set(x,y,z);mesh.castShadow=true;base.add(mesh);
   }
   const hairColor=(female?[0x65454b,0xdababa,0x5c4145,0xe7c3bf,0x62434a]:[0x42383f,0xe2d3da,0x644b4f,0xf2dbd7,0xc4a5a4])[d.hair];
   const head=joint(body,0,1.77,0);
   head.rotation.x=-.52;
   solid(head,hairColor,0,.028,-.048,.532,.514,.46);
   solid(head,skin,0,-.044,.066,.48,.448,.432);
   const hairTop=-11;
   function skull(y){
    const a=(y-61)/72,k=Math.sqrt(Math.max(.00001,1-a*a));
    const w=.625*k;
    // Map the opaque crown to the pole, leaving the eyes at their original height.
    const band=Math.max(0,(46-y)/(46-hairTop));
    const crown=d.items.hat!=null?0:female?20:14;
    const texY=y+(crown-hairTop)*band;
    const u=w*109*(1-.24*band);
    return [0,1.77+(65-y)*.0091,0,w,.575*k,-u,u,texY];
   }
   wrap(head,front,hairTop,130,44,skull);
   wrap(head,back,hairTop,130,44,skull,true);
   // Buns, braids and ponytails extend beyond the skull.
   if(female){
    if(d.hair===2)solid(head,hairColor,0,.52,-.31,.32,.29,.29);
    else for(const k of [-1,1]){
     const braid=[1,3].includes(d.hair);
     const x=k*(d.hair===0?.57:braid?.49:.39),z=braid?.04:-.26;
     const lock=joint(head,x,0,z);
     solid(lock,hairColor,0,-.355,0,braid?.081:.135,.468,braid?.074:.12);
     const end=d.hair===1?187:164;
     round(lock,back,52,end,22,(y,t)=>{
      const r=(braid?.107:d.hair===0?.172:.21)*(.5+.5*Math.sin(Math.PI*t)**.4);
      return [x+k*.046*Math.sin(8*t),(.11-t*.99),z,r,r,k*54-13,k*54+13];
     });
     if(braid)solid(head,0xffbed0,x,-.586,z+.08,.132,.064,.11);
    }
    if(d.hair===4||d.hair===1)solid(head,hairColor,0,-.34,-.38,.482,.544,.23);
   }
   if(d.items.hat!=null||[0,3].includes(d.items.headwear)){
    const i=d.items.hat??d.items.headwear;
    solid(head,(female?[0xf8dddd,0,0,0xc19399]:[0xf4deb9,0x4a4043,0xffebd9,0xffe5df,0x574b50,0x614f54])[i],0,.435,-.025,.609,.284,.519);
   }
   // Waist, cuffs and hems use the original item dimensions.
   const sy=1.335/(sole-116),Y=y=>(sole-y)*sy;
   const item=cat=>g.cats[cat]?.[d.items[cat]]?.parts[0]?.d;
   const skirt=item('dress')||(female&&[0,1,2,3,4,5,10].includes(d.items.bottom)?item('bottom'):null);
   const hem=skirt?skirt[1]+skirt[3]:hip;
   const widthAt=y=>skirt&&y>169?.267+.16*Math.min(1,(y-169)/(hem-169)):y<135?.22+.06*(y-111)/24:.28;
   const half=y=>skirt&&y>169?Math.min(skirt[2]/2-2,30+(y-169)*.44):female?26:36;
   round(body,thread,115,hem,32,y=>[0,Y(y),0,widthAt(y),widthAt(y)*.81,-half(y),half(y)]);
   for(const k of [-1,1]){
    const leg=joint(body,.153*k,Y(hip),0);legs.push(leg);
    const start=skirt?hem-7:hip-6;
    round(leg,thread,start,sole+1,32,(y,t)=>{
     const shoe=t>.71&&d.items.shoes!=null;
     const radius=shoe ? .156 : .139,depth=shoe ? .19 : .133;
     return [k*.153,Y(y),shoe?.037:0,radius,depth,k<0?-38:1,k<0?-1:38];
    });
    const arm=joint(body,.275*k,Y(127),0);arms.push(arm);
    const limit=female?199:222;
    const sleeve=item('outer')||item('top')||item('set')||item('dress');
    round(arm,thread,125,limit,24,(y,t)=>{
     const edge=female?Math.max(45,32+t*31):65;
     const inner=female?25+18*t:35+8*t;
     const r=(sleeve ? .116 : .085)*Math.min(1,.65+3*t);
     return [k*(.278+.135*t),Y(y),.017,r,r,k<0?-edge:inner,k<0?-inner:edge];
    });
    solid(arm,skin,k*.137,-(limit-127)*sy+.04,.016,.076,.09,.085);
   }
   const objects=parts.filter(extra);
   for(const behind of [true,false]){
    const list=objects.filter(p=>(p.z===0)===behind);
    if(list.length){
     const s=.00835,attach=joint(body,0,0,0);
     panel(attach,fabric(paint(img,d,list)),-108,108,90,274,behind?-.34:.34,s);
     attach.position.y=Y(178)-(sole-178)*s;
    }
   }
  }
  parent.add(root);
  return {root,walk(t,speed){
   const swing=Math.sin(t*10)*speed;
   body.position.y=Math.abs(swing)*.045;
   legs.forEach((limb,i)=>limb.rotation[flat?'z':'x']=(i?-1:1)*swing*(flat?.14:.57));
   arms.forEach((limb,i)=>limb.rotation.x=(i?1:-1)*swing*.39);
  },face(yaw){
   if(flat)root.rotation.set(-.73,0,0);
   else root.rotation.y=yaw;
  },dispose(){root.removeFromParent();resources.forEach(r=>r.dispose())}};
 }
 function photo(T,parent,src,redraw){
  const root=new T.Group(),map=new T.TextureLoader().load(src,texture=>{
   const scale=Math.min(1.88/texture.image.width,2.7/texture.image.height);
   mesh.scale.set(texture.image.width*scale,texture.image.height*scale,1);
   mesh.position.y=mesh.scale.y/2;redraw();
  });
  map.colorSpace=T.SRGBColorSpace;
  const geo=new T.PlaneGeometry(1,1),mat=new T.MeshBasicMaterial({map,alphaTest:.25,side:T.DoubleSide});
  const mesh=new T.Mesh(geo,mat);root.add(mesh);parent.add(root);
  return {root,face(){root.rotation.set(-.73,0,0)},
   walk(t,speed){mesh.position.y=mesh.scale.y/2+Math.abs(Math.sin(t*10))*.045*speed},
   dispose(){root.removeFromParent();map.dispose();geo.dispose();mat.dispose()}};
 }
 return {atlas,layers,create,photo};
})();

