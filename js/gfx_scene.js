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
  function head(c,sk,mood){Ci(c,29,34,4,sk);Ci(c,71,34,4,sk);Ci(c,50,34,21,sk);c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.ellipse(44,26,10,7,-.5,0,7);c.fill();
    Ci(c,42,36,2.8,'#fff');Ci(c,58,36,2.8,'#fff');const ey=mood==='up'?-1.5:0;Ci(c,42.5,36+ey,1.7,'#222');Ci(c,58.5,36+ey,1.7,'#222');
    Ln(c,38,30,46,29,'rgba(60,30,10,.6)',2);Ln(c,54,29,62,30,'rgba(60,30,10,.6)',2);El(c,50,41,2.5,1.8,'rgba(150,80,50,.35)');
    Ci(c,36,42,3.5,'rgba(230,100,100,.25)');Ci(c,64,42,3.5,'rgba(230,100,100,.25)');
    c.strokeStyle='#7a2a1a';c.lineWidth=2;c.lineCap='round';c.beginPath();
    if(mood==='open'){c.fillStyle='#7a2a1a';c.beginPath();c.ellipse(50,47,5,3.2+Math.sin(Date.now()/90)*1.4,0,0,7);c.fill();El(c,50,48.5,3,1.5,'#e27070');}
    else if(mood==='o'){c.fillStyle='#7a2a1a';c.beginPath();c.ellipse(50,47,3,3,0,0,7);c.fill();}
    else{c.arc(50,43,6,.25,Math.PI-.25);c.stroke();}}
  function arm(c,sx,sy,hx,hy,col,sk){Ln(c,sx,sy,hx,hy,col,13);Ln(c,sx,sy,hx,hy,'rgba(255,255,255,.12)',5);Ci(c,hx,hy,6.5,sk);}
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
  function hero(c,x,y,s,pose,t,face,talking){const P=(POSES[pose]||POSES.idle)(t),br=Math.sin(t*2)*1.2;
    c.save();c.translate(x+(face<0?100*s:0),y);c.scale(s*(face<0?-1:1),s);
    Rr(c,33,96,14,28,5,'#2a2a3a');Rr(c,53,96,14,28,5,'#2a2a3a');Rr(c,30,120,20,9,4,'#3b2a1a');Rr(c,50,120,20,9,4,'#3b2a1a');
    c.fillStyle=Gr(c,0,48,0,102,'#4a94d6','#2c62a0');rrect(c,24,48+br,52,52,14);c.fill();Rc(c,48,56+br,4,40,'rgba(0,0,0,.16)');
    [[40,70],[40,84],[60,70],[60,84]].forEach(p=>Ci(c,p[0],p[1]+br,1.8,'#e8d49a'));
    arm(c,28,60+br,P.l[0],P.l[1],'#3a7ab8','#f0c9a0');
    Rr(c,28,42+br,44,12,6,'#8a5a2b');Rc(c,58,50+br,9,16,'#7a4a22');
    c.save();c.translate(0,br);head(c,'#f0c9a0',P.mood||(talking?'open':(P.eyes||'smile')));
    Rr(c,28,6,44,16,8,'#c0392b');Poly(c,[[28,20],[72,20],[80,26],[24,26]],'#a02e22');Rc(c,28,6,44,3,'rgba(255,255,255,.2)');Ci(c,50,12,4,'#f2c230');c.restore();
    arm(c,72,60+br,P.r[0],P.r[1],'#3a7ab8','#f0c9a0');
    c.restore();return P;}
  function npc(c,x,y,s,look,t,face,talking){const L=NPCL[look]||NPCL.rybak,br=Math.sin(t*2)*1.2;
    c.save();c.translate(x+(face<0?100*s:0),y);c.scale(s*(face<0?-1:1),s);if(L.ghost)c.globalAlpha=.78+.1*Math.sin(t*3);
    c.fillStyle=Gr(c,0,50,0,128,shade(L.robe,.15),shade(L.robe,-.3));c.beginPath();c.moveTo(30,52);c.quadraticCurveTo(50,44,70,52);c.lineTo(86,126);
    if(L.ghost){for(let i=0;i<5;i++)c.lineTo(86-i*17+8,126+(i%2?-8:6)+Math.sin(t*3+i)*2);}else c.lineTo(14,126);c.lineTo(14,126);c.closePath();c.fill();
    Rc(c,48,56+br,4,60,'rgba(0,0,0,.14)');
    const wv=talking?62+Math.sin(t*6)*8:92;Ln(c,28,60,18,96,shade(L.robe,-.1),13);Ci(c,18,96,6,L.skin);Ln(c,72,60,88,wv,shade(L.robe,-.1),13);Ci(c,88,wv,6,L.skin);
    c.save();c.translate(0,br);
    if(L.hat==='hood')Ci(c,50,32,27,L.hc);
    head(c,L.skin,talking?'open':'smile');
    if(L.beard){c.fillStyle=L.beard;c.beginPath();c.moveTo(32,40);c.quadraticCurveTo(50,70,68,40);c.quadraticCurveTo(50,50,32,40);c.fill();El(c,50,41,6,2,L.beard);}
    const h=L.hat;
    if(h==='cap'||h==='captain'){Rr(c,28,6,44,16,8,L.hc);Poly(c,[[26,20],[74,20],[80,25],[22,25]],shade(L.hc,-.25));if(h==='captain')Ci(c,50,13,4,'#f2c230');}
    else if(h==='wizard'){Poly(c,[[50,-26],[72,16],[28,16]],L.hc);El(c,50,17,32,6,shade(L.hc,-.2));Ci(c,50,2,3,'#f2c230');}
    else if(h==='turban'){El(c,50,14,25,12,L.hc);El(c,44,10,12,6,'rgba(0,0,0,.1)');Ci(c,50,16,4,'#c0392b');}
    else if(h==='helmet'){c.fillStyle=Gr(c,0,4,0,24,shade(L.hc,.2),shade(L.hc,-.2));c.beginPath();c.arc(50,26,24,Math.PI,0);c.fill();Rc(c,48,20,4,18,L.hc);Rc(c,26,22,48,4,shade(L.hc,-.3));}
    else if(h==='fur'){Ci(c,36,14,10,L.hc);Ci(c,64,14,10,L.hc);Ci(c,50,8,13,L.hc);Rc(c,30,14,40,8,L.hc);}
    else if(h==='hardhat'){c.fillStyle=L.hc;c.beginPath();c.arc(50,24,24,Math.PI,0);c.fill();Rc(c,24,22,52,5,shade(L.hc,-.2));Ci(c,50,10,5,'#fff6b0');}
    else if(h==='hood'){c.fillStyle=L.hc;c.beginPath();c.arc(50,26,25,Math.PI*1.05,Math.PI*1.95);c.lineTo(66,22);c.quadraticCurveTo(50,10,34,22);c.fill();}
    else{c.fillStyle=L.hair||'#5a3a20';c.beginPath();c.arc(50,26,22,Math.PI,0);c.fill();}
    if(L.acc==='glasses'){c.strokeStyle='#222';c.lineWidth=1.8;c.beginPath();c.arc(42,36,6,0,7);c.stroke();c.beginPath();c.arc(58,36,6,0,7);c.stroke();Ln(c,48,36,52,36,'#222',1.5);}
    if(L.acc==='monocle'){c.strokeStyle='#c9a24b';c.lineWidth=2;c.beginPath();c.arc(58,36,6.5,0,7);c.stroke();Ln(c,62,41,66,56,'#c9a24b',1);}
    if(L.acc==='star')sym(c,2,50,8,6,'#f2c94c');
    c.restore();c.restore();}
  function heroMap(c,dir,ph,mv){const bob=mv?Math.sin(ph*6.28)*1.6:0,lk=mv?Math.sin(ph*6.28)*3.5:0;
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
  function npcMap(c,look,t){npc(c,5,1,.34,look,t||0,1,false);}
  return{hero,npc,heroMap,npcMap};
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
  portal:(c,t,s)=>Art.goal(c,40,40,t,{a:'portal'}),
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
