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
