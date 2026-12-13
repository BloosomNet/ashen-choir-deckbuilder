// Procedural art: cathedral backdrop, hero, and enemy silhouettes (no assets).
export function backdrop(ctx,t){
  const g=ctx.createLinearGradient(0,0,0,760); g.addColorStop(0,"#2b1635"); g.addColorStop(0.55,"#4a1f2b"); g.addColorStop(1,"#160d12");
  ctx.fillStyle=g; ctx.fillRect(0,0,1280,760);
  ctx.fillStyle="#f7d08a"; ctx.beginPath(); ctx.arc(1080,110,52,0,7); ctx.fill();
  ctx.fillStyle="rgba(247,208,138,.18)"; ctx.beginPath(); ctx.arc(1080,110,92,0,7); ctx.fill();
  ctx.fillStyle="#1d1020";
  for(let i=0;i<7;i++){ const x=i*205-40,h=300+((i*73)%150);
    ctx.fillRect(x,470-h,120,h); ctx.beginPath(); ctx.moveTo(x-8,470-h); ctx.lineTo(x+60,395-h); ctx.lineTo(x+128,470-h); ctx.fill();
    ctx.fillStyle="rgba(255,180,84,.85)"; ctx.fillRect(x+42,500-h,34,58); ctx.fillStyle="#1d1020"; }
  ctx.fillStyle="#24131c"; ctx.fillRect(0,470,1280,290);
  ctx.strokeStyle="rgba(255,190,110,.16)"; for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(0,500+i*32);ctx.lineTo(1280,480+i*36);ctx.stroke();}
  for(let i=0;i<46;i++){ const x=(i*167+t*22)%1280,y=740-((i*89+t*38)%700);
    ctx.fillStyle=`rgba(255,${140+(i%70)},60,${0.25+(i%5)*0.12})`; ctx.beginPath(); ctx.arc(x,y,2+(i%3),0,7); ctx.fill(); }
}
export function hero(ctx,x,y,t){
  ctx.save(); ctx.translate(x,y+Math.sin(t*2)*4);
  ctx.fillStyle="rgba(0,0,0,.35)"; ctx.beginPath(); ctx.ellipse(0,118,74,16,0,0,7); ctx.fill();
  ctx.fillStyle="#28324f"; ctx.beginPath(); ctx.moveTo(-46,112); ctx.quadraticCurveTo(-58,-30,-18,-72); ctx.lineTo(34,-72); ctx.quadraticCurveTo(62,10,48,112); ctx.fill();
  ctx.fillStyle="#e8b48c"; ctx.beginPath(); ctx.arc(4,-92,30,0,7); ctx.fill();
  ctx.fillStyle="#f2c14e"; ctx.beginPath(); ctx.moveTo(-30,-104); ctx.quadraticCurveTo(4,-146,40,-102); ctx.quadraticCurveTo(8,-118,-30,-104); ctx.fill();
  ctx.fillStyle="#c33"; ctx.fillRect(-34,-58,82,14);
  ctx.strokeStyle="#dfe7ff"; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(42,-28); ctx.lineTo(104,-92); ctx.stroke();
  ctx.strokeStyle="#f2c14e"; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(30,-40); ctx.lineTo(56,-16); ctx.stroke();
  ctx.fillStyle="#ff8c42"; ctx.beginPath(); ctx.arc(108,-96,11+Math.sin(t*6)*2,0,7); ctx.fill();
  ctx.restore();
}
export function enemy(ctx,e,t){
  ctx.save(); ctx.translate(e.x,e.y+Math.sin(t*2+e.x)*4);
  ctx.fillStyle="rgba(0,0,0,.35)"; ctx.beginPath(); ctx.ellipse(0,118,e.kind==="boss"?110:70,16,0,0,7); ctx.fill();
  ctx.fillStyle=e.color;
  if(e.kind==="boss"){
    ctx.beginPath(); ctx.moveTo(-78,110); ctx.quadraticCurveTo(-92,-60,-40,-108); ctx.lineTo(40,-108); ctx.quadraticCurveTo(92,-60,78,110); ctx.fill();
    ctx.fillStyle="#8a6414"; ctx.fillRect(-84,88,168,22); ctx.beginPath(); ctx.arc(0,132,24,0,7); ctx.fill();
    ctx.fillStyle="#2b1635"; ctx.beginPath(); ctx.arc(-28,-38,13,0,7); ctx.arc(28,-38,13,0,7); ctx.fill();
    ctx.strokeStyle="#2b1635"; ctx.lineWidth=7; ctx.beginPath(); ctx.arc(0,8,34,0.15*Math.PI,0.85*Math.PI); ctx.stroke();
  } else if(e.kind==="hound"){
    ctx.beginPath(); ctx.ellipse(0,42,76,42,0,0,7); ctx.fill();
    ctx.beginPath(); ctx.arc(66,8,34,0,7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(42,-18); ctx.lineTo(30,-58); ctx.lineTo(62,-30); ctx.fill();
    ctx.fillRect(-58,66,16,52); ctx.fillRect(34,66,16,52);
    ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(76,2,6,0,7); ctx.fill();
  } else {
    ctx.beginPath(); ctx.moveTo(-52,112); ctx.quadraticCurveTo(-64,-40,-16,-86); ctx.lineTo(30,-86); ctx.quadraticCurveTo(62,0,50,112); ctx.fill();
    ctx.fillStyle="rgba(0,0,0,.55)"; ctx.beginPath(); ctx.ellipse(4,-58,27,34,0,0,7); ctx.fill();
    ctx.fillStyle="#ffe9a8"; ctx.beginPath(); ctx.arc(-9,-62,5,0,7); ctx.arc(17,-62,5,0,7); ctx.fill();
    if(e.kind==="warden"){ ctx.strokeStyle="#dfe7ff"; ctx.lineWidth=8; ctx.beginPath(); ctx.moveTo(48,-20); ctx.lineTo(48,-132); ctx.stroke(); }
    if(e.kind==="acolyte"||e.kind==="chorister"){ ctx.fillStyle="#f2c14e"; ctx.beginPath(); ctx.arc(58,-44,15,0,7); ctx.fill(); }
  }
  ctx.restore();
}
export function cardArt(ctx,art,x,y,s,color){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.strokeStyle=color; ctx.fillStyle=color; ctx.lineWidth=5; ctx.lineCap="round";
  const line=(a,b,c,d)=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();};
  if(art==="sword"){line(-16,18,16,-18);line(-4,8,8,20);}
  else if(art==="shield"||art==="wall"){ctx.beginPath();ctx.moveTo(0,-22);ctx.lineTo(18,-14);ctx.lineTo(14,14);ctx.lineTo(0,24);ctx.lineTo(-14,14);ctx.lineTo(-18,-14);ctx.closePath();ctx.stroke();}
  else if(art==="flame"||art==="inferno"||art==="heart"||art==="phoenix"){ctx.beginPath();ctx.moveTo(0,-24);ctx.quadraticCurveTo(20,-2,12,14);ctx.quadraticCurveTo(4,26,-8,18);ctx.quadraticCurveTo(-20,4,-6,-10);ctx.quadraticCurveTo(-4,-18,0,-24);ctx.fill();}
  else if(art==="bell"){ctx.beginPath();ctx.arc(0,-2,18,Math.PI,0);ctx.lineTo(22,16);ctx.lineTo(-22,16);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.arc(0,22,5,0,7);ctx.fill();}
  else if(art==="eye"){ctx.beginPath();ctx.ellipse(0,0,24,13,0,0,7);ctx.stroke();ctx.beginPath();ctx.arc(0,0,6,0,7);ctx.fill();}
  else if(art==="bolt"){ctx.beginPath();ctx.moveTo(6,-24);ctx.lineTo(-12,4);ctx.lineTo(0,4);ctx.lineTo(-6,24);ctx.lineTo(14,-6);ctx.lineTo(1,-6);ctx.closePath();ctx.fill();}
  else if(art==="cards"){ctx.strokeRect(-18,-12,24,34);ctx.strokeRect(-4,-20,24,34);}
  else if(art==="note"){line(8,-20,8,14);ctx.beginPath();ctx.ellipse(0,16,9,7,-0.4,0,7);ctx.fill();line(8,-20,20,-14);}
  else {ctx.beginPath();ctx.arc(0,0,15,0,7);ctx.stroke();line(-20,20,20,-20);}
  ctx.restore();
}
