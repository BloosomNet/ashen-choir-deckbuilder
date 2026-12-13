// Card pool: every card is data; combat.js interprets the fields.
// dmg/hits/block/draw/energy/burn/weak/vuln/heal/selfDmg/all/exhaust/power
export const CARDS = {
  strike:{name:"Ember Strike",cost:1,type:"Attack",rarity:"starter",dmg:6,text:"Deal 6 damage.",art:"sword"},
  guard:{name:"Cinder Guard",cost:1,type:"Skill",rarity:"starter",block:6,text:"Gain 6 Block.",art:"shield"},
  kindle:{name:"Kindle",cost:0,type:"Skill",rarity:"starter",burn:2,text:"Apply 2 Burn.",art:"flame"},
  twin:{name:"Twin Toll",cost:1,type:"Attack",rarity:"common",dmg:4,hits:2,text:"Deal 4 damage twice.",art:"bell"},
  sweep:{name:"Ash Sweep",cost:1,type:"Attack",rarity:"common",dmg:5,all:true,text:"Deal 5 damage to ALL enemies.",art:"wave"},
  brace:{name:"Iron Brace",cost:1,type:"Skill",rarity:"common",block:9,text:"Gain 9 Block.",art:"shield"},
  jab:{name:"Needle Jab",cost:0,type:"Attack",rarity:"common",dmg:4,text:"Deal 4 damage.",art:"needle"},
  taunt:{name:"Grave Taunt",cost:1,type:"Skill",rarity:"common",weak:2,block:4,text:"Apply 2 Weak. Gain 4 Block.",art:"mask"},
  expose:{name:"Expose Seam",cost:1,type:"Skill",rarity:"common",vuln:2,text:"Apply 2 Vulnerable.",art:"eye"},
  stoke:{name:"Stoke",cost:1,type:"Skill",rarity:"common",draw:2,text:"Draw 2 cards.",art:"cards"},
  surge:{name:"Surge",cost:0,type:"Skill",rarity:"common",energy:1,exhaust:true,text:"Gain 1 Energy. Exhaust.",art:"bolt"},
  heavy:{name:"Bell Hammer",cost:2,type:"Attack",rarity:"common",dmg:14,text:"Deal 14 damage.",art:"hammer"},
  pyre:{name:"Pyre Kiss",cost:1,type:"Attack",rarity:"common",dmg:7,burn:3,text:"Deal 7 damage. Apply 3 Burn.",art:"flame"},
  wall:{name:"Choir Wall",cost:2,type:"Skill",rarity:"common",block:14,text:"Gain 14 Block.",art:"wall"},
  siphon:{name:"Siphon Verse",cost:1,type:"Attack",rarity:"common",dmg:6,heal:3,text:"Deal 6 damage. Heal 3.",art:"drop"},
  flurry:{name:"Flurry of Sparks",cost:1,type:"Attack",rarity:"uncommon",dmg:3,hits:3,text:"Deal 3 damage 3 times.",art:"sparks"},
  inferno:{name:"Inferno Hymn",cost:2,type:"Attack",rarity:"uncommon",dmg:8,all:true,burn:2,text:"Deal 8 to ALL. Apply 2 Burn to ALL.",art:"inferno"},
  aegis:{name:"Aegis Refrain",cost:1,type:"Skill",rarity:"uncommon",block:8,draw:1,text:"Gain 8 Block. Draw 1.",art:"shield"},
  blood:{name:"Blood Tithe",cost:0,type:"Skill",rarity:"uncommon",energy:2,selfDmg:3,exhaust:true,text:"Lose 3 HP. Gain 2 Energy. Exhaust.",art:"drop"},
  crescendo:{name:"Crescendo",cost:2,type:"Attack",rarity:"uncommon",dmg:18,vuln:1,text:"Deal 18 damage. Apply 1 Vulnerable.",art:"bell"},
  smoke:{name:"Smoke Veil",cost:1,type:"Skill",rarity:"uncommon",block:7,weak:1,text:"Gain 7 Block. Apply 1 Weak to ALL.",art:"smoke",all:true},
  anthem:{name:"War Anthem",cost:1,type:"Power",rarity:"uncommon",power:"strength",text:"Power: +2 Strength for this fight.",art:"note"},
  emberheart:{name:"Ember Heart",cost:1,type:"Power",rarity:"uncommon",power:"burnAura",text:"Power: at turn start, ALL enemies gain 1 Burn.",art:"heart"},
  bulwark:{name:"Bulwark Psalm",cost:1,type:"Power",rarity:"uncommon",power:"blockAura",text:"Power: at turn start, gain 4 Block.",art:"wall"},
  execute:{name:"Finale",cost:2,type:"Attack",rarity:"rare",dmg:10,hits:2,text:"Deal 10 damage twice.",art:"sword"},
  supernova:{name:"Supernova",cost:3,type:"Attack",rarity:"rare",dmg:22,all:true,burn:4,text:"Deal 22 to ALL. Apply 4 Burn to ALL. Exhaust.",art:"inferno",exhaust:true},
  phoenix:{name:"Phoenix Verse",cost:2,type:"Skill",rarity:"rare",heal:12,draw:2,text:"Heal 12. Draw 2. Exhaust.",art:"phoenix",exhaust:true},
  encore:{name:"Encore",cost:1,type:"Skill",rarity:"rare",draw:3,energy:1,text:"Draw 3. Gain 1 Energy. Exhaust.",art:"cards",exhaust:true},
  bastion:{name:"Bastion",cost:2,type:"Skill",rarity:"rare",block:22,text:"Gain 22 Block.",art:"wall"},
  requiem:{name:"Requiem",cost:2,type:"Attack",rarity:"rare",dmg:12,burn:6,text:"Deal 12 damage. Apply 6 Burn.",art:"mask"},
};
export const STARTER_DECK = ["strike","strike","strike","strike","guard","guard","guard","guard","kindle","twin"];
export const REWARD_POOL = Object.keys(CARDS).filter(k=>CARDS[k].rarity!=="starter");
export const RELICS = [
  {id:"lantern",name:"Paper Lantern",text:"+1 Energy on turn 1 of each fight."},
  {id:"boots",name:"Ash Boots",text:"Start each fight with 6 Block."},
  {id:"cup",name:"Copper Cup",text:"Heal 4 HP after each fight."},
  {id:"lens",name:"Cracked Lens",text:"Draw 1 extra card on turn 1."},
  {id:"bell",name:"Pocket Bell",text:"First Attack each fight deals +4."},
];
