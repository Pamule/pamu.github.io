"use strict";/* sprites – postacie, NPC i moby rysowane proceduralnie (styl MMORPG top-down) */
var Sprite=window.Sprite||{};window.Sprite=Sprite;
(function(){
const OL='#1d1526',TAU=Math.PI*2,PI=Math.PI;
Sprite.DEFAULT_LOOK={hat:'#c0392b',top:'#3a7ab8',pants:'#2a2a3a',shoes:'#3b2a1a'};
function ol(c,fill,lw){c.fillStyle=fill;c.fill();c.strokeStyle=OL;c.lineWidth=lw||1.1;c.lineJoin='round';c.stroke();}
function hg(c,x0,x1,col,a,b){return Gr(c,x0,0,x1,0,shade(col,a==null?.18:a),shade(col,b==null?-.24:b));}
function vg(c,y0,y1,col,a,b){return Gr(c,0,y0,0,y1,shade(col,a==null?.18:a),shade(col,b==null?-.24:b));}
function RR(c,x,y,w,h,r,fill){rrect(c,x,y,w,h,r);ol(c,fill);}
function EL(c,x,y,rx,ry,fill,rot){c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,TAU);ol(c,fill);}
function CP(c,x1,y1,x2,y2,col,w){c.lineCap='round';Ln(c,x1,y1,x2,y2,OL,w+2.1);Ln(c,x1,y1,x2,y2,col,w);Ln(c,x1-w*.15,y1,x2-w*.15,y2,'rgba(255,255,255,.17)',w*.3);}
function PG(c,pts,fill){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();ol(c,fill);}
function dot(c,x,y,r,col){Ci(c,x,y,r,col);}

/* ---------- postać ---------- */
function eyes(c,d,B,blink,skin){
  if(d==='down'){[15.8,24.2].forEach(x=>{if(blink){Ln(c,x-1.6,5.2+B,x+1.6,5.2+B,OL,1.2);}else{EL(c,x,5+B,1.55,2.1,'#1d1526');dot(c,x-.5,4.2+B,.65,'#fff');}});
    El(c,13.3,7.8+B,2,1.1,'rgba(255,110,110,.35)');El(c,26.7,7.8+B,2,1.1,'rgba(255,110,110,.35)');}
  else if(d==='right'){if(blink)Ln(c,23,5.2+B,26,5.2+B,OL,1.2);else{EL(c,24.6,5+B,1.4,2,'#1d1526');dot(c,24.2,4.2+B,.6,'#fff');}El(c,24.5,7.8+B,2,1.1,'rgba(255,110,110,.35)');}
}
function mouth(c,d,B,talk,t){
  if(d==='down'){if(talk){El(c,20,8.6+B,1.7,1+Math.abs(Math.sin(t*10))*1.2,'#7a2a1a');}else{c.strokeStyle='#8a3a2a';c.lineWidth=1;c.beginPath();c.arc(20,7.4+B,1.7,.3,PI-.3);c.stroke();}}
  else if(d==='right'){c.strokeStyle='#8a3a2a';c.lineWidth=1;c.beginPath();c.moveTo(26.3,8.4+B);c.lineTo(28.2,8.1+B);c.stroke();}
}
/* czapki/nakrycia; stage 'pre' = za twarzą, 'post' = na twarzy */
function hat(c,s,d,B,stage,t){
  const h=s.hat;if(!h||h==='none')return;const col=s.hc,X=d==='right'?20.6:20,k=d==='right'?.94:1;
  if(h==='hood'){if(stage==='pre'){c.beginPath();c.ellipse(X-(d==='right'?1.5:0),-.5+B,13*k,12,0,0,TAU);ol(c,hg(c,8,32,col));
      c.beginPath();c.moveTo(7.5,6+B);c.quadraticCurveTo(5,13+B,9,15+B);c.lineTo(31,15+B);c.quadraticCurveTo(35,13+B,32.5,6+B);ol(c,shade(col,-.12));}
    else if(d!=='up'){c.strokeStyle=shade(col,-.35);c.lineWidth=2.2;c.beginPath();if(d==='down')c.ellipse(20,.5+B,10.8,10.2,0,PI*1.02,PI*1.98);else c.ellipse(20.4,.5+B,10,10.2,0,PI*.95,PI*1.95);c.stroke();}return;}
  if(h==='fur'){if(stage==='pre')return;const pts=[[11,-3],[15,-8],[20,-10],[25,-8],[29,-3],[12,2],[28,2],[20,-5],[14,-4],[26,-4],[9.5,4],[30.5,4]];
    if(d==='right'){pts.forEach(p=>p[0]-=.5);}
    [0,1].forEach(pass=>pts.forEach((p,i)=>Ci(c,p[0],p[1]+B,(i<5?5.2:i<7?4.2:4.8)+(pass?0:1.1),pass?(i%2?shade(col,-.08):col):OL)));
    if(d==='down'||d==='right'){Rc(c,12,-1.5+B,16,2.5,'rgba(255,255,255,.2)');}return;}
  if(stage==='pre')return;
  if(h==='cap'||h==='captain'){const flat=h==='captain';
    c.beginPath();c.ellipse(X-(d==='right'?.8:0),-.6+B,11.4*k,flat?9.2:10.4,0,PI,0);c.closePath();ol(c,hg(c,9,31,col));
    c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=1;c.beginPath();c.ellipse(X-3,-1.2+B,6,7.4,0,PI*1.1,PI*1.6);c.stroke();
    if(d==='down'){c.strokeStyle=shade(col,-.3);c.lineWidth=.9;c.beginPath();c.moveTo(20,-10.5+B);c.quadraticCurveTo(20.5,-6+B,20,-1+B);c.stroke();}
    if(!flat)dot(c,X-(d==='right'?.8:0),-10.6+B,1.4,shade(col,.3));
    if(d==='down'){c.beginPath();c.moveTo(9.3,-.5+B);c.quadraticCurveTo(20,6.6+B,30.7,-.5+B);c.quadraticCurveTo(20,-2.6+B,9.3,-.5+B);ol(c,flat?'#17141c':shade(col,-.3));dot(c,20,-5.2+B,1.8,'#f2c230');}
    else if(d==='right'){c.beginPath();c.moveTo(21,-.8+B);c.quadraticCurveTo(33,-2+B,35.2,1.6+B);c.quadraticCurveTo(28,2.8+B,21,1.2+B);ol(c,flat?'#17141c':shade(col,-.3));dot(c,15.5,-6+B,1.6,'#f2c230');}
    else{c.strokeStyle=shade(col,-.35);c.lineWidth=1;c.beginPath();c.moveTo(10,-.2+B);c.lineTo(30,-.2+B);c.stroke();RR(c,17,-2.4+B,6,2.2,1,shade(col,-.2));}
    if(flat){RR(c,9,-3.2+B,22,3.4,1.2,'#e8e4d4');dot(c,X,-1.5+B,1.3,'#f2c230');}return;}
  if(h==='wizard'){const ox=d==='right'?-.6:0;
    c.beginPath();c.ellipse(20+ox,-5+B,16,4.4,0,0,TAU);ol(c,hg(c,4,36,col,.05,-.35));
    c.beginPath();c.moveTo(11.5+ox,-5.5+B);c.quadraticCurveTo(15+ox,-14+B,19+ox,-20+B);c.quadraticCurveTo(24+ox,-26+B,30+ox,-23.5+B);c.quadraticCurveTo(26+ox,-18+B,28.5+ox,-5.5+B);c.quadraticCurveTo(20+ox,-2+B,11.5+ox,-5.5+B);ol(c,hg(c,11,29,col,.22,-.25));
    c.beginPath();c.moveTo(11.5+ox,-5.6+B);c.quadraticCurveTo(20+ox,-2.6+B,28.5+ox,-5.6+B);c.lineTo(28.2+ox,-8.6+B);c.quadraticCurveTo(20+ox,-5.6+B,11.8+ox,-8.6+B);c.closePath();ol(c,'#d9a62e');
    sym(c,2,19+ox,-14+B,3.2,'#f2d65a');return;}
  if(h==='turban'){c.beginPath();c.ellipse(X-(d==='right'?1:0),-5.5+B,12.8*k,8.6,0,0,TAU);ol(c,hg(c,7,33,col,.2,-.15));
    c.strokeStyle=shade(col,-.28);c.lineWidth=1;[-3.5,0,3.5].forEach(o=>{c.beginPath();c.ellipse(20,-5.5+B+o,12*k,6.5-Math.abs(o)*.3,0,PI*.15,PI*.85);c.stroke();});
    RR(c,9,-1.8+B,22,3,1.5,shade(col,-.12));if(d==='down'){dot(c,20,-1.4+B,2.1,'#c0392b');dot(c,19.4,-1.9+B,.7,'#ffd0d0');}
    if(d==='up')Poly(c,[[24,0+B],[30,1+B],[28,10+B],[24,8+B]],shade(col,-.1));return;}
  if(h==='helmet'){c.beginPath();c.ellipse(X-(d==='right'?.8:0),-.8+B,11.8*k,10.8,0,PI,0);c.closePath();ol(c,hg(c,9,31,col,.3,-.3));
    c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1;c.beginPath();c.ellipse(X-3,-1.5+B,6.5,7.8,0,PI*1.1,PI*1.55);c.stroke();
    RR(c,9.2,-2.4+B,21.6,3.4,1.2,shade(col,-.3));
    if(d==='down'){RR(c,18.6,-2+B,2.8,10.5,1.2,shade(col,-.05));}else if(d==='right'){RR(c,26.5,-2+B,2.6,8,1.2,shade(col,-.05));}
    El(c,X-(d==='right'?.8:0),-11.6+B,2,3,'#c0392b');c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.ellipse(X-(d==='right'?.8:0),-11.6+B,2,3,0,0,TAU);c.stroke();return;}
  if(h==='hardhat'){c.beginPath();c.ellipse(X-(d==='right'?.8:0),-.8+B,11.6*k,10.2,0,PI,0);c.closePath();ol(c,hg(c,9,31,col,.25,-.2));
    RR(c,X-(d==='right'?.8:0)-2.2,-11.6+B,4.4,10,1.5,shade(col,-.12));
    c.beginPath();c.ellipse(X+(d==='right'?1.5:0),-.4+B,14*k,3,0,0,PI);ol(c,shade(col,-.25));
    if(d!=='up'){Ci(c,X+(d==='right'?6:0),-5.2+B,2.8,'rgba(255,250,170,.4)');Ci(c,X+(d==='right'?6:0),-5.2+B,1.8,'#fff6b0');}return;}
}
function hairBack(c,s,d,B){if(!s.hair||s.hairStyle==='bald')return;const hc=s.hair;
  if(s.hairStyle==='long'){c.beginPath();c.moveTo(8.5,0+B);c.quadraticCurveTo(7,14+B,11,17+B);c.lineTo(29,17+B);c.quadraticCurveTo(33,14+B,31.5,0+B);c.closePath();ol(c,hg(c,8,32,hc));}}
function hairFront(c,s,d,B){if(!s.hair||s.hairStyle==='bald')return;const hc=s.hair,hasHat=s.hat&&s.hat!=='none'&&s.hat!=='hood'&&s.hat!=='fur'||false;
  if(d==='down'){c.beginPath();c.moveTo(8.8,4+B);c.quadraticCurveTo(7.8,-9+B,20,-10.4+B);c.quadraticCurveTo(32.2,-9+B,31.2,4+B);c.lineTo(29.6,-1+B);c.lineTo(26,-5+B);c.lineTo(22,-2.6+B);c.lineTo(18,-5.4+B);c.lineTo(14,-2.6+B);c.lineTo(10.4,-1+B);c.closePath();ol(c,hg(c,8,32,hc,.2,-.25));}
  else if(d==='up'){c.beginPath();c.ellipse(20,-.2+B,10.8,10,0,0,TAU);ol(c,hg(c,9,31,hc,.2,-.25));c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=1;c.beginPath();c.arc(17,-3+B,5,PI*1.1,PI*1.6);c.stroke();}
  else{c.beginPath();c.moveTo(10,6+B);c.quadraticCurveTo(8.5,-9+B,20.5,-10.2+B);c.quadraticCurveTo(29,-9.5+B,30,-3+B);c.lineTo(26.5,-5.5+B);c.lineTo(24,-2.5+B);c.lineTo(20,-4.5+B);c.lineTo(18,-2+B);c.lineTo(17,5.5+B);c.quadraticCurveTo(13,9+B,10,6+B);c.closePath();ol(c,hg(c,8,30,hc,.2,-.25));}}
function beard(c,s,d,B,talk,t){if(!s.beard)return;const b=s.beard;
  if(d==='down'){c.beginPath();c.moveTo(9.8,5.5+B);c.quadraticCurveTo(9,15+B,20,16.5+B);c.quadraticCurveTo(31,15+B,30.2,5.5+B);c.quadraticCurveTo(28,8+B,20,7+B);c.quadraticCurveTo(12,8+B,9.8,5.5+B);ol(c,vg(c,3+B,16+B,b,.15,-.28));
    c.beginPath();c.ellipse(20,7.6+B,3.3,1.5,0,0,TAU);ol(c,shade(b,-.1));El(c,20,9.5+B,talk?1.8:1.3,talk?1+Math.abs(Math.sin(t*10)):.7,'#5a1c10');}
  else if(d==='right'){c.beginPath();c.moveTo(17,2+B);c.quadraticCurveTo(16,15+B,25,15.5+B);c.quadraticCurveTo(31,13+B,29.5,8+B);c.quadraticCurveTo(25,8+B,22,5+B);c.closePath();ol(c,vg(c,3+B,16+B,b,.15,-.28));}}
function acc(c,s,d,B){const a=s.acc;
  if(a==='glasses'&&d!=='up'){c.strokeStyle='#2a2a34';c.lineWidth=1.1;if(d==='down'){c.beginPath();c.arc(15.8,5+B,3.3,0,TAU);c.stroke();c.beginPath();c.arc(24.2,5+B,3.3,0,TAU);c.stroke();Ln(c,19,5+B,21,5+B,'#2a2a34',1);}else{c.beginPath();c.arc(25.6,5+B,3.3,0,TAU);c.stroke();Ln(c,22.3,5+B,17.5,3.5+B,'#2a2a34',1);}c.fillStyle='rgba(180,230,255,.25)';}
  if(a==='monocle'&&d!=='up'){c.strokeStyle='#d4a62e';c.lineWidth=1.3;const mx=d==='down'?24.2:25.6;c.beginPath();c.arc(mx,5+B,3.6,0,TAU);c.stroke();Ln(c,mx+2,8+B,mx+3,16+B,'#d4a62e',.8);}}
function head(c,s,d,B,t,blink,talk){
  hat(c,s,d,B,'pre',t);
  if(d!=='down'||true)hairBack(c,s,d,B);
  const sk=s.skin,X=d==='right'?20.6:20;
  if(d==='right'){EL(c,17.3,3+B,2.2,2.6,shade(sk,-.12));}
  else{EL(c,9.8,3+B,2,2.6,shade(sk,-.08));EL(c,30.2,3+B,2,2.6,shade(sk,-.1));}
  if(d==='right'){c.beginPath();c.ellipse(20.2,0+B,9.8,9.6,0,0,TAU);ol(c,hg(c,10,30,sk,.14,-.14));EL(c,29.6,5.6+B,1.2,1.2,sk);}
  else{c.beginPath();c.ellipse(20,0+B,10.4,9.6,0,0,TAU);ol(c,hg(c,10,30,sk,.14,-.14));}
  if(d==='down'||d==='right'){eyes(c,d,B,blink);mouth(c,d,B,talk,t);}
  if(d==='down'||d==='right'){if(s.brow){const bc='rgba(40,20,10,.7)';if(d==='down'){Ln(c,13.5,2.2+B,18,2.6+B,bc,1.1);Ln(c,22,2.6+B,26.5,2.2+B,bc,1.1);}}}
  if(d==='up')hairFront(c,s,d,B);
  else if(!(s.hat==='hood'&&false)){if(s.hat!=='turban'&&s.hat!=='wizard'||s.hairStyle==='long')hairFront(c,s,d,B);}
  beard(c,s,d,B,talk,t);acc(c,s,d,B);
  hat(c,s,d,B,'post',t);
}
function prop(c,p,hx,hy,t){if(!p)return;
  if(p==='staff'){CP(c,hx,hy+7,hx,hy-25,'#8a5a2b',2.2);Ci(c,hx,hy-27,3.4,'rgba(180,140,255,.35)');Ci(c,hx,hy-27,2.4,'#b9a0ff');Ci(c,hx-.7,hy-27.8,.8,'#fff');}
  else if(p==='spear'){CP(c,hx,hy+8,hx,hy-27,'#8a5a2b',2);PG(c,[[hx,hy-35],[hx+2.6,hy-27],[hx-2.6,hy-27]],'#d5dbe6');}
  else if(p==='pick'){CP(c,hx,hy+7,hx,hy-17,'#8a5a2b',2.2);c.strokeStyle=OL;c.lineWidth=5.6;c.lineCap='round';c.beginPath();c.arc(hx,hy-14,8,PI*1.15,PI*1.85);c.stroke();c.strokeStyle='#b4bcc8';c.lineWidth=3.4;c.beginPath();c.arc(hx,hy-14,8,PI*1.15,PI*1.85);c.stroke();}
  else if(p==='rod'){c.strokeStyle=OL;c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(hx,hy+1);c.quadraticCurveTo(hx+8,hy-12,hx+14,hy-24);c.stroke();c.strokeStyle='#a0703a';c.lineWidth=1.4;c.stroke();Ln(c,hx+14,hy-24,hx+14,hy-8+Math.sin(t*2)*1.5,'rgba(255,255,255,.7)',.6);Ci(c,hx+14,hy-8+Math.sin(t*2)*1.5,1.2,'#e0443a');}
  else if(p==='lantern'){Ln(c,hx,hy,hx,hy+3,OL,1);RR(c,hx-3,hy+3,6,7,1.5,'#3a3a42');Rc(c,hx-2,hy+4.5,4,4,'rgba(255,210,100,'+(.8+.2*Math.sin(t*7))+')');}
  else if(p==='book'){RR(c,hx-4,hy-5,8,10,1.5,'#7a2a2a');Rc(c,hx-3,hy-3,1,6,'#d9c58a');}
  else if(p==='vial'){RR(c,hx-2,hy-6,4,8,1.5,'#7ef0a0');Rc(c,hx-1.5,hy-8,3,2,'#8a5a2b');}
}
function person(c,s,dir,ph,mv,t,talk){
  const flip=dir==='left',d=flip?'right':dir;let sn=mv?Math.sin(ph*TAU):0;const ab=Math.abs(sn);
  const B=mv?-ab*1.6:Math.sin(t*2.2)*.5,blink=((t*.9+(s.bo||0))%4)>3.78;
  c.save();if(s.ghost)c.globalAlpha=.8+.08*Math.sin(t*3);if(flip){c.translate(40,0);c.scale(-1,1);}
  const gy=s.ghost?-3+Math.sin(t*2)*1.5:0;if(gy)c.translate(0,gy);
  if(s.ghost){El(c,20,40,10,3,'rgba(0,0,0,.18)');}else Sh(c,20,37.3,11);
  if(s.ghost){c.shadowColor='rgba(160,230,255,.9)';c.shadowBlur=8;}
  const top=s.top,sleeve=s.sleeve||top,pants=s.pants||'#333',shoes=s.shoes||'#3b2a1a',robe=s.robe;
  const hy=24+B*.5;let nearHand=[30,24],farHand=[10,24];
  /* nogi / szata */
  if(d==='right'){
    const leg=(k,col)=>{const p=ph*TAU+(k>0?0:PI),a=mv?Math.sin(p)*.62:(k>0?.05:-.05),lift=mv?Math.max(0,Math.cos(p))*2.2:0,fx=20+Math.sin(a)*9.5,fy=hy+Math.cos(a)*10-lift;
      if(!robe||robe&&false){CP(c,20,hy,fx,fy,col,6);}return[fx,fy];};
    if(!robe){const f1=leg(-1,shade(pants,-.2));EL(c,f1[0]+2,f1[1]+1.8,4.4,2.7,shade(shoes,-.2));const f2=leg(1,pants);EL(c,f2[0]+2,f2[1]+1.8,4.6,2.8,hg(c,f2[0]-3,f2[0]+7,shoes));Ln(c,f2[0]-1,f2[1]+3.9,f2[0]+5.5,f2[1]+3.9,'rgba(0,0,0,.35)',.8);}
    else{const sw=mv?Math.sin(ph*TAU)*2.5:0;EL(c,20+sw+2.2,35.6,4.3,2.5,shade(shoes,-.2));EL(c,20-sw+2.2,35.6,4.3,2.5,shoes);}
  }else{
    if(!robe){[-1,1].forEach(k=>{const off=mv?k*sn*2.8:0,bot=34.4+(off>0?off:off*.5),cx=20+k*4.3;
      RR(c,cx-3.2,hy-1,6.4,bot-hy+1,2.5,hg(c,cx-3.2,cx+3.2,pants));
      RR(c,cx-4,bot-2.6,8,5.2,2.6,vg(c,bot-2.6,bot+2.6,shoes,.22,-.15));if(d==='down')Rc(c,cx-2.6,bot-1.4,2.4,.9,'rgba(255,255,255,.3)');});}
    else{const sw=mv?sn*2:0;[-1,1].forEach(k=>{const off=mv?k*sn*1.8:0;RR(c,20+k*4.2-3.4,34+(off>0?off:off*.5)-.5,6.8,4,2,vg(c,33,38,shoes));});}
  }
  /* tył: plecak/peleryna dla widoku z tyłu i profilu */
  if(s.back==='sack'&&d!=='down'){RR(c,d==='up'?12:7,12+B,d==='up'?16:9,15,5,'#9a7a4a');Ln(c,d==='up'?13:8,16+B,d==='up'?27:15,16+B,'rgba(0,0,0,.3)',1);}
  /* ramię dalsze (profil) */
  const arm=(a)=>[20+Math.sin(a)*9.6,13.6+B+Math.cos(a)*9.6];
  if(d==='right'){const a=mv?-Math.sin(ph*TAU)*.7:-.04;const h=arm(-a);farHand=h;CP(c,20,13.6+B,h[0],h[1],shade(sleeve,-.25),4.6);dot(c,h[0],h[1],2.2,shade(s.skin,-.18));}
  /* korpus */
  const bw=d==='right'?7.6:9;
  if(robe){const hem=mv?Math.sin(ph*TAU)*1.3:0;const wdt=d==='right'?8.5:12;
    c.beginPath();c.moveTo(20-bw-.5,12+B);c.quadraticCurveTo(20-wdt-1,24,20-wdt-1.5,35.6);
    if(s.ghost){for(let i=0;i<5;i++){const x=20-wdt-1.5+(i+.5)*(wdt*2+3)/5;c.lineTo(x,35.6+(i%2?-3:3)+Math.sin(t*3+i)*1.4);}}
    else c.quadraticCurveTo(20,37.3+hem,20+wdt+1.5,35.6);
    c.lineTo(20+wdt+1.5,35.6);c.quadraticCurveTo(20+wdt+1,24,20+bw+.5,12+B);c.quadraticCurveTo(20,8.5+B,20-bw-.5,12+B);c.closePath();ol(c,hg(c,8,32,robe,.2,-.3));
    if(d==='down'){c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=1;c.beginPath();c.moveTo(20,17+B);c.quadraticCurveTo(20.5,28,20,36);c.stroke();c.beginPath();c.moveTo(15,20);c.quadraticCurveTo(14,28,13,35);c.stroke();c.beginPath();c.moveTo(25,20);c.quadraticCurveTo(26,28,27,35);c.stroke();}
    if(s.trim){c.strokeStyle=s.trim;c.lineWidth=1.8;c.beginPath();c.moveTo(20-wdt-1.3,34.6);c.quadraticCurveTo(20,36.5+hem,20+wdt+1.3,34.6);c.stroke();}
    if(s.belt)RR(c,20-bw-.6,21.6+B*.6,bw*2+1.2,2.6,1,s.belt);
  }else{
    rrect(c,20-bw,10.5+B,bw*2,15.5-B*.4,4.5);ol(c,hg(c,11,29,top));
    c.fillStyle='rgba(255,255,255,.14)';rrect(c,20-bw+1.3,11.5+B,2.2,11,1);c.fill();
    if(s.hoodie){
      if(d==='down'){RR(c,14.2,17.6+B,11.6,6,2.4,shade(top,-.1));Ln(c,20,17.8+B,20,23.4+B,'rgba(0,0,0,.18)',.8);Ln(c,18.3,12.5+B,17.6,17.2+B,'#f0eee6',.9);Ln(c,21.7,12.5+B,22.4,17.2+B,'#f0eee6',.9);dot(c,17.6,17.6+B,.9,'#f0eee6');dot(c,22.4,17.6+B,.9,'#f0eee6');}
      if(d==='up'){c.beginPath();c.moveTo(11.5,10.5+B);c.quadraticCurveTo(20,22+B,28.5,10.5+B);c.quadraticCurveTo(20,13+B,11.5,10.5+B);ol(c,shade(top,-.12));}
      if(d==='right'){c.beginPath();c.ellipse(15,11.5+B,3.6,3.2,0,0,TAU);ol(c,shade(top,-.15));}}
    if(s.apron&&d!=='up'){PG(c,[[15,13+B],[25,13+B],[26,26],[14,26]],s.apron);Ln(c,20,13+B,20,26,'rgba(0,0,0,.1)',.8);if(s.coat)Ln(c,20,10.5+B,20,26,'rgba(0,0,0,.25)',1);}
    if(s.belt){RR(c,20-bw,23.2+B*.6,bw*2,3,1,s.belt);if(d==='down')RR(c,18.3,22.8+B*.6,3.4,3.8,.8,'#e6bf45');}
    if(s.armor&&d!=='up'){PG(c,[[14,12+B],[26,12+B],[25,22+B],[15,22+B]],s.armor);Ln(c,20,12+B,20,22+B,'rgba(0,0,0,.25)',.9);}
  }
  if(d!=='right'&&(s.hoodie||s.hat==='hood'||s.hat==='cap')){El(c,20,10.6+B,7.2,2.6,shade(top,.04));c.strokeStyle=OL;c.lineWidth=.9;c.beginPath();c.ellipse(20,10.6+B,7.2,2.6,0,0,PI);c.stroke();}
  /* ręce */
  if(d==='right'){const a=mv?Math.sin(ph*TAU)*.7:-.04;const h=arm(-a);nearHand=h;}
  if(d!=='right'){const l=mv?sn*2.6:0,r=mv?-sn*2.6:0;
    farHand=[8.6,hy-.4+l];nearHand=[31.4,hy-.4+r];
    CP(c,11.6,13.4+B,farHand[0],farHand[1]-1,sleeve,4.7);dot(c,farHand[0],farHand[1]+.8,2.3,s.skin);c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.arc(farHand[0],farHand[1]+.8,2.3,0,TAU);c.stroke();
    if(s.cuff){Ln(c,farHand[0]-2,farHand[1]-1.2,farHand[0]+2,farHand[1]-1.2,s.cuff,1.5);}}
  /* głowa */
  head(c,s,d,B,t,blink,talk);
  /* ręka bliższa na wierzchu */
  if(d==='right'){const h=nearHand;CP(c,20,13.6+B,h[0],h[1],sleeve,4.8);dot(c,h[0],h[1]+.4,2.3,s.skin);c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.arc(h[0],h[1]+.4,2.3,0,TAU);c.stroke();}
  else{CP(c,28.4,13.4+B,nearHand[0],nearHand[1]-1,sleeve,4.7);dot(c,nearHand[0],nearHand[1]+.8,2.3,s.skin);c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.arc(nearHand[0],nearHand[1]+.8,2.3,0,TAU);c.stroke();}
  prop(c,s.prop,nearHand[0],nearHand[1]+.8,t);
  c.restore();
}
function heroSpec(look){const L=look||(typeof G!=='undefined'&&G.look)||Sprite.DEFAULT_LOOK,D=Sprite.DEFAULT_LOOK;
  return{skin:'#f0c9a0',hair:'#6b4226',hairStyle:'short',hat:'cap',hc:L.hat||D.hat,top:L.top||D.top,pants:L.pants||D.pants,shoes:L.shoes||D.shoes,hoodie:1,belt:'#8a5a2b',cuff:shade(L.top||D.top,-.3)};}
Sprite.hero=function(c,dir,ph,mv,look,t){person(c,heroSpec(look),dir||'down',ph||0,!!mv,t==null?Date.now()/1000:t);};
const NS={
  rybak:{skin:'#e8bd95',robe:'#2c6e8f',top:'#2c6e8f',hat:'cap',hc:'#f5d742',beard:'#eeeeee',hair:'#bbbbbb',belt:'#5a3a1a',trim:'#1d4a63',prop:'rod',shoes:'#3a2a1a'},
  mag:{skin:'#e8c4a0',robe:'#5b3a9a',top:'#5b3a9a',hat:'wizard',hc:'#4b2d82',beard:'#dddddd',hair:'#ddd',belt:'#d9a62e',trim:'#d9a62e',prop:'staff',shoes:'#2a1a3a'},
  nomada:{skin:'#c9915f',robe:'#d4a24a',top:'#d4a24a',hat:'turban',hc:'#f1e6c8',beard:'#3a2a1a',belt:'#8a3a2a',trim:'#a8782a',shoes:'#5a3a1a'},
  straznik:{skin:'#e8c4a0',top:'#6b7488',pants:'#3a3f4e',shoes:'#2a2a30',hat:'helmet',hc:'#a9b0bf',armor:'#8a93a6',belt:'#4a3a2a',prop:'spear',sleeve:'#59627a',hair:'#5a3a20'},
  traper:{skin:'#e0b090',top:'#8a4a2a',pants:'#4a3a2a',shoes:'#2a1c10',hat:'fur',hc:'#e8e0d0',beard:'#6b4a2a',belt:'#2a1c10',hair:'#6b4a2a',back:'sack',hoodie:0},
  duch:{skin:'#cfe8f0',robe:'#9fc8d8',top:'#9fc8d8',hat:'none',hc:'#cfe8f0',ghost:1,hair:'#b8d8e4',hairStyle:'long',trim:'#e8f8ff'},
  naukowiec:{skin:'#e8c4a0',top:'#eef2f6',pants:'#4a5062',shoes:'#2a2a30',hat:'none',acc:'glasses',hair:'#c9c9c9',apron:'#fff',coat:1,prop:'vial',sleeve:'#e6ebf2'},
  gornik:{skin:'#d9a880',top:'#c9822a',pants:'#4a3f33',shoes:'#2a2018',hat:'hardhat',hc:'#f2c230',beard:'#4a3a2a',belt:'#3a2a18',prop:'pick',hair:'#4a3a2a'},
  mnich:{skin:'#e8c4a0',robe:'#a85a2a',top:'#a85a2a',hat:'hood',hc:'#a85a2a',belt:'#e8dcb8',trim:'#7a3a1a',shoes:'#5a3a1a'},
  zegarmistrz:{skin:'#e8c4a0',top:'#55402a',pants:'#33291c',shoes:'#1e1610',hat:'none',acc:'monocle',hair:'#cccccc',beard:'#dddddd',apron:'#3a2c1a',belt:'#c9a24b',prop:'book',sleeve:'#6a5030'},
  handlarz:{skin:'#e0b090',top:'#2f7a4a',pants:'#4a3a2a',shoes:'#3a2a1a',hat:'cap',hc:'#c0392b',beard:'#6b4a2a',apron:'#e8d9b0',belt:'#5a3a1a',back:'sack',hair:'#5a3a20'},
  kapitan:{skin:'#d9a880',top:'#2a3a6a',pants:'#e8e4d4',shoes:'#17141c',hat:'captain',hc:'#2a3a6a',beard:'#6b4a2a',belt:'#e6bf45',armor:'#2a3a6a',hair:'#5a3a20',cuff:'#e6bf45'},
  'kapłanka':{skin:'#e8c4a0',robe:'#e8e4f4',top:'#e8e4f4',hat:'hood',hc:'#b8a8e8',belt:'#b8a8e8',trim:'#d9a62e',prop:'staff',shoes:'#a898c8'}
};
let NA={};Sprite.npc=function(c,lookName,t,dir){let s=NS[lookName]||NS.rybak;if(!s.bo)s.bo=(lookName||'').length*.7;
  person(c,s,dir||'down',0,false,t==null?Date.now()/1000:t,false);
  if(s.ghost&&false){}};
Sprite.npcSpec=NS;
Sprite.person=person;

/* ---------- moby ---------- */
function cap2(c,pts,col,w){c.lineCap='round';c.lineJoin='round';[[OL,w+2],[col,w]].forEach(q=>{c.strokeStyle=q[0];c.lineWidth=q[1];c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();});}
function glow(c,x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col.replace('A',a));g.addColorStop(1,col.replace('A',0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
function legs4(c,ph,mv,xs,y0,len,w,col,ycol,hoof){xs.forEach((x,i)=>{const a=mv?Math.sin(ph*TAU+(i%2?PI:0)+(i>1?PI*.5:0))*3:0,lift=mv?Math.max(0,Math.cos(ph*TAU+(i%2?PI:0)+(i>1?PI*.5:0)))*2:0;
  const col2=i%2?shade(col,-.2):col;RR(c,x-w/2+a,y0,w,len-lift,w/2.2,col2);if(hoof)RR(c,x-w/2-.3+a,y0+len-lift-2.4,w+.6,2.6,1,hoof);});}
const MOBS={
wolf(c,t,o){const sc=o.state==='scared',mv=o.ph!=null,br=Math.sin(t*3)*.5,tr=sc?Math.sin(t*30)*.5:0,low=sc?2.5:0,ph=o.ph||0;
  const fur='#8a8f9a',dk='#5a5f6b',lt='#cfd2d9';
  El(c,20,36.5,15,3.6,'rgba(0,0,0,.3)');c.save();c.translate(tr,low);
  /* ogon */
  const tw=sc?0:Math.sin(t*2.5)*2;c.beginPath();c.moveTo(7,22);c.quadraticCurveTo(0,sc?30:18+tw,2,sc?33:12+tw);c.quadraticCurveTo(5,sc?30:17+tw,10,26);c.closePath();ol(c,fur);
  legs4(c,ph,mv,[10,14,26,30],27,9.5,5,dk);
  c.beginPath();c.ellipse(19,22.5,13,7.4+br*.3,-.05,0,TAU);ol(c,vg(c,15,30,fur,.2,-.2));
  c.beginPath();c.ellipse(18,26,9.5,3.6,0,0,PI);c.fillStyle=lt;c.fill();
  c.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<4;i++)c.fillRect(11+i*4,16.5+(i%2),1.4,5);
  /* kołnierz */
  PG(c,[[27,14],[30,19],[28,21],[33,25],[27,26],[24,20]],fur);
  /* głowa */
  c.save();c.translate(31,sc?19:16);c.rotate(sc?.25:-.02);
  const op=!sc&&Math.sin(t*2.2)>.45;
  c.beginPath();c.moveTo(-5,-4);c.quadraticCurveTo(0,-8,5,-4);c.lineTo(11,1);c.lineTo(10,3.5);c.lineTo(op?3:6,3.8);c.lineTo(4,7);c.quadraticCurveTo(-4,8,-6,2);c.closePath();ol(c,fur);
  if(op){PG(c,[[10,3.5],[3,4],[6,9],[9,6]],'#7a1a1a');PG(c,[[9,3.6],[8,5.6],[7,3.7]],'#fff');PG(c,[[5,4],[4.4,6],[3.4,4.2]],'#fff');}
  else Ln(c,5.5,3.6,10,3,'rgba(0,0,0,.45)',.9);
  dot(c,10.8,.8,1.5,'#111');
  El(c,0,3,4,2.6,lt);
  const ey=sc?-.5:-1.2;dot(c,3,ey,1.5,sc?'#ffe7a0':'#ffb020');dot(c,3.3,ey,.7,'#111');
  if(!sc)Ln(c,.8,ey-2.6,5.6,ey-.8,OL,1.1);
  const ea=sc?4:Math.sin(t*5)*.5;
  PG(c,[[-4.5,-5+ea],[-6.5,-12+ea*2],[-0.5,-7]],dk);PG(c,[[0.5,-7],[3.5,-13+ea],[5,-5]],fur);
  c.restore();c.restore();},
bear(c,t,o){const sc=o.state==='scared',mv=o.ph!=null,br=Math.sin(t*2)*.7,ph=o.ph||0,fur='#7a4a28',dk='#4a2a14',lt='#b88a5a';
  El(c,20,37,18,4,'rgba(0,0,0,.32)');c.save();if(sc)c.translate(Math.sin(t*28)*.5,2);
  legs4(c,ph,mv,[8,13,27,32],25,11,7,dk);
  c.beginPath();c.ellipse(19,22,16,11.5+br*.3,-.04,0,TAU);ol(c,vg(c,11,34,fur,.2,-.28));
  c.beginPath();c.ellipse(24,13.5,8,5,.2,PI,0);c.fillStyle=shade(fur,.12);c.fill();
  c.fillStyle='rgba(0,0,0,.14)';for(let i=0;i<5;i++)c.fillRect(7+i*3.8,14+(i%2)*2,1.5,6);
  El(c,5,22,3.5,3,dk);
  c.save();c.translate(32.5,sc?20:17);if(sc)c.rotate(.2);
  Ci(c,-4,-6.5,3.6,OL);Ci(c,-4,-6.5,2.6,fur);Ci(c,-4,-6.5,1.3,lt);Ci(c,4,-6.8,3.6,OL);Ci(c,4,-6.8,2.6,fur);Ci(c,4,-6.8,1.3,lt);
  c.beginPath();c.ellipse(0,0,8.2,7.4,0,0,TAU);ol(c,hg(c,-8,8,fur,.2,-.2));
  c.beginPath();c.ellipse(5,3,5.2,4,.1,0,TAU);ol(c,lt);dot(c,8.6,1.4,1.9,'#111');
  const op=!sc&&Math.sin(t*1.8)>.7;if(op){PG(c,[[2,5],[9,5],[6,8.5]],'#7a1a1a');PG(c,[[3,5],[4,7],[5,5]],'#fff');PG(c,[[8,5],[7,7],[6,5]],'#fff');}else Ln(c,3,5.6,8,5.6,OL,.9);
  dot(c,-1.5,-1.8,1.5,sc?'#ffe':'#f0a020');dot(c,-1.2,-1.8,.7,'#111');if(!sc)Ln(c,-3.5,-4.8,.8,-3,OL,1.1);
  c.restore();
  if(!mv)[8,13,27,32].forEach(x=>{});
  c.restore();},
boar(c,t,o){const sc=o.state==='scared',mv=o.ph!=null,br=Math.sin(t*3)*.4,ph=o.ph||0,fur='#6a4a38',dk='#3a2a22';
  El(c,20,37,14,3.4,'rgba(0,0,0,.3)');c.save();if(sc)c.translate(Math.sin(t*28)*.5,1.5);
  c.strokeStyle=OL;c.lineWidth=3.6;c.lineCap='round';c.beginPath();c.moveTo(7,22);c.quadraticCurveTo(2,18,4,14);c.quadraticCurveTo(6,12,4,10);c.stroke();c.strokeStyle=fur;c.lineWidth=1.6;c.stroke();
  legs4(c,ph,mv,[10,14,25,29],28,8,4.6,dk,null,'#1d1526');
  c.beginPath();c.ellipse(18.5,23.5,12.5,8+br*.3,0,0,TAU);ol(c,vg(c,15,32,fur,.18,-.3));
  c.fillStyle=dk;c.beginPath();c.moveTo(8,18);for(let i=0;i<7;i++){c.lineTo(9+i*3.3,14+(i%2?2.6:0.4)-(i>2&&i<5?1.4:0));}c.lineTo(28,18);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=.9;c.stroke();
  c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.ellipse(15,20,6,2,0,0,TAU);c.fill();
  c.save();c.translate(30,sc?25:23.5);
  c.beginPath();c.moveTo(-5,-6);c.quadraticCurveTo(2,-9,7,-3);c.lineTo(10,2);c.lineTo(9,6);c.quadraticCurveTo(0,8,-5,5);c.closePath();ol(c,hg(c,-5,10,fur,.15,-.2));
  PG(c,[[-3,-6],[-1,-11],[2,-6]],dk);
  El(c,10,1.5,2.8,3.2,'#c98a88');dot(c,9.5,.8,.7,OL);dot(c,10.5,3,.6,OL);
  PG(c,[[7,3.6],[9,.6],[11,-1.5],[10.4,3]],'#f6efd8');PG(c,[[4,4],[7,5],[6,1]],'#f6efd8');
  dot(c,3.2,-1.8,1.4,sc?'#ffe':'#e0702a');dot(c,3.4,-1.8,.6,'#111');if(!sc)Ln(c,1,-4.2,5.2,-2.8,OL,1);
  c.restore();c.restore();},
snake(c,t,o){const sc=o.state==='scared',col='#4f9a3a',lt='#c9d98a',dk='#2f6a28';
  El(c,20,34,13,3,'rgba(0,0,0,.3)');
  const pts=[],N=22,amp=sc?1.5:3.6,sp=t*(sc?7:3);
  for(let i=0;i<N;i++){const u=i/(N-1);pts.push([5+u*24+Math.cos(u*5-sp)*0,32-Math.sin(u*PI*1.6+sp*.5)*amp-Math.sin(u*PI)*1.5]);}
  /* ciało */
  const rad=i=>{const u=i/(N-1);return 3.9*(1-Math.pow(1-u,2)*.7)*(i===0?.5:1);};
  for(let i=0;i<N;i++)Ci(c,pts[i][0],pts[i][1],rad(i)+1,OL);
  for(let i=0;i<N;i++){Ci(c,pts[i][0],pts[i][1],rad(i),i%4<2?col:shade(col,-.12));}
  for(let i=1;i<N-1;i++){const p=pts[i];if(i%4===1)PG(c,[[p[0],p[1]-rad(i)*.7],[p[0]+2,p[1]],[p[0],p[1]+rad(i)*.6],[p[0]-2,p[1]]],dk);Ci(c,p[0],p[1]+rad(i)*.55,rad(i)*.45,lt);}
  for(let i=2;i<N-2;i+=2)Ci(c,pts[i][0]-.8,pts[i][1]-rad(i)*.45,.9,'rgba(255,255,255,.35)');
  /* głowa (u końca N-1), wzniesiona */
  const h=pts[N-1],rs=sc?7:3.5+Math.sin(t*2)*.8;
  c.save();c.translate(h[0],h[1]-rs*.5);
  c.beginPath();c.moveTo(-3,3);c.quadraticCurveTo(-3.5,-rs,0,-rs-2);c.lineTo(0,3);ol(c,col);
  c.beginPath();c.ellipse(1.5,-rs-1.2,5,3.4,sc?-.2:0,0,TAU);ol(c,hg(c,-4,6,col,.2,-.15));
  dot(c,3.2,-rs-2.3,1.3,'#ffd040');Ln(c,3.2,-rs-3.4,3.2,-rs-1.2,OL,.9);
  if(sc||Math.sin(t*5)>.3){Ln(c,6.4,-rs-1,10,-rs-1,'#d03040',.9);Ln(c,10,-rs-1,11.5,-rs-2.2,'#d03040',.8);Ln(c,10,-rs-1,11.5,-rs,'#d03040',.8);}
  c.restore();},
rabbit(c,t,o){const sc=o.state==='scared',f=sc?7:3.6,ph=(t*f)%TAU,hop=Math.max(0,Math.sin(ph)),y=-hop*(sc?7:4.5),sq=1-hop*.08,fur='#d9d2c4',dk='#a89f8c';
  El(c,20,36.6,9-hop*2.5,2.6-hop*.5,'rgba(0,0,0,'+(.3-hop*.1)+')');c.save();c.translate(0,y);
  c.translate(20,36);c.scale(1/sq,sq);c.translate(-20,-36);
  Ci(c,9,30,3.2,OL);Ci(c,9,30,2.2,'#fff');
  El(c,19,29,3.6,5.6,shade(fur,-.1),-.3);c.beginPath();c.ellipse(19,29,3.6,5.6,-.3,0,TAU);c.strokeStyle=OL;c.lineWidth=1;c.stroke();
  c.beginPath();c.ellipse(18,27,10,7.2,0,0,TAU);ol(c,vg(c,20,34,fur,.2,-.18));
  c.beginPath();c.ellipse(22,26,3.4,5.6,0,0,TAU);ol(c,shade(fur,-.06));
  const hop2=hop>.3;RR(c,23.5,31,6,3.2,1.6,shade(fur,-.1));
  c.save();c.translate(27,18);
  const ea=sc?-.9:(hop2?-.45:Math.sin(t*1.6)*.12);
  [[-1.5,dk,.25],[2.5,fur,0]].forEach(q=>{c.save();c.translate(q[0],-3);c.rotate(ea+q[2]);c.beginPath();c.ellipse(0,-7,2.1,7,0,0,TAU);ol(c,q[1]);c.beginPath();c.ellipse(0,-7,.9,5.2,0,0,TAU);c.fillStyle='#e9a8b0';c.fill();c.restore();});
  c.beginPath();c.ellipse(0,0,6.5,5.6,0,0,TAU);ol(c,hg(c,-6,6,fur,.22,-.14));
  El(c,5.2,2,2.4,1.9,'#fff');dot(c,6.8,.9,1,'#e07088');Ln(c,5.5,3,5.5,4.6,OL,.6);
  dot(c,2.2,-1.2,1.5,'#2a1a1a');dot(c,2.6,-1.6,.55,'#fff');El(c,1,2.6,1.5,1,'rgba(255,120,120,.35)');
  c.restore();c.restore();},
fairy(c,t,o){const sc=o.state==='scared',by=Math.sin(t*2.6)*3+(sc?Math.sin(t*20)*.7:0),cx=20+Math.sin(t*1.3)*2,cy=17+by;
  El(c,20,36.6,6-by*.2,1.7,'rgba(0,0,0,.2)');
  glow(c,cx,cy,24,'rgba(255,210,250,A)',.55+.1*Math.sin(t*5));
  const fl=Math.sin(t*22),wc='rgba(190,235,255,.62)';
  [[-1,1],[1,1]].forEach(q=>{c.save();c.translate(cx,cy-1);c.scale(q[0]*(.45+.55*Math.abs(fl)),1);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(10,-14,14,-6);c.quadraticCurveTo(12,0,0,2);c.closePath();c.fillStyle=wc;c.fill();c.strokeStyle='rgba(120,160,230,.85)';c.lineWidth=.9;c.stroke();
    c.beginPath();c.moveTo(0,2);c.quadraticCurveTo(8,6,9,11);c.quadraticCurveTo(3,10,0,3);c.fillStyle='rgba(255,200,240,.6)';c.fill();c.stroke();c.restore();});
  PG(c,[[cx-1.8,cy+2],[cx+1.8,cy+2],[cx+4.5,cy+9],[cx-4.5,cy+9]],'#ff8fd0');Ln(c,cx-2,cy+9.5,cx-2.4,cy+12,'#f6d2b0',1.2);Ln(c,cx+2,cy+9.5,cx+2.4,cy+12,'#f6d2b0',1.2);
  Ci(c,cx,cy-2.4,3.8,'#f6d6b6');c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.arc(cx,cy-2.4,3.8,0,TAU);c.stroke();
  c.beginPath();c.arc(cx,cy-3.4,4.1,PI*.95,PI*2.05);c.fillStyle='#f2d65a';c.fill();c.strokeStyle=OL;c.stroke();Ci(c,cx-3.6,cy-.4,1.5,'#f2d65a');
  dot(c,cx-1.4,cy-2,.7,OL);dot(c,cx+1.4,cy-2,.7,OL);
  const sa=t*3;Ln(c,cx+4,cy+4,cx+9,cy-1,'#c9a24b',.8);sym(c,2,cx+10,cy-2,2.2,'#fff7a0');
  for(let i=0;i<5;i++){const u=(t*.8+i/5)%1;c.fillStyle='rgba(255,240,170,'+(1-u)+')';c.fillRect(cx-6+Math.sin(i*5)*6-1,cy+8+u*16,1.8,1.8);}},
butterfly(c,t,o){const sc=o.state==='scared',x=20+Math.sin(t*1.3)*5,y=17+Math.sin(t*2.3)*3.5,fl=Math.sin(t*(sc?30:14)),w=.3+.7*Math.abs(fl);
  El(c,x,36.6,4,1.2,'rgba(0,0,0,.2)');c.save();c.translate(x,y);c.rotate(Math.sin(t*1.3)*.15);
  [[-1],[1]].forEach(q=>{c.save();c.scale(q[0]*w,1);
    c.beginPath();c.moveTo(1,-1);c.quadraticCurveTo(10,-12,14,-4);c.quadraticCurveTo(13,3,1,2);ol(c,'#f0872a');
    c.beginPath();c.moveTo(1,2);c.quadraticCurveTo(10,5,8,11);c.quadraticCurveTo(2,10,1,3);ol(c,'#e0602a');
    Ci(c,9,-4,2.3,'#2a1a3a');Ci(c,9,-4,1,'#ffe8a0');Ci(c,6,6,1.4,'#ffe8a0');c.restore();});
  EL(c,0,2,1.1,5,'#2a1a1a');Ci(c,0,-3.5,1.5,'#2a1a1a');Ln(c,0,-4.5,-2,-8,OL,.7);Ln(c,0,-4.5,2,-8,OL,.7);c.restore();},
firefly(c,t,o){const sc=o.state==='scared',x=20+Math.sin(t*1.1)*6,y=18+Math.sin(t*1.7)*4,p=.55+.45*Math.sin(t*3);
  El(c,x,36.6,3.4,1,'rgba(0,0,0,.2)');glow(c,x,y+3,22,'rgba(200,255,90,A)',.6*p);
  const fl=Math.sin(t*40);c.save();c.translate(x,y);
  EL(c,-3,-2.6,4.5,1.8*Math.abs(fl)+.5,'rgba(220,240,255,.7)',-.5);EL(c,3,-2.6,4.5,1.8*Math.abs(fl)+.5,'rgba(220,240,255,.7)',.5);
  EL(c,0,0,2.5,3.6,'#3a2e22');Rc(c,-2.2,-1.4,4.4,1,'#8a2a1a');Ci(c,0,-3.8,1.8,'#2a2018');Ci(c,0,5,3,'rgba(255,255,150,'+(.5+.5*p)+')');Ci(c,0,5,1.7,'#f4ffb0');
  Ln(c,-.6,-5,-2,-8,OL,.6);Ln(c,.6,-5,2,-8,OL,.6);c.restore();},
bird(c,t,o){const sc=o.state==='scared',pk=!sc&&((t*.5)%3)>2.35?Math.abs(Math.sin(t*10)):0,hop=sc?0:Math.max(0,Math.sin(t*1.2*2))>.97?0:0;
  const col='#4f86c6',lt='#e9eef4',dk='#2f5a8e';
  if(sc){const fl=Math.sin(t*30),y=10+Math.sin(t*5)*2;El(c,20,36.6,5,1.4,'rgba(0,0,0,.2)');c.save();c.translate(20,y);
    c.save();c.rotate(-.5+fl*.7);c.beginPath();c.ellipse(-6,-5,8,3,-.3,0,TAU);ol(c,dk);c.restore();c.save();c.rotate(.2-fl*.5);c.beginPath();c.ellipse(-4,-1,7,2.6,0,0,TAU);ol(c,col);c.restore();
    c.beginPath();c.ellipse(0,2,7,4.4,.1,0,TAU);ol(c,col);Ci(c,6,-2,3.4,col);PG(c,[[8.5,-2.2],[12,-1],[8.5,-.2]],'#f0a020');dot(c,6.4,-2.6,.9,'#111');PG(c,[[-6,3],[-12,6],[-11,1]],dk);c.restore();return;}
  El(c,20,36.6,7,1.8,'rgba(0,0,0,.28)');
  Ln(c,18,31,18,35,'#a8744a',1.2);Ln(c,22,31,22,35,'#a8744a',1.2);Ln(c,16,35.5,19.5,35.5,'#a8744a',1);Ln(c,20.5,35.5,23.8,35.5,'#a8744a',1);
  PG(c,[[11,26],[3,30],[4,33],[13,29]],dk);
  c.beginPath();c.ellipse(19.5,27,8.8,6.2,-.12,0,TAU);ol(c,vg(c,21,33,col,.25,-.15));c.beginPath();c.ellipse(21,29.4,5.2,3.2,-.1,0,TAU);c.fillStyle=lt;c.fill();
  c.beginPath();c.ellipse(16.5,26.5,5,3.2,.25,0,TAU);ol(c,dk);Ln(c,12,27.4,18,26.5,'rgba(255,255,255,.3)',.8);
  const hx=26.5+pk*2,hy=19.5+pk*8;c.beginPath();c.arc(hx,hy,5,0,TAU);ol(c,hg(c,hx-5,hx+5,col,.25,-.1));
  PG(c,[[hx+4,hy-1.2],[hx+8.6,hy+.4+pk*1.5],[hx+4,hy+1.8]],'#f0a020');
  const bl=((t*.7)%3)>2.88;if(bl)Ln(c,hx,hy-1.2,hx+2.4,hy-1.2,OL,1);else{dot(c,hx+1.6,hy-1.2,1.3,'#111');dot(c,hx+1.9,hy-1.6,.5,'#fff');}
  c.beginPath();c.arc(hx-1,hy-2,5,PI*1.05,PI*1.6);c.strokeStyle=dk;c.lineWidth=1.6;c.stroke();}
};
Sprite.mob=function(c,kind,t,dir,o){const f=MOBS[kind];if(!f)return;o=o||{};t=t==null?Date.now()/1000:t;c.save();if(dir==='left'){c.translate(40,0);c.scale(-1,1);}f(c,t,o);c.restore();};
Sprite.mobKinds=Object.keys(MOBS);
})();
