/* Metres on the XZ plane. Obstacles and interaction positions are shared with the renderer. */
const GardenWalk44=(()=>{
 const plots=Array.from({length:9},(_,i)=>[-5.82+2.18*(i%3),1.46+2.96*Math.floor(i/3)]);
 const yards=[
  ['house',0,-5.8,6.6,4.4],['pond',3.86,3.5,3.64,3.7],
  ['pot',-1.18,-3.48,.68,.68],['pot',1.18,-3.48,.68,.68],
  ['table',3.97,-.91,2.58,1.96],['mail',1.74,8.23,.64,.64],
  ...plots.map(([x,z],i)=>['plot'+i,x,z,1.86,1.68]),
  ...[[-5.65,-5],[-8.05,-1.7],[-8.18,5.35],[5.65,-5.3],[7.72,7.7],[8.2,-.77]].map(([x,z])=>['tree',x,z,1.1,1.1])
 ];
 const rooms=[['stove',-2.6,-3.68,4.22,1.4],['shelf',3.45,-3.73,2.36,1.32],['table',.15,-.15,3.5,2.12],['sofa',-4,1.95,1.24,3.42],['plant',4,2.8,1,1]];
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
 function world(inside){
  const props=[...(inside?rooms:yards)];
  const bounds=inside?[4.86,4.36]:[9.12,9.75];
  const spawn=inside?{x:0,z:2.75}:{x:.24,z:-.63};
  function clear(x,z,r=.39){
   if(!Number.isFinite(x+z)||Math.abs(x)>bounds[0]-r||Math.abs(z)>bounds[1]-r)return false;
   for(const [,cx,cz,w,d] of props){
    const dx=Math.max(0,Math.abs(x-cx)-w/2),dz=Math.max(0,Math.abs(z-cz)-d/2);
    if(dx*dx+dz*dz<r*r)return false;
   }
   return true;
  }
  function move(p,dx,dz){
   const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.08));
   for(let i=0;i<steps;i++){
    if(clear(p.x+dx/steps,p.z))p.x+=dx/steps;
    if(clear(p.x,p.z+dz/steps))p.z+=dz/steps;
   }
  }
  function line(a,b){
   const n=Math.ceil(dist(a,b)/.06);
   for(let i=1;i<=n;i++)if(!clear(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,.405))return false;
   return true;
  }
  // A small uniform grid is searched only when a destination is tapped.
  function route(start,goal){
   if(line(start,goal))return [goal];
   const step=.2,queue=[start],seen=new Set([0]);let best=start;
   for(let j=0;j<queue.length;j++){
    const p=queue[j];
    if(dist(p,goal)<dist(best,goal))best=p;
    if(dist(p,goal)<.23&&line(p,goal)){best={...goal,prev:p};break}
    for(const [a,b] of [[0,1],[1,0],[0,-1],[-1,0]]){
     const x=p.x+step*a,z=p.z+step*b,k=Math.round((x-start.x)/step)*200+Math.round((z-start.z)/step);
     if(seen.has(k)||!clear(x,z,.41))continue;
     seen.add(k);queue.push({x,z,prev:p});
    }
   }
   const result=[];
   while(best!==start){
    result.push({x:best.x,z:best.z});
    let p=best.prev;
    while(p.prev&&line(p.prev,best))p=p.prev;
    best=p;
   }
   return result.reverse();
  }
  return {props,bounds,spawn,clear,move,route};
 }
 function station(id,inside){
  if(id.startsWith('plot')){
   const [x,z]=plots[Number(id.slice(4))];return {x,z:z+(z<6?-1.48:1.48)};
  }
  return (inside?{door:[0,3.62],stove:[-2.5,-2.23],table:[.15,1.6]}:{house:[0,-2.65],table:[3.97,.74],pond:[3.8,1],mail:[.88,8.23]})[id]?.reduce((p,v,i)=>({...p,[i?'z':'x']:v}),{});
 }
 function eat(wallet,id){
  if(!Object.hasOwn(wallet.inventory||{},id)||!Number.isSafeInteger(wallet.inventory[id])||wallet.inventory[id]<1)throw Error('这份食物已经吃完了');
  return {...wallet,inventory:{...wallet.inventory,[id]:wallet.inventory[id]-1}};
 }
 return {world,plots,station,dist,clamp,eat};
})();
if(typeof module!=='undefined')module.exports=GardenWalk44;
