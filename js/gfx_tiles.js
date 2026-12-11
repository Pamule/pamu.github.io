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
  function thId(th){for(const k in TH)if(TH[k]===th)return k;return'';}
  /* tekstura 1 kafla; fn(g,r,kolor,idMotywu) */
  function mk(fn,col,seed,id){const c=document.createElement('canvas');c.width=c.height=T*K;const g=c.getContext('2d');g.scale(K,K);fn(g,mul(seed),col,id);return c;}

  /* ---------- narzędzia rysowania tekstur ---------- */
  const ra=(r,a,b)=>a+r()*(b-a);
  function el(g,x,y,rx,ry,rot){g.beginPath();g.ellipse(x,y,rx,ry,rot||0,0,7);g.fill();}
  /* wywołuje fn(x,y) także dla kopii przesuniętych o ±T, żeby wzór zawijał się bez szwów */
  function t9(x,y,rd,fn){for(let dx=-T;dx<=T;dx+=T)for(let dy=-T;dy<=T;dy+=T){const X=x+dx,Y=y+dy;if(X+rd>0&&X-rd<T&&Y+rd>0&&Y-rd<T)fn(X,Y);}}
  function speck(g,r,n,aD,aL,sz){sz=sz||1.2;for(let i=0;i<n;i++){g.fillStyle=r()<.5?`rgba(255,255,255,${aL})`:`rgba(0,0,0,${aD})`;g.fillRect(r()*T,r()*T,sz*(.6+r()),sz*(.6+r()));}}
  function blot(g,x,y,rd,rgb,a,sy){g.save();g.translate(x,y);g.scale(1,sy||1);const q=g.createRadialGradient(0,0,0,0,0,rd);q.addColorStop(0,`rgba(${rgb},${a})`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.beginPath();g.arc(0,0,rd,0,7);g.fill();g.restore();}
  function crack(g,r,x,y,a,n,len,al){g.lineCap='round';g.lineWidth=.9;let X=x,Y=y,A=a;const pts=[[X,Y]];for(let i=0;i<n;i++){A+=(r()-.5)*1.3;X+=Math.cos(A)*len;Y+=Math.sin(A)*len;pts.push([X,Y]);}
    g.strokeStyle='rgba(255,255,255,'+(al*.35)+')';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0]+.8,p[1]+.8):g.moveTo(p[0]+.8,p[1]+.8));g.stroke();
    g.strokeStyle='rgba(0,0,0,'+al+')';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();}
  function pebble(g,x,y,rx,ry,col){g.fillStyle='rgba(0,0,0,.3)';el(g,x+.8,y+1.2,rx,ry);g.fillStyle=col;el(g,x,y,rx,ry);g.fillStyle='rgba(255,255,255,.28)';el(g,x-rx*.3,y-ry*.35,rx*.5,ry*.4);}
  function moss(g,r,x,y,rd,col){for(let i=0;i<5;i++){g.fillStyle=col||`rgba(${70+r()*30|0},${110+r()*40|0},40,${.3+r()*.25})`;el(g,x+(r()-.5)*rd,y+(r()-.5)*rd*.6,rd*(.25+r()*.3),rd*(.15+r()*.2));}}
  function bevel(g,x,y,w,h,hi,lo){g.fillStyle=`rgba(255,255,255,${hi})`;g.fillRect(x,y,w,1.5);g.fillRect(x,y,1.5,h);g.fillStyle=`rgba(0,0,0,${lo})`;g.fillRect(x,y+h-1.5,w,1.5);g.fillRect(x+w-1.5,y,1.5,h);}

  /* ---------- PODŁOGI ---------- */
  const F={
    planks(g,r,p,id){const ship=id==='ship';g.fillStyle=shade(p,-.42);g.fillRect(0,0,T,T);
      for(let i=0;i<2;i++){const y=i*20,jx=(i?8:24)+r()*8,seg=[[0,jx],[jx,T]];
        seg.forEach(s=>{const x0=s[0],x1=s[1],w=x1-x0,col=shade(p,(r()-.5)*.2);const q=g.createLinearGradient(0,y,0,y+18.6);q.addColorStop(0,shade(col,.1));q.addColorStop(.5,col);q.addColorStop(1,shade(col,-.1));g.fillStyle=q;g.fillRect(x0,y,w,18.6);
          for(let k=0;k<5;k++){const gy=y+2+r()*14.5,lt=k%2;g.strokeStyle=lt?'rgba(255,230,180,.09)':'rgba(40,20,0,.17)';g.lineWidth=lt?1:.8;g.beginPath();g.moveTo(x0,gy);g.bezierCurveTo(x0+w*.3,gy+ra(r,-1.4,1.4),x0+w*.7,gy+ra(r,-1.4,1.4),x1,gy+ra(r,-.8,.8));g.stroke();}
          g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x0,y,w,1.2);g.fillStyle='rgba(0,0,0,.26)';g.fillRect(x0,y+17,w,1.6);
          if(r()<.45){const kx=x0+6+r()*(w-12),ky=y+5+r()*8;g.strokeStyle='rgba(40,20,0,.25)';g.lineWidth=.8;for(let k=1;k<=2;k++){g.beginPath();g.ellipse(kx,ky,2*k+.5,k*1.2+.4,0,0,7);g.stroke();}g.fillStyle='rgba(40,20,0,.45)';el(g,kx,ky,1.6,1);}});
        g.fillStyle='rgba(0,0,0,.5)';g.fillRect(jx-.6,y,1.4,18.6);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(jx+.8,y,.8,18.6);
        [jx-4,jx+4].forEach(nx=>{g.fillStyle='rgba(0,0,0,.4)';el(g,nx,y+4.5,1.3,1.3);el(g,nx,y+14,1.3,1.3);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(nx-.6,y+3.7,.8,.8);g.fillRect(nx-.6,y+13.2,.8,.8);});}
      speck(g,r,24,.1,.07,1);if(r()<.5)blot(g,ra(r,10,30),ra(r,8,32),10,'30,15,0',.14,.6);
      if(ship){g.strokeStyle='rgba(20,10,0,.3)';g.lineWidth=1;g.beginPath();g.moveTo(0,19.6);g.lineTo(T,19.6);g.stroke();if(r()<.5){g.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<5;i++)g.fillRect(ra(r,3,36),ra(r,3,36),ra(r,2,6),1);}}
      else if(r()<.3){g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=.7;const sx=ra(r,5,30),sy=ra(r,4,30);g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+ra(r,4,9),sy+ra(r,-2,2));g.stroke();}},
    tiles(g,r,p,id){const ice=id==='ice',ru=id==='ruins',tp=id==='temple',tw=id==='tower';
      g.fillStyle=shade(p,-.45);g.fillRect(0,0,T,T);
      const q=g.createLinearGradient(0,0,T,T);q.addColorStop(0,shade(p,.08+(r()-.5)*.06));q.addColorStop(1,shade(p,-.07+(r()-.5)*.06));g.fillStyle=q;g.fillRect(1.3,1.3,T-2.6,T-2.6);
      bevel(g,1.3,1.3,T-2.6,T-2.6,ice?.3:.2,.24);
      speck(g,r,ice?10:30,.07,.08,1.3);
      for(let i=0;i<3;i++)blot(g,ra(r,8,32),ra(r,8,32),ra(r,7,12),r()<.5?'0,0,0':'255,255,255',.07+r()*.05,.7);
      if(ice){g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(5,24);g.lineTo(22,4);g.lineTo(27,4);g.lineTo(9,28);g.fill();g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.moveTo(16,36);g.lineTo(34,14);g.lineTo(36,17);g.lineTo(21,37);g.fill();
        if(r()<.45)crack(g,r,ra(r,6,34),4,1.5,4,7,.18);g.fillStyle='rgba(255,255,255,.65)';for(let i=0;i<3;i++){const x=ra(r,6,34),y=ra(r,6,34);g.fillRect(x,y,1.5,1.5);}}
      else{
        if(r()<(ru?.7:.35))crack(g,r,ra(r,5,35),ra(r,3,8),1.4+r()*.5,5,6,.26);
        if(r()<(ru?.5:.15))moss(g,r,r()<.5?5:35,r()<.5?5:35,10);
        if(tp){g.strokeStyle='rgba(60,50,80,.22)';g.lineWidth=1;g.strokeRect(8.5,8.5,23,23);g.beginPath();g.arc(20,20,5,0,7);g.stroke();g.fillStyle='rgba(120,100,180,.14)';el(g,20,20,3,3);}
        if(tw){g.strokeStyle='rgba(255,220,120,.4)';g.lineWidth=1.2;g.beginPath();g.moveTo(20,8);g.lineTo(32,20);g.lineTo(20,32);g.lineTo(8,20);g.closePath();g.stroke();g.fillStyle='rgba(255,220,120,.35)';el(g,20,20,2,2);}
        if(ru&&r()<.5){g.fillStyle='rgba(235,210,150,.4)';for(let i=0;i<6;i++)el(g,ra(r,2,38),ra(r,30,38),ra(r,2,5),1.2);}
        if(r()<.3)pebble(g,ra(r,8,32),ra(r,8,32),ra(r,1.2,2),ra(r,1,1.5),shade(p,-.1));}},
    grass(g,r,p){const q=g.createLinearGradient(0,0,0,T);q.addColorStop(0,shade(p,.05));q.addColorStop(1,shade(p,-.06));g.fillStyle=q;g.fillRect(0,0,T,T);
      for(let i=0;i<5;i++){const x=r()*T,y=r()*T,d=r()<.5;t9(x,y,12,(X,Y)=>blot(g,X,Y,ra(r,8,12),d?'20,50,10':'190,230,110',d?.16:.13,.7));}
      const tufts=[];for(let i=0;i<13;i++)tufts.push([r()*T,3+r()*(T-3)]);
      tufts.forEach(tf=>{const dark=r()<.45,c1=shade(p,dark?-.3:.28),c2=shade(p,dark?-.15:.4);t9(tf[0],tf[1],6,(X,Y)=>{g.lineCap='round';g.lineWidth=1.2;
        for(let k=-1;k<=1;k++){g.strokeStyle=k?c1:c2;g.beginPath();g.moveTo(X+k*1.3,Y);g.quadraticCurveTo(X+k*2.2,Y-2.5,X+k*3+(r()-.5)*2,Y-4-r()*2.5);g.stroke();}});});
      speck(g,r,10,.1,.06,1);
      if(r()<.18){const x=ra(r,7,33),y=ra(r,7,33),cc=['#fff','#f4d34a','#e87aa8','#9ac7ff'][r()*4|0];g.strokeStyle=shade(p,-.35);g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+4);g.stroke();g.fillStyle=cc;[[0,-1.8],[1.8,0],[0,1.8],[-1.8,0]].forEach(d=>el(g,x+d[0],y+d[1],1.3,1.3));g.fillStyle='#f4d34a';el(g,x,y,1,1);}
      else if(r()<.22){g.fillStyle='#8a7a66';pebble(g,ra(r,6,34),ra(r,6,34),ra(r,1.3,2.4),ra(r,1,1.6),'#9a9a96');}
      else if(r()<.2){g.fillStyle=shade(p,-.2);const x=ra(r,8,32),y=ra(r,8,32);for(let k=0;k<3;k++){el(g,x+Math.cos(k*2.1)*1.8,y+Math.sin(k*2.1)*1.8,1.7,1.5);}g.fillStyle=shade(p,.2);el(g,x,y,.8,.8);}},
    sand(g,r,p,id){g.fillStyle=p;g.fillRect(0,0,T,T);
      for(let i=0;i<4;i++)blot(g,ra(r,6,34),ra(r,6,34),ra(r,8,14),r()<.5?'150,100,40':'255,245,210',.13,.6);
      for(let i=0;i<2;i++){const y=6+r()*28,a1=2+r()*3,a2=2+r()*3;
        g.lineCap='round';g.strokeStyle='rgba(255,250,225,.4)';g.lineWidth=1.6;g.beginPath();g.moveTo(-2,y);g.bezierCurveTo(10,y-a1,28,y+a2,T+2,y);g.stroke();
        g.strokeStyle='rgba(130,85,25,.2)';g.lineWidth=1.3;g.beginPath();g.moveTo(-2,y+2.6);g.bezierCurveTo(10,y+2.6-a1,28,y+2.6+a2,T+2,y+2.6);g.stroke();}
      speck(g,r,26,.2,.3,1.2);
      for(let i=0;i<(id==='dock'?2:1);i++)if(r()<.55)pebble(g,ra(r,5,35),ra(r,5,35),ra(r,1.2,2.4),ra(r,.9,1.6),shade(p,-.15-r()*.15));
      if(id==='dock'&&r()<.12){g.fillStyle='#f4d6c8';el(g,ra(r,8,32),ra(r,8,32),3,2);g.strokeStyle='#d2a090';g.lineWidth=.7;}
      if(id==='desert'&&r()<.18){g.strokeStyle='rgba(100,70,20,.35)';g.lineWidth=.9;const x=ra(r,6,30),y=ra(r,8,30);g.beginPath();g.moveTo(x,y);g.lineTo(x+3,y-2);g.moveTo(x,y);g.lineTo(x+3,y+1);g.moveTo(x,y);g.lineTo(x-3,y-1);g.stroke();}},
    snow(g,r,p){const q=g.createLinearGradient(0,0,T,T);q.addColorStop(0,shade(p,.05));q.addColorStop(1,shade(p,-.07));g.fillStyle=q;g.fillRect(0,0,T,T);
      for(let i=0;i<4;i++){const x=r()*T,y=r()*T;t9(x,y,16,(X,Y)=>blot(g,X,Y,ra(r,10,16),'100,140,205',.17,.45));}
      for(let i=0;i<3;i++){const x=r()*T,y=r()*T;t9(x,y,10,(X,Y)=>blot(g,X-2,Y-2,ra(r,6,9),'255,255,255',.6,.5));}
      for(let i=0;i<9;i++){const x=r()*T,y=r()*T;g.fillStyle='rgba(255,255,255,.95)';g.fillRect(x,y,1.4,1.4);}
      if(r()<.3){const x=ra(r,6,34),y=ra(r,6,34);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=.8;g.beginPath();g.moveTo(x-3,y);g.lineTo(x+3,y);g.moveTo(x,y-3);g.lineTo(x,y+3);g.stroke();}
      if(r()<.2){g.fillStyle='rgba(90,120,170,.25)';const x=ra(r,8,30),y=ra(r,8,30);el(g,x,y,2,1.2,.4);el(g,x+4,y+5,2,1.2,.4);}
      if(r()<.22)pebble(g,ra(r,6,34),ra(r,6,34),ra(r,1.4,2.2),ra(r,1,1.5),'#8a96a4');},
    cobble(g,r,p){g.fillStyle=shade(p,-.5);g.fillRect(0,0,T,T);
      const pts=[];for(let j=0;j<3;j++)for(let i=0;i<3;i++)pts.push([i*13.33+6.7+(r()-.5)*4+(j%2?4:0),j*13.33+6.7+(r()-.5)*3]);
      pts.forEach(s=>{const rx=ra(r,5.2,6.4),ry=ra(r,5,6);t9(s[0],s[1],8,(X,Y)=>{g.fillStyle='rgba(0,0,0,.35)';el(g,X+.8,Y+1.5,rx+.3,ry+.3);const q=g.createLinearGradient(X-rx,Y-ry,X+rx,Y+ry);const cc=shade(p,(r()-.5)*.22);q.addColorStop(0,shade(cc,.18));q.addColorStop(1,shade(cc,-.14));g.fillStyle=q;el(g,X,Y,rx,ry,(r()-.5)*.6);g.fillStyle='rgba(255,255,255,.14)';el(g,X-1.5,Y-2,rx*.55,ry*.35);});});
      speck(g,r,14,.15,.1,1);if(r()<.4)moss(g,r,ra(r,6,34),ra(r,6,34),8);},
    rock(g,r,p,id){const mine=id==='mine';g.fillStyle=shade(p,-.12);g.fillRect(0,0,T,T);
      for(let i=0;i<7;i++){const x=r()*T,y=r()*T;t9(x,y,14,(X,Y)=>blot(g,X,Y,ra(r,8,14),r()<.5?'0,0,0':'255,255,255',.1,.7));}
      for(let i=0;i<3;i++){const x=r()*T,y=r()*T,s=ra(r,8,13);t9(x,y,s,(X,Y)=>{g.fillStyle=shade(p,(r()-.5)*.16);g.beginPath();g.moveTo(X-s,Y+s*.3);g.lineTo(X-s*.3,Y-s*.6);g.lineTo(X+s*.7,Y-s*.4);g.lineTo(X+s,Y+s*.5);g.lineTo(X-s*.2,Y+s*.7);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;g.stroke();g.strokeStyle='rgba(255,255,255,.1)';g.beginPath();g.moveTo(X-s,Y+s*.3);g.lineTo(X-s*.3,Y-s*.6);g.lineTo(X+s*.7,Y-s*.4);g.stroke();});}
      speck(g,r,mine?30:22,.18,.12,1.4);
      if(r()<.55)crack(g,r,ra(r,6,34),ra(r,2,10),1.5,5,6,.3);
      for(let i=0;i<(mine?3:2);i++)if(r()<.7)pebble(g,ra(r,5,35),ra(r,5,35),ra(r,1.4,2.8),ra(r,1,2),shade(p,.12+r()*.1));
      if(mine){if(r()<.35){const x=ra(r,6,34),y=ra(r,6,34);g.fillStyle='#e8c44a';g.fillRect(x,y,1.6,1.6);g.fillStyle='#fff3b0';g.fillRect(x,y,.8,.8);g.fillStyle='#c97a3a';g.fillRect(x+3,y+2,1.3,1.3);}
        if(r()<.15){g.strokeStyle='rgba(90,60,30,.5)';g.lineWidth=1.4;const y=ra(r,10,30);g.beginPath();g.moveTo(0,y);g.lineTo(T,y);g.stroke();}}
      else{if(r()<.25){blot(g,ra(r,10,30),ra(r,10,30),9,'80,120,180',.18,.5);g.fillStyle='rgba(180,210,255,.3)';el(g,ra(r,12,28),ra(r,12,28),3,1.2);}
        if(r()<.18)moss(g,r,ra(r,6,34),ra(r,6,34),8,'rgba(50,110,90,.35)');}},
    carpet(g,r,p){g.fillStyle=p;g.fillRect(0,0,T,T);
      g.fillStyle='rgba(0,0,0,.1)';for(let y=0;y<T;y+=2)g.fillRect(0,y,T,.7);g.fillStyle='rgba(255,255,255,.04)';for(let x=0;x<T;x+=2)g.fillRect(x,0,.7,T);
      blot(g,20,20,22,'0,0,0',.16,1);blot(g,ra(r,10,30),ra(r,10,30),9,'255,200,200',.07,.8);
      g.fillStyle='rgba(0,0,0,.14)';g.fillRect(0,0,T,3);g.fillRect(0,T-3,T,3);
      g.strokeStyle='rgba(30,0,10,.4)';g.lineWidth=1;g.strokeRect(2.5,2.5,T-5,T-5);
      g.strokeStyle='rgba(245,205,95,.75)';g.lineWidth=1.5;g.strokeRect(4.5,4.5,T-9,T-9);
      g.beginPath();g.moveTo(20,10);g.lineTo(30,20);g.lineTo(20,30);g.lineTo(10,20);g.closePath();g.stroke();
      g.strokeStyle='rgba(245,205,95,.5)';g.lineWidth=1;g.beginPath();g.arc(20,20,4,0,7);g.stroke();g.fillStyle='rgba(245,205,95,.7)';el(g,20,20,1.5,1.5);
      [[7,7],[T-7,7],[7,T-7],[T-7,T-7]].forEach(d=>{g.fillStyle='rgba(245,205,95,.65)';el(g,d[0],d[1],1.4,1.4);});
      g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,0,T,1);
      for(let i=0;i<8;i++){g.fillStyle=r()<.5?'rgba(0,0,0,.12)':'rgba(255,200,200,.08)';g.fillRect(r()*T,r()*T,2,1);}
      if(r()<.12){g.fillStyle='rgba(30,0,10,.3)';el(g,ra(r,10,30),ra(r,10,30),3,2);}},
    metal(g,r,p){const grate=r()<.28;const q=g.createLinearGradient(0,0,T,T);q.addColorStop(0,shade(p,.12));q.addColorStop(1,shade(p,-.12));g.fillStyle=q;g.fillRect(0,0,T,T);
      if(grate){g.fillStyle='rgba(10,16,24,.7)';g.fillRect(4,4,T-8,T-8);g.strokeStyle=shade(p,.15);g.lineWidth=1.6;for(let i=0;i<8;i++){g.beginPath();g.moveTo(4+i*4.6,4);g.lineTo(4+i*4.6,T-4);g.stroke();}
        g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=.8;for(let i=0;i<8;i++){g.beginPath();g.moveTo(3.5+i*4.6,4);g.lineTo(3.5+i*4.6,T-4);g.stroke();}
        g.fillStyle='rgba(0,0,0,.3)';g.fillRect(4,4,T-8,2);}
      else{for(let i=0;i<3;i++)blot(g,ra(r,8,32),ra(r,8,32),ra(r,7,12),r()<.5?'0,0,0':'255,255,255',.09,.7);
        g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=.8;for(let i=0;i<5;i++){const y=ra(r,4,36);g.beginPath();g.moveTo(ra(r,3,10),y);g.lineTo(ra(r,20,37),y+ra(r,-1.5,1.5));g.stroke();}
        if(r()<.3){blot(g,ra(r,10,30),ra(r,10,30),8,'60,40,10',.2,.7);}
        if(r()<.18){g.fillStyle='rgba(200,100,40,.3)';for(let i=0;i<4;i++)el(g,ra(r,4,14),ra(r,26,36),ra(r,1.5,3.5),ra(r,1,2));}}
      g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1.4;g.strokeRect(.7,.7,T-1.4,T-1.4);g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=1;g.beginPath();g.moveTo(1.7,T-1.7);g.lineTo(1.7,1.7);g.lineTo(T-1.7,1.7);g.stroke();
      [[5,5],[T-5,5],[5,T-5],[T-5,T-5]].forEach(d=>{g.fillStyle='rgba(0,0,0,.45)';el(g,d[0]+.4,d[1]+.5,1.9,1.9);g.fillStyle=shade(p,.2);el(g,d[0],d[1],1.6,1.6);g.fillStyle='rgba(255,255,255,.6)';el(g,d[0]-.5,d[1]-.5,.6,.6);});
      if(!grate&&r()<.16){g.save();g.beginPath();g.rect(2,T-9,T-4,6);g.clip();g.fillStyle='#d9b82a';g.fillRect(2,T-9,T-4,6);g.fillStyle='#222';for(let i=-1;i<8;i++){g.beginPath();g.moveTo(2+i*6,T-3);g.lineTo(5+i*6,T-3);g.lineTo(9+i*6,T-9);g.lineTo(6+i*6,T-9);g.fill();}g.restore();}
      if(!grate&&r()<.2){g.fillStyle='rgba(80,230,255,.7)';g.fillRect(8,T-10,6,1.6);g.fillStyle='rgba(80,230,255,.2)';g.fillRect(7,T-12,8,5);}}
  };
  /* ---------- ŚCIANY ---------- */
  function brick(g,r,p,id,sand){const big=id==='castle'||id==='temple',rows=big?2:3,h=T/rows;
    g.fillStyle=shade(p,-.55);g.fillRect(0,0,T,T);
    for(let row=0;row<rows;row++){const y=row*h,joints=[];
      if(big){const a=row%2?13:25;joints.push(a+(r()-.5)*3);}else{if(row%2){joints.push(10+(r()-.5)*2,30+(r()-.5)*2);}else joints.push(20+(r()-.5)*3);}
      const edges=[0].concat(joints,[T]);
      for(let i=0;i<edges.length-1;i++){const x0=edges[i]+(i?.7:0),x1=edges[i+1]-(i<edges.length-2?.7:1.2),w=x1-x0;if(w<2)continue;
        const col=shade(p,(r()-.5)*.24),q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,shade(col,.14));q.addColorStop(.5,col);q.addColorStop(1,shade(col,-.14));g.fillStyle=q;g.fillRect(x0,y+1,w,h-1.4);
        g.fillStyle='rgba(255,255,255,.2)';g.fillRect(x0,y+1,w,1.6);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(x0,y+1,1.2,h-1.4);
        g.fillStyle='rgba(0,0,0,.26)';g.fillRect(x0,y+h-3,w,1.8);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x1-1.2,y+1,1.2,h-1.4);
        for(let k=0;k<5;k++){g.fillStyle=r()<.5?'rgba(0,0,0,.14)':'rgba(255,255,255,.12)';g.fillRect(x0+r()*w,y+2+r()*(h-5),1.2,1);}
        if(sand){for(let k=0;k<2;k++){g.fillStyle='rgba(70,40,10,.28)';el(g,x0+2+r()*(w-4),y+3+r()*(h-6),ra(r,1,1.8),ra(r,.7,1.2));}
          if(r()<.35){g.strokeStyle='rgba(90,55,15,.22)';g.lineWidth=.8;const sy=y+3+r()*(h-6);g.beginPath();g.moveTo(x0+1,sy);g.lineTo(x1-1,sy+ra(r,-.6,.6));g.stroke();}}
        else if(r()<.25){g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.moveTo(x1-4,y+1);g.lineTo(x1,y+1);g.lineTo(x1,y+5);g.fill();}
        if(r()<.18){crack(g,r,x0+r()*w,y+2,1.57,3,3.2,.32);}
        if(r()<(sand?.06:.12))moss(g,r,x0+w*r(),y+h-4,7,'rgba(70,120,50,.4)');}}
    if(r()<.4){g.fillStyle='rgba(0,0,0,.1)';const x=ra(r,4,34);g.fillRect(x,0,ra(r,2,4),T);}
    if(id==='temple'&&r()<.5){g.strokeStyle='rgba(30,20,50,.35)';g.lineWidth=1;g.beginPath();g.moveTo(8,7);g.lineTo(14,7);g.lineTo(14,12);g.moveTo(22,10);g.lineTo(32,10);g.moveTo(27,6);g.lineTo(27,14);g.stroke();}
    g.fillStyle='rgba(255,255,255,.1)';g.fillRect(0,0,T,1.2);}
  const WL={
    logs(g,r,p,id){const ship=id==='ship';g.fillStyle=shade(p,-.6);g.fillRect(0,0,T,T);
      for(let i=0;i<3;i++){const y=i*13.34,col=shade(p,(r()-.5)*.14),q=g.createLinearGradient(0,y,0,y+13.34);q.addColorStop(0,shade(col,.3));q.addColorStop(.3,shade(col,.1));q.addColorStop(.7,col);q.addColorStop(1,shade(col,-.4));
        g.fillStyle=q;g.fillRect(0,y,T,12.3);
        for(let k=0;k<5;k++){const gy=y+1.5+r()*10;g.strokeStyle=k%2?'rgba(255,230,170,.1)':'rgba(30,15,0,.22)';g.lineWidth=.8;g.beginPath();g.moveTo(0,gy);g.bezierCurveTo(12,gy+ra(r,-1,1),28,gy+ra(r,-1,1),T,gy+ra(r,-.6,.6));g.stroke();}
        for(let k=0;k<3;k++){g.fillStyle='rgba(20,10,0,.25)';g.fillRect(r()*T,y+2+r()*8,.9,ra(r,2,4));}
        g.fillStyle='rgba(255,235,190,.2)';g.fillRect(0,y+.5,T,1.1);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,y+12.3,T,1.04);
        if(!ship&&r()<.4){const kx=ra(r,6,34),ky=y+6.5;g.fillStyle='rgba(20,10,0,.4)';el(g,kx,ky,2.6,2.1);g.strokeStyle='rgba(20,10,0,.3)';g.lineWidth=.7;g.beginPath();g.ellipse(kx,ky,4,3.2,0,0,7);g.stroke();g.fillStyle='rgba(255,230,170,.2)';el(g,kx-.7,ky-.6,1,.7);}
        if(ship){for(let k=0;k<4;k++){const nx=5+k*10+(i%2)*4;g.fillStyle='rgba(0,0,0,.5)';el(g,nx+.4,y+7,1.5,1.5);g.fillStyle='rgba(200,170,120,.55)';el(g,nx,y+6.5,1.3,1.3);}
          if(r()<.35){g.fillStyle='rgba(220,230,220,.14)';for(let k=0;k<3;k++)g.fillRect(ra(r,2,34),y+ra(r,2,9),ra(r,3,6),1);}}
        else if(r()<.2)moss(g,r,ra(r,6,34),y+10,8,'rgba(70,120,50,.35)');}
      const ex=ra(r,6,34);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(ex,0,1,T);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(ex+1,0,.8,T);},
    stone(g,r,p,id){brick(g,r,p,id,0);},sandstone(g,r,p,id){brick(g,r,p,id,1);},
    bush(g,r,p){g.fillStyle=shade(p,-.6);g.fillRect(0,0,T,T);
      const layer=(n,rmin,rmax,sh,hi)=>{for(let i=0;i<n;i++){const x=r()*T,y=r()*T,rad=ra(r,rmin,rmax),c0=shade(p,sh+(r()-.5)*.2);t9(x,y,rad,(X,Y)=>{g.fillStyle='rgba(0,0,0,.25)';el(g,X+.8,Y+1.6,rad,rad*.95);g.fillStyle=c0;el(g,X,Y,rad,rad*.95);g.fillStyle=`rgba(255,255,255,${hi})`;el(g,X-rad*.3,Y-rad*.35,rad*.5,rad*.35);});}};
      layer(7,8,11,-.38,.05);layer(8,6,9,-.1,.08);layer(7,4,6,.12,.12);
      for(let i=0;i<20;i++){const x=r()*T,y=r()*T;t9(x,y,4,(X,Y)=>{g.fillStyle=r()<.5?shade(p,.3):shade(p,-.45);g.save();g.translate(X,Y);g.rotate(r()*6.28);el(g,0,0,2.6,1.1);g.restore();});}
      if(r()<.45){const x=ra(r,8,32),y=ra(r,8,32);for(let k=0;k<3;k++){g.fillStyle='#c93a30';el(g,x+k*3-3,y+(k%2)*2,1.7,1.7);g.fillStyle='rgba(255,255,255,.7)';el(g,x+k*3-3.5,y+(k%2)*2-.5,.5,.5);}}
      else if(r()<.25){g.fillStyle='#f4e6a0';[[0,0],[3,2]].forEach(d=>el(g,ra(r,8,32)+d[0],ra(r,8,32)+d[1],1.6,1.6));}},
    rock(g,r,p,id){const mine=id==='mine';g.fillStyle=shade(p,-.55);g.fillRect(0,0,T,T);
      const facets=[];for(let i=0;i<6;i++)facets.push([r()*T,r()*T,ra(r,8,14)]);
      facets.forEach(f=>{const x=f[0],y=f[1],s=f[2];t9(x,y,s*1.1,(X,Y)=>{const pts=[[X-s,Y+s*.4],[X-s*.5,Y-s*.8],[X+s*.4,Y-s*.9],[X+s,Y-s*.1],[X+s*.8,Y+s*.7],[X-s*.2,Y+s*.9]];
        const col=shade(p,(r()-.45)*.3),q=g.createLinearGradient(X-s,Y-s,X+s,Y+s);q.addColorStop(0,shade(col,.14));q.addColorStop(1,shade(col,-.2));g.fillStyle=q;g.beginPath();pts.forEach((pp,i)=>i?g.lineTo(pp[0],pp[1]):g.moveTo(pp[0],pp[1]));g.closePath();g.fill();
        g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.stroke();g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=1;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);g.lineTo(pts[1][0],pts[1][1]);g.lineTo(pts[2][0],pts[2][1]);g.stroke();});});
      speck(g,r,26,.2,.14,1.3);
      if(r()<.5)crack(g,r,ra(r,6,34),0,1.6,6,7,.35);
      if(mine){for(let i=0;i<(r()<.5?3:1);i++){const x=ra(r,5,35),y=ra(r,5,35);g.fillStyle='#e8c44a';g.fillRect(x,y,2,1.6);g.fillStyle='#fff3b0';g.fillRect(x,y,1,.8);g.fillStyle='#c97a3a';g.fillRect(x+3,y+2,1.4,1.4);}}
      else if(r()<.3){const x=ra(r,8,32),y=ra(r,8,32);g.fillStyle='rgba(110,190,255,.7)';g.beginPath();g.moveTo(x,y-4);g.lineTo(x+2,y);g.lineTo(x,y+2);g.lineTo(x-2,y);g.fill();g.fillStyle='rgba(180,230,255,.7)';g.beginPath();g.moveTo(x,y-4);g.lineTo(x+2,y);g.lineTo(x,y-1);g.fill();}
      if(r()<.2)moss(g,r,ra(r,6,34),ra(r,20,36),9,'rgba(70,110,80,.3)');},
    ice(g,r,p){g.fillStyle=shade(p,-.35);g.fillRect(0,0,T,T);
      for(let i=0;i<4;i++){const x=(i%2)*20,y=(i>>1)*20,col=shade(p,(r()-.3)*.22),q=g.createLinearGradient(x,y,x+19,y+19);q.addColorStop(0,shade(col,.28));q.addColorStop(.5,col);q.addColorStop(1,shade(col,-.15));g.fillStyle=q;g.fillRect(x+1,y+1,18,18);
        g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.moveTo(x+2,y+14);g.lineTo(x+14,y+2);g.lineTo(x+18,y+2);g.lineTo(x+2,y+18);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(x+8,y+18);g.lineTo(x+18,y+8);g.lineTo(x+18,y+11);g.lineTo(x+11,y+18);g.fill();
        g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x+1,y+1,18,1.2);g.fillStyle='rgba(20,60,110,.28)';g.fillRect(x+1,y+16.5,18,1.5);
        if(r()<.5){g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=.8;g.beginPath();g.moveTo(x+ra(r,4,15),y+ra(r,4,8));g.lineTo(x+ra(r,6,15),y+ra(r,10,15));g.stroke();}
        if(r()<.4){g.fillStyle='rgba(255,255,255,.55)';el(g,x+ra(r,4,15),y+ra(r,5,14),1,1);}}
      g.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<5;i++)g.fillRect(r()*T,r()*T,1.2,1.2);},
    metal(g,r,p){const q=g.createLinearGradient(0,0,0,T);q.addColorStop(0,shade(p,.28));q.addColorStop(.15,p);q.addColorStop(1,shade(p,-.42));g.fillStyle=q;g.fillRect(0,0,T,T);
      speck(g,r,18,.12,.08,1);
      g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1.5;g.strokeRect(2,5,T-4,T-9);g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;g.strokeRect(3,6,T-6,T-11);
      const v=r();if(v<.4){g.fillStyle='rgba(8,14,22,.8)';g.fillRect(8,10,24,4);g.fillStyle=Math.random&&v<.2?'rgba(80,220,255,.75)':'rgba(255,130,80,.7)';g.fillRect(9,11,22,2);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(9,11,22,.7);}
      else if(v<.7){g.fillStyle='rgba(8,14,22,.8)';g.fillRect(9,9,22,16);g.strokeStyle='rgba(180,190,200,.55)';g.lineWidth=1.2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(11,12+i*4);g.lineTo(29,12+i*4);g.stroke();}}
      else{const px=ra(r,12,28);g.fillStyle='#4a5566';g.fillRect(px-3,0,6,T);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(px-3,0,2,T);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(px+1,0,2,T);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(px-4,16,8,2);}
      [[5,9],[T-6,9],[5,T-6],[T-6,T-6]].forEach(d=>{g.fillStyle='rgba(0,0,0,.5)';el(g,d[0]+.4,d[1]+.5,1.8,1.8);g.fillStyle=shade(p,.3);el(g,d[0],d[1],1.5,1.5);});
      if(r()<.2){g.fillStyle='rgba(150,80,30,.28)';for(let i=0;i<4;i++)el(g,ra(r,4,30),ra(r,22,36),ra(r,1.5,4),ra(r,1,2.2));}}
  };
  /* ---------- cache wariantów ---------- */
  const cache={};
  function variants(pre,kind,fn,col,n,id){const k=pre+kind+col+id;return cache[k]||(cache[k]=Array.from({length:n},(_,i)=>mk(fn,i%2?shade(col,.025):col,hseed(k)+i*97,id)));}
  function layer(grid,th,floorOv){
    const c=document.createElement('canvas');c.width=W*T*K;c.height=H*T*K;const g=c.getContext('2d');g.scale(K,K);
    const id=thId(th),fs=floorOv||th.f,NF=6,NW=4,fl=variants('f',fs,F[fs]||F.tiles,th.a,NF,id),wl=variants('w',th.w,WL[th.w]||WL.stone,th.wa,NW,id),seed=hseed(id+fs);
    const hh=(x,y,m)=>((Math.imul(x+11,73856093)^Math.imul(y+7,19349663)^seed)>>>0)%m;
    const inb=(x,y)=>x>=0&&x<W&&y>=0&&y<H,wallAt=(x,y)=>inb(x,y)&&grid[y][x]==='#',waterAt=(x,y)=>inb(x,y)&&grid[y][x]==='~',bridgeAt=(x,y)=>inb(x,y)&&grid[y][x]==='=',wet=(x,y)=>waterAt(x,y);
    const wcol=th.water||'#2f6fb0';
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const ch=grid[y][x],px=x*T,py=y*T;
      if(ch==='#'){g.save();if(hh(x,y,2)){g.translate(px+T,py);g.scale(-1,1);g.drawImage(wl[hh(x,y,NW)],0,0,T,T);}else g.drawImage(wl[hh(x,y,NW)],px,py,T,T);g.restore();}
      else if(ch==='~'||ch==='='){const q=g.createLinearGradient(px,py,px,py+T);q.addColorStop(0,shade(wcol,.06));q.addColorStop(1,shade(wcol,-.14));g.fillStyle=q;g.fillRect(px,py,T,T);
        if(ch==='~'){const deep=waterAt(x-1,y)&&waterAt(x+1,y)&&waterAt(x,y-1)&&waterAt(x,y+1);if(deep){g.fillStyle='rgba(0,20,60,.16)';g.fillRect(px,py,T,T);}
          const fo=(x0,y0,w,h,dir)=>{const f=g.createLinearGradient(dir==='h'?x0:x0,dir==='h'?y0:y0,dir==='h'?x0:x0+w,dir==='h'?y0+h:y0);};
          [[0,-1],[0,1],[-1,0],[1,0]].forEach(d=>{if(waterAt(x+d[0],y+d[1])||bridgeAt(x+d[0],y+d[1]))return;const hz=d[0]===0,x0=d[0]<0?px:d[0]>0?px+T-8:px,y0=d[1]<0?py:d[1]>0?py+T-8:py,w=hz?T:8,h=hz?8:T;
            const q2=hz?g.createLinearGradient(0,d[1]<0?y0:y0+8,0,d[1]<0?y0+8:y0):g.createLinearGradient(d[0]<0?x0:x0+8,0,d[0]<0?x0+8:x0,0);q2.addColorStop(0,'rgba(210,245,255,.55)');q2.addColorStop(.35,'rgba(170,225,245,.22)');q2.addColorStop(1,'rgba(170,225,245,0)');g.fillStyle=q2;g.fillRect(x0,y0,w,h);});}
        else{g.fillStyle='rgba(0,20,40,.3)';g.fillRect(px,py+T-5,T,5);const bq=g.createLinearGradient(0,py+3,0,py+T-3);bq.addColorStop(0,'#b07c48');bq.addColorStop(1,'#84582e');g.fillStyle=bq;g.fillRect(px,py+3,T,T-6);
          for(let i=0;i<4;i++){const bx=px+i*10;g.fillStyle=`rgba(${i%2?'0,0,0,.08':'255,230,180,.08'})`;g.fillRect(bx,py+3,10,T-6);g.fillStyle='rgba(30,15,0,.5)';g.fillRect(bx,py+3,1.4,T-6);g.fillStyle='rgba(0,0,0,.35)';el(g,bx+5,py+8,1.1,1.1);el(g,bx+5,py+T-9,1.1,1.1);
            g.strokeStyle='rgba(30,15,0,.18)';g.lineWidth=.7;g.beginPath();g.moveTo(bx+3,py+5);g.lineTo(bx+3.5,py+T-5);g.moveTo(bx+7,py+5);g.lineTo(bx+6.5,py+T-5);g.stroke();}
          g.fillStyle='rgba(255,255,255,.22)';g.fillRect(px,py+3,T,2);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(px,py+T-4,T,1.4);g.fillStyle='#3a2410';g.fillRect(px,py+3,T,1);}}
      else{g.drawImage(fl[hh(x,y,NF)],px,py,T,T);}}
    /* przejścia i cieniowanie */
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const ch=grid[y][x],px=x*T,py=y*T;
      if(ch==='#'){const up=!wallAt(x,y-1),dn=y+1<H&&!wallAt(x,y+1),lf=x>0&&!wallAt(x-1,y),rt=x+1<W&&!wallAt(x+1,y);
        if(up){const q=g.createLinearGradient(0,py,0,py+4);q.addColorStop(0,'rgba(255,255,255,.3)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(px,py,T,4);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(px,py,T,1);}
        if(dn){const q=g.createLinearGradient(0,py+T-9,0,py+T);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=q;g.fillRect(px,py+T-9,T,9);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(px,py+T-1.5,T,1.5);}
        if(lf){g.fillStyle='rgba(255,255,255,.18)';g.fillRect(px,py,1.5,T);}
        if(rt){const q=g.createLinearGradient(px+T-5,0,px+T,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=q;g.fillRect(px+T-5,py,5,T);}
        if(!up&&!dn&&!lf&&!rt){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(px,py,T,T);}
        else if(!dn&&!up){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(px,py,T,T);}}
      else if(ch==='.'||ch===' '||(ch!=='~'&&ch!=='=')){
        if(hh(x,y,4)===0){const sg=hh(x+3,y+5,2);blot(g,px+20+(hh(x,y,9)-4)*2,py+20+(hh(x+1,y,9)-4)*2,ra(mul(hh(x,y,999)),14,22),sg?'0,0,0':'255,255,255',sg?.07:.05,.8);}
        if(wallAt(x,y-1)){const q=g.createLinearGradient(0,py,0,py+16);q.addColorStop(0,'rgba(0,0,0,.5)');q.addColorStop(.4,'rgba(0,0,0,.2)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(px,py,T,16);}
        if(wallAt(x-1,y)){const q=g.createLinearGradient(px,0,px+10,0);q.addColorStop(0,'rgba(0,0,0,.32)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(px,py,10,T);}
        if(wallAt(x+1,y)){const q=g.createLinearGradient(px+T,0,px+T-10,0);q.addColorStop(0,'rgba(0,0,0,.24)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(px+T-10,py,10,T);}
        if(wallAt(x,y-1)&&wallAt(x-1,y)){blot(g,px+3,py+3,12,'0,0,0',.3,1);}
        if(wallAt(x,y-1)&&wallAt(x+1,y)){blot(g,px+T-3,py+3,12,'0,0,0',.25,1);}
        if(wallAt(x,y+1)){const q=g.createLinearGradient(0,py+T-4,0,py+T);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.14)');g.fillStyle=q;g.fillRect(px,py+T-4,T,4);}
        [[0,-1],[0,1],[-1,0],[1,0]].forEach(d=>{if(!wet(x+d[0],y+d[1]))return;const hz=d[0]===0,x0=d[0]>0?px+T-9:px,y0=d[1]>0?py+T-9:py,w=hz?T:9,h=hz?9:T;
          const q=hz?g.createLinearGradient(0,d[1]<0?y0:y0+9,0,d[1]<0?y0+9:y0):g.createLinearGradient(d[0]<0?x0:x0+9,0,d[0]<0?x0+9:x0,0);q.addColorStop(0,'rgba(20,30,50,.4)');q.addColorStop(.3,'rgba(30,40,40,.2)');q.addColorStop(1,'rgba(30,40,40,0)');g.fillStyle=q;g.fillRect(x0,y0,w,h);});}}
    if(th.tint){g.fillStyle=th.tint;g.fillRect(0,0,W*T,H*T);}
    return c;}
  function water(g,x,y,t,col){const X=x*T,Y=y*T;g.fillStyle=col;g.globalAlpha=.4;g.fillRect(X,Y,T,T);g.globalAlpha=1;
    g.save();g.beginPath();g.rect(X,Y,T,T);g.clip();g.lineCap='round';
    const a=Math.sin(t*2+x*.9+y*.5)*3,b=Math.cos(t*1.7+x*.6+y*.9)*3,c2=Math.sin(t*1.3+x*1.7+y*1.1)*2.5;
    g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1.8;
    g.beginPath();g.moveTo(X+4,Y+12+a);g.quadraticCurveTo(X+12,Y+8+a,X+21,Y+12+a);g.quadraticCurveTo(X+27,Y+15+a,X+32,Y+12+a);g.stroke();
    g.beginPath();g.moveTo(X+10,Y+29+b);g.quadraticCurveTo(X+19,Y+25+b,X+28,Y+29+b);g.quadraticCurveTo(X+33,Y+31+b,X+38,Y+28+b);g.stroke();
    g.strokeStyle='rgba(0,30,70,.18)';g.lineWidth=1.4;g.beginPath();g.moveTo(X+2,Y+21+c2);g.quadraticCurveTo(X+9,Y+18+c2,X+16,Y+21+c2);g.stroke();
    g.beginPath();g.moveTo(X+22,Y+37-c2);g.quadraticCurveTo(X+28,Y+34-c2,X+35,Y+37-c2);g.stroke();
    const s=Math.sin(t*3.1+x*5.3+y*3.7);if(s>.82){g.fillStyle='rgba(255,255,255,'+(s-.7)*2.2+')';g.fillRect(X+8+((x*7+y*3)%20),Y+6+((x*5+y*11)%24),2,2);}
    const s2=Math.sin(t*2.3+x*2.9+y*6.1);if(s2>.85){g.fillStyle='rgba(255,255,255,'+(s2-.75)*2+')';g.fillRect(X+4+((x*11+y*5)%28),Y+4+((x*3+y*7)%30),1.6,1.6);}
    g.restore();}
  let vig=null;
  function vignette(){if(vig)return vig;vig=document.createElement('canvas');vig.width=W*T;vig.height=H*T;const g=vig.getContext('2d');
    const q=g.createRadialGradient(W*T/2,H*T/2,H*T*.35,W*T/2,H*T/2,W*T*.62);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.7,'rgba(5,3,12,.2)');q.addColorStop(1,'rgba(5,3,12,.5)');g.fillStyle=q;g.fillRect(0,0,W*T,H*T);return vig;}
  return{K,TH,layer,water,vignette,floors:Object.keys(F),walls:Object.keys(WL)};
})();
