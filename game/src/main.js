// Boot, animation loop, fx updates, and deterministic screenshot poses (?shot=...).
import { newRun, enterNode, startBattle } from "./state.js";
import { render } from "./render.js";
import { click, key, hover } from "./input.js";
import { RELICS } from "./cards.js";

const canvas=document.getElementById("game"), ctx=canvas.getContext("2d");
let run=newRun();
const shot=new URLSearchParams(location.search).get("shot");
function pose(name){
  run=newRun(424242); run.relics=[RELICS[0],RELICS[1]]; run.gold=137;
  run.deck.push("inferno","anthem","flurry","aegis","requiem");
  if(name==="map"){ run.floor=3; run.col=1; run.map.flat().forEach(n=>n.done=n.floor<=3); run.screen="map"; }
  else if(name==="reward"){ run.floor=2; run.reward={cards:["supernova","encore","bastion"],gold:34,relic:RELICS[4]}; run.screen="reward"; }
  else if(name==="boss"){ run.floor=8; run.col=0; run.hp=54; startBattle(run,{floor:8,col:0,type:"boss"});
    run.battle.hand=["anthem","inferno","flurry","aegis","requiem"];
    run.battle.enemies[0].burn=5; run.battle.enemies[0].hp=96; run.battle.block=8; run.selected=2; }
  else { run.floor=2; run.col=1; startBattle(run,{floor:2,col:1,type:"elite"});
    run.battle.hand=["pyre","twin","aegis","anthem","stoke"];
    run.battle.enemies.forEach((e,i)=>{ e.burn=i?0:3; e.hp-=i?6:11; });
    run.battle.block=6; run.selected=0; }
}
if(shot) pose(shot);
function pos(ev){ const r=canvas.getBoundingClientRect();
  return {x:(ev.clientX-r.left)*1280/r.width, y:(ev.clientY-r.top)*760/r.height}; }
canvas.addEventListener("click",ev=>{ const p=pos(ev); click(run,p.x,p.y,()=>{run=newRun(Date.now()%100000);}); });
canvas.addEventListener("mousemove",ev=>{ const p=pos(ev); hover(run,p.x,p.y); });
addEventListener("keydown",ev=>key(run,ev.key));
let last=performance.now();
function frame(now){
  const dt=Math.min(0.05,(now-last)/1000); last=now;
  for(const f of run.floaters) f.t+=dt; run.floaters=run.floaters.filter(f=>f.t<1.4);
  for(const p of run.particles){ p.t+=dt; p.x+=p.vx; p.y+=p.vy; p.vy+=0.25; }
  run.particles=run.particles.filter(p=>p.t<0.9);
  render(ctx,run,now/1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.ashenChoir={get run(){return run;}};
