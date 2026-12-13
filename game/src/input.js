// Mouse + keyboard input; hit-testing mirrors render.js layout.
import { CARDS, RELICS } from "./cards.js";
import { availableNodes, enterNode, playCard, endTurn, usePotion, shuffle } from "./state.js";
import { CHOICES } from "./render.js";

const inBox=(x,y,bx,by,w,h)=>x>=bx&&x<=bx+w&&y>=by&&y<=by+h;
export function handBox(run,i){
  const n=run.battle.hand.length,w=168,gap=Math.min(178,760/Math.max(1,n)),x0=640-(gap*(n-1)+w)/2;
  return {x:x0+i*gap,y:468,w,h:252};
}
export function click(run,x,y,restart){
  if(run.screen==="menu"){ if(inBox(x,y,490,560,300,64)) run.screen="map"; return; }
  if(run.screen==="victory"||run.screen==="defeat"){ if(inBox(x,y,490,440,300,62)) restart(); return; }
  if(run.screen==="map"){
    for(const n of availableNodes(run)) if(Math.hypot(x-n.x,y-n.y)<46){ enterNode(run,n); return; }
    return;
  }
  if(run.screen==="reward"){
    for(let i=0;i<3;i++) if(inBox(x,y,250+i*290,220,240,340)){
      run.deck.push(run.reward.cards[i]);
      if(run.reward.relic&&!run.relics.some(r=>r.id===run.reward.relic.id)) run.relics.push(run.reward.relic);
      run.screen="map"; return;
    }
    if(inBox(x,y,540,610,200,54)){ if(run.reward.relic&&!run.relics.some(r=>r.id===run.reward.relic.id)) run.relics.push(run.reward.relic); run.screen="map"; }
    return;
  }
  if(CHOICES[run.screen]){
    const idx=CHOICES[run.screen].findIndex((c,i)=>inBox(x,y,340,230+i*118,600,92));
    if(idx<0) return;
    if(run.screen==="rest"){ if(idx===0) run.hp=Math.min(run.maxHp,run.hp+22); else run.deck.push("heavy"); }
    if(run.screen==="shop"){
      if(idx===0&&run.gold>=45){ run.gold-=45; run.deck.push(shuffle(Object.keys(CARDS).filter(k=>CARDS[k].rarity!=="starter"),run.rng)[0]); }
      if(idx===1&&run.gold>=30){ run.gold-=30; const s=run.potions.indexOf(null); if(s>=0) run.potions[s]=run.rng()<0.5?"heal":"energy"; }
    }
    if(run.screen==="event"){
      if(idx===0){ if(run.rng()<0.5) run.gold+=60; else run.hp-=8; }
      if(idx===1){ run.hp=Math.min(run.maxHp,run.hp+10); const r=RELICS[Math.floor(run.rng()*RELICS.length)]; if(!run.relics.some(q=>q.id===r.id)) run.relics.push(r); }
    }
    if(run.hp<=0){ run.hp=0; run.screen="defeat"; } else run.screen="map";
    return;
  }
  if(run.screen==="battle"){
    const b=run.battle;
    for(let i=0;i<2;i++) if(inBox(x,y,1130,86+i*58,124,48)){ usePotion(run,i); return; }
    if(inBox(x,y,1090,560,160,62)){ endTurn(run); return; }
    const alive=b.enemies.filter(e=>e.hp>0);
    if(run.selected>=0){
      const ti=alive.findIndex(e=>Math.hypot(x-e.x,y-(e.y-20))<115);
      if(ti>=0){ playCard(run,run.selected,ti); return; }
    }
    for(let i=b.hand.length-1;i>=0;i--){ const hb=handBox(run,i);
      if(inBox(x,y,hb.x,hb.y-34,hb.w,hb.h)){ playCard(run,i,null); return; } }
  }
}
export function key(run,k){
  if(run.screen==="menu"&&(k==="Enter"||k===" ")){ run.screen="map"; return; }
  if(run.screen!=="battle") return;
  if(k>="1"&&k<="9"){ const i=Number(k)-1; if(i<run.battle.hand.length) playCard(run,i,null); }
  if(k==="e"||k==="E"||k==="Enter") endTurn(run);
}
export function hover(run,x,y){
  run.hover=-1; if(run.screen!=="battle") return;
  for(let i=run.battle.hand.length-1;i>=0;i--){ const hb=handBox(run,i);
    if(inBox(x,y,hb.x,hb.y-34,hb.w,hb.h)){ run.hover=i; return; } }
}
