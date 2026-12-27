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
   // Project the chosen garments onto the rounded torso and articulated limbs.
   const headPart=p=>['hair','face','head','hat','headwear','headphones','glasses','earrings'].includes(p.cat)||
     (['other','small'].includes(p.cat)&&p.d[1]<95);
   const extra=p=>['plush','bag','small','other'].includes(p.cat)&&!headPart(p);
   const torso=paint(img,d,parts.filter(p=>!headPart(p)&&!extra(p)));
   const thread=fabric(torso);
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
   // Model a rounded chin and layered hair separately, so the face turns with
   // the head without stretching a front portrait around the back of the skull.
   const hair=(female?[0x704349,0xe5b8bd,0x543441,0xedc7ba,0x714749]:[0x40323d,0xd6d1e1,0x785348,0xf2d6bc,0x98899b])[d.hair];
   const lightHair=new T.Color(hair).lerp(new T.Color(0xffdbc6),.073);
   const shadeHair=new T.Color(hair).multiplyScalar(.83);
   const head=joint(body,0,2.16,0);
   head.rotation.x=-.54;
   const matCache=new Map();
   function colorMat(color){
    if(!matCache.has(color))matCache.set(color,own(new T.MeshLambertMaterial({color})));
    return matCache.get(color);
   }
   const ball=own(new T.SphereGeometry(1,24,16));
   function oval(parent,color,x,y,z,w,h,r,tilt=0){
    const m=new T.Mesh(ball,colorMat(color));m.scale.set(w,h,r);m.position.set(x,y,z);m.rotation.z=tilt;m.castShadow=true;parent.add(m);return m;
   }
   function curl(parent,color,points,w,depth=1){
    const c=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const geo=own(new T.TubeGeometry(c,14,1,9,false)),attr=geo.attributes.position;
    for(let j=0;j<=14;j++){
     const t=j/14,ctr=c.getPointAt(t),r=w*Math.pow(Math.sin((.15+t*.85)*Math.PI),.68)*(.97-.32*t);
     for(let k=0;k<=9;k++){
      const i=j*10+k;
      attr.setXYZ(i,ctr.x+(attr.getX(i)-ctr.x)*r,ctr.y+(attr.getY(i)-ctr.y)*r,ctr.z+(attr.getZ(i)-ctr.z)*r*depth);
     }
    }
    geo.computeVertexNormals();
    const mesh=new T.Mesh(geo,colorMat(color));mesh.castShadow=true;parent.add(mesh);
   }
   function ribbon(parent,x,y,z,w,col){
    for(const k of [-1,1]){
     oval(parent,col,x+k*w*.7,y+.04*w,z,w*.79,w*.56,w*.3,k*.34);
     curl(parent,col,[[x,y,z],[x+k*w*.32,y-.8*w,z],[x+k*w*.88,y-1.62*w,z+.15*w]],w*.35);
    }
    oval(parent,0xffefd8,x,y,z+.03,w*.4,w*.4,w*.31);
   }
   oval(head,shadeHair,0,.115,-.145,.66,.633,.56);
   oval(head,hair,0,.294,.008,.651,.493,.576);
   for(const k of [-1,1])oval(head,skin,.538*k,-.085,0,.105,.132,.104);
   // A high resolution face decal follows the curved cheek surface. Features
   // stay in front of the skin and below the fringe at all camera angles.
   const face=canvas(440,780),ctx=face.getContext('2d');
   ctx.scale(2,2);ctx.translate(110,42);
   ctx.fillStyle='rgb('+DollV17.data.skins[d.skin].join(',')+')';ctx.fillRect(-110,-42,220,390);
   function dot(x,y,rx,ry,color){
    ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();
   }
   const ink='#4d3039',iris='rgb('+DollV17.data.eyes[d.eye].join(',')+')';
   for(const k of [-1,1]){
    ctx.save();ctx.scale(k,1);
    const cheek=ctx.createRadialGradient(34,92,0,34,92,13);
    cheek.addColorStop(0,'#f895a5cc');cheek.addColorStop(1,'#ff899800');
    dot(34,92,13,9,cheek);
    if(d.face===0){
     dot(22,78,12,13,ink);
     const grad=ctx.createLinearGradient(22,67,22,89);
     grad.addColorStop(0,'#382736');grad.addColorStop(.67,iris);grad.addColorStop(1,'#f3c3a6');
     dot(22,79,10.6,11.3,grad);dot(22,75,7.2,8.6,'#402b37');
     dot(22-4*k,72,3.46,3.62,'#fff');dot(22+4*k,84,1.72,1.63,'#fff8e9');
     ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(9,74);ctx.quadraticCurveTo(15,57,38,66);ctx.lineTo(32,73);ctx.quadraticCurveTo(22,64,9,74);ctx.fill();
     dot(21,58,8,1.35,ink);
    }
    ctx.restore();
   }
   if(d.face===0){
    ctx.beginPath();ctx.moveTo(-5,96);ctx.quadraticCurveTo(0,101,5,96);ctx.strokeStyle='#9a4f52';ctx.lineWidth=2.5;ctx.lineCap='round';ctx.stroke();
   }else ctx.drawImage(paint(img,d,parts.filter(p=>p.cat==='face')),-110,-42);
   const faceMat=fabric(face);
   function cheekShape(y){
    const t=(y-66)/58,r=Math.sqrt(Math.max(0,1-t*t)),w=.595*r*(1-.11*Math.max(0,t));
    return [0,2.16-.023-t*.538,.085,w,.481*r,-w*96,w*96];
   }
   wrap(head,faceMat,8,124,34,cheekShape);
   oval(head,skin,0,-.023,.069,.56,.532,.456);
   // Soft side part, fringe and tapered side locks.
   const part=female?[-.065,.16,-.12,.055,-.03][d.hair]:[.08,-.17,.15,-.1,-.02][d.hair];
   for(const k of [-1,1]){
    for(let j=0;j<4;j++){
     const n=j/3,x=k*(.075+.475*n),end=female?.12+.02*(j%2)-.12*n:.09+.095*((j+d.hair)%2)-.16*n;
     curl(head,j%3===1?lightHair:hair,[
      [part,.695,.099],[part*.74+x*.6,.577,.382-.09*n],[x*.96,.335,.56-.16*n*n],
      [x+k*.045,.195,.573-.2*n*n],[x+k*(j%2?.12:-.035),end,.598-.215*n*n]
     ],.171-.012*n,.76);
    }
    curl(head,hair,[[k*.34,.594,.01],[k*.59,.281,.19],[k*.581,-.018,.266],[k*.484,-.262,.318]],.167);
    for(let i=0;i<4;i++){
     const z=-.11*i;
     curl(head,i%2?shadeHair:hair,[[k*.18,.594,z],[k*.54,.33,z],[k*.587,.02,z],[k*(.49+.04*i),-.31+.037*i,z-.018]],.158);
    }
    if(!female){
     const puff=[.065,0,.03,.106,.04][d.hair];
     for(let j=0;j<3;j++)curl(head,j===1?lightHair:hair,[[k*.15,.59,-.05],[k*.47,.48-j*.114,.016],[k*(.702+puff),.42-j*.17,.015]],.125);
    }else if(d.hair===0){
     oval(head,hair,k*.62,.23,-.147,.217,.232,.233);
     for(let j=0;j<3;j++)curl(body,j===0?lightHair:hair,[[k*.577,2.38,-.15],[k*(.79-.053*j),1.99,-.17-j*.062],[k*(.684-.049*j),1.53,-.178],[k*.8,1.234,-.05],[k*.592,.94+.069*j,.04]],.177);
     ribbon(head,k*.554,.341,.329,.15,0xff97b6);
    }else if(d.hair===3||d.hair===1){
     for(let j=0;j<6;j++)oval(body,j%2?hair:lightHair,k*(.57+.038*(j%2)),1.96-.112*j,.03,.109,.155,.122,(j%2?1:-1)*.6);
     ribbon(body,k*.56,1.334,.155,.104,0xfa98ab);
    }else if(d.hair===4){
     for(let j=0;j<4;j++){
      const f=k*(.56-j*.14);
      curl(body,j%2?hair:lightHair,[[f,2.23,-.25],[f*1.09,1.8,-.39],[f*.92,1.45,-.422],[f*1.22,1.08,-.262],[f*.82,.91-.04*j,-.206]],.21);
     }
    }
   }
   curl(head,hair,[[part,.62,.03],[part+.187,.84,.072],[part+.292,.829,.032]],.043);
   if(female&&d.hair===2){
    oval(head,hair,0,.592,-.345,.325,.317,.328);
    ribbon(head,0,.694,.052,.16,0xffb3bd);
   }
   if(d.items.hat!=null||[0,3].includes(d.items.headwear)||female&&d.hair===1){
    const i=d.items.hat??d.items.headwear??0;
    oval(head,(female?[0xffdfec,0,0,0xc19399]:[0xf4deb9,0x4a4043,0xffebd9,0xffe5df,0x574b50,0x614f54])[i],0,.555,0,.698,.313,.643,-.14);
   }
   const decor=parts.filter(p=>headPart(p)&&!['face','head','hair'].includes(p.cat));
   if(decor.length){
    wrap(head,fabric(paint(img,d,decor)),-33,137,34,y=>{
     const t=(y-59)/110,k=Math.sqrt(1-t*t);
     return [0,2.16+(66-y)*.0095,.054,.823*k,.73*k,-80*k,80*k];
    });
   }
   if(!female&&d.hair===2)for(const k of [-1,1])oval(head,0xffdfce,.367,.224,.58,.079,.014,.02,k*.52);
   // Waist, cuffs and hems use the original item dimensions.
   const sy=1.715/(sole-116),Y=y=>(sole-y)*sy;
   const item=cat=>g.cats[cat]?.[d.items[cat]]?.parts[0]?.d;
   const skirt=item('dress')||(female&&[0,1,2,3,4,5,10].includes(d.items.bottom)?item('bottom'):null);
   const hem=skirt?skirt[1]+skirt[3]:hip;
   const widthAt=y=>skirt&&y>169?.255+.19*Math.min(1,(y-169)/(hem-169)):y<135?.21+.064*(y-111)/24:.263;
   const half=y=>skirt&&y>169?Math.min(skirt[2]/2-2,30+(y-169)*.44):female?26:36;
   round(body,thread,115,hem,32,y=>[0,Y(y),0,widthAt(y),widthAt(y)*.81,-half(y),half(y)]);
   for(const k of [-1,1]){
    const leg=joint(body,.142*k,Y(hip),0);legs.push(leg);
    const start=skirt?hem-7:hip-6;
    round(leg,thread,start,sole+1,32,(y,t)=>{
     const shoe=t>.71&&d.items.shoes!=null;
     const radius=shoe ? .145 : .126,depth=shoe ? .19 : .133;
     return [k*.142,Y(y),shoe?.037:0,radius,depth,k<0?-38:1,k<0?-1:38];
    });
    const arm=joint(body,.267*k,Y(127),0);arms.push(arm);
    const limit=female?199:222;
    const sleeve=item('outer')||item('top')||item('set')||item('dress');
    round(arm,thread,125,limit,24,(y,t)=>{
     const edge=female?Math.max(45,32+t*31):65;
     const inner=female?25+18*t:35+8*t;
     const r=(sleeve ? .116 : .085)*Math.min(1,.65+3*t);
     return [k*(.267+.135*t),Y(y),.017,r,r,k<0?-edge:inner,k<0?-inner:edge];
    });
    solid(arm,skin,k*.137,-(limit-127)*sy+.04,.016,.076,.09,.085);
   }
   const objects=parts.filter(extra);
   for(const behind of [true,false]){
    const list=objects.filter(p=>(p.z===0)===behind);
    if(list.length){
     const s=.0092,attach=joint(body,0,0,0);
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

