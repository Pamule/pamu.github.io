"use strict";
/* ===== Stałe, narzędzia i tekstury kafelków ===== */
const T=40,W=20,H=14;
window.G={LEVELS:[]};
function mul(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hseed(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function shade(h,a){let r,g,b;if(h[0]==='r'){[r,g,b]=h.match(/\d+/g).map(Number);}else{const n=parseInt(h.slice(1),16);r=n>>16;g=n>>8&255;b=n&255;}const f=a<0?0:255,p=Math.abs(a);
  return`rgb(${Math.round((f-r)*p+r)},${Math.round((f-g)*p+g)},${Math.round((f-b)*p+b)})`;}
function rrect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}

const Tex=(function(){
  const K=Math.min(2,Math.max(1,Math.round(window.devicePixelRatio||1)));
  const TH={
    wood:{f:'planks',a:'#8a6a45',w:'logs',wa:'#6a4a2e',tint:'rgba(255,200,120,.06)'},
    forest:{f:'grass',a:'#4f8a3a',w:'bush',wa:'#2d6a2a'},
    cave:{f:'rock',a:'#4a4650',w:'rock',wa:'#38353f',tint:'rgba(40,50,90,.12)'},
    dock:{f:'sand',a:'#e0c98a',w:'stone',wa:'#7a7468',water:'#2f6fb0'},
    desert:{f:'sand',a:'#e8c98a',w:'sandstone',wa:'#c79a52'},
    ruins:{f:'tiles',a:'#c8ae7c',w:'sandstone',wa:'#a98a52'},
    hall:{f:'tiles',a:'#767a8e',w:'stone',wa:'#565a6e',tint:'rgba(60,60,120,.08)'},
    castle:{f:'carpet',a:'#7b2b34',w:'stone',wa:'#5b5f6e',tint:'rgba(60,40,80,.1)'},
    snow:{f:'snow',a:'#e6f0fa',w:'ice',wa:'#9ec4e3'},
    ice:{f:'tiles',a:'#b9d9ee',w:'ice',wa:'#7fb2d6',tint:'rgba(120,180,255,.1)'},
    ship:{f:'planks',a:'#a07a48',w:'logs',wa:'#4a3220',water:'#1f5c92'},
    lab:{f:'metal',a:'#9aa4b0',w:'metal',wa:'#56627a'},
    temple:{f:'tiles',a:'#b7b0a0',w:'stone',wa:'#7e786c',tint:'rgba(200,180,255,.06)'},
    mine:{f:'rock',a:'#5a4a3a',w:'rock',wa:'#3a2d22',tint:'rgba(60,30,0,.12)'},
    tower:{f:'tiles',a:'#a8863f',w:'stone',wa:'#6b5a3a',tint:'rgba(255,200,80,.06)'}
  };
  function mk(fn,col,seed){const c=document.createElement('canvas');c.width=c.height=T*K;const g=c.getContext('2d');g.scale(K,K);fn(g,mul(seed),col);return c;}
  const F={
    planks(g,r,p){g.fillStyle=p;g.fillRect(0,0,T,T);
      for(let i=0;i<2;i++){const y=i*20;g.fillStyle=shade(p,(r()-.5)*.14);g.fillRect(0,y,T,19);
        g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,y,T,2);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,y+19,T,1.5);
        g.strokeStyle='rgba(0,0,0,.13)';g.lineWidth=1;
        for(let k=0;k<3;k++){const gy=y+4+r()*12;g.beginPath();g.moveTo(0,gy);g.bezierCurveTo(12,gy+r()*3-1.5,26,gy+r()*3-1.5,T,gy);g.stroke();}
        const sx=(i?10:26)+r()*8;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(sx,y,1.5,19);
        g.fillStyle='rgba(0,0,0,.4)';g.fillRect(sx+3,y+3,1.5,1.5);g.fillRect(sx+3,y+14,1.5,1.5);}},
    tiles(g,r,p){g.fillStyle=p;g.fillRect(0,0,T,T);
      g.fillStyle='rgba(255,255,255,.16)';g.fillRect(0,0,T,2);g.fillRect(0,0,2,T);
      g.fillStyle='rgba(0,0,0,.24)';g.fillRect(0,T-2,T,2);g.fillRect(T-2,0,2,T);
      for(let i=0;i<14;i++){g.fillStyle=`rgba(${r()<.5?'0,0,0':'255,255,255'},.05)`;g.fillRect(3+r()*32,3+r()*32,2+r()*6,2+r()*4);}
      if(r()>.75){g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;g.beginPath();g.moveTo(6+r()*10,4);g.lineTo(14+r()*10,20);g.lineTo(10+r()*14,36);g.stroke();}},
    grass(g,r,p){const gr=g.createLinearGradient(0,0,0,T);gr.addColorStop(0,shade(p,.07));gr.addColorStop(1,shade(p,-.07));g.fillStyle=gr;g.fillRect(0,0,T,T);
      for(let i=0;i<16;i++){const x=r()*T,y=3+r()*(T-3);g.strokeStyle=shade(p,r()<.5?-.25:.22);g.lineWidth=1.3;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*4,y-3-r()*3);g.stroke();}
      if(r()>.84){const x=7+r()*26,y=7+r()*26;g.fillStyle=['#fff','#f4d34a','#e87aa8','#9ac7ff'][r()*4|0];
        [[0,-2],[2,0],[0,2],[-2,0]].forEach(d=>{g.beginPath();g.arc(x+d[0],y+d[1],1.5,0,7);g.fill();});g.fillStyle='#f4d34a';g.beginPath();g.arc(x,y,1.2,0,7);g.fill();}},
    sand(g,r,p){g.fillStyle=p;g.fillRect(0,0,T,T);
      for(let i=0;i<2;i++){const y=8+r()*24;g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=1.5;g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(20,y-4-r()*4,T,y+r()*3);g.stroke();
        g.strokeStyle='rgba(120,80,20,.12)';g.beginPath();g.moveTo(0,y+3);g.quadraticCurveTo(20,y-1,T,y+4);g.stroke();}
      for(let i=0;i<14;i++){g.fillStyle=r()<.5?'rgba(120,90,40,.2)':'rgba(255,255,255,.25)';g.fillRect(r()*T,r()*T,1.5,1.5);}},
    snow(g,r,p){const gr=g.createLinearGradient(0,0,T,T);gr.addColorStop(0,shade(p,.05));gr.addColorStop(1,shade(p,-.06));g.fillStyle=gr;g.fillRect(0,0,T,T);
      for(let i=0;i<3;i++){g.fillStyle='rgba(120,160,215,.14)';g.beginPath();g.ellipse(r()*T,r()*T,6+r()*8,3+r()*4,0,0,7);g.fill();}
      for(let i=0;i<8;i++){g.fillStyle='rgba(255,255,255,.9)';g.fillRect(r()*T,r()*T,1.5,1.5);}},
    cobble(g,r,p){g.fillStyle=shade(p,-.3);g.fillRect(0,0,T,T);
      for(let i=0;i<6;i++){const x=(i%3)*13+r()*3+6,y=(i/3|0)*20+10+r()*3;g.fillStyle=shade(p,(r()-.5)*.2);g.beginPath();g.ellipse(x,y,7+r()*2,8,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(x-1.5,y-2.5,4,3,0,0,7);g.fill();}},
    rock(g,r,p){g.fillStyle=p;g.fillRect(0,0,T,T);
      for(let i=0;i<6;i++){g.fillStyle=`rgba(${r()<.5?'0,0,0':'255,255,255'},.06)`;g.beginPath();g.ellipse(r()*T,r()*T,5+r()*9,3+r()*6,r()*3,0,7);g.fill();}
      if(r()>.6){g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1;g.beginPath();g.moveTo(r()*T,0);g.lineTo(r()*T,T*.5);g.lineTo(r()*T,T);g.stroke();}
      for(let i=0;i<5;i++){g.fillStyle='rgba(255,255,255,.12)';g.fillRect(r()*T,r()*T,1.5,1.5);}},
    carpet(g,r,p){g.fillStyle=p;g.fillRect(0,0,T,T);g.fillStyle='rgba(0,0,0,.14)';
      for(let i=0;i<10;i++)g.fillRect(r()*T,r()*T,2,2);
      g.strokeStyle='rgba(240,200,90,.55)';g.lineWidth=1.5;g.strokeRect(3,3,T-6,T-6);
      g.beginPath();g.moveTo(20,9);g.lineTo(31,20);g.lineTo(20,31);g.lineTo(9,20);g.closePath();g.stroke();},
    metal(g,r,p){const gr=g.createLinearGradient(0,0,T,T);gr.addColorStop(0,shade(p,.1));gr.addColorStop(1,shade(p,-.1));g.fillStyle=gr;g.fillRect(0,0,T,T);
      g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1.5;g.strokeRect(.75,.75,T-1.5,T-1.5);
      g.fillStyle='rgba(255,255,255,.25)';g.fillRect(2,2,T-4,1.5);
      [[5,5],[T-6,5],[5,T-6],[T-6,T-6]].forEach(d=>{g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(d[0],d[1],1.6,0,7);g.fill();});
      if(r()>.8){g.fillStyle='rgba(240,200,40,.5)';for(let i=0;i<4;i++){g.beginPath();g.moveTo(8+i*8,34);g.lineTo(13+i*8,34);g.lineTo(9+i*8,38);g.lineTo(4+i*8,38);g.fill();}}}
  };
  function brick(g,r,p,tone){g.fillStyle=shade(p,-.45);g.fillRect(0,0,T,T);
    for(let row=0;row<3;row++){const h=13.3,y=row*h,off=row%2?10:0;
      for(let x=-off;x<T;x+=20){const bx=Math.max(0,x),bw=Math.min(T,x+20)-bx-1.2;if(bw<=0)continue;
        g.fillStyle=shade(p,(r()-.5)*.2);g.fillRect(bx,y+1,bw,h-1.4);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(bx,y+1,bw,2);
        g.fillStyle='rgba(0,0,0,.22)';g.fillRect(bx,y+h-3,bw,2);
        if(tone&&r()>.8){g.fillStyle='rgba(60,30,0,.35)';g.fillRect(bx+4,y+5,3,1.5);g.fillRect(bx+9,y+7,2,1.5);}}}
    g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,0,T,2);}
  const WL={
    logs(g,r,p){for(let i=0;i<3;i++){const y=i*13.4,gr=g.createLinearGradient(0,y,0,y+13.4);gr.addColorStop(0,shade(p,.2));gr.addColorStop(.5,p);gr.addColorStop(1,shade(p,-.35));
      g.fillStyle=gr;g.fillRect(0,y,T,13.4);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,y+12.4,T,1.2);
      if(r()>.5){g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(6+r()*28,y+6.5,2.5,2,0,0,7);g.fill();}}},
    stone(g,r,p){brick(g,r,p,0);},sandstone(g,r,p){brick(g,r,p,1);},
    bush(g,r,p){g.fillStyle=shade(p,-.5);g.fillRect(0,0,T,T);
      for(let i=0;i<11;i++){const x=r()*T,y=r()*T,rad=7+r()*5;g.fillStyle=shade(p,(r()-.55)*.45);g.beginPath();g.arc(x,y,rad,0,7);g.fill();
        g.fillStyle='rgba(255,255,255,.1)';g.beginPath();g.arc(x-rad*.3,y-rad*.35,rad*.4,0,7);g.fill();}},
    rock(g,r,p){g.fillStyle=shade(p,-.35);g.fillRect(0,0,T,T);
      for(let i=0;i<4;i++){const x=r()*T,y=r()*T,s=9+r()*9;g.fillStyle=shade(p,(r()-.4)*.3);g.beginPath();g.moveTo(x-s,y+s*.5);g.lineTo(x-s*.4,y-s);g.lineTo(x+s*.7,y-s*.6);g.lineTo(x+s,y+s*.6);g.closePath();g.fill();
        g.fillStyle='rgba(255,255,255,.1)';g.beginPath();g.moveTo(x-s*.4,y-s);g.lineTo(x+s*.7,y-s*.6);g.lineTo(x,y-s*.2);g.closePath();g.fill();}
      g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,T-6,T,6);},
    ice(g,r,p){g.fillStyle=shade(p,-.25);g.fillRect(0,0,T,T);
      for(let i=0;i<4;i++){const x=(i%2)*20,y=(i>>1)*20;g.fillStyle=shade(p,(r()-.3)*.25);g.fillRect(x+1,y+1,18,18);g.fillStyle='rgba(255,255,255,.35)';
        g.beginPath();g.moveTo(x+2,y+14);g.lineTo(x+14,y+2);g.lineTo(x+18,y+2);g.lineTo(x+2,y+18);g.fill();}},
    metal(g,r,p){const gr=g.createLinearGradient(0,0,0,T);gr.addColorStop(0,shade(p,.25));gr.addColorStop(.15,p);gr.addColorStop(1,shade(p,-.4));g.fillStyle=gr;g.fillRect(0,0,T,T);
      g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=1.5;g.strokeRect(2,6,T-4,T-10);g.fillStyle=r()>.5?'rgba(80,220,255,.7)':'rgba(255,120,80,.6)';g.fillRect(8,13,24,3);
      [[5,9],[T-6,9],[5,T-6],[T-6,T-6]].forEach(d=>{g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.arc(d[0],d[1],1.5,0,7);g.fill();});}
  };
  const cache={};
  function variants(kind,fn,col,n){const k=kind+col;return cache[k]||(cache[k]=Array.from({length:n},(_,i)=>mk(fn,i%2?shade(col,.03):col,hseed(k)+i*97)));}
  function layer(grid,th,floorOv){
    const c=document.createElement('canvas');c.width=W*T*K;c.height=H*T*K;const g=c.getContext('2d');g.scale(K,K);
    const fs=floorOv||th.f,fl=variants('f'+fs,F[fs],th.a,4),wl=variants('w'+th.w,WL[th.w],th.wa,3),rn=mul(hseed(th.a+th.wa));
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const ch=grid[y][x];
      if(ch==='#')g.drawImage(wl[rn()*3|0],x*T,y*T,T,T);
      else if(ch==='~'){g.fillStyle=th.water||'#2f6fb0';g.fillRect(x*T,y*T,T,T);}
      else if(ch==='='){g.fillStyle=th.water||'#2f6fb0';g.fillRect(x*T,y*T,T,T);g.fillStyle='#9a6b3f';g.fillRect(x*T,y*T+3,T,T-6);
        g.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<4;i++)g.fillRect(x*T+i*10,y*T+3,1.5,T-6);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(x*T,y*T+3,T,2);}
      else{g.drawImage(fl[rn()*4|0],x*T,y*T,T,T);
        if(y>0&&grid[y-1][x]==='#'){const q=g.createLinearGradient(0,y*T,0,y*T+14);q.addColorStop(0,'rgba(0,0,0,.4)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x*T,y*T,T,14);}
        if(x>0&&grid[y][x-1]==='#'){const q=g.createLinearGradient(x*T,0,x*T+9,0);q.addColorStop(0,'rgba(0,0,0,.28)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x*T,y*T,9,T);}
        if(x<W-1&&grid[y][x+1]==='#'){const q=g.createLinearGradient(x*T+T,0,x*T+T-9,0);q.addColorStop(0,'rgba(0,0,0,.2)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x*T+T-9,y*T,9,T);}}}
    if(th.tint){g.fillStyle=th.tint;g.fillRect(0,0,W*T,H*T);}
    return c;}
  function water(g,x,y,t,col){g.fillStyle=col;g.fillRect(x*T,y*T,T,T);g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=2;g.lineCap='round';
    const a=Math.sin(t*2+x*.9+y*.5)*3,b=Math.cos(t*1.7+x*.6+y*.9)*3;
    g.beginPath();g.moveTo(x*T+5,y*T+13+a);g.quadraticCurveTo(x*T+13,y*T+9+a,x*T+22,y*T+13+a);g.stroke();
    g.beginPath();g.moveTo(x*T+15,y*T+29+b);g.quadraticCurveTo(x*T+24,y*T+25+b,x*T+34,y*T+29+b);g.stroke();}
  let vig=null;
  function vignette(){if(vig)return vig;vig=document.createElement('canvas');vig.width=W*T;vig.height=H*T;const g=vig.getContext('2d');
    const q=g.createRadialGradient(W*T/2,H*T/2,H*T*.35,W*T/2,H*T/2,W*T*.62);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=q;g.fillRect(0,0,W*T,H*T);return vig;}
  return{K,TH,layer,water,vignette};
})();
