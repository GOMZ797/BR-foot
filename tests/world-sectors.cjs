const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('src/match-world.js','utf8');
const body=src.slice(src.indexOf('function worldSectorShape('),src.indexOf('function updatePlayerMotion('));
const shape=new Function('clamp',body+';return worldSectorShape;')((v,a,b)=>Math.max(a,Math.min(b,v)));
const slots=[{x:25,y:75},{x:50,y:50},{x:75,y:25}];
for(const ball of [10,30,50,70,90])for(const x of [10,50,90])for(const attack of [true,false]){
 const h=shape('h',x,ball,attack),a=shape('a',x,100-ball,attack);
 const points=slots.map((s,i)=>h(s,['DEF','MID','ATT'][i]));
 points.forEach((p,i)=>{
  const s=slots[i],q=a({x:s.x,y:100-s.y},['DEF','MID','ATT'][i]);
  assert(Math.abs(p.x-q.x)<1e-8&&Math.abs(p.y+q.y-100)<1e-8,'mirrored directions');
  assert(p.x>=5&&p.x<=95&&p.y>=7&&p.y<=93);
 });
 assert(points[0].y>points[1].y&&points[1].y>points[2].y,'ordered lines');
}
const s={x:25,y:75};
assert(shape('h',50,50,true)(s,'DEF').x<shape('h',50,50,false)(s,'DEF').x,'attack wider');
console.log('Sector shape: 60 mirrored configurations passed.');

for(const side of ['h','a']){
 const slot={x:25,y:side==='h'?75:25};
 const low=shape(side,50,50,true,'balanced',-1)(slot,'DEF');
 const high=shape(side,50,50,true,'balanced',1)(slot,'DEF');
 assert((high.y-low.y)*(side==='h'?-1:1)>0,'mentality advances line');
 const direct=shape(side,50,50,true,'direct',0)(slot,'DEF');
 const control=shape(side,50,50,true,'control',0)(slot,'DEF');
 assert(Math.abs(direct.x-50)>Math.abs(control.x-50),'style changes width');
}
