// Run state, seeded RNG, branching map generation, and combat rules.
import { CARDS, STARTER_DECK, REWARD_POOL, RELICS } from "./cards.js";
import { ENEMIES, encounterFor } from "./enemies.js";

export function mulberry(seed){ let a=seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
export const shuffle=(arr,rng)=>{ const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };

export function newRun(seed=20261213){
  const rng=mulberry(seed);
  const floors=9, map=[];
  for(let f=0;f<floors;f++){
    const cols=f===floors-1?1:3, row=[];
    for(let c=0;c<cols;c++){
      let type="battle";
      if(f===floors-1) type="boss";
      else if(f===floors-2) type=c===1?"rest":"elite";
      else if(f>0){ const r=rng(); type=r<0.52?"battle":r<0.64?"elite":r<0.76?"event":r<0.88?"shop":"rest"; }
      row.push({floor:f,col:c,type,x:cols===1?640:250+c*390,y:660-f*62,done:false});
    }
    map.push(row);
  }
  return { seed, rng, screen:"menu", hp:72, maxHp:72, gold:60, deck:[...STARTER_DECK],
    relics:[], potions:["heal","energy"], map, floor:-1, col:1, battle:null, reward:null,
    message:"", floaters:[], particles:[], log:[], selected:-1, hover:-1, turn:0, wins:0 };
}
export function availableNodes(run){
  const f=run.floor+1; if(f>=run.map.length) return [];
  if(run.floor<0) return run.map[0];
  return run.map[f].filter(n=>Math.abs(n.col-run.col)<=1 || run.map[f].length===1);
}
export function startBattle(run,node){
  const ids=encounterFor(node.floor,node.type,run.rng);
  const scale=node.type==='boss'?1:1+node.floor*0.04;
  run.battle={ node, turn:1, energy:3, maxEnergy:3, block:0, strength:0, powers:[],
    drawPile:shuffle(run.deck,run.rng), hand:[], discard:[], exhaust:[], firstAttack:true,
    enemies:ids.map((id,i)=>{ const e=ENEMIES[id]; const hp=Math.round(e.hp*scale);
      return {id,name:e.name,kind:e.kind,color:e.color,hp,maxHp:hp,block:0,burn:0,weak:0,vuln:0,strength:0,moveIdx:Math.floor(run.rng()*e.moves.length),x:820+i*210,y:330}; }) };
  if(run.relics.some(r=>r.id==="boots")) run.battle.block+=6;
  if(run.relics.some(r=>r.id==="lantern")) run.battle.energy+=1;
  drawCards(run, run.relics.some(r=>r.id==="lens")?6:5);
  run.screen="battle"; run.selected=-1;
  log(run, node.type==="boss"?"The Drowned Bell tolls. Silence it.":"Enemies approach — read their intents!");
}
export function log(run,s){ run.log.unshift(s); run.log=run.log.slice(0,4); }
export function drawCards(run,n){
  const b=run.battle;
  for(let i=0;i<n;i++){
    if(!b.drawPile.length){ if(!b.discard.length) break; b.drawPile=shuffle(b.discard,run.rng); b.discard=[]; }
    if(b.hand.length<10) b.hand.push(b.drawPile.pop());
  }
}
function floater(run,x,y,text,color){ run.floaters.push({x,y,text,color,t:0}); }
function burst(run,x,y,color){ for(let i=0;i<16;i++) run.particles.push({x,y,vx:(run.rng()-0.5)*7,vy:-run.rng()*6-1,t:0,color}); }
export function damageEnemy(run,e,amount){
  let dmg=amount; if(e.vuln>0) dmg=Math.round(dmg*1.5);
  const blocked=Math.min(e.block,dmg); e.block-=blocked; dmg-=blocked; e.hp-=dmg;
  floater(run,e.x,e.y-120,blocked?`-${dmg} (${blocked} blocked)`:`-${dmg}`,"#ffd166"); burst(run,e.x,e.y-40,e.color);
}
export function playCard(run,handIdx,targetIdx){
  const b=run.battle, id=b.hand[handIdx], card=CARDS[id];
  if(!card||card.cost>b.energy) { log(run,"Not enough energy."); return false; }
  const needsTarget=(card.dmg||card.burn||card.weak||card.vuln)&&!card.all&&card.type!=="Skill"||((card.burn||card.weak||card.vuln)&&!card.all&&!card.block&&!card.draw);
  const alive=b.enemies.filter(e=>e.hp>0);
  let target=alive[targetIdx]||alive[0];
  if(needsTarget&&targetIdx==null&&alive.length>1){ run.selected=handIdx; log(run,"Choose a target for "+card.name+"."); return false; }
  b.energy-=card.cost; b.hand.splice(handIdx,1); run.selected=-1;
  if(card.block) b.block+=card.block;
  if(card.draw) drawCards(run,card.draw);
  if(card.energy) b.energy+=card.energy;
  if(card.heal){ run.hp=Math.min(run.maxHp,run.hp+card.heal); floater(run,300,210,"+"+card.heal+" HP","#8fd9a8"); }
  if(card.selfDmg) run.hp-=card.selfDmg;
  if(card.power){ b.powers.push(card.power); if(card.power==="strength") b.strength+=2; }
  const targets=card.all?alive:(target?[target]:[]);
  for(const e of targets){
    if(card.burn) e.burn+=card.burn;
    if(card.weak) e.weak+=card.weak;
    if(card.vuln) e.vuln+=card.vuln;
    if(card.dmg) for(let h=0;h<(card.hits||1);h++){
      let extra=b.strength+(b.firstAttack&&run.relics.some(r=>r.id==="bell")?4:0);
      damageEnemy(run,e,card.dmg+extra);
    }
  }
  if(card.dmg) b.firstAttack=false;
  (card.exhaust?b.exhaust:b.discard).push(id);
  log(run,"Played "+card.name+".");
  checkBattleEnd(run); return true;
}
export function endTurn(run){
  const b=run.battle; b.discard.push(...b.hand); b.hand=[];
  for(const e of b.enemies){
    if(e.hp<=0) continue;
    if(e.burn>0){ e.hp-=e.burn; floater(run,e.x,e.y-150,"Burn -"+e.burn,"#ff8c42"); e.burn=Math.max(0,e.burn-1); }
    if(e.hp<=0) continue;
    const move=ENEMIES[e.id].moves[e.moveIdx%ENEMIES[e.id].moves.length];
    if(move.kind==="attack"){
      for(let h=0;h<(move.hits||1);h++){
        let dmg=move.n+e.strength; if(e.weak>0) dmg=Math.round(dmg*0.75);
        const blocked=Math.min(b.block,dmg); b.block-=blocked; run.hp-=(dmg-blocked);
        floater(run,300,190,`-${dmg-blocked}`,"#ff6b6b"); burst(run,300,300,"#ff6b6b");
      }
    } else if(move.kind==="defend") e.block+=move.n;
    else if(move.kind==="buff") e.strength+=move.n;
    else if(move.kind==="debuff"){ if(move.label==="Weak") b.weak=(b.weak||0)+1; else b.vuln=(b.vuln||0)+1; log(run,e.name+" applies "+move.label+"!"); }
    e.moveIdx++; if(e.weak>0)e.weak--; if(e.vuln>0)e.vuln--;
  }
  if(checkBattleEnd(run)) return;
  b.turn++; b.energy=b.maxEnergy; b.block=0;
  if(b.powers.includes("blockAura")) b.block+=4;
  if(b.powers.includes("burnAura")) for(const e of b.enemies) if(e.hp>0) e.burn+=1;
  drawCards(run,5); log(run,"Turn "+b.turn+" — your move.");
}
export function checkBattleEnd(run){
  const b=run.battle; if(!b) return false;
  if(run.hp<=0){ run.hp=0; run.screen="defeat"; return true; }
  if(b.enemies.every(e=>e.hp<=0)){
    run.wins++; const gold=18+Math.floor(run.rng()*20)+(b.node.type==="elite"?25:0);
    run.gold+=gold;
    if(run.relics.some(r=>r.id==="cup")) run.hp=Math.min(run.maxHp,run.hp+4);
    if(b.node.type==="boss"){ run.screen="victory"; return true; }
    const pool=shuffle(REWARD_POOL,run.rng);
    run.reward={cards:pool.slice(0,3),gold,relic:b.node.type==="elite"?RELICS[Math.floor(run.rng()*RELICS.length)]:null};
    run.screen="reward"; return true;
  }
  return false;
}
export function usePotion(run,i){
  const p=run.potions[i]; if(!p||run.screen!=="battle") return;
  if(p==="heal") run.hp=Math.min(run.maxHp,run.hp+18);
  if(p==="energy") run.battle.energy+=2;
  run.potions[i]=null; log(run,"Used "+p+" potion.");
}
export function enterNode(run,node){
  run.floor=node.floor; run.col=node.col; node.done=true;
  if(node.type==="battle"||node.type==="elite"||node.type==="boss") startBattle(run,node);
  else if(node.type==="rest") run.screen="rest";
  else if(node.type==="shop") run.screen="shop";
  else run.screen="event";
}
