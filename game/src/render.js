// All screens: menu, branching map, battle (hand/energy/intents), reward, rest/shop/event, endings.
import { CARDS } from "./cards.js";
import { ENEMIES } from "./enemies.js";
import { backdrop, hero, enemy, cardArt } from "./art.js";
import { availableNodes } from "./state.js";

const RARITY={starter:"#9aa7bd",common:"#7fb2d9",uncommon:"#b48ce0",rare:"#f2c14e"};
export function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
export function text(ctx,s,x,y,size=20,color="#fff",align="left",weight="700"){ctx.fillStyle=color;ctx.font=`${weight} ${size}px Georgia,serif`;ctx.textAlign=align;ctx.fillText(s,x,y);}
export function wrap(ctx,s,x,y,maxW,size,color,align="center"){
  ctx.font=`600 ${size}px Georgia,serif`; const words=s.split(" "); let line="",yy=y;
  for(const w of words){ if(ctx.measureText(line+" "+w).width>maxW&&line){text(ctx,line,x,yy,size,color,align,"600");line=w;yy+=size+5;} else line=line?line+" "+w:w; }
  if(line) text(ctx,line,x,yy,size,color,align,"600"); return yy;
}
function topBar(ctx,run){
  ctx.fillStyle="rgba(10,6,14,.78)"; ctx.fillRect(0,0,1280,54);
  text(ctx,"ASHEN CHOIR",22,36,24,"#f2c14e");
  text(ctx,`♥ ${run.hp}/${run.maxHp}`,250,36,22,"#ff8fa3");
  text(ctx,`● ${run.gold} gold`,400,36,20,"#ffd166");
  text(ctx,`Deck: ${run.deck.length} cards`,540,36,20,"#dfe7ff");
  text(ctx,`Floor ${Math.max(1,run.floor+1)}/9`,720,36,20,"#dfe7ff");
  text(ctx,"Relics: "+(run.relics.length?run.relics.map(r=>r.name).join(", "):"none yet"),880,36,17,"#b48ce0");
}
export function drawCard(ctx,id,x,y,w,h,opts={}){
  const c=CARDS[id], col=RARITY[c.rarity];
  ctx.save(); if(opts.rot) {ctx.translate(x+w/2,y+h);ctx.rotate(opts.rot);ctx.translate(-x-w/2,-y-h);}
  ctx.shadowColor="rgba(0,0,0,.6)"; ctx.shadowBlur=opts.lift?26:10; ctx.shadowOffsetY=opts.lift?-10:5;
  rr(ctx,x,y,w,h,14); ctx.fillStyle=opts.dim?"#3a3340":"#241a2e"; ctx.fill();
  ctx.shadowBlur=0; ctx.lineWidth=opts.selected?5:3; ctx.strokeStyle=opts.selected?"#ffd166":col; ctx.stroke();
  rr(ctx,x+8,y+34,w-16,h*0.36,10); ctx.fillStyle="#171021"; ctx.fill();
  cardArt(ctx,c.art,x+w/2,y+34+h*0.18,Math.min(1.5,w/105),col);
  text(ctx,c.name,x+w/2+14,y+24,Math.max(13,w*0.092),"#fff","center");
  ctx.beginPath(); ctx.arc(x+20,y+20,17,0,7); ctx.fillStyle="#f2c14e"; ctx.fill();
  text(ctx,String(c.cost),x+20,y+27,20,"#241a2e","center","900");
  text(ctx,c.type+" · "+c.rarity,x+w/2,y+52+h*0.36,13,col,"center","600");
  wrap(ctx,c.text,x+w/2,y+76+h*0.36,w-24,Math.max(13,w*0.088),"#f3ead8");
  ctx.restore();
}
function intentLabel(e){
  const m=ENEMIES[e.id].moves[e.moveIdx%ENEMIES[e.id].moves.length];
  if(m.kind==="attack") return `⚔ Intent: ${m.n+e.strength}${m.hits?"×"+m.hits:""} damage`;
  if(m.kind==="defend") return `🛡 Intent: gain ${m.n} Block`;
  if(m.kind==="buff") return `▲ Intent: ${m.label}`;
  return `✦ Intent: apply ${m.label}`;
}
export function render(ctx,run,t){
  backdrop(ctx,t); topBar(ctx,run);
  if(run.screen==="menu") return menu(ctx,run,t);
  if(run.screen==="map") return mapScreen(ctx,run);
  if(run.screen==="battle") return battle(ctx,run,t);
  if(run.screen==="reward") return reward(ctx,run);
  if(run.screen==="rest"||run.screen==="shop"||run.screen==="event") return choice(ctx,run);
  if(run.screen==="victory"||run.screen==="defeat") return ending(ctx,run);
}
function menu(ctx,run,t){
  hero(ctx,300,360,t);
  const e={x:950,y:360,kind:"boss",color:"#f2c14e"}; enemy(ctx,e,t);
  text(ctx,"ASHEN CHOIR",640,170,76,"#f7d08a","center","900");
  text(ctx,"A roguelike deckbuilder — climb 9 floors, build your deck, silence The Drowned Bell.",640,216,23,"#f3ead8","center","600");
  text(ctx,"Read enemy intents. Stack Burn. Spend energy wisely. Every run, a new deck.",640,252,20,"#cdbfe0","center","600");
  rr(ctx,490,560,300,64,16); ctx.fillStyle="#c33d2e"; ctx.fill(); ctx.strokeStyle="#ffd166"; ctx.lineWidth=3; ctx.stroke();
  text(ctx,"▶  START THE CLIMB",640,602,26,"#fff","center","900");
  text(ctx,"Mouse: click cards, then a target · Keys 1–5 play cards · E ends turn",640,672,18,"#cdbfe0","center","600");
}
function mapScreen(ctx,run){
  text(ctx,"THE CLIMB — choose your next room",640,102,36,"#f7d08a","center","900");
  text(ctx,"⚔ battle   ★ elite (relic)   ? event   $ shop   ♥ rest   ♛ boss — the run ends at the Bell",640,134,19,"#f3ead8","center","600");
  const avail=new Set(availableNodes(run));
  ctx.strokeStyle="rgba(247,208,138,.4)"; ctx.lineWidth=3;
  run.map.forEach((row,f)=>{ if(f===run.map.length-1) return;
    for(const n of row) for(const m of run.map[f+1]) if(Math.abs(n.col-m.col)<=1||run.map[f+1].length===1){
      ctx.beginPath(); ctx.moveTo(n.x,n.y); ctx.lineTo(m.x,m.y); ctx.stroke(); }});
  const icons={battle:"⚔",elite:"★",event:"?",shop:"$",rest:"♥",boss:"♛"};
  for(const row of run.map) for(const n of row){
    const can=avail.has(n);
    ctx.beginPath(); ctx.arc(n.x,n.y,n.type==="boss"?42:30,0,7);
    ctx.fillStyle=n.done?"#4a7c59":can?"#c33d2e":"#33263d"; ctx.fill();
    ctx.lineWidth=can?5:2; ctx.strokeStyle=can?"#ffd166":"#8a7a99"; ctx.stroke();
    text(ctx,icons[n.type],n.x,n.y+11,n.type==="boss"?36:26,"#fff","center","900");
    text(ctx,n.type.toUpperCase(),n.x,n.y+(n.type==="boss"?64:52),13,can?"#ffd166":"#a99bb5","center","700");
  }
}
function battle(ctx,run,t){
  const b=run.battle;
  hero(ctx,300,385,t);
  text(ctx,"YOU",300,205,20,"#dfe7ff","center","900");
  bar(ctx,205,218,190,20,run.hp/run.maxHp,"#e04f6b",`${run.hp}/${run.maxHp} HP`);
  if(b.block) text(ctx,`🛡 Block ${b.block}`,300,492,20,"#7fb2d9","center","900");
  if(b.strength) text(ctx,`▲ Strength +${b.strength}`,300,516,17,"#ffd166","center");
  const alive=b.enemies.filter(e=>e.hp>0);
  alive.forEach((e,i)=>{ e.x=alive.length===1?930:800+i*235; e.y=385; enemy(ctx,e,t);
    rr(ctx,e.x-105,150,210,38,12); ctx.fillStyle="rgba(10,6,14,.85)"; ctx.fill(); ctx.strokeStyle="#ffd166"; ctx.lineWidth=2; ctx.stroke();
    text(ctx,intentLabel(e),e.x,175,16,"#ffd166","center","800");
    text(ctx,e.name,e.x,208,19,"#fff","center","900");
    bar(ctx,e.x-90,218,180,18,e.hp/e.maxHp,"#e07a3f",`${Math.max(0,e.hp)}/${e.maxHp} HP`);
    const st=[e.block?`🛡${e.block}`:"",e.burn?`🔥Burn ${e.burn}`:"",e.weak?`Weak ${e.weak}`:"",e.vuln?`Vuln ${e.vuln}`:"",e.strength?`▲+${e.strength}`:""].filter(Boolean).join("  ");
    if(st) text(ctx,st,e.x,262,17,"#ffb4a2","center","800");
  });
  // energy orbs + piles
  for(let i=0;i<Math.max(b.maxEnergy,b.energy);i++){ ctx.beginPath(); ctx.arc(48+i*46,560,21,0,7);
    ctx.fillStyle=i<b.energy?"#f2c14e":"#3a3340"; ctx.fill(); ctx.strokeStyle="#fff2cc"; ctx.stroke();
    text(ctx,"⚡",48+i*46,568,19,i<b.energy?"#241a2e":"#776","center","900"); }
  text(ctx,`ENERGY ${b.energy}/${b.maxEnergy}`,70,612,18,"#ffd166","left","900");
  text(ctx,`Draw pile: ${b.drawPile.length}`,70,642,17,"#dfe7ff");
  text(ctx,`Discard: ${b.discard.length} · Exhaust: ${b.exhaust.length}`,70,668,17,"#a99bb5");
  text(ctx,`Turn ${b.turn}`,70,96,22,"#f7d08a","left","900");
  run.log.slice(0,3).forEach((s,i)=>text(ctx,s,70,124+i*24,16,i===0?"#f3ead8":"#9d8fb0"));
  // potions
  run.potions.forEach((p,i)=>{ rr(ctx,1130,86+i*58,124,48,12); ctx.fillStyle=p?"#2e4a3a":"#33263d"; ctx.fill(); ctx.strokeStyle="#8fd9a8"; ctx.stroke();
    text(ctx,p?`🧪 ${p} potion`:"empty slot",1192,116+i*58,16,"#fff","center"); });
  // hand
  const n=b.hand.length, w=168, gap=Math.min(178,760/Math.max(1,n)), x0=640-(gap*(n-1)+w)/2;
  b.hand.forEach((id,i)=>{ const lift=run.hover===i||run.selected===i;
    drawCard(ctx,id,x0+i*gap,468-(lift?34:0),w,252,{rot:(i-(n-1)/2)*0.045,selected:run.selected===i,lift,dim:CARDS[id].cost>b.energy});
    text(ctx,String(i+1),x0+i*gap+w/2,756,15,"#a99bb5","center"); });
  rr(ctx,1090,560,160,62,16); ctx.fillStyle="#c33d2e"; ctx.fill(); ctx.strokeStyle="#ffd166"; ctx.lineWidth=3; ctx.stroke();
  text(ctx,"END TURN ⏎",1170,600,22,"#fff","center","900");
  if(run.selected>=0) text(ctx,"Now click an enemy to strike!",640,428,22,"#ffd166","center","900");
  fx(ctx,run);
}
function bar(ctx,x,y,w,h,frac,color,label){
  rr(ctx,x,y,w,h,8); ctx.fillStyle="#171021"; ctx.fill();
  rr(ctx,x,y,Math.max(0,w*Math.min(1,frac)),h,8); ctx.fillStyle=color; ctx.fill();
  text(ctx,label,x+w/2,y+h-4,14,"#fff","center","900");
}
function fx(ctx,run){
  for(const p of run.particles){ ctx.fillStyle=p.color; ctx.beginPath(); ctx.arc(p.x,p.y,4,0,7); ctx.fill(); }
  for(const f of run.floaters) text(ctx,f.text,f.x,f.y-f.t*46,26,f.color,"center","900");
}
function reward(ctx,run){
  text(ctx,"VICTORY — add a card to your deck",640,130,42,"#f7d08a","center","900");
  text(ctx,`Spoils: +${run.reward.gold} gold${run.reward.relic?` · Relic found: ${run.reward.relic.name} (${run.reward.relic.text})`:""}`,640,172,21,"#f3ead8","center","600");
  run.reward.cards.forEach((id,i)=>drawCard(ctx,id,250+i*290,220,240,340,{}));
  rr(ctx,540,610,200,54,14); ctx.fillStyle="#33263d"; ctx.fill(); ctx.strokeStyle="#a99bb5"; ctx.stroke();
  text(ctx,"Skip card",640,645,21,"#fff","center");
}
export const CHOICES={
  rest:[["♥ Rest","Heal 22 HP"],["🔨 Forge","Upgrade: add Bell Hammer to your deck"]],
  shop:[["🃏 Buy a card — 45 gold","A random card joins your deck"],["🧪 Buy a potion — 30 gold","Refill an empty potion slot"],["♥ Leave","Back to the map"]],
  event:[["🎲 Gamble","50%: +60 gold, else lose 8 HP"],["🕯 Pray","Heal 10 HP and gain a relic"],["🚪 Walk away","Nothing happens"]],
};
function choice(ctx,run){
  const titles={rest:"A QUIET LANDING",shop:"THE PEDDLER'S CART",event:"A STRANGE SHRINE"};
  text(ctx,titles[run.screen],640,150,44,"#f7d08a","center","900");
  CHOICES[run.screen].forEach((c,i)=>{ const y=230+i*118;
    rr(ctx,340,y,600,92,18); ctx.fillStyle="#241a2e"; ctx.fill(); ctx.strokeStyle="#f2c14e"; ctx.lineWidth=2; ctx.stroke();
    text(ctx,c[0],640,y+40,27,"#fff","center","900"); text(ctx,c[1],640,y+70,18,"#cdbfe0","center","600"); });
}
function ending(ctx,run){
  const win=run.screen==="victory";
  text(ctx,win?"THE BELL IS SILENT":"THE CHOIR FALLS SILENT",640,240,58,win?"#f7d08a":"#ff8fa3","center","900");
  text(ctx,win?"You climbed all 9 floors and finished the run. The ash settles; the song is yours.":"Your deck scatters like ash. The map remembers — climb again.",640,300,22,"#f3ead8","center","600");
  text(ctx,`Battles won: ${run.wins} · Deck size: ${run.deck.length} · Gold: ${run.gold} · Relics: ${run.relics.length}`,640,350,20,"#cdbfe0","center");
  rr(ctx,490,440,300,62,16); ctx.fillStyle="#c33d2e"; ctx.fill(); ctx.strokeStyle="#ffd166"; ctx.stroke();
  text(ctx,"↻ NEW RUN",640,480,25,"#fff","center","900");
}
