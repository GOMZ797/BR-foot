const fs=require('fs'),assert=require('node:assert/strict');
const w=fs.readFileSync('src/match-world.js','utf8');
const {kits,field,distance}=new Function(w.slice(w.indexOf('const WORLD_KITS'),w.indexOf('const WORLD_THEMES'))+
 w.slice(w.indexOf('function kitDistance'),w.indexOf('function worldKitLegend'))+
 ';return {kits:WORLD_KITS,field:fieldKits,distance:kitDistance}')();
const clubs=Object.keys(kits).map(name=>({name}));
assert.equal(clubs.length,60);
let count=0;
for(const h of clubs)for(const a of clubs){
 if(h===a)continue;
 const k=field(h,a);
 assert.deepEqual(k.h,kits[h.name]);
 for(const strip of Object.values(k))for(const i of [0,1,3,4,5])assert.match(strip[i],/^#[0-9a-f]{6}$/i);
 assert(distance(k.h[0],k.a[0])>=125,h.name+' x '+a.name);
 assert(new Set(Object.values(k).map(x=>x[0])).size===4);
 count++;
}
console.log(count,'kit pairings passed');