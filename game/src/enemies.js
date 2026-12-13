// Enemy roster with telegraphed intent patterns (attack / defend / buff / debuff).
export const ENEMIES = {
  husk:{name:"Cinder Husk",hp:34,color:"#e07a3f",kind:"husk",moves:[{kind:"attack",n:7},{kind:"attack",n:9},{kind:"defend",n:8}]},
  acolyte:{name:"Ash Acolyte",hp:28,color:"#b48ce0",kind:"acolyte",moves:[{kind:"debuff",n:1,label:"Weak"},{kind:"attack",n:8},{kind:"buff",n:2,label:"+2 Strength"}]},
  hound:{name:"Ember Hound",hp:30,color:"#e04f4f",kind:"hound",moves:[{kind:"attack",n:5,hits:2},{kind:"attack",n:11},{kind:"attack",n:6}]},
  warden:{name:"Gate Warden",hp:58,color:"#7fb2d9",kind:"warden",moves:[{kind:"defend",n:12},{kind:"attack",n:13},{kind:"attack",n:9,hits:2}]},
  choir:{name:"Hollow Chorister",hp:44,color:"#8fd9a8",kind:"chorister",moves:[{kind:"buff",n:3,label:"+3 Strength"},{kind:"attack",n:12},{kind:"debuff",n:1,label:"Vulnerable"}]},
  bell:{name:"THE DROWNED BELL",hp:128,color:"#f2c14e",kind:"boss",moves:[{kind:"attack",n:14},{kind:"debuff",n:1,label:"Weak"},{kind:"attack",n:8,hits:3},{kind:"defend",n:16},{kind:"buff",n:3,label:"+3 Strength"}]},
};
export function encounterFor(floor, type, rng){
  if(type==="boss") return ["bell"];
  if(type==="elite") return floor>5?["warden","acolyte"]:["warden"];
  const pool=[["husk"],["hound","husk"],["acolyte","husk"],["hound","hound"],["choir"],["acolyte","hound"],["choir","husk"]];
  return pool[Math.floor(rng()*pool.length)];
}
