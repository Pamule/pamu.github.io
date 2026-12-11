"use strict";
/* ===== Postacie, portrety i scenki interakcji ===== */
const NPCL={
  rybak:{skin:'#e8bd95',robe:'#2c6e8f',hat:'cap',hc:'#f5d742',beard:'#eeeeee'},
  mag:{skin:'#e8c4a0',robe:'#5b3a9a',hat:'wizard',hc:'#4b2d82',beard:'#dddddd',acc:'star'},
  nomada:{skin:'#c9915f',robe:'#d4a24a',hat:'turban',hc:'#f1e6c8',beard:'#3a2a1a'},
  straznik:{skin:'#e8c4a0',robe:'#6b7488',hat:'helmet',hc:'#a9b0bf'},
  traper:{skin:'#e0b090',robe:'#8a4a2a',hat:'fur',hc:'#e8e0d0',beard:'#6b4a2a'},
  duch:{skin:'#cfe8f0',robe:'#9fc8d8',hat:'none',hc:'#cfe8f0',ghost:1,hair:'#b8d8e4'},
  naukowiec:{skin:'#e8c4a0',robe:'#eef2f6',hat:'none',hc:'#444',acc:'glasses',hair:'#c9c9c9'},
  gornik:{skin:'#d9a880',robe:'#c9822a',hat:'hardhat',hc:'#f2c230',beard:'#4a3a2a'},
  mnich:{skin:'#e8c4a0',robe:'#a85a2a',hat:'hood',hc:'#a85a2a'},
  zegarmistrz:{skin:'#e8c4a0',robe:'#55402a',hat:'none',hc:'#444',acc:'monocle',hair:'#cccccc',beard:'#dddddd'},
  handlarz:{skin:'#e0b090',robe:'#2f7a4a',hat:'cap',hc:'#c0392b',beard:'#6b4a2a'},
  kapitan:{skin:'#d9a880',robe:'#2a3a6a',hat:'captain',hc:'#2a3a6a',beard:'#6b4a2a'},
  kapłanka:{skin:'#e8c4a0',robe:'#e8e4f4',hat:'hood',hc:'#b8a8e8',acc:'star'}
};
const Portrait=(function(){
  const OLc='#1d1526';
  function ol(c,f,lw){c.fillStyle=f;c.fill();c.strokeStyle=OLc;c.lineWidth=lw||2.6;c.lineJoin='round';c.stroke();}
  function hgr(c,x0,x1,col,a,b){return Gr(c,x0,0,x1,0,shade(col,a==null?.2:a),shade(col,b==null?-.26:b));}
  function vgr(c,y0,y1,col,a,b){return Gr(c,0,y0,0,y1,shade(col,a==null?.2:a),shade(col,b==null?-.26:b));}
  function rro(c,x,y,w,h,r,f,lw){rrect(c,x,y,w,h,r);ol(c,f,lw);}
  function elo(c,x,y,rx,ry,f,lw){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);ol(c,f,lw);}
  function head(c,sk,mood,hair,noHair,blink){
    elo(c,29,34,4.5,6,shade(sk,-.1),2.2);elo(c,71,34,4.5,6,shade(sk,-.12),2.2);
    c.beginPath();c.ellipse(50,34,21,22,0,0,7);ol(c,Gr(c,28,12,72,56,shade(sk,.14),shade(sk,-.14)),2.8);
    if(hair&&!noHair){c.beginPath();c.moveTo(28,36);c.quadraticCurveTo(24,6,50,5);c.quadraticCurveTo(76,6,72,36);c.lineTo(68,24);c.lineTo(60,16);c.lineTo(52,23);c.lineTo(44,15);c.lineTo(36,23);c.lineTo(31,24);c.closePath();ol(c,hgr(c,26,74,hair,.2,-.25),2.6);}
    const ey=mood==='up'?-2:0,bl=blink;
    [42,58].forEach(x=>{if(bl){Ln(c,x-3.4,37,x+3.4,37,OLc,2);}else{elo(c,x,37+ey,3.6,4.4,'#1d1526',0);Ci(c,x-1.1,35.4+ey,1.4,'#fff');Ci(c,x+1,38.6+ey,.7,'rgba(255,255,255,.6)');}});
    Ln(c,37,29,46,28,'rgba(50,25,10,.75)',2.2);Ln(c,54,28,63,29,'rgba(50,25,10,.75)',2.2);
    El(c,50,43,2.2,1.6,'rgba(150,80,50,.4)');El(c,35,45,5,3,'rgba(240,110,110,.3)');El(c,65,45,5,3,'rgba(240,110,110,.3)');
    c.strokeStyle='#7a2a1a';c.lineWidth=2;c.lineCap='round';c.beginPath();
    if(mood==='open'){c.fillStyle='#6a1e12';c.beginPath();c.ellipse(50,50,5.2,3.4+Math.sin(Date.now()/90)*1.4,0,0,7);c.fill();c.strokeStyle=OLc;c.lineWidth=1.4;c.stroke();El(c,50,51.5,3,1.5,'#e27070');}
    else if(mood==='o'){c.fillStyle='#6a1e12';c.beginPath();c.ellipse(50,49,3,3.2,0,0,7);c.fill();}
    else{c.arc(50,46,6,.25,Math.PI-.25);c.stroke();}}
  function arm(c,sx,sy,hx,hy,col,sk){Ln(c,sx,sy,hx,hy,OLc,17);Ln(c,sx,sy,hx,hy,col,13.5);Ln(c,sx-2,sy,hx-2,hy,'rgba(255,255,255,.16)',4.5);Ln(c,hx+(sx-hx)*.12,hy+(sy-hy)*.12,hx+(sx-hx)*.12-0,hy+(sy-hy)*.12,shade(col,-.3),0);elo(c,hx,hy,7,7,sk,2.2);}
  const POSES={
    idle:t=>({l:[22,98],r:[78,98]}),
    talk:t=>({l:[22,98],r:[94,62+Math.sin(t*5)*5]}),
    open:t=>({l:[84,80],r:[95,84]}),
    read:t=>({l:[76,74],r:[90,66]}),
    dig:t=>({l:[72,70],r:[86,90+Math.sin(t*6)*6]}),
    think:t=>({l:[22,98],r:[58,56],eyes:'up'}),
    lever:t=>({l:[22,98],r:[96,64+Math.sin(t*3)*7]}),
    cheer:t=>({l:[16,22+Math.sin(t*6)*5],r:[84,22+Math.cos(t*6)*5],mood:'open'}),
    pick:t=>({l:[22,98],r:[90,104]}),
    lock:t=>({l:[80,84],r:[94,70+Math.sin(t*8)*2]}),
    door:t=>({l:[22,98],r:[96,72]})
  };
  function lookOf(){const D=(window.Sprite&&Sprite.DEFAULT_LOOK)||{hat:'#c0392b',top:'#3a7ab8',pants:'#2a2a3a',shoes:'#3b2a1a'},L=(typeof G!=='undefined'&&G&&G.look)||{};return{hat:L.hat||D.hat,top:L.top||D.top,pants:L.pants||D.pants,shoes:L.shoes||D.shoes};}
  function hero(c,x,y,s,pose,t,face,talking){const P=(POSES[pose]||POSES.idle)(t),br=Math.sin(t*2)*1.2,K=lookOf(),blink=(t*.9%4)>3.78;
    c.save();c.translate(x+(face<0?100*s:0),y);c.scale(s*(face<0?-1:1),s);
    Ci(c,50,131,30,'rgba(0,0,0,0)');El(c,50,130,32,5,'rgba(0,0,0,.25)');
    rro(c,33,94,16,30,6,hgr(c,33,49,K.pants,.15,-.3));rro(c,51,94,16,30,6,hgr(c,51,67,K.pants,.15,-.3));
    rro(c,29,118,22,11,5,vgr(c,118,129,K.shoes,.25,-.2));rro(c,49,118,22,11,5,vgr(c,118,129,K.shoes,.25,-.2));Rc(c,33,121,8,2,'rgba(255,255,255,.22)');Rc(c,53,121,8,2,'rgba(255,255,255,.22)');
    arm(c,28,60+br,P.l[0],P.l[1],shade(K.top,-.12),'#f0c9a0');
    rro(c,22,46+br,56,54,16,hgr(c,22,78,K.top,.2,-.28));Rc(c,26,52+br,5,36,'rgba(255,255,255,.14)');Rc(c,66,56+br,4,38,'rgba(0,0,0,.12)');
    rro(c,34,74+br,32,20,8,shade(K.top,-.1),2.2);Ln(c,50,76+br,50,92+br,'rgba(0,0,0,.2)',1.5);
    Ln(c,43,50+br,41,70+br,'#f2efe6',2.4);Ln(c,57,50+br,59,70+br,'#f2efe6',2.4);Ci(c,41,71+br,2.4,'#f2efe6');Ci(c,59,71+br,2.4,'#f2efe6');
    rro(c,22,94+br,56,9,3,'#8a5a2b',2.2);rro(c,44,93+br,12,11,2,'#e6bf45',2);Rc(c,47,96+br,6,5,'#8a5a2b');
    elo(c,50,46+br,21,8,shade(K.top,.06),2.4);
    arm(c,72,60+br,P.r[0],P.r[1],K.top,'#f0c9a0');
    c.save();c.translate(0,br);head(c,'#f0c9a0',P.mood||(talking?'open':(P.eyes||'smile')),'#6b4226',false,blink);
    c.beginPath();c.moveTo(27,20);c.quadraticCurveTo(26,-4,50,-4);c.quadraticCurveTo(74,-4,73,20);c.quadraticCurveTo(50,14,27,20);ol(c,hgr(c,26,74,K.hat,.28,-.25),2.8);
    c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=2.4;c.beginPath();c.moveTo(34,12);c.quadraticCurveTo(36,2,46,0);c.stroke();
    c.strokeStyle=shade(K.hat,-.3);c.lineWidth=1.6;c.beginPath();c.moveTo(50,-3);c.quadraticCurveTo(52,8,50,18);c.stroke();
    c.beginPath();c.moveTo(22,21);c.quadraticCurveTo(50,36,78,21);c.quadraticCurveTo(50,13,22,21);ol(c,shade(K.hat,-.32),2.6);
    Ci(c,50,-3,3.4,shade(K.hat,.25));Ci(c,50,9,4.6,'#1d1526');Ci(c,50,9,3.6,'#f2c230');c.restore();
    c.restore();return P;}
  function npc(c,x,y,s,look,t,face,talking){const L=NPCL[look]||NPCL.rybak,br=Math.sin(t*2)*1.2,blink=(t*.9%4)>3.78;
    c.save();c.translate(x+(face<0?100*s:0),y);c.scale(s*(face<0?-1:1),s);if(L.ghost){c.globalAlpha=.8+.08*Math.sin(t*3);c.shadowColor='rgba(170,235,255,.9)';c.shadowBlur=12;}
    else El(c,50,128,38,5,'rgba(0,0,0,.25)');
    const rob=L.robe;
    c.beginPath();c.moveTo(30,52);c.quadraticCurveTo(50,44,70,52);c.lineTo(88,124);
    if(L.ghost){for(let i=0;i<5;i++)c.lineTo(88-i*18-9,124+(i%2?-9:6)+Math.sin(t*3+i)*2);c.lineTo(12,124);}else{c.quadraticCurveTo(50,132,12,124);}
    c.closePath();ol(c,hgr(c,12,88,rob,.22,-.3),2.8);
    Rc(c,48,56+br,3,60,'rgba(0,0,0,.14)');c.strokeStyle='rgba(0,0,0,.14)';c.lineWidth=2;c.beginPath();c.moveTo(34,70);c.lineTo(26,120);c.moveTo(66,70);c.lineTo(74,120);c.stroke();
    if(L.ghost===undefined){rro(c,24,92,52,7,3,shade(rob,-.35),2);Rc(c,46,92,8,7,'#e6bf45');}
    const wv=talking?62+Math.sin(t*6)*8:94;
    arm(c,28,60,18,96,shade(rob,-.08),L.skin);arm(c,72,60,88,wv,shade(rob,-.08),L.skin);
    c.save();c.translate(0,br);
    if(L.hat==='hood'){c.beginPath();c.arc(50,32,29,0,7);ol(c,hgr(c,20,80,L.hc,.2,-.3),3);}
    head(c,L.skin,talking?'open':'smile',L.hair&&L.hat!=='hood'?L.hair:(L.hat==='none'||L.hat==='cap'||L.hat==='captain'||L.hat==='hardhat'||L.hat==='helmet'?'#5a3a20':null),L.hat==='fur'||L.hat==='turban'||L.hat==='wizard',blink);
    if(L.hat==='hood'){c.strokeStyle=shade(L.hc,-.4);c.lineWidth=5;c.beginPath();c.ellipse(50,34,23,25,0,Math.PI*1.05,Math.PI*1.95);c.stroke();}
    if(L.beard){c.beginPath();c.moveTo(30,38);c.quadraticCurveTo(30,68,50,70);c.quadraticCurveTo(70,68,70,38);c.quadraticCurveTo(62,50,50,49);c.quadraticCurveTo(38,50,30,38);ol(c,vgr(c,40,70,L.beard,.15,-.3),2.4);
      c.beginPath();c.ellipse(50,45.5,7,2.6,0,0,7);ol(c,shade(L.beard,-.08),1.6);El(c,50,52.5,3,2+(talking?Math.abs(Math.sin(t*10))*2:0),'#5a1c10');}
    const h=L.hat;
    if(h==='cap'||h==='captain'){c.beginPath();c.moveTo(27,20);c.quadraticCurveTo(26,-4,50,-4);c.quadraticCurveTo(74,-4,73,20);c.quadraticCurveTo(50,14,27,20);ol(c,hgr(c,26,74,L.hc,.28,-.25),2.8);
      c.beginPath();c.moveTo(22,21);c.quadraticCurveTo(50,36,78,21);c.quadraticCurveTo(50,13,22,21);ol(c,h==='captain'?'#17141c':shade(L.hc,-.3),2.6);if(h==='captain'){rro(c,26,12,48,7,2,'#e8e4d4',2);Ci(c,50,14,4.6,'#f2c230');}else Ci(c,50,9,4,'#f2c230');}
    else if(h==='wizard'){elo(c,50,14,40,10,hgr(c,10,90,L.hc,.05,-.35),2.8);c.beginPath();c.moveTo(30,12);c.quadraticCurveTo(38,-14,50,-30);c.quadraticCurveTo(62,-42,76,-36);c.quadraticCurveTo(64,-24,70,12);c.quadraticCurveTo(50,22,30,12);ol(c,hgr(c,30,70,L.hc,.25,-.25),2.8);
      c.beginPath();c.moveTo(30,12);c.quadraticCurveTo(50,22,70,12);c.lineTo(69,4);c.quadraticCurveTo(50,14,31,4);ol(c,'#d9a62e',2);sym(c,2,50,-6,8,'#f6e27a');}
    else if(h==='turban'){elo(c,50,12,27,16,hgr(c,23,77,L.hc,.25,-.15),2.8);c.strokeStyle=shade(L.hc,-.3);c.lineWidth=2;[-7,0,7].forEach(o=>{c.beginPath();c.ellipse(50,14+o,25,12-Math.abs(o)*.4,0,Math.PI*.12,Math.PI*.88);c.stroke();});
      rro(c,25,17,50,8,4,shade(L.hc,-.1),2.4);Ci(c,50,21,5.4,'#1d1526');Ci(c,50,21,4.2,'#c0392b');Ci(c,48.6,19.6,1.3,'#ffd0d0');}
    else if(h==='helmet'){c.beginPath();c.ellipse(50,22,25,24,0,Math.PI,0);c.closePath();ol(c,hgr(c,25,75,L.hc,.35,-.3),2.8);rro(c,24,20,52,8,3,shade(L.hc,-.3),2.4);rro(c,46,22,8,26,3,shade(L.hc,-.05),2.2);
      c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=3;c.beginPath();c.arc(50,22,17,Math.PI*1.1,Math.PI*1.45);c.stroke();elo(c,50,-5,4.5,7,'#c0392b',2);}
    else if(h==='fur'){const P=[[32,8,11],[68,8,11],[50,2,13],[27,22,10],[73,22,10],[40,6,10],[60,6,10],[22,34,8],[78,34,8]];
      [1,0].forEach(o=>P.forEach((p,i)=>Ci(c,p[0],p[1],p[2]+(o?1.5:0),o?OLc:(i%2?shade(L.hc,-.07):L.hc))));rro(c,28,10,44,10,5,L.hc,0);}
    else if(h==='hardhat'){c.beginPath();c.ellipse(50,24,25,24,0,Math.PI,0);c.closePath();ol(c,hgr(c,25,75,L.hc,.3,-.2),2.8);rro(c,44,0,12,24,4,shade(L.hc,-.12),2.2);elo(c,50,25,30,6,shade(L.hc,-.25),2.6);Ci(c,50,12,6.4,'rgba(255,250,170,.45)');Ci(c,50,12,4.4,'#fff6b0');}
    else if(h==='none'&&L.hair&&!L.ghost){}
    if(L.acc==='glasses'){c.strokeStyle='#22222e';c.lineWidth=2.4;c.beginPath();c.arc(42,37,7,0,7);c.stroke();c.beginPath();c.arc(58,37,7,0,7);c.stroke();Ln(c,49,37,51,37,'#22222e',2);c.fillStyle='rgba(180,230,255,.2)';c.beginPath();c.arc(42,37,7,0,7);c.arc(58,37,7,0,7);c.fill();}
    if(L.acc==='monocle'){c.strokeStyle='#d4a62e';c.lineWidth=2.6;c.beginPath();c.arc(58,37,7.6,0,7);c.stroke();Ln(c,62,43,66,60,'#d4a62e',1.2);}
    if(L.acc==='star')sym(c,2,50,62,9,'#f2c94c');
    c.restore();c.restore();}
  function heroMapOld(c,dir,ph,mv){const bob=mv?Math.sin(ph*6.28)*1.6:0,lk=mv?Math.sin(ph*6.28)*3.5:0;
    Sh(c,20,37,11);Rr(c,12,29,6,7+lk,2,'#2a2a3a');Rr(c,22,29,6,7-lk,2,'#2a2a3a');Rr(c,11,34+lk,8,3,1.5,'#3b2a1a');Rr(c,21,34-lk,8,3,1.5,'#3b2a1a');
    c.fillStyle=Gr(c,0,17,0,32,'#4a94d6','#2c62a0');rrect(c,10,16+bob,20,16,5);c.fill();
    const sw=mv?lk*.6:0;Ln(c,10,20+bob,8,27+sw,'#3a7ab8',4);Ln(c,30,20+bob,32,27-sw,'#3a7ab8',4);Ci(c,8,27.5+sw,2.2,'#f0c9a0');Ci(c,32,27.5-sw,2.2,'#f0c9a0');
    Rr(c,11,15+bob,18,5,2.5,'#8a5a2b');
    Ci(c,20,10.5+bob,8.5,dir==='up'?'#6b4a2a':'#f0c9a0');
    if(dir==='down'){Ci(c,16.5,11+bob,1.4,'#222');Ci(c,23.5,11+bob,1.4,'#222');El(c,20,14.5+bob,2,1,'rgba(160,60,40,.6)');}
    else if(dir==='left'){Ci(c,15.5,11+bob,1.4,'#222');El(c,12.5,12.5+bob,1.5,1.2,'#e0a880');}
    else if(dir==='right'){Ci(c,24.5,11+bob,1.4,'#222');El(c,27.5,12.5+bob,1.5,1.2,'#e0a880');}
    c.fillStyle='#c0392b';c.beginPath();c.arc(20,9+bob,9,Math.PI,0);c.fill();
    if(dir==='down')Poly(c,[[11,9+bob],[29,9+bob],[32,12+bob],[8,12+bob]],'#a02e22');
    else if(dir==='left')Poly(c,[[11,9+bob],[20,9+bob],[20,12+bob],[5,12+bob]],'#a02e22');
    else if(dir==='right')Poly(c,[[20,9+bob],[29,9+bob],[35,12+bob],[20,12+bob]],'#a02e22');
    Ci(c,20,5+bob,1.8,'#f2c230');}
  function npcMapOld(c,look,t){npc(c,5,1,.34,look,t||0,1,false);}
  function heroMap(c,dir,ph,mv){if(window.Sprite&&Sprite.hero)return Sprite.hero(c,dir,ph,mv,lookOf(),Date.now()/1000);return heroMapOld(c,dir,ph,mv);}
  function npcMap(c,look,t){if(window.Sprite&&Sprite.npc)return Sprite.npc(c,look,t==null?Date.now()/1000:t,'down');return npcMapOld(c,look,t);}
  return{hero,npc,heroMap,npcMap,heroMapOld,npcMapOld};
})();

/* ----- scenka w oknie dialogowym ----- */
const PROP={
  chest:(c,t,s)=>Art.chest(c,40,40,t,{open:s.open,glow:1}),
  paper:(c,t,s)=>{Art.I.scroll(c);},
  book:(c,t,s)=>Art.note(c,40,40,t,{a:'book'}),
  sign:(c,t,s)=>Art.note(c,40,40,t,{a:'sign'}),
  tablet:(c,t,s)=>Art.note(c,40,40,t,{a:'tablet'}),
  screen:(c,t,s)=>Art.note(c,40,40,t,{a:'screen'}),
  stone:(c,t,s)=>Art.cycle(c,40,40,t,{a:'stone',s:Math.floor(t*1.5)%6,n:6}),
  lever:(c,t,s)=>Art.cycle(c,40,40,t,{a:'lever',n:2,s:Math.sin(t*3)>0?1:0}),
  crystal:(c,t,s)=>Art.cycle(c,40,40,t,{a:'crystal',s:Math.floor(t*1.5)%5}),
  dial:(c,t,s)=>Art.cycle(c,40,40,t,{a:'dial',s:Math.floor(t*3)%10}),
  lock:(c,t,s)=>{Rr(c,8,18,24,18,3,'#c9a24b');c.strokeStyle='#c9a24b';c.lineWidth=4;c.beginPath();c.arc(20,18,8,Math.PI,s.open?Math.PI*1.7:0);c.stroke();Ci(c,20,27,2.5,'#222');Rc(c,19,27,2,6,'#222');},
  dig:(c,t,s)=>{Art.dig(c,40,40,t,{});Art.I.shovel(c);},
  door:(c,t,s)=>Art.door(c,40,40,t,{open:s.open,style:s.style||'wood'}),
  gate:(c,t,s)=>Art.gate(c,40,40,t,{style:'iron',lock:!s.open}),
  machine:(c,t,s)=>Art.station(c,40,40,t,{a:'machine'}),
  altar:(c,t,s)=>Art.station(c,40,40,t,{a:'altar'}),
  bench:(c,t,s)=>Art.station(c,40,40,t,{a:'bench'}),
  boat:(c,t,s)=>{c.save();c.scale(.55,.55);Art.goal(c,80,40,t,{a:'boat',sail:1,oar:1});c.restore();},
  portal:(c,t,s)=>{c.save();c.translate(3,-2);c.scale(.72,.72);Art.goal(c,48,56,t,{a:'portal'});c.restore();},
  item:(c,t,s)=>Art.icon(c,s.icon||'gem',0,0,40),
  none:()=>{}
};
const Scene={
  W:196,H:150,
  draw(c,x,y,sc,t,talking){const w=this.W,h=this.H;sc=sc||{};c.save();c.translate(x,y);
    c.beginPath();rrect(c,0,0,w,h,12);c.clip();
    const th=Tex.TH[sc.bg]||Tex.TH.wood,col=th.a;c.fillStyle=Gr(c,0,0,0,h,shade(col,-.45),shade(col,-.15));c.fillRect(0,0,w,h);
    c.fillStyle='rgba(0,0,0,.28)';c.fillRect(0,h-26,w,26);c.fillStyle='rgba(255,255,255,.07)';c.fillRect(0,h-26,w,2);
    const pose=sc.pose||(sc.npc?'talk':'idle');
    if(sc.npc){Portrait.hero(c,2,h-128,.9,pose,t,1,talking&&pose==='talk'&&false);Portrait.npc(c,w-92,h-130,.92,sc.npc,t,-1,talking);}
    else{Portrait.hero(c,6,h-130,.94,pose,t,1,talking);
      if(sc.prop&&PROP[sc.prop]){c.save();c.translate(w-98,h-104);c.scale(2.35,2.35);PROP[sc.prop](c,t,sc);c.restore();}}
    if(sc.cap){c.font='bold 12px "Segoe UI",Arial';const tw=c.measureText(sc.cap).width+16;c.fillStyle='rgba(10,12,20,.8)';rrect(c,6,6,tw,20,10);c.fill();c.fillStyle='#f2d98a';c.textAlign='left';c.fillText(sc.cap,14,20);}
    c.restore();c.strokeStyle='#c9a24b';c.lineWidth=2;rrect(c,x,y,w,h,12);c.stroke();}
};
