const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={structuredClone,chibiAvatar(){},homeland:{owned:[]},living:{avatars:{}},roles:[]};
vm.createContext(ctx);
const source=['doll-v17-data','doll-v17','wardrobe45'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).join('\n');
vm.runInContext(source+'\nthis.D=DollV17;this.W=Wardrobe45;',ctx);
const {D,W}=ctx;
let count=0;
for(const gender of ['female','male']){
 for(const [category,list] of Object.entries(D.cats(gender))){
  list.forEach((item,index)=>{
   const d=D.fresh(gender);
   const look=category==='hair'||category==='face'?{...d,[category]:index}:D.pick(d,category,index);
   const before=JSON.stringify(look);
   const parts=W.layers(look);
   assert(parts.every((p,i)=>!i||p.z>=parts[i-1].z));
   for(const p of item.parts.filter(p=>!p.iris))assert(parts.some(a=>a.cat===category&&a.s===p.s),item.name);
   const {back,trim}=W.backLayers(parts);
   const rear=[...back,...trim];
   assert(!rear.some(p=>['face','glasses','head'].includes(p.cat)));
   assert.equal(rear.filter(p=>p.cat==='hair').length,1);
   assert(rear.some(p=>p.cat==='hair'&&p.z===0));
   assert.equal(before,JSON.stringify(look));
   count++;
  });
 }
}
assert.equal(count,226);
const a=D.pick(D.fresh('female'),'dress',1);
ctx.living.avatars.me={doll:a};
ctx.homeland.owned.push(D.key('female','dress',1));
assert.equal(D.unpaid(D.defaults('me')).length,0);
assert(W.layers(D.defaults('me')).some(p=>p.cat==='dress'));
assert(!W.layers(D.defaults('other')).some(p=>p.cat==='dress'));
console.log(count+' wardrobe options, layering, saved ownership and independent looks passed');

for(const yaw of [Math.PI,-Math.PI,3*Math.PI/4,-3*Math.PI/4]){
 assert.equal(W.facing(yaw).back,true);
}
for(const yaw of [0,Math.PI/2,-Math.PI/2])assert.equal(W.facing(yaw).back,false);
assert(W.facing(Math.PI/2).turn>0&&W.facing(-Math.PI/2).turn<0);
