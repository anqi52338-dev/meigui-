const assert=require('node:assert/strict');
const W=require('../dist/garden-walk44.js');
for(const inside of [true,false]){
 const w=W.world(inside);
 const ids=inside?['table','door','stove']:['house','table',...Array.from({length:9},(_,i)=>'plot'+i)];
 const stations=ids.map(id=>W.station(id,inside));
 for(const start of [w.spawn,...stations]){
  assert(w.clear(start.x,start.z));
  for(const goal of stations){
   const p={...start};
   for(const to of w.route(p,goal)){
    for(let n=0;n<200&&W.dist(p,to)>.001;n++){
     const d=W.dist(p,to),s=Math.min(1,.086/d);
     w.move(p,(to.x-p.x)*s,(to.z-p.z)*s);
     assert(w.clear(p.x,p.z));
    }
    assert(W.dist(p,to)<.01,JSON.stringify({start,goal,to,p}));
   }
   assert(W.dist(p,goal)<.01,JSON.stringify({start,goal,p}));
  }
 }
 for(const [id,x,z] of w.props)assert(!w.clear(x,z),id);
 const wall={...w.spawn};w.move(wall,0,-30);
 assert(w.clear(wall.x,wall.z));assert(wall.z>(inside?.91:-3.6));
 const fence=inside?{x:0,z:2.4}:{x:.93,z:5.2};w.move(fence,0,15);
 assert(fence.z<w.bounds[1]);assert(w.clear(fence.x,fence.z));
}
const wallet={inventory:{'meal:soup':1},balance:45};
const after=W.eat(wallet,'meal:soup');
assert.equal(wallet.inventory['meal:soup'],1);
assert.equal(after.inventory['meal:soup'],0);
assert.equal(after.balance,45);
assert.throws(()=>W.eat(after,'meal:soup'));
assert.throws(()=>W.eat(after,'__proto__'));
console.log('Garden routes, collision, inventory OK');

const H=require('../dist/home-engine.js');
const old=H.create();
const crop={crop:'radish',watered:true,planted:1234};
old.plots=[null,null,null,{...crop}];
const home=H.normalize(old,5000);
assert.deepEqual(home.plots,[null,null,null,crop,null,null,null,null,null]);
const seeded=H.apply(home,{type:'plant',index:8,crop:'radish'},5000).state;
assert.equal(seeded.plots[8].crop,'radish');
assert.deepEqual(seeded.plots[3],crop);
assert.throws(()=>H.apply(home,{type:'plant',index:9,crop:'radish'},5000));
