/* All actors and scenery are meshes. No billboard character layers. */
const GardenArt44=(()=>{
 function make(T){
 const pi=Math.PI, sin=Math.sin,cos=Math.cos;
 const colors=new Map(),geos=new Map();
 function geo(key,fn){if(!geos.has(key))geos.set(key,fn());return geos.get(key)}
 function mat(c){
  if(!colors.has(c))colors.set(c,new T.MeshLambertMaterial({color:c,flatShading:false}));
  return colors.get(c);
 }
 function group(p,x=0,y=0,z=0){const g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
 function mesh(p,geometry,c,x,y,z,w,h,d){
  const m=new T.Mesh(geometry,mat(c));m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);
  m.castShadow=true;m.receiveShadow=true;return m;
 }
 const cube=geo('block',()=>new T.BoxGeometry()),ball=geo('round',()=>new T.SphereGeometry(1,14,10)),bud=geo('bud',()=>new T.SphereGeometry(1,7,5));
 const box=(p,c,x,y,z,w,h,d)=>mesh(p,cube,c,x,y,z,w,h,d);
 const oval=(p,c,x,y,z,w,h=w,d=w)=>mesh(p,w<.13?bud:ball,c,x,y,z,w,h,d);
 function cyl(p,c,x,y,z,r,h,ratio=1,n=16){
  return mesh(p,geo('c'+ratio+'-'+n,()=>new T.CylinderGeometry(ratio,1,1,n)),c,x,y,z,r,h,r);
 }
 function ring(p,c,x,y,z,r,t){
  return mesh(p,geo('r'+t/r,()=>new T.TorusGeometry(1,t/r,6,24)),c,x,y,z,r,r,r);
 }
 const milk=0xfff3de,pink=0xef87a4,rose=0xba546d,gold=0xffbf53,wood=0xb06f4d,mint=0x91d7bb,leaf=0x6ea854,cream=0xfffaf3,dark=0x442839;
 function bow(p,x,y,z,s,c=pink){
  const b=group(p,x,y,z);b.scale.setScalar(s);
  for(const k of [-1,1]){
   oval(b,c,.19*k,0,0,.2,.145,.084).rotation.z=k*.26;
   box(b,c,.10*k,-.17,-.02,.118,.31,.05).rotation.z=k*.46;
  }
  oval(b,c,0,0,.05,.108,.1,.079);
 }
 function flower(p,x,y,z,s,c=pink){
  for(let i=0;i<5;i++){const a=pi*2*i/5;oval(p,c,x+cos(a)*s,y+.03*sin(a),z+sin(a)*s,s*.78,s*.55,s*.78)}
  oval(p,gold,x,y+s*.48,z,s*.66);
 }
 function pot(p,x,y,z,s=1){
  const a=group(p,x,y,z);a.scale.setScalar(s);
  cyl(a,0xe99075,0,.22,0,.24,.44,1.24);cyl(a,milk,0,.43,0,.33,.09);
  for(let j=0;j<7;j++){
   const k=2*pi*j/7;oval(a,leaf,.2*cos(k),.61,.21*sin(k),.17,.29,.18);
   flower(a,.22*cos(k),.87,.22*sin(k),.094,j%2?pink:milk);
  }
 }
 function table(g,w){
  for(const k of [-1,1])for(const l of [-1,1])box(g,wood,k*.72,.42,l*.46,.13,.83,.13);
  box(g,0xc68862,0,.86,0,2.05,.13,1.32);
  for(let i=-4;i<=4;i++)box(g,i%2?0xf6b1c2:milk,i*.22,.94,0,.22,.04,1.36);
  for(const k of [-1,1]){
   cyl(g,cream,k*.59,.99,.16,.31,.07);oval(g,0xf6ad59,k*.59,1.08,.16,.225,.13,.14);
   cyl(g,0xf5e5ca,k*.65,1.11,-.36,.094,.3,1.12);
   box(g,wood,k*(w/2-.16),.35,0,.29,.7,.72);
  }
  pot(g,0,.95,-.19,.61);
 }
 function windowPane(g,x,y,z){
  box(g,wood,x,y,z,1.18,1.35,.15);box(g,0xffda86,x,y,z+.08,1,1.17,.08);
  box(g,milk,x,y,z+.13,.068,1.23,.06);box(g,milk,x,y,z+.13,1.08,.07,.05);
  box(g,cream,x,y-.7,z+.14,1.42,.14,.42);
  for(let i=-3;i<=3;i++){
   box(g,i%2===0?0xffaabe:cream,x+i*.207,y+.8,z+.23,.208,.13,.74).rotation.x=.32;
   oval(g,i%2===0?0xffaabe:cream,x+i*.207,y+.65,z+.57,.106,.114,.065);
   oval(g,leaf,x+i*.18,y-.55,z+.25,.16,.14,.14);
   oval(g,i%2===0?pink:milk,x+i*.18,y-.45,z+.35,.115);
  }
 }
 function cottage(g){
  box(g,0xffedcf,0,1.47,0,6.55,2.94,4.2);
  box(g,0xe8ab8e,0,.19,0,6.6,.38,4.32);
  for(const k of [-1,1]){
   windowPane(g,k*2.12,1.57,2.1);
   box(g,milk,k*3.17,1.52,2.12,.24,3,.18);
   pot(g,k*1.18,0,2.32,1.08);
   const side=group(g,k*3.24,0,0);side.rotation.y=k*pi/2;windowPane(side,0,1.5,0);
  }
  for(const l of [-1,1]){
   const roof=group(g,0,3.79,1.25*l);roof.rotation.x=l*.588;
   box(roof,rose,0,0,0,7.24,.24,3.08);
   for(let i=-6;i<=6;i++)for(let j=0;j<5;j++){
    const color=[0xeb7497,0xf585a1,0xf699b4][(i+12+j*2)%3];
    box(roof,color,i*.55,.135,(j-2)*.595,.545,.12,.581);
    oval(roof,color,i*.55,.165,(j-1.56)*.595*l,.276,.071,.119);
   }
   box(roof,milk,0,-.11,1.51*l,7.27,.2,.14);
  }
  for(const k of [-1,1])for(let i=0;i<17;i++)box(g,0xffedcf,k*3.2,2.96+i*.095,0,.13,.11,4.25-i*.237);
  cyl(g,0xff93b4,0,4.7,0,.19,7.32).rotation.z=pi/2;
  box(g,0xffddca,2.23,4.65,.08,.71,1.39,.78);box(g,milk,2.23,5.35,.08,.9,.19,.93);
  box(g,rose,0,1.18,2.18,1.7,2.35,.2);oval(g,rose,0,2.29,2.18,.85,.74,.1);
  box(g,0xff9ab0,0,1.18,2.3,1.49,2.25,.14);oval(g,0xff9ab0,0,2.26,2.3,.745,.69,.08);
  for(const k of [-1,1])box(g,0xf47c97,k*.33,.66,2.39,.52,1,.04);
  oval(g,0xffe6a9,0,2.21,2.4,.44,.44,.06);ring(g,cream,0,2.21,2.43,.445,.058);
  bow(g,0,1.66,2.49,1.05,cream);oval(g,gold,.54,1.12,2.45,.104);
  for(let i=0;i<3;i++)box(g,0xffedd8,0,.035+i*.067,2.77-.23*i,2.05,.074,.29);
 }
 function tree(g,j){
  cyl(g,wood,0,1.4,0,.34,2.85,.72,9);
  for(let i=-1;i<=1;i++)cyl(g,wood,i*.44,1.91,0,.155,1.56,.65,8).rotation.z=-i*.71;
  for(let i=0;i<9;i++){
   const a=i*2.4,r=i<6?1:.44;
   oval(g,(j%3? [0xffb6c9,0xffc6d6,0xffdae1]:[0xa1cb68,0xc4e189,0x90c55a])[i%3],cos(a)*r,2.67+i*.15,sin(a)*r,1.16,1.03,1.12);
  }
 }
 function kitchen(p){
  box(p,0xffdeb6,0,-.15,0,10,.3,9);
  box(p,0xe3ad90,0,-.31,0,10.06,.14,9.06);
  box(p,milk,0,-.42,0,10.14,.14,9.14);
  for(const k of [-1,1]){
   for(let i=0;i<8;i++){
    const x=k*(1.48+i*.46);oval(p,leaf,x,-.28,4.58,.345,.31,.31);
    flower(p,x,.03,4.64,.113,i%2?pink:milk);
   }
   for(let j=-4;j<=4;j++)box(p,0xffefde,k*4.94,.13,j,.13,.27,.98);
  }
  for(let i=0;i<3;i++)box(p,i%2?milk:0xffcfcd,0,-.14-i*.16,4.65+i*.33,2.45+i*.25,.18,.34);
  for(let i=-17;i<=17;i++)for(let j=-14;j<=14;j++){
   box(p,(i+j)%2?0xffe7ed:0xfff2f5,i*1.2,-.84,j*1.2,1.2,.2,1.2);
  }
  for(let z=-4;z<=4;z++)for(let x=-4.5;x<=4.5;x++)box(p,(x+z+.5)%2?0xffebd6:0xffdcbf,x,.004,z,.994,.01,.994);
  box(p,0xffead8,0,1.96,-4.54,10,4,.3);box(p,0xffe4d6,-5,1.34,0,.24,2.7,9);
  for(const x of [-3,-.55,2.38])windowPane(p,x,2.24,-4.35);
  for(let i=-4;i<=4;i++)box(p,0xffc4c8,i,3.9,-4.29,.95,.14,.28);
  oval(p,0xffb8c4,.15,.017,0,2.6,.03,1.83);
  box(p,milk,0,.017,4.25,2.37,.04,.5);
 }
 function yard(p){
  box(p,0xadd77c,0,-.17,0,140,.32,140);
  const seed=i=>Math.abs(sin(i*17.11)*1440)%1;
  for(let i=1;i<=460;i++){
   const x=seed(i)*25-12.5,z=seed(i+765)*24-12;
   if(Math.abs(x)<.88)continue;
   if(i%4===0)flower(p,x,.04,z,.055,[milk,pink,0xffdc67][i%3]);
   else oval(p,i%2?0x9bcb69:0xbdda72,x,0,z,.14,.028,.087);
  }
  for(let i=0;i<17;i++)oval(p,[0xffeccc,0xf5d8b9,0xffe1c1][i%3],.12*sin(i*2),.015,9.59-i*.8,.67+.1*cos(i),.036,.37);
  for(let i=-10;i<=10;i++)for(const k of [-1,1]){
   for(const side of [0,1]){
    if(!side&&Math.abs(i)>9)continue;
    const x=side?9.3*k:i,z=side?i:k*10;
    box(p,cream,x,.49,z,.16,.98,.16);cyl(p,milk,x,1.04,z,.135,.16,0,4).rotation.y=.78;
    for(const h of [.36,.75])box(p,milk,x,h,z,side?.1:1.01,.105,side?1.04:.1);
    if(i%2===0&&i!==0){
     oval(p,0x76b661,x,.28,z,.76,.46,.56);
     for(let n=-1;n<=1;n++)flower(p,x+n*.36,.66,z+.18,.108,n?pink:milk);
    }
   }
   if(i%3===0 && (k<0||i!==0))tree(group(p,i*2,0,k*14.4),i+9);
   if(i%3===1)tree(group(p,k*13,0,i*2),i);
  }
  bow(p,0,.84,10.12,1.12);
 }
 function prop(g,id,w,d,i){
  if(id==='tree')tree(g,i);
  if(id==='house')cottage(g);
  if(id==='table')table(g,w);
  if(id==='plant')pot(g,0,0,0,1.5);
  if(id==='mail'){cyl(g,milk,0,.69,0,.11,1.38);box(g,pink,0,1.47,0,.63,.51,.68);oval(g,pink,0,1.68,0,.32,.28,.34);box(g,cream,0,1.54,.36,.45,.14,.04)}
  if(id==='stove'){
   box(g,mint,0,.56,0,w,1.12,d);box(g,cream,0,1.15,0,w+.04,.15,d);
   for(let i=-2;i<=2;i++){box(g,0xbbebd9,i*.81,.58,.71,.75,.93,.05);oval(g,gold,i*.81,.91,.76,.052)}
   cyl(g,dark,0,1.22,.14,.52,.05);cyl(g,pink,0,1.5,.14,.45,.5,1.12);
   oval(g,cream,0,1.8,.14,.52,.13,.52);oval(g,gold,0,1.97,.14,.1);
   for(let k of [-1,1])box(g,rose,k*.52,1.6,.14,.26,.11,.2);
   pot(g,-1.43,1.23,0,.93);
  }
  if(id==='sofa'){
   box(g,pink,0,.42,0,w,.82,d);box(g,pink,-.5,1,0,.36,1.24,d);
   for(let j=-1;j<=1;j++)oval(g,0xffc6d9,.12,.88,j*1.02,.54,.21,.62);
  }
  if(id==='shelf'){box(g,wood,0,1.03,0,w,2.06,d);for(let j=0;j<3;j++){box(g,milk,0,j*.64+.39,.67,w-.12,.58,.1);oval(g,gold,0,j*.64+.39,.76,.07)}pot(g,.64,2.06,0)}
  if(id==='pond'){
   oval(g,0x62cace,0,.035,0,1.84,.09,1.84);
   for(let j=0;j<23;j++)oval(g,j%2?0xead7bf:0xd4bfb4,1.76*cos(j*.273),.15,1.76*sin(j*.273),.32,.217,.32);
   for(let j=0;j<5;j++){const x=cos(j*1.54)*1.08,z=sin(j*1.54)*1.08;oval(g,leaf,x,.14,z,.34,.037,.26);if(j%2)flower(g,x,.23,z,.117,pink)}
   for(let j=-1;j<=1;j++)oval(g,0xff9755,j*.51,.128,.51*sin(j*2),.17,.04,.086);
  }
  if(id.startsWith('plot')){
   box(g,0xa86243,0,.08,0,w,.16,d);
   for(const k of [-1,1]){
    box(g,0xecad71,k*(w/2-.047),.155,0,.094,.22,d);
    box(g,0xe89d65,0,.155,k*(d/2-.047),w,.22,.094);
   }
   for(const k of [-1,0,1])oval(g,0xb77450,k*.54,.16,0,.24,.078,.68);
  }
 }
 function crop(g,id,stage){
  if(!id)return;
  for(const x of [-.52,0,.52])for(const z of [-.39,.39]){
   const b=group(g,x,.212,z);b.scale.setScalar([.39,.59,.78,1][stage]);
   if(stage===3)oval(b,id==='carrot'?0xff8d34:id==='berry'?0xe54258:0xf67b87,0,.14,0,.19,.21,.18);
   for(let j=0;j<4;j++){
    const a=j*1.57,v=oval(b,j%2?0x92cd56:0x4eaa5d,.11*cos(a),stage===3?.38:.17,.11*sin(a),.082,.2,.092);v.rotation.z=-.77*cos(a);v.rotation.x=.77*sin(a);
   }
   if(stage===2)flower(b,0,.38,0,.065,milk);
  }
 }
 function actor(p,look,pet){
  const root=group(p),body=group(root),legs=[],arms=[];
  const shade=oval(root,0x5b392e,0,.065,0,pet?.38:.48,.014,pet?.26:.34);
  shade.material=mat(0x564232);shade.material.transparent=true;shade.material.opacity=.19;shade.castShadow=false;
  if(pet){
   const c=pet==='bunny'?cream:pet==='cat'?0xffc679:0xc99466;
   oval(body,c,0,.37,-.09,.31,.28,.41);oval(body,c,0,.63,.2,.386,.349,.327);oval(body,cream,0,.49,.473,.156,.11,.077);
   oval(body,c,0,.55,-.44,.124,.16,.106);
   for(const k of [-1,1]){
    if(pet==='cat')cyl(body,c,k*.24,.932,.2,.15,.28,0,5);
    else oval(body,pet==='dog'?wood:c,k*(pet==='bunny'?.15:.34),pet==='dog'?.68:1,.18,.13,pet==='bunny'?.31:.235,.095).rotation.z=-k*.2;
    oval(body,dark,k*.15,.649,.504,.049,.063,.035);oval(body,dark,0,.54,.54,.046,.038,.025);
    for(const i of [-1,1]){
     const leg=group(body,k*.14,.27,i*.18);oval(leg,cream,0,-.136,0,.1,.138,.107);legs.push(leg);
    }
   }
   bow(body,0,.33,.27,.43);
  }else{
   const girl=look.gender==='female',out=look.items||{},mode=out.dress??out.set??out.top??0;
   const skin=new T.Color().setRGB(...DollV17.data.skins[look.skin].slice(0,3).map(x=>x/255),T.SRGBColorSpace).getHex();
   const hair=[0x51353b,0x775052,0x45333a,0x936350,0x573c42,0xbc8577,0x45323b,0xdeb3a4][look.hair%8];
   const fabric=(girl?[0xef90aa,0xae99dc,0x7fcbb9,0xf5c28d]:[0x617489,0x80beb0,0xa88dbe,0xf0b280])[mode%4];
   const head=group(body,0,1.62,.04);
   oval(head,skin,0,.006,0,.554,.508,.51);
   oval(head,hair,0,.127,-.131,.626,.573,.568);
   oval(head,hair,0,.388,.05,.594,.342,.49);
   const iris=[0x693b32,0x31516c,0x7a4455,0x55505d][look.eye%4];
   for(const k of [-1,1]){
    oval(head,skin,k*.543,-.03,0,.09,.13,.088);
    const e=group(head,k*.205,-.067,.463);e.rotation.y=k*.308;
    oval(e,dark,0,0,0,.086,.124,.037);oval(e,iris,0,-.035,.026,.073,.085,.021);
    oval(e,cream,-.027,.045,.035,.03);oval(e,cream,.029,-.063,.048,.014);
    oval(e,dark,0,.089,.01,.101,.031,.035).rotation.z=k*.07;
    oval(head,0xf4a29e,k*.32,-.171,.379,.075,.039,.024).rotation.y=.56*k;
    oval(head,hair,k*.5,.12,.204,.123,.355,.177).rotation.z=.19*k;
    if(girl){
     const long=look.hair%3!==1;
     oval(head,hair,k*.434,long?-.237:.39,-.257,.235,long?.53:.219,.228).rotation.z=long?k*.19:0;
     if(long)oval(head,hair,k*.527,-.57,-.267,.173,.238,.16);
    }
    for(let j=0;j<3;j++){
     const lock=oval(head,hair,k*(.103+.154*j),.361-.022*j,.46-j*j*.027,.152,.239+.03*j,.1);
     lock.rotation.z=k*(.4-.12*j);
    }
    const leg=group(body,.15*k,.641,0);legs.push(leg);
    cyl(leg,girl?milk:dark,0,-.25,0,.108,.48);
    oval(leg,0x734353,0,-.495,.064,.145,.125,.204);oval(leg,cream,0,-.56,.069,.15,.065,.2);
    const arm=group(body,k*.288,1.075,0);arms.push(arm);
    oval(arm,girl?milk:fabric,k*.061,-.17,0,.129,.238,.137);
    oval(arm,skin,k*.102,-.373,.02,.091,.106,.088);
   }
   for(let j=-2;j<=2;j++)oval(head,0x9c505e,j*.022,-.2+j*j*.004,.475,.018,.014,.012);
   if(girl||out.headwear!=null)bow(head,-.414,.52,.404,.9,0xff9ebe);
   if(out.glasses!=null)for(const k of [-1,1])ring(head,dark,k*.215,-.061,.51,.151,.015);
   if(out.hat!=null)oval(head,fabric,0,.61,0,.61,.213,.55);
   cyl(body,fabric,0,.91,0,.316,.59,.79);
   oval(body,milk,0,1.15,0,.317,.114,.291);
   if(girl){
    cyl(body,milk,0,.65,0,.409,.116,.9);cyl(body,fabric,0,.779,0,.406,.282,.67);
    for(let j=0;j<14;j++)oval(body,milk,.36*cos(j*.449),.61,.36*sin(j*.449),.055,.045,.055);
   }
   bow(body,0,1.056,.316,.46,girl?rose:gold);
   ring(body,milk,0,.922,0,.294,.019).rotation.x=pi/2;
  }
  return {root,walk(t,speed){
   const phase=t*(pet?13:10);
   body.position.y=Math.abs(sin(phase))*.051*speed;
   legs.forEach((leg,i)=>{leg.rotation.x=sin(phase)*(i===0||i===3?1:-1)*.68*speed});
   arms.forEach((arm,i)=>{arm.rotation.x=sin(phase)*(i?-1:1)*-.42*speed});
  }};
 }
 // Pack still scenery by geometry. A few instanced draw calls replace thousands of separate meshes.
 function batch(model){
  model.updateMatrixWorld(true);const sets=new Map();
  model.traverse(m=>{if(!m.isMesh)return;if(!sets.has(m.geometry))sets.set(m.geometry,[]);sets.get(m.geometry).push(m)});
  const root=new T.Group();
  for(const [geo,list] of sets){
   const mesh=new T.InstancedMesh(geo,mat(0xffffff),list.length);
   list.forEach((m,i)=>{mesh.setMatrixAt(i,m.matrixWorld);mesh.setColorAt(i,m.material.color)});
   mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);
  }
  return root;
 }
 function dispose(){for(const v of [...geos.values(),...colors.values()])v.dispose()}
 return {group,prop,kitchen,yard,crop,actor,batch,dispose,ring,oval};
 }
 return {make};
})();
