"use strict";
/* ===== Grafiki obiektów interaktywnych i ikon przedmiotów ===== */
function El(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();}
function Ci(c,x,y,r,col){El(c,x,y,r,r,col);}
function Rc(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
function Rr(c,x,y,w,h,r,col){c.fillStyle=col;rrect(c,x,y,w,h,r);c.fill();}
function Ln(c,a,b,d,e,col,lw){c.strokeStyle=col;c.lineWidth=lw||2;c.lineCap='round';c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke();}
function Gr(c,x0,y0,x1,y1,s0,s1){const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,s0);g.addColorStop(1,s1);return g;}
function Sh(c,cx,cy,rx){El(c,cx,cy,rx,rx*.28,'rgba(0,0,0,.3)');}
function Poly(c,pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();}
const SYMN=['Słońce','Księżyc','Gwiazda','Kropla','Trójkąt','Romb'];
function sym(c,i,x,y,r,col){c.fillStyle=col;c.strokeStyle=col;
  if(i===0){Ci(c,x,y,r*.5,col);for(let k=0;k<8;k++){const a=k*Math.PI/4;Ln(c,x+Math.cos(a)*r*.65,y+Math.sin(a)*r*.65,x+Math.cos(a)*r,y+Math.sin(a)*r,col,2);}}
  else if(i===1){c.beginPath();c.arc(x,y,r,0,7);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(x+r*.5,y-r*.2,r*.85,0,7);c.fill();c.globalCompositeOperation='source-over';}
  else if(i===2){c.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,q=k%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}c.closePath();c.fill();}
  else if(i===3){c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x+r*1.1,y+r*.2,x,y+r);c.quadraticCurveTo(x-r*1.1,y+r*.2,x,y-r);c.fill();}
  else if(i===4)Poly(c,[[x,y-r],[x+r,y+r*.8],[x-r,y+r*.8]],col);
  else Poly(c,[[x,y-r],[x+r*.8,y],[x,y+r],[x-r*.8,y]],col);}
const CRYS=['#e0443a','#3bb273','#3a7bd5','#f2c230','#b05ad8'];

const Art={solid:new Set(),
  draw(c,name,x,y,w,h,t,o){const f=Art[name];if(!f||typeof f!=='function'||name==='draw'||name==='icon'||name==='solid')return;c.save();c.translate(x,y);f(c,w,h,t||0,o||{});c.restore();},
  icon(c,name,x,y,s){c.save();c.translate(x,y);c.scale(s/40,s/40);(Art.I[name]||Art.I.gem)(c);c.restore();}
};
Art.I={
  key(c){Ln(c,12,28,28,12,'#f2c230',5);Ci(c,10,30,8,'#f2c230');Ci(c,10,30,3.5,'#5a3e00');Rc(c,26,8,5,9,'#f2c230');Rc(c,31,13,5,5,'#f2c230');},
  lamp(c){Rr(c,13,6,14,5,2,'#8a6a2a');Rr(c,11,28,18,7,3,'#8a6a2a');Rr(c,14,11,12,18,4,'rgba(255,240,170,.75)');El(c,20,21,3.5,6,'#ffb830');Ln(c,16,6,24,6,'#caa24a',2);},
  shovel(c){Ln(c,26,6,17,26,'#8a5a2b',4);Rr(c,9,24,17,13,4,'#9aa3ad');Ln(c,28,5,22,3,'#8a5a2b',4);},
  shell(c){El(c,20,24,12,9,'#f6b8c8');c.strokeStyle='#c87a92';c.lineWidth=1.5;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(20,32);c.lineTo(20+i*5,18);c.stroke();}},
  gem(c){Poly(c,[[20,6],[33,15],[27,33],[13,33],[7,15]],'#4fc3f7');Poly(c,[[20,6],[33,15],[20,19],[7,15]],'#b3e5fc');Ln(c,20,19,13,33,'rgba(255,255,255,.5)',1.5);},
  scroll(c){Rr(c,9,9,22,24,3,'#f3e6bb');Rr(c,6,7,28,5,2.5,'#c99a4a');Rr(c,6,30,28,5,2.5,'#c99a4a');for(let i=0;i<3;i++)Rc(c,12,16+i*5,16,1.5,'#7a6a3a');},
  coin(c){Ci(c,20,20,13,'#c99a1a');Ci(c,20,20,10.5,'#f2c230');c.fillStyle='#a8761a';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText('$',20,26);},
  sail(c){Ln(c,13,5,13,35,'#5a3a20',3);Poly(c,[[15,7],[15,30],[35,30]],'#f4f0e6');Poly(c,[[15,7],[15,30],[25,30]],'#e2dccb');},
  oar(c){Ln(c,8,34,28,10,'#8a6a45',4);Rr(c,24,3,10,16,4,'#d9b27a');},
  potion(c){Rr(c,16,5,8,8,2,'#cfd8dc');Poly(c,[[16,13],[24,13],[31,31],[9,31]],'#cfd8dc');Poly(c,[[14,22],[26,22],[30,31],[10,31]],'#7e57c2');Ci(c,18,27,2,'#fff');},
  gear(c){for(let i=0;i<8;i++){const a=i*Math.PI/4;Ln(c,20+Math.cos(a)*9,20+Math.sin(a)*9,20+Math.cos(a)*14,20+Math.sin(a)*14,'#9aa3ad',6);}Ci(c,20,20,11,'#9aa3ad');Ci(c,20,20,4,'#3a3f48');},
  wrench(c){Ln(c,10,31,26,15,'#9aa3ad',6);Ci(c,28,12,8,'#9aa3ad');Ci(c,31,9,3.5,'rgba(0,0,0,.6)');},
  pick(c){Ln(c,10,34,28,10,'#8a5a2b',4);c.strokeStyle='#9aa3ad';c.lineWidth=5;c.lineCap='round';c.beginPath();c.arc(20,16,13,Math.PI*1.1,Math.PI*1.9);c.stroke();},
  rope(c){c.strokeStyle='#c9a45a';c.lineWidth=4;for(let i=0;i<3;i++){c.beginPath();c.ellipse(20,24,13-i*3,8-i*1.5,0,0,7);c.stroke();}},
  orb(c){Ci(c,20,20,13,'#5c6bc0');Ci(c,16,15,5,'rgba(255,255,255,.55)');Ci(c,20,20,13,'rgba(120,200,255,.2)');},
  card(c){Rr(c,8,10,24,20,3,'#e8eaf6');Rc(c,8,14,24,5,'#3f51b5');Rc(c,11,23,10,2,'#555');},
  fuse(c){Rr(c,13,8,14,24,3,'#cfd8dc');Rc(c,16,5,2,4,'#999');Rc(c,22,5,2,4,'#999');Rc(c,18,12,4,16,'#e53935');},
  torch(c){Ln(c,20,34,20,17,'#8a5a2b',5);El(c,20,12,6,9,'#ff9d2b');El(c,20,14,3,5,'#fff2a0');},
  book(c){Rr(c,9,7,22,26,3,'#8e3b3b');Rc(c,12,7,3,26,'#6b2828');Rc(c,17,13,10,2,'#e8d49a');Rc(c,17,18,8,2,'#e8d49a');},
  feather(c){c.fillStyle='#e0e0f0';c.beginPath();c.moveTo(9,34);c.quadraticCurveTo(10,10,32,6);c.quadraticCurveTo(28,26,9,34);c.fill();Ln(c,9,34,28,10,'#9a9ab8',1.5);}
};
/* ----- obiekty interaktywne ----- */
Art.note=function(c,w,h,t,o){const s=o.a||'sign';Sh(c,20,36,13);
  if(s==='book'){Rc(c,17,22,6,14,'#5a3a20');Poly(c,[[6,22],[34,22],[30,12],[10,12]],'#6b4a2a');Poly(c,[[8,20],[20,22],[20,13],[11,13]],'#f3ecd2');Poly(c,[[32,20],[20,22],[20,13],[29,13]],'#e8dfc0');Rc(c,12,15,6,1,'#8a7a5a');Rc(c,23,15,6,1,'#8a7a5a');}
  else if(s==='tablet'){Rr(c,9,5,22,31,6,'#8d8d95');Rr(c,11,7,18,12,5,'#a9a9b3');for(let i=0;i<3;i++)Rc(c,14,13+i*6,12,1.6,'#55555e');Rc(c,14,10,12,1.6,'#55555e');}
  else if(s==='paper'){Rc(c,10,32,3,6,'#5a3a20');Rc(c,27,32,3,6,'#5a3a20');Rr(c,7,8,26,26,2,'#f3ecd2');Ci(c,20,10,2.5,'#c0392b');for(let i=0;i<4;i++)Rc(c,11,16+i*4.5,18-i%2*4,1.4,'#8a7a5a');}
  else if(s==='screen'){Rr(c,6,6,28,22,3,'#222a35');Rr(c,8,8,24,17,2,'#12323a');for(let i=0;i<4;i++)Rc(c,11,11+i*4,10+i*3,1.5,'#5ef0c0');Rc(c,17,28,6,5,'#444');Rr(c,11,33,18,3,1,'#555');}
  else{Rc(c,18,18,4,20,'#6b4a2a');Rr(c,6,5,28,16,2,'#a87c4a');Rc(c,6,5,28,3,'#c29a64');Rc(c,10,11,20,2,'#5a3e20');Rc(c,10,15,14,2,'#5a3e20');}};
Art.chest=function(c,w,h,t,o){const op=o.open?1:0;Sh(c,20,36,17);
  Rr(c,5,17,30,18,2,Gr(c,0,17,0,35,'#8f5a26','#5e3a14'));Rc(c,5,26,30,3,'#c9a24b');
  if(op){Rc(c,7,17,26,5,'#1a0f06');Rr(c,5,3,30,10,3,'#8f5a26');Rc(c,5,10,30,3,'#c9a24b');if(o.glow)El(c,20,15,11,5,'rgba(255,230,120,.55)');}
  else{Rr(c,4,9,32,11,5,Gr(c,0,9,0,20,'#a66a30','#7a4a1e'));Rc(c,4,15,32,3,'#c9a24b');Rr(c,17,16,6,9,1,'#c9a24b');Rc(c,19,19,2,3,'#222');}};
Art.cycle=function(c,w,h,t,o){const s=o.s||0,n=o.n||2,a=o.a||'stone';Sh(c,20,36,14);
  if(a==='lever'){Rr(c,7,24,26,12,3,'#555a66');Rr(c,9,26,22,8,2,'#3a3e48');const ey=s?5:33;Ln(c,20,25,20,ey,'#b0b6c0',4.5);Ci(c,20,ey,5,s?'#3bb273':'#e0443a');Ci(c,20,25,4,'#222');Poly(c,s?[[28,10],[32,14],[24,14]]:[[28,18],[32,14],[24,14]],'rgba(255,255,255,.35)');}
  else if(a==='crystal'){El(c,20,34,12,4,'#4a4650');Poly(c,[[20,4],[31,16],[26,34],[14,34],[9,16]],CRYS[s%5]);Poly(c,[[20,4],[31,16],[20,20],[9,16]],'rgba(255,255,255,.4)');Ln(c,20,20,14,34,'rgba(255,255,255,.35)',1.5);El(c,20,18,14,14,'rgba(255,255,255,.08)');}
  else if(a==='dial'){Ci(c,20,22,15,'#3a3f48');Ci(c,20,22,12.5,'#d9c58a');c.fillStyle='#2a1f0e';c.font='bold 20px Consolas,monospace';c.textAlign='center';c.textBaseline='middle';c.fillText(String(s),20,23);c.textBaseline='alphabetic';Poly(c,[[16,5],[24,5],[20,10]],'#c0392b');}
  else if(a==='hand'){Rr(c,7,26,26,10,3,'#555a66');Rr(c,17,8,6,20,2,'#8a6a3a');Ci(c,20,8,6,s?'#3bb273':'#c99a3c');Ln(c,20,8,20+Math.cos(s*Math.PI/2*3)*0,8,'#222',1);const ang=-Math.PI/2+s*Math.PI*2/n;Ln(c,20,22,20+Math.cos(ang)*12,22+Math.sin(ang)*12,'#e8e0c0',3);Ci(c,20,22,3,'#222');}
  else{Rr(c,6,7,28,30,8,Gr(c,0,7,0,37,'#a9a9b3','#6e6e78'));Rr(c,9,9,22,10,6,'rgba(255,255,255,.2)');Rr(c,10,12,20,20,5,'#4b4b55');sym(c,s%6,20,22,7,o.ok?'#7CFC9A':'#f2c94c');}};
Art.gate=function(c,w,h,t,o){const st=o.style||'stone';
  if(st==='iron'){Rc(c,0,0,w,h,'#2b2d33');for(let x=4;x<w;x+=9){Rr(c,x,2,4,h-4,1.5,'#7b818c');}Rc(c,0,h*.3,w,4,'#5a5f69');Rc(c,0,h*.7,w,4,'#5a5f69');}
  else if(st==='wood'){Rc(c,0,0,w,h,'#5a3a20');for(let x=0;x<w;x+=10){Rc(c,x,0,9,h,x%20?'#7a5230':'#6b4628');}Rc(c,0,h*.25,w,5,'#3b2a18');Rc(c,0,h*.7,w,5,'#3b2a18');}
  else if(st==='ice'){Rr(c,0,0,w,h,4,'#a9d3ee');Poly(c,[[4,h-4],[w*.4,4],[w*.55,4],[4,h-18]],'rgba(255,255,255,.5)');Rc(c,0,0,w,3,'#e9f6ff');}
  else{Rc(c,0,0,w,h,'#6f6f78');Rc(c,0,0,w,5,'#8d8d98');c.strokeStyle='#4a4a52';c.lineWidth=2;for(let y=h/3;y<h;y+=h/3){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
    for(let x=w/4;x<w;x+=w/4){Ln(c,x,0,x,h,'#4a4a52',2);}}
  if(o.lock){Rr(c,w/2-7,h/2-4,14,11,2,'#c9a24b');c.strokeStyle='#c9a24b';c.lineWidth=2.5;c.beginPath();c.arc(w/2,h/2-4,4.5,Math.PI,0);c.stroke();Ci(c,w/2,h/2+1,1.8,'#222');}};
Art.door=function(c,w,h,t,o){const side=o.side||'top',open=o.open,st=o.style||'wood';
  Rc(c,0,0,40,40,'rgba(0,0,0,.0)');
  if(st==='path'){c.fillStyle='rgba(255,235,140,'+(.14+.08*Math.sin(t*3))+')';c.fillRect(0,0,40,40);}
  else{const col=st==='iron'?'#4a4f5a':st==='stone'?'#7a7a84':st==='ice'?'#9ccbe8':'#7b522c';
    Rc(c,2,2,36,36,'#1a1208');Rr(c,5,5,30,30,3,Gr(c,0,5,0,35,shade(col,.12),shade(col,-.25)));
    c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.5;c.strokeRect(10,10,20,20);Ci(c,30,21,2.2,'#e0c060');
    if(!open){Rr(c,14,16,12,10,2,'#c9a24b');c.strokeStyle='#c9a24b';c.lineWidth=2.5;c.beginPath();c.arc(20,16,4.5,Math.PI,0);c.stroke();Ci(c,20,21,1.8,'#222');}}
  if(open||st==='path'){c.fillStyle='rgba(255,255,255,.8)';c.beginPath();const a={top:[[20,9],[10,26],[30,26]],bottom:[[20,31],[10,14],[30,14]],left:[[9,20],[27,10],[27,30]],right:[[31,20],[13,10],[13,30]]}[side];a.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill();}};
Art.crate=function(c,w,h,t,o){Sh(c,20,37,16);Rr(c,3,3,34,34,2,Gr(c,0,3,0,37,'#c08a48','#9a6a30'));c.strokeStyle='#6b4520';c.lineWidth=3;c.strokeRect(4.5,4.5,31,31);Ln(c,6,6,34,34,'#6b4520',3);Ln(c,34,6,6,34,'#6b4520',3);Rc(c,3,3,34,3,'rgba(255,255,255,.2)');};
Art.plate=function(c,w,h,t,o){Rr(c,4,4,32,32,3,'#5e5a66');Rr(c,7,7,26,26,2,'#35323b');Ci(c,20,20,8,o.on?'#4ade80':'#8b8794');if(o.on)Ci(c,20,20,15,'rgba(74,222,128,.28)');};
Art.station=function(c,w,h,t,o){const s=o.a||'bench';Sh(c,20,37,17);
  if(s==='altar'){Rr(c,5,22,30,14,2,'#8d8d95');Rr(c,9,14,22,10,2,'#a9a9b3');Rc(c,9,14,22,3,'#c8c8d2');Ci(c,20,10,4+Math.sin(t*3),'rgba(255,220,120,.8)');}
  else if(s==='machine'){Rr(c,5,6,30,30,3,'#5a6270');Rr(c,8,9,24,12,2,'#12323a');Rc(c,11,13,14,1.5,'#5ef0c0');Rc(c,11,16,9,1.5,'#5ef0c0');Ci(c,12,29,3,'#e0443a');Ci(c,21,29,3,'#f2c230');Ci(c,30,29,3,'#3bb273');}
  else{Rc(c,5,32,4,6,'#5a3a20');Rc(c,31,32,4,6,'#5a3a20');Rr(c,3,22,34,11,2,'#9a6b3f');Rc(c,3,22,34,3,'#b8864f');Ln(c,12,22,28,14,'#9aa3ad',3);Ci(c,31,14,3,'#8a5a2b');}};
Art.goal=function(c,w,h,t,o){const s=o.a||'boat';
  if(s==='boat'){const b=Math.sin(t*2)*1.5;Poly(c,[[0,18+b],[w,18+b],[w-12,36+b],[12,36+b]],'#8b5a2b');Rc(c,2,18+b,w-4,4,'#6b4520');Rc(c,38,-12+b,4,32,'#5a3a20');
    if(o.sail){Poly(c,[[42,-10+b],[42,16+b],[66,16+b]],'#f4f0e6');}else Poly(c,[[38,-12+b],[43,-8+b],[38,-4+b]],'#5a3a20');
    if(o.oar){Ln(c,16,20+b,6,34+b,'#d9b27a',3);Ln(c,w-14,20+b,w-4,34+b,'#d9b27a',3);}}
  else if(s==='portal'){El(c,w/2,h/2+6,w*.34,h*.42,'#1b1030');El(c,w/2,h/2+6,w*.3,h*.38,'rgba(160,120,255,'+(.55+.25*Math.sin(t*3))+')');El(c,w/2,h/2+6,w*.14,h*.2,'rgba(255,255,255,.7)');
    for(let i=0;i<8;i++){const a=t*2+i*.785;Ci(c,w/2+Math.cos(a)*w*.32,h/2+6+Math.sin(a)*h*.4,2,'#fff');}}
  else if(s==='door'){Rc(c,0,0,w,h,'#1a1208');Rr(c,4,4,w-8,h-4,6,Gr(c,0,0,0,h,'#7b522c','#4a2f18'));Ci(c,w-14,h/2,3,'#e0c060');Rr(c,w/2-9,h/2-10,18,14,2,'#c9a24b');}
  else{Rr(c,0,0,w,h,4,'#3a3f48');Rr(c,4,4,w-8,h-8,3,'#12323a');Ci(c,w/2,h/2,9+Math.sin(t*4)*1.5,'rgba(94,240,192,.7)');}};
Art.dig=function(c,w,h,t,o){if(o.done){El(c,20,26,13,8,'#2a1d10');El(c,20,24,9,5,'#120c06');}
  else{El(c,20,27,15,9,'#6a4a2a');El(c,19,23,10,6,'#8f6b43');Ln(c,14,20,26,31,'#3b2a14',3);Ln(c,26,20,14,31,'#3b2a14',3);}};
Art.item=function(c,w,h,t,o){const b=Math.sin(t*3+(o.x||0))*2;El(c,20,33,9,3,'rgba(0,0,0,.25)');
  c.fillStyle='rgba(255,255,200,'+(.2+.12*Math.sin(t*4))+')';c.beginPath();c.arc(20,22+b,15,0,7);c.fill();Art.icon(c,o.icon||'gem',6,6+b,28);
  c.fillStyle='rgba(255,255,255,.9)';const s=(t*2)%1;c.fillRect(8+s*4,10+b,2,2);c.fillRect(30-s*5,26+b,2,2);};

Art.btn=function(c,w,h,t,o){Sh(c,20,35,13);Rr(c,6,22,28,13,4,'#4a4e5a');Rr(c,9,17+(o.on?4:0),22,12,5,o.on?'#3bb273':CRYS[(o.i||0)%5]);Rr(c,11,18+(o.on?4:0),18,4,2,'rgba(255,255,255,.35)');
  if(o.lab!==undefined){c.fillStyle='#fff';c.font='bold 11px Consolas,monospace';c.textAlign='center';c.fillText(String(o.lab),20,28+(o.on?4:0));}};

/* ===== dopisane ikony przedmiotów (z obrysem) ===== */
(function(){
const O='rgba(20,12,28,.85)';
function ol(c,f,lw){c.fillStyle=f;c.fill();c.strokeStyle=O;c.lineWidth=lw||1.3;c.lineJoin='round';c.stroke();}
function pg(c,pts,f,lw){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();ol(c,f,lw);}
function el(c,x,y,rx,ry,f,rot){c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,7);ol(c,f);}
function rr(c,x,y,w,h,r,f){rrect(c,x,y,w,h,r);ol(c,f);}
function cp(c,x1,y1,x2,y2,col,w){c.lineCap='round';Ln(c,x1,y1,x2,y2,O,w+2.2);Ln(c,x1,y1,x2,y2,col,w);}
const I=Art.I;
I.crank=function(c){cp(c,5,31,21,31,'#8d96a3',4.2);Rc(c,9,28.5,2,5,'rgba(0,0,0,.25)');Rc(c,15,28.5,2,5,'rgba(0,0,0,.25)');
  cp(c,21,31,21,11,'#aab3bf',4.6);el(c,21,31,4.2,4.2,'#6e7886');Ci(c,21,31,1.5,'#222');
  cp(c,21,10,32,10,'#a8693a',6.2);Ln(c,22,8.4,31,8.4,'rgba(255,255,255,.3)',1.2);el(c,34,10,4.2,4.2,'#d9463a');Ci(c,33,8.8,1.3,'rgba(255,255,255,.7)');
  c.strokeStyle='rgba(255,230,120,.9)';c.lineWidth=1.6;c.beginPath();c.arc(21,31,9,Math.PI*1.15,Math.PI*1.75);c.stroke();pg(c,[[28,24.5],[31,26],[27.5,28.5]],'#ffe68a',.8);};
I.dollar=function(c){el(c,23,22,12,12,'#b8821a');el(c,19,19,12,12,'#f2c230');c.beginPath();c.arc(19,19,12,0,7);c.strokeStyle='#a8761a';c.lineWidth=1.3;c.stroke();c.beginPath();c.arc(19,19,9.2,0,7);c.strokeStyle='rgba(150,100,10,.7)';c.lineWidth=1;c.stroke();
  c.fillStyle='#8a5a0c';c.font='bold 17px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('$',19,20);c.textBaseline='alphabetic';
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.8;c.lineCap='round';c.beginPath();c.arc(19,19,10.3,Math.PI*1.1,Math.PI*1.45);c.stroke();};
I.bone=function(c){c.save();c.translate(20,20);c.rotate(-.6);rr(c,-12,-3,24,6,2.5,'#f1ead6');[[-12,-4],[-12,4],[12,-4],[12,4]].forEach(p=>el(c,p[0],p[1],4.3,4.3,'#f1ead6'));
  Rc(c,-9,-1.5,16,1.4,'rgba(255,255,255,.7)');Rc(c,-9,1.6,16,1.2,'rgba(150,130,90,.35)');c.restore();};
I.meat=function(c){c.save();c.translate(20,20);c.rotate(-.5);rr(c,8,-2.6,13,5.2,2.4,'#f1ead6');el(c,20,-3.6,3.4,3.4,'#f1ead6');el(c,20,3.6,3.4,3.4,'#f1ead6');
  c.beginPath();c.moveTo(-14,2);c.quadraticCurveTo(-15,-12,-2,-11);c.quadraticCurveTo(10,-10,9,0);c.quadraticCurveTo(9,11,-3,11);c.quadraticCurveTo(-13,11,-14,2);ol(c,Gr(c,-14,-11,8,11,'#e0645a','#9a2e2a'));
  c.strokeStyle='rgba(255,225,215,.75)';c.lineWidth=1.8;c.lineCap='round';c.beginPath();c.moveTo(-9,-3);c.quadraticCurveTo(-3,-6,3,-3);c.moveTo(-8,3);c.quadraticCurveTo(-2,0,4,4);c.stroke();Ci(c,-7,-6.5,1.5,'rgba(255,255,255,.5)');c.restore();};
I.sword=function(c){c.save();c.translate(20,20);c.rotate(-Math.PI/4);
  pg(c,[[-2.6,10],[-2.6,-14],[0,-18.5],[2.6,-14],[2.6,10]],Gr(c,-3,0,3,0,'#f4f7fb','#98a3b3'));Ln(c,0,9,0,-14,'rgba(90,100,120,.55)',1);
  rr(c,-8,10,16,3.4,1.5,'#e6bf45');rr(c,-1.8,13.2,3.6,8,1.5,'#7a4a24');Ln(c,-1,14,-1,20,'rgba(255,255,255,.25)',.8);el(c,0,22.4,2.8,2.8,'#e6bf45');c.restore();};
I.club=function(c){c.save();c.translate(20,20);c.rotate(.75);
  c.beginPath();c.moveTo(-2.4,17);c.lineTo(2.4,17);c.lineTo(3.4,2);c.quadraticCurveTo(9.5,-4,7,-13);c.quadraticCurveTo(0,-19,-7,-13);c.quadraticCurveTo(-9.5,-4,-3.4,2);c.closePath();ol(c,Gr(c,-8,0,8,0,'#b27a44','#6e4423'));
  Ln(c,-4,-12,-3,-2,'rgba(255,255,255,.22)',1.6);[[-6.5,-9],[6.5,-9],[0,-16.5],[-6,-3.5],[6,-3.5]].forEach(p=>{pg(c,[[p[0]-1.7,p[1]+1.2],[p[0],p[1]-3.2],[p[0]+1.7,p[1]+1.2]],'#c9d0da',.9);});c.restore();};
I.fish=function(c){pg(c,[[28,20],[37,12],[35,20],[37,28]],'#e08a3a');c.beginPath();c.moveTo(3,20);c.quadraticCurveTo(14,7,28,20);c.quadraticCurveTo(14,33,3,20);ol(c,Gr(c,0,9,0,32,'#9fd0f0','#3f7fb8'));
  c.save();c.clip();c.fillStyle='rgba(255,255,255,.55)';c.fillRect(0,19,40,5);c.restore();
  pg(c,[[13,11],[19,7],[22,13]],'#e08a3a');pg(c,[[14,28],[18,32],[21,27]],'#e08a3a');
  c.strokeStyle='rgba(30,70,120,.5)';c.lineWidth=1;c.beginPath();c.moveTo(18,13);c.quadraticCurveTo(21,20,18,27);c.moveTo(22,15);c.quadraticCurveTo(25,20,22,25);c.stroke();Ci(c,9,18,2.6,'#fff');Ci(c,8.6,18,1.4,'#111');};
I.vial=function(c){rr(c,16,3,8,6,1.5,'#a8693a');c.beginPath();c.moveTo(16.5,9);c.lineTo(16.5,15);c.lineTo(9,31);c.quadraticCurveTo(8,35,13,35);c.lineTo(27,35);c.quadraticCurveTo(32,35,31,31);c.lineTo(23.5,15);c.lineTo(23.5,9);c.closePath();ol(c,'rgba(210,235,245,.75)');
  c.save();c.clip();c.fillStyle=Gr(c,0,20,0,36,'#8dff6a','#2fb34a');c.fillRect(0,22,40,16);Rc(c,0,22,40,1.6,'rgba(255,255,255,.55)');c.restore();
  Ci(c,16,29,1.6,'rgba(255,255,255,.8)');Ci(c,22,26.5,1.1,'rgba(255,255,255,.8)');Ln(c,18.2,11,18.2,15,'rgba(255,255,255,.6)',1.2);
  c.fillStyle='rgba(140,255,120,.25)';c.beginPath();c.arc(20,28,12,0,7);c.fill();};
I.toolkit=function(c){c.strokeStyle=O;c.lineWidth=4.6;c.lineCap='round';c.beginPath();c.moveTo(13,14);c.lineTo(13,9);c.lineTo(27,9);c.lineTo(27,14);c.stroke();c.strokeStyle='#9aa3ad';c.lineWidth=2.4;c.stroke();
  Ln(c,26,10,31,3,O,4);Ln(c,26,10,31,3,'#e0443a',2);cp(c,11,12,8,5,'#9aa3ad',2.4);
  rr(c,4,14,32,21,3,Gr(c,0,14,0,35,'#d9463a','#8f2a22'));Rc(c,5,23,30,2.4,'#5a1612');Rc(c,5,15,30,2.2,'rgba(255,255,255,.28)');rr(c,16,21,8,6,1.5,'#d9dde4');Ci(c,20,24,1,'#555');Ci(c,8,18,1.2,'#d9dde4');Ci(c,32,18,1.2,'#d9dde4');};
I.cable=function(c){c.strokeStyle=O;c.lineWidth=5.4;c.lineCap='round';const p=()=>{c.beginPath();c.moveTo(9,12);c.bezierCurveTo(30,4,34,18,20,21);c.bezierCurveTo(6,24,8,34,31,29);};p();c.stroke();c.strokeStyle='#e8892a';c.lineWidth=3.2;p();c.stroke();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;p();c.stroke();
  rr(c,3,8,9,8,2,'#4a4f5a');Rc(c,0,10,4,1.6,'#d9c58a');Rc(c,0,13,4,1.6,'#d9c58a');rr(c,29,25,9,8,2,'#4a4f5a');Rc(c,37,27,3,1.6,'#d9c58a');Rc(c,37,30,3,1.6,'#d9c58a');};
I.battery=function(c){rr(c,15,4,10,5,1.5,'#d9dde4');rr(c,10,8,20,28,3.5,Gr(c,10,0,30,0,'#4fd37a','#1f8a46'));Rc(c,10,14,20,6,'#2a2a34');Rc(c,10,14,20,1,'rgba(255,255,255,.3)');
  pg(c,[[21.5,19],[16,26.5],[19.8,26.5],[18.5,33],[24,25],[20.2,25]],'#ffe45a',1);Rc(c,13,10,2.2,22,'rgba(255,255,255,.25)');};
I.crystal=function(c){El(c,20,35,12,3,'rgba(0,0,0,.25)');const m=[[8,33],[11,18],[16,31]];
  pg(c,[[7,34],[6,21],[10,13],[14,22],[14,34]],'#7a5ad8');pg(c,[[26,34],[27,23],[32,17],[34,26],[33,34]],'#6a4ac8');
  pg(c,[[13,35],[11,15],[20,3],[29,15],[27,35]],Gr(c,11,0,29,0,'#c9b3ff','#7048d0'));pg(c,[[20,3],[29,15],[20,19],[11,15]],'rgba(255,255,255,.5)',.8);Ln(c,20,19,17,35,'rgba(255,255,255,.4)',1.2);Ln(c,20,19,27,35,'rgba(40,10,120,.35)',1);
  Ci(c,16,12,1.4,'#fff');sym(c,2,31,9,3,'#fff');};
I.hourglass=function(c){rr(c,7,3,26,4.5,2,'#8a5a2b');rr(c,7,32.5,26,4.5,2,'#8a5a2b');Ln(c,9,7,9,33,'#6e4423',2.4);Ln(c,31,7,31,33,'#6e4423',2.4);
  c.beginPath();c.moveTo(12,7.5);c.lineTo(28,7.5);c.quadraticCurveTo(28,17,21.5,20);c.quadraticCurveTo(28,23,28,32.5);c.lineTo(12,32.5);c.quadraticCurveTo(12,23,18.5,20);c.quadraticCurveTo(12,17,12,7.5);ol(c,'rgba(210,235,245,.6)');
  c.save();c.clip();c.fillStyle='#f0c860';c.fillRect(0,13,40,5);c.beginPath();c.moveTo(11,33);c.quadraticCurveTo(20,22,29,33);c.fill();c.restore();Ln(c,20,18,20,26,'#f0c860',1);Ln(c,14,10,14,17,'rgba(255,255,255,.6)',1.3);};
I.lockpick=function(c){c.save();c.translate(20,20);c.rotate(-.7);cp(c,-14,0,13,0,'#aeb7c4',2.2);c.strokeStyle='#aeb7c4';c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(13,0);c.quadraticCurveTo(17,0,17,-4);c.stroke();rr(c,-18,-2.6,8,5.2,2.5,'#7a4a24');c.restore();
  c.save();c.translate(20,21);c.rotate(.55);cp(c,-12,0,12,0,'#9aa3ad',2.2);cp(c,12,0,12,-5,'#9aa3ad',2.2);rr(c,-16,-2.6,8,5.2,2.5,'#2a2a34');c.restore();Ci(c,20,20,2,'#e6bf45');};

/* ===== PORTAL – zakończenie poziomu (wszystkie warianty a:'portal'/'boat'/'door'/inne) ===== */
Art.goal=function(c,w,h,t,o){o=o||{};
  const on=(o.ok===undefined||o.ok===null)?true:!!o.ok;
  const tall=h>46,pw=tall?Math.min(w*.84,h*.8):Math.min(w*.9,44),ph=tall?h*1.02:62,cx=w/2,bot=tall?h-1:h-2,top=bot-ph;
  const ca=o.col||'#a78bfa',cb=o.col?shade(o.col,.4):'#5eead4',cd=o.col?shade(o.col,-.55):'#1c1040';
  const tk=pw*.17,x0=cx-pw/2,x1=cx+pw/2,ix0=x0+tk,ix1=x1-tk,iw=ix1-ix0,ar=pw/2,iar=iw/2,itop=top+tk,ibot=bot-4;
  const pO=nb=>{if(!nb)c.beginPath();c.moveTo(x0,bot);c.lineTo(x0,top+ar);c.ellipse(cx,top+ar,ar,ar,0,Math.PI,0);c.lineTo(x1,bot);c.closePath();};
  const pI=nb=>{if(!nb)c.beginPath();c.moveTo(ix0,ibot);c.lineTo(ix0,itop+iar);c.ellipse(cx,itop+iar,iar,iar,0,Math.PI,0);c.lineTo(ix1,ibot);c.closePath();};
  const pulse=.5+.5*Math.sin(t*3);
  /* poświata na podłodze */
  if(on){const g=c.createRadialGradient(cx,bot,2,cx,bot,pw*.8);g.addColorStop(0,'rgba(190,170,255,'+(.5+.15*pulse)+')');g.addColorStop(1,'rgba(120,100,255,0)');c.save();c.translate(0,bot);c.scale(1,.3);c.translate(0,-bot);c.fillStyle=g;c.fillRect(cx-pw,bot-pw,pw*2,pw*2);c.restore();}
  else{c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(cx,bot,pw*.6,pw*.13,0,0,7);c.fill();}
  /* wnętrze */
  c.save();pI();c.clip();
  const ccy=itop+iar+ (ibot-itop-iar)*.15;
  let g=c.createRadialGradient(cx,ccy,1,cx,ccy,ph*.7);
  if(on){g.addColorStop(0,'#fff');g.addColorStop(.18,cb);g.addColorStop(.55,ca);g.addColorStop(1,cd);}else{g.addColorStop(0,'#2a2840');g.addColorStop(1,'#0c0a16');}
  c.fillStyle=g;c.fillRect(x0,top,pw,ph);
  const arms=on?5:3,al=on?1:.22;
  for(let k=0;k<arms;k++){[[5,.16],[2.2,.5]].forEach((q,qi)=>{c.beginPath();for(let r=1;r<=ph*.7;r+=2){const a=t*(on?2.4:.5)+k*Math.PI*2/arms+r*.085;const px=cx+Math.cos(a)*r*(iw/ph)*.95,py=ccy+Math.sin(a)*r*.62;r===1?c.moveTo(px,py):c.lineTo(px,py);}
    c.strokeStyle=(k%2?cb:'#fff');c.globalAlpha=(qi?.85:.3)*al;c.lineWidth=q[0]*(on?1:.7);c.lineCap='round';c.stroke();});}
  c.globalAlpha=1;
  if(on){const gc=c.createRadialGradient(cx,ccy,0,cx,ccy,iar*.9);gc.addColorStop(0,'rgba(255,255,255,'+(.8+.2*pulse)+')');gc.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gc;c.fillRect(x0,top,pw,ph);
    for(let i=0;i<12;i++){const u=(t*.35+i*.618)%1,sx=cx+Math.sin(i*7.3+t)*iw*.38,sy=ibot-u*(ibot-itop);c.fillStyle='rgba(255,255,255,'+(.9*(1-u))+')';c.fillRect(sx-.8,sy-.8,1.6+(i%3)*.4,1.6+(i%3)*.4);}}
  else{for(let i=0;i<5;i++){c.fillStyle='rgba(150,150,200,.35)';c.fillRect(ix0+((i*37)%iw),itop+((i*53)%(ibot-itop)),1.2,1.2);}}
  /* wewnętrzny cień krawędzi */
  pI();c.lineWidth=5;c.strokeStyle='rgba(0,0,0,.4)';c.stroke();
  c.restore();
  /* łuk z kamienia */
  c.save();pO();pI(1);const stone=Gr(c,x0,top,x1,bot,'#a3a3b0','#585866');c.fillStyle=stone;c.fill('evenodd');c.restore();
  c.save();pO();pI(1);c.clip('evenodd');
  c.strokeStyle='rgba(30,28,44,.65)';c.lineWidth=1.1;const N=9;
  for(let i=1;i<N;i++){const a=Math.PI+i*Math.PI/N;c.beginPath();c.moveTo(cx+Math.cos(a)*iar,itop+iar+Math.sin(a)*iar);c.lineTo(cx+Math.cos(a)*ar,top+ar+Math.sin(a)*ar);c.stroke();}
  for(let y=top+ar+6;y<bot;y+=9){Ln(c,x0,y,ix0,y,'rgba(30,28,44,.65)',1.1);Ln(c,ix1,y,x1,y,'rgba(30,28,44,.65)',1.1);}
  c.fillStyle='rgba(255,255,255,.2)';c.fillRect(x0+1,top+ar,2,bot-top-ar);
  c.fillStyle='rgba(60,110,50,.5)';[[x0+2,bot-14,4],[x1-5,bot-24,3.4],[cx-6,top+2,3]].forEach(m=>{c.beginPath();c.ellipse(m[0],m[1],m[2],m[2]*.7,0,0,7);c.fill();});
  c.restore();
  pO();c.strokeStyle='#1d1526';c.lineWidth=1.8;c.lineJoin='round';c.stroke();pI();c.lineWidth=1.4;c.stroke();
  /* zwornik */
  c.beginPath();c.moveTo(cx-5,top-1.2);c.lineTo(cx+5,top-1.2);c.lineTo(cx+3.6,itop+1);c.lineTo(cx-3.6,itop+1);c.closePath();ol(c,Gr(c,0,top,0,itop,'#c6c6d2','#8a8a9a'),1.3);
  /* runy */
  const rc=on?'rgba(160,255,240,'+(.65+.3*pulse)+')':'rgba(30,28,44,.7)';
  c.strokeStyle=rc;c.lineWidth=1.3;c.lineCap='round';
  const rune=(x,y,k)=>{c.beginPath();if(k===0){c.moveTo(x-2,y-3);c.lineTo(x+2,y);c.lineTo(x-2,y+3);}else if(k===1){c.moveTo(x,y-3);c.lineTo(x,y+3);c.moveTo(x-2,y-1);c.lineTo(x+2,y-1);}else{c.moveTo(x-2,y+2);c.lineTo(x,y-3);c.lineTo(x+2,y+2);}c.stroke();};
  rune(cx,top+tk*.55+.5,1);for(let i=0;i<3;i++){const y=bot-12-i*11;if(y>top+ar){rune(x0+tk/2,y,i%3);rune(x1-tk/2,y,(i+1)%3);}}
  if(on){c.shadowColor=ca;c.shadowBlur=0;}
  /* cokół */
  rr(c,x0-3,bot-4.4,pw*.28,5.6,1.8,Gr(c,0,bot-5,0,bot+1,'#b4b4c0','#6a6a78'));rr(c,x1-pw*.28+3,bot-4.4,pw*.28,5.6,1.8,Gr(c,0,bot-5,0,bot+1,'#b4b4c0','#6a6a78'));
};
})();
