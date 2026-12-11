"use strict";
/* ===== Silnik gry ===== */
Art.flat=new Set(['rug','flower','tuft','bones','rope']);(Art.flatKinds||[]).forEach(k=>Art.flat.add(k));
const Eng=(function(){
  const cv=document.getElementById('c'),ctx=cv.getContext('2d'),K=Tex.K,MAPH=T*H,MW=W*T,PW=200,CW=MW+PW,CH=MAPH;
  cv.width=CW*K;cv.height=CH*K;
  let L=null,S=null,mode='off',hooks={},opts={sound:true,touch:'auto'},msg=null,lockUI=null,paused=false,overlay=false,last=0,raf=0,toast=null,touchOn=false;
  const jv={x:0,y:0};
  const held=[],DIRS={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
  const $=id=>document.getElementById(id);
  function fit(){const s=Math.min(innerWidth/CW,innerHeight/CH);cv.style.width=CW*s+'px';cv.style.height=CH*s+'px';}
  addEventListener('resize',fit);fit();
  /* ---- dźwięk ---- */
  let ac=null;
  function beep(f=440,d=.08,type='square',v=.05){if(!opts.sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
    const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.stop(ac.currentTime+d);}catch(e){}}
  const melody=(a,v)=>a.forEach((f,i)=>setTimeout(()=>beep(f,.2,'triangle',v||.08),i*120));
  /* ---- budowa stanu ---- */
  const DEC={wood:['candle','vase','pot','barrel','sack','chair','bench'],forest:['flower','flower','tuft','tuft','tuft','rock','bush','mushroom','stump','tree'],
    cave:['rock','rock','mushroom','stalag','bones'],dock:['rope','barrel','sack','anchor','rock','crate2'],desert:['cactus','rock','bones','tuft','skull'],
    ruins:['pillar','rock','skull','pot','bones'],hall:['vase','candle','statue','bench','bookpile','pot'],castle:['vase','candle','statue','bench'],
    snow:['pine','pine','rock','snowman','sack'],ice:['rock','stalag','sack'],ship:['barrel','rope','anchor','cannon','crate2','wheel','sack'],
    lab:['beaker','crate2','tank','console','beaker'],temple:['pillar','statue','vase','candle'],mine:['rock','cart','mushroom','stalag','barrel','sack'],tower:['cog','candle','bookpile','pot','vase']};
  const KEYS=['Zardzewiały klucz','Mosiężny klucz','Srebrny klucz','Pozłacany klucz','Ząbkowany klucz','Mały kluczyk','Stary klucz','Kościany klucz'];
  const NOTHING=['Nic tutaj nie ma.','Nic ciekawego.','Tylko kurz i pajęczyny.','Pusto.','Nic nie znalazłeś.','Szukasz… i nic.','Wygląda na to, że ktoś już tu szukał.','Nic z tego.'];
  const OPEN=['forest','desert','dock','snow','ruins'];
  const FW={wood:['painting','window','wshelf','mirror','antlers','cabinet'],hall:['painting','banner','shield','rack','wshelf','mapw'],castle:['painting','banner','shield','rack','mapw'],temple:['banner','chains','mapw','painting','mirror'],
    tower:['clock','mapw','wshelf','window','mirror'],lab:['screenw','mapw','cabinet','window'],ship:['window','mapw','rack','lantern','cabinet'],mine:['lantern','chains','pickw','rack','mapw'],cave:['chains','lantern'],ice:['lantern','chains']};
  const TK=()=>Art.themeKinds||{},ex=a=>a.filter(k=>typeof Art[k]==='function'),uniq=a=>[...new Set(a)];
  const wallKinds=th=>OPEN.includes(th)?[]:ex(uniq([...(FW[th]||[]),...(((TK().wall)||{})[th]||[])]));
  const floorKinds=th=>ex(uniq([...(DEC[th]||[]),...(((TK().floor)||{})[th]||[]),...(OPEN.includes(th)?(((TK().open)||{})[th]||[]):[])]));
  const FT={painting:['Obraz przedstawia mgliste góry. Farba trochę się łuszczy.','Portret surowego starca. Jego oczy zdają się śledzić każdy twój krok.'],window:['Przez zakurzoną szybę widać tylko szare niebo.','Okno jest zamknięte na głucho.'],mirror:['Spoglądasz w lustro. Wyglądasz na zmęczonego, ale zdeterminowanego.'],
    wshelf:['Półka z kilkoma starymi książkami i bibelotami.'],antlers:['Poroże jelenia, dumnie zawieszone nad twoją głową.'],cabinet:['Szafka zamknięta na zardzewiały zatrzask.','Szafka skrzypi, gdy ją trącasz.'],rack:['Stojak na broń. Ostrza dawno stępiły się ze starości.'],mapw:['Wyblakła mapa okolicy. Połowy napisów nie da się odczytać.'],
    chains:['Zardzewiałe łańcuchy brzęczą cicho, gdy ich dotykasz.'],lantern:['Lampa wisi na ścianie i lekko kołysze płomieniem.'],pickw:['Stary kilof zawieszony na ścianie jako pamiątka.'],screenw:['Monitor wyświetla ciąg bezsensownych znaków.'],banner:['Sztandar z wyblakłym herbem.'],shield:['Tarcza z wgniecionym herbem.'],clock:['Zegar wskazuje zupełnie inną godzinę niż reszta.'],
    barrel:['Beczka pachnie stęchlizną.'],sack:['Worek pełen czegoś sypkiego.'],crate2:['Zabita deskami skrzynia. Nie da się jej otworzyć.'],rock:['Wielki głaz. Za nim nic nie ma.'],bush:['Krzak jeżyn.'],tree:['Rozłożyste, stare drzewo.'],stump:['Pniak porośnięty mchem.'],pine:['Wysoka sosna ze śniegiem na gałęziach.'],snowman:['Bałwan z kamiennymi oczami.'],cactus:['Kaktus. Lepiej go nie dotykać.'],pillar:['Pęknięta kolumna, wyryto na niej dawno zatarte znaki.'],statue:['Posąg w zniszczonej zbroi.'],vase:['Gliniany dzban, pusty w środku.'],pot:['Doniczka z uschniętą rośliną.'],candle:['Świeca dopala się powoli.'],bench:['Ławka pokryta kurzem.'],chair:['Stare krzesło. Skrzypi.'],bookpile:['Stos starych ksiąg.'],cannon:['Zimne działo. Pachnie prochem.'],anchor:['Ciężka, zardzewiała kotwica.'],wheel:['Ster. Kręci się lekko.'],cart:['Wózek pełen skał.'],stalag:['Wilgotny stalagmit.'],mushroom:['Grzyby – nie wyglądają jadalnie.'],bones:['Kości. Lepiej nie myśleć czyje.'],skull:['Czaszka uśmiecha się szeroko.'],beaker:['Probówka z zielonym płynem.'],tank:['Zbiornik z mętnym płynem.'],console:['Konsola z migającymi diodami.'],cog:['Wielkie koło zębate.'],fountain:['Fontanna. Woda wciąż płynie.'],rope:['Zwój liny.'],tuft:['Kępa trawy.']};
  const inward=(x,y)=>x===0?[1,y]:x===W-1?[W-2,y]:y===0?[x,1]:[x,H-2];
  const sideOf=(x,y)=>x===0?'left':x===W-1?'right':y===0?'top':'bottom';
  function build(lv){
    const st={room:lv.start.room,x:lv.start.x,y:lv.start.y,rx:lv.start.x,ry:lv.start.y,fx:lv.start.x,fy:lv.start.y,dir:'down',moving:false,prog:0,cool:0,fade:0,
      flags:{},inv:{},cyc:{},rooms:{},seq:{},found:0,findsTotal:0,money:0,timed:{},speedT:0,bonus:0,doorT:0,noDoor:null,hints:0,time:0,done:false,
      f(n){return!!this.flags[n];},has(i){return(this.inv[i]||0)>0;},n(i){return this.inv[i]||0;}};
    for(const id in lv.rooms){const r=lv.rooms[id];st.rooms[id]={cfg:r,objs:JSON.parse(JSON.stringify(r.objs||[])),grid:null,layer:null};st.rooms[id].objs.forEach(o=>{if(o.k==='crate'){o.x0=o.x;o.y0=o.y;}});}
    const inRect=(rs,x,y)=>(rs||[]).some(r=>x>=r[0]&&x<r[0]+r[2]&&y>=r[1]&&y<r[1]+r[3]);
    const dpos={};(lv.doors||[]).forEach(d=>{(dpos[d[0]]=dpos[d[0]]||[]).push(d[1].join());(dpos[d[2]]=dpos[d[2]]||[]).push(d[3].join());});
    const okDoor=(r,p)=>{const R=lv.rooms[r],hz=p[0]===0||p[0]===W-1,a=hz?p[1]:p[0],lim=hz?H-3:W-3;if(a<2||a>lim)return false;const q=inward(p[0],p[1]);
      if(inRect(R.w,q[0],q[1])||inRect(R.wat,q[0],q[1])||(dpos[r]||[]).includes(p.join()))return false;
      return!(R.objs||[]).some(o=>q[0]>=o.x&&q[0]<o.x+(o.w||1)&&q[1]>=o.y&&q[1]<o.y+(o.h||1));};
    (lv.doors||[]).forEach((d,n)=>{let[a,pa,b,pb,op]=d;const o=op||{},fl=o.flag||(o.lock?'dr'+n:undefined);
      if(sideOf(pa[0],pa[1])===sideOf(pb[0],pb[1])){const sd=sideOf(pb[0],pb[1]),hz=sd==='left'||sd==='right',fx=sd==='left'?W-1:sd==='right'?0:null,fy=sd==='top'?H-1:sd==='bottom'?0:null;
        for(const off of[0,1,-1,2,-2,3,-3,4,-4]){const c=hz?[fx,pb[1]+off]:[pb[0]+off,fy];if(okDoor(b,c)){dpos[b]=(dpos[b]||[]).filter(z=>z!==pb.join());dpos[b].push(c.join());pb=c;break;}}}
      const mk=(r,p,to,q)=>{const t=inward(q[0],q[1]);st.rooms[r].objs.push({k:'door',x:p[0],y:p[1],to,tx:t[0],ty:t[1],flag:fl,lock:o.lock,style:o.style||(st.rooms[r].cfg.theme==='forest'||st.rooms[r].cfg.theme==='desert'||st.rooms[r].cfg.theme==='snow'?'path':'wood'),msg:o.msg,side:sideOf(p[0],p[1])});};
      mk(a,pa,b,pb);mk(b,pb,a,pa);});
    for(const id in st.rooms){const R=st.rooms[id];R.objs.forEach(m=>{if(m.k==='mob'&&m.guard){const d=R.objs.find(q=>q.k==='door'&&q.to===m.guard);if(d){const t=inward(d.x,d.y);m.x=t[0];m.y=t[1];}}});}
    for(const id in st.rooms){const R=st.rooms[id];R.grid=mkGrid(R);scatter(st,lv,id,R);
      R.objs.forEach(o=>{if(o.k==='cycle'){(st.cyc[o.grp]=st.cyc[o.grp]||[])[o.i]=o.s0||0;}});}
    const cand=[];for(const id in st.rooms)st.rooms[id].objs.forEach(o=>{if(o.fur)cand.push(o);});
    for(let i=cand.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[cand[i],cand[j]]=[cand[j],cand[i]];}
    const N=Math.min(lv.finds||0,cand.length);cand.slice(0,N).forEach((o,i)=>o.find=i);st.findsTotal=N;
    const NC=Math.min(lv.coins===undefined?5+Math.floor(lv.id/2):lv.coins,cand.length-N);cand.slice(N,N+NC).forEach(o=>o.coin=1+(Math.random()*3|0));
    /* przyjazne stworki z boostami – losowe miejsca */
    const rids=shuf(Object.keys(st.rooms).filter(r=>!st.rooms[r].cfg.dark),Math.random),ncrit=lv.crits===undefined?2:lv.crits;
    for(let c=0,ri=0;c<ncrit&&rids.length&&ri<12;ri++){const id=rids[ri%rids.length],R=st.rooms[id],op=OPEN.includes(R.cfg.theme),x=1+(Math.random()*(W-2)|0),y=1+(Math.random()*(H-2)|0);
      if(R.grid[y][x]!=='.'||R.objs.some(o=>o.x<=x&&x<o.x+(o.w||1)&&o.y<=y&&y<o.y+(o.h||1))||(id===st.room&&Math.abs(x-lv.start.x)+Math.abs(y-lv.start.y)<4))continue;
      const bs=['speed','time','coins'][Math.random()*3|0],kind=op?{speed:'rabbit',time:'fairy',coins:'butterfly'}[bs]:{speed:'firefly',time:'fairy',coins:'firefly'}[bs];
      R.objs.push({k:'crit',kind,boost:bs,x,y});c++;}
    st.rooms&&Object.values(st.rooms).forEach(R=>R.objs.forEach(o=>{if(o.k==='mob')o.hide='mob_'+(o.id||o.x+'_'+o.y);}));
    return st;}
  function mkGrid(R){const r=R.cfg,g=[];for(let y=0;y<H;y++){g.push([]);for(let x=0;x<W;x++)g[y].push(x===0||y===0||x===W-1||y===H-1?'#':'.');}
    const fill=(a,ch)=>{for(let y=a[1];y<a[1]+a[3];y++)for(let x=a[0];x<a[0]+a[2];x++)if(x>0&&y>0&&x<W-1&&y<H-1)g[y][x]=ch;};
    (r.w||[]).forEach(a=>fill(a,'#'));(r.wat||[]).forEach(a=>fill(a,'~'));(r.br||[]).forEach(a=>fill(a,'='));
    R.objs.forEach(o=>{if(o.k==='door')g[o.y][o.x]='.';});return g;}
  function reach(R,from,extra){const seen=new Set(),q=from.slice();const blk=new Set(extra);R.objs.forEach(o=>{if(isSolidStatic(o))for(let j=0;j<(o.h||1);j++)for(let i=0;i<(o.w||1);i++)blk.add((o.x+i)+','+(o.y+j));});
    from.forEach(p=>seen.add(p));let n=0;while(q.length){const p=q.pop(),[x,y]=p.split(',').map(Number);n++;
      for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(nx<0||ny<0||nx>=W||ny>=H||seen.has(k))continue;const ch=R.grid[ny][nx];if(ch==='#'||ch==='~'||blk.has(k))continue;seen.add(k);q.push(k);}}return n;}
  function isSolidStatic(o){if(o.k==='item'||o.k==='plate'||o.k==='dig'||o.k==='crit')return false;if(o.k==='deco')return o.solid!==false&&!Art.flat.has(o.a)&&!o.wall;return true;}
  function shuf(a,rnd){a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;}
  function scatter(st,lv,id,R){const cfg=R.cfg,rnd=mul(hseed(lv.id+id)),open=OPEN.includes(cfg.theme),pick=a=>a[rnd()*a.length|0],kinds=cfg.decor&&cfg.decor.k||floorKinds(cfg.theme),
      n=cfg.decor===false?0:(cfg.decor&&cfg.decor.n!==undefined?cfg.decor.n:(open?18:5));
    const anchors=R.objs.filter(o=>o.k==='door').map(o=>o.tx+','+o.ty);if(st.room===id)anchors.push(lv.start.x+','+lv.start.y);
    const near=(x,y)=>R.objs.some(o=>!o.wall&&x>=o.x-1&&x<=o.x+(o.w||1)&&y>=o.y-1&&y<=o.y+(o.h||1))||(st.room===id&&Math.abs(x-lv.start.x)<2&&Math.abs(y-lv.start.y)<2);
    if(cfg.wd){const ws=[].concat(cfg.wd),doors=R.objs.filter(o=>o.k==='door'&&o.y===0).map(o=>o.x);
      [3,8,13,17].forEach((x,i)=>{if(doors.some(d=>Math.abs(d-x)<2))return;R.objs.push({k:'deco',a:ws[i%ws.length],x,y:0,wall:true,solid:false,col:i%2?'#8e2f3a':'#3b4a8a'});});}
    const snowy=cfg.theme==='snow'||cfg.theme==='ice',cnts={},cap=k=>Art.flat.has(k)?6:(open?6:2);
    let cnt=reach(R,anchors,[]),placed=0,tries=0;const hasPlate=R.objs.some(q=>q.k==='plate');
    const put=(x,y,k)=>{if(x<1||y<1||x>W-2||y>H-2||R.grid[y][x]!=='.'||near(x,y)||R.objs.some(o=>o.x===x&&o.y===y))return false;
      const o={k:'deco',a:k,x,y,solid:!Art.flat.has(k),dec:1};if(snowy){o.col='#dfe8f0';o.snow=1;}if(open&&o.solid)o.fur=1;
      if(o.solid){if(hasPlate)return false;R.objs.push(o);const c=reach(R,anchors,[]);if(c!==cnt-1){R.objs.pop();return false;}cnt=c;}else R.objs.push(o);cnts[k]=(cnts[k]||0)+1;return true;};
    if(kinds.length)while(placed<n&&tries++<600){const k=pick(kinds);if((cnts[k]||0)>=cap(k))continue;if(put(1+(rnd()*(W-2)|0),1+(rnd()*(H-2)|0),k))placed++;}
    if(open&&kinds.length&&!hasPlate){const sk=kinds.filter(k=>!Art.flat.has(k));for(let c=0;c<4&&sk.length;c++){const k=pick(sk),sx=1+(rnd()*(W-2)|0),sy=1+(rnd()*(H-2)|0);if(!put(sx,sy,k))continue;
        for(let m=0;m<3;m++){const[dx,dy]=pick([[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]]);put(sx+dx,sy+dy,k);}}}
    furnish(st,lv,id,R,rnd);
  }
  function furnish(st,lv,id,R,rnd){const cfg=R.cfg,pick=a=>a[rnd()*a.length|0],open=OPEN.includes(cfg.theme);
    const wk=shuf(wallKinds(cfg.theme),rnd),nW=cfg.fw!==undefined?cfg.fw:(wk.length?Math.min(wk.length,5):0),dtop=R.objs.filter(o=>o.k==='door'&&o.y===0).map(o=>o.x),used=R.objs.filter(o=>o.wall).map(o=>o.x);let t=0,pl=0,wi=0;
    while(pl<nW&&t++<160&&wk.length){const x=2+(rnd()*16|0);if(dtop.some(d=>Math.abs(d-x)<2)||used.some(u=>Math.abs(u-x)<3)||R.grid[0][x]!=='#'||R.grid[1][x]!=='.')continue;
      if(R.objs.some(o=>x>=o.x&&x<o.x+(o.w||1)&&1>=o.y&&1<o.y+(o.h||1)))continue;const k=wk[wi++%wk.length];R.objs.push({k:'deco',a:k,x,y:0,wall:true,solid:false});used.push(x);pl++;}
    if(open||R.objs.some(q=>q.k==='plate'))return;
    const ek=floorKinds(cfg.theme).filter(k=>!Art.flat.has(k)),nE=cfg.fe!==undefined?cfg.fe:(ek.length?6:0);if(!ek.length)return;
    const A=R.objs.filter(o=>o.k==='door').map(o=>inward(o.x,o.y).join(','));if(st.room===id)A.push(lv.start.x+','+lv.start.y);
    const near=(x,y)=>R.objs.some(o=>!o.wall&&x>=o.x-1&&x<=o.x+(o.w||1)&&y>=o.y-1&&y<=o.y+(o.h||1))||(st.room===id&&Math.abs(x-lv.start.x)<2&&Math.abs(y-lv.start.y)<2);
    let cnt=reach(R,A,[]),placed=0;t=0;const snowy=cfg.theme==='snow'||cfg.theme==='ice',cn={};
    while(placed<nE&&t++<300){const side=rnd()*4|0,x=side===0?1:side===1?W-2:1+(rnd()*(W-2)|0),y=side===2?1:side===3?H-2:1+(rnd()*(H-2)|0);
      if(R.grid[y][x]!=='.'||near(x,y))continue;const k=pick(ek);if((cn[k]||0)>=2)continue;const o={k:'deco',a:k,x,y,solid:true,fur:1};if(snowy){o.col='#dfe8f0';o.snow=1;}
      R.objs.push(o);const c=reach(R,A,[]);if(c!==cnt-1){R.objs.pop();continue;}cnt=c;cn[k]=(cn[k]||0)+1;placed++;}
  }
  /* ---- pomocnicze ---- */
  const cur=()=>S.rooms[S.room];
  const open=o=>!o.flag||S.f(o.flag);
  const vis=o=>(!o.req||S.f(o.req))&&(!o.hide||!S.f(o.hide));
  function solid(o){switch(o.k){case'item':case'plate':case'dig':case'crit':return false;case'door':case'gate':return!open(o);case'deco':return o.solid!==false&&!Art.flat.has(o.a)&&!o.wall;default:return true;}}
  function objAt(x,y,pred){for(const o of cur().objs){if(x>=o.x&&x<o.x+(o.w||1)&&y>=o.y&&y<o.y+(o.h||1)&&vis(o)&&(!pred||pred(o)))return o;}return null;}
  const tileCh=(x,y)=>(cur().grid[y]||[])[x]||'#';
  const blocked=(x,y)=>{const c=tileCh(x,y);return c==='#'||c==='~'||!!objAt(x,y,solid);};
  const iname=i=>(L.items[i]||[i])[0];
  function setF(n){S.flags[n]=1;}
  function give(spec){const out=[];[].concat(spec||[]).forEach(s=>{const[i,n]=String(s).split(':');S.inv[i]=(S.inv[i]||0)+(+n||1);out.push(iname(i));});beep(660,.1,'triangle',.08);setTimeout(()=>beep(880,.14,'triangle',.08),90);
    return out.length?['Zdobyto: '+out.join(', ')]:[];}
  function say(lines,scene,cb){lines=[].concat(lines);if(scene&&!scene.bg)scene.bg=cur().cfg.theme;msg={lines,i:0,t:0,scene:scene||null,cb:cb||null};}
  function advance(){if(!msg)return;const l=msg.lines[msg.i];if(msg.t*55<l.length){msg.t=1e9;return;}msg.i++;msg.t=0;beep(520,.03,'square',.03);
    if(msg.i>=msg.lines.length){const c=msg.cb;msg=null;if(c)c();}}
  function tell(t){toast={t,age:0};}
  /* ---- zamek ---- */
  function ask(spec,okcb){const n=spec.code.length,letters=spec.chars==='letters',vals=Array(n).fill(0);let sel=0;
    const box=$('digits');box.innerHTML='';$('lockTitle').textContent=spec.title||(letters?'Zamek literowy':'Zamek szyfrowy');$('lockmsg').textContent='';
    const ch=v=>letters?String.fromCharCode(65+v):String(v),mod=letters?26:10;
    const cols=[];for(let i=0;i<n;i++){const c=document.createElement('div');c.className='col';const u=document.createElement('button'),d=document.createElement('div'),m=document.createElement('button');
      u.textContent='▲';m.textContent='▼';d.className='dg';c.append(u,d,m);box.appendChild(c);cols.push(d);
      u.onclick=()=>{vals[i]=(vals[i]+1)%mod;sel=i;draw();beep(520,.04);};m.onclick=()=>{vals[i]=(vals[i]+mod-1)%mod;sel=i;draw();beep(440,.04);};}
    function draw(){cols.forEach((d,i)=>{d.textContent=ch(vals[i]);d.parentNode.classList.toggle('sel',i===sel);});}
    function submit(){const v=vals.map(ch).join('');if(v===spec.code.toUpperCase()){close();beep(660,.12,'triangle',.08);okcb();}else{$('lockmsg').textContent='Zamek nie ustępuje... Zły kod.';beep(120,.25,'sawtooth',.07);}}
    function close(){lockUI=null;$('lock').classList.remove('on');}
    lockUI={key(e){if(e.code==='Escape'){close();return;}if(e.code==='Enter'){submit();return;}
        if(!letters&&/^(Digit|Numpad)\d$/.test(e.code)){vals[sel]=+e.code.slice(-1);sel=Math.min(n-1,sel+1);draw();beep(520,.04);return;}
        if(letters&&/^Key[A-Z]$/.test(e.code)){vals[sel]=e.code.charCodeAt(3)-65;sel=Math.min(n-1,sel+1);draw();beep(520,.04);return;}
        if(e.code==='ArrowLeft')sel=(sel+n-1)%n;if(e.code==='ArrowRight')sel=(sel+1)%n;if(e.code==='ArrowUp')vals[sel]=(vals[sel]+1)%mod;if(e.code==='ArrowDown')vals[sel]=(vals[sel]+mod-1)%mod;draw();}};
    $('okb').onclick=submit;$('cancelb').onclick=close;held.length=0;draw();$('lock').classList.add('on');}
  /* ---- interakcje ---- */
  const NOTEPROP={sign:'sign',book:'book',tablet:'tablet',paper:'paper',screen:'screen'};
  function tryUnlock(o){const lk=o.lock,sc={pose:'door',prop:o.k==='door'?'door':'gate',style:o.style};
    if(lk&&lk.item){if(S.has(lk.item)){setF(o.flag);if(lk.use)S.inv[lk.item]--;beep(500,.1,'triangle',.08);say(lk.ok||'Przekręcasz klucz w zamku. Klik! Przejście stoi otworem.',{...sc,open:1,cap:'Otwierasz'});}
      else{say(lk.msg||o.msg||'Zamknięte. Potrzebujesz odpowiedniego klucza.',{pose:'think',prop:sc.prop,cap:'Zamknięte'});}}
    else if(lk&&lk.code)ask(lk,()=>{setF(o.flag);say(lk.ok||'Klik! Zamek ustąpił i przejście jest wolne.',{...sc,open:1,cap:'Otwierasz'});});
    else say(o.msg||'Coś blokuje przejście. Gdzieś musi być jakiś mechanizm...',{pose:'think',prop:sc.prop,cap:'Zamknięte'});}
  function trade(o){const tr=o.trade,fl='tr_'+(o.id||o.x+'_'+o.y),isN=o.k==='npc',sc=isN?{pose:'talk',npc:o.look,cap:o.name}:{pose:'think',prop:o.a||'bench',cap:o.name||'Warsztat'};
    if(S.f(fl))return say(o.after||o.lines||'...',sc);
    const want=tr.want||{},ok=Object.keys(want).every(i=>S.n(i)>=want[i]);
    if(ok){Object.keys(want).forEach(i=>{if(!tr.keep)S.inv[i]-=want[i];});setF(fl);if(tr.sets)setF(tr.sets);
      say([...(tr.done||['Dziękuję!']),...give(tr.give)],isN?{...sc,pose:'talk'}:{pose:'open',prop:o.a||'bench',cap:sc.cap});}
    else{const pr=Object.keys(want).map(i=>iname(i)+' '+Math.min(S.n(i),want[i])+'/'+want[i]).join(', ');say([...(tr.ask||o.lines||['...']),'('+pr+')'],sc);}}
  function use(o){
    switch(o.k){
      case'note':if(o.sets)setF(o.sets);say(o.text,{pose:'read',prop:NOTEPROP[o.a||'sign'],cap:o.cap||'Czytasz'});break;
      case'chest':{const fl='open_'+(o.id||o.x+'_'+o.y);if(S.f(fl))return say(o.empty||'Skrzynia jest już pusta.',{pose:'think',prop:'chest',open:1});
        const go=()=>{setF(fl);if(o.sets)setF(o.sets);say([...(o.text?[].concat(o.text):['Otwierasz skrzynię...']),...give(o.give)],{pose:'open',prop:'chest',open:1,cap:'Otwierasz skrzynię'});};
        if(o.lock&&o.lock.code)ask(o.lock,go);else if(o.lock&&o.lock.item){if(S.has(o.lock.item))go();else say(o.lock.msg||'Zamknięta na klucz.',{pose:'think',prop:'chest',cap:'Zamknięta'});}else go();break;}
      case'dig':{const fl='dug_'+o.x+'_'+o.y;if(S.f(fl))return say('Pusta dziura po wykopaliskach.',{pose:'think',prop:'dig'});
        if(o.needs&&!S.has(o.needs))return say(o.no||'Podejrzanie świeża ziemia. Przydałoby się czymś tu pokopać...',{pose:'think',prop:'dig',cap:'Hmm...'});
        setF(fl);if(o.sets)setF(o.sets);say([...[].concat(o.text||'Kopiesz...'),...give(o.give)],{pose:'dig',prop:'dig',cap:'Kopiesz'});break;}
      case'cycle':rotate(o);break;
      case'gate':case'door':if(!open(o))tryUnlock(o);break;
      case'npc':case'station':if(o.riddle)riddle(o);else if(o.trade)trade(o);else say(o.rand&&Array.isArray(o.lines)?o.lines[Math.random()*o.lines.length|0]:(o.lines||'...'),{pose:'talk',npc:o.look,cap:o.name,prop:o.a});break;
      case'goal':goal(o);break;
      case'deco':deco(o);break;
      case'btn':pressBtn(o);break;
      case'mob':mobUse(o);break;
      case'crit':critTake(o);break;
      case'crate':pull(o);break;}}
  function deco(o){
    if(o.find!==undefined&&!o.taken){o.taken=1;S.found++;const f=KEYS[o.find%KEYS.length];beep(880,.1,'triangle',.08);setTimeout(()=>beep(1175,.14,'triangle',.08),90);
      say(['Przeszukujesz…','Znalazłeś klucz! '+f+'.','Klucze: '+S.found+'/'+S.findsTotal],{pose:'pick',prop:'item',icon:'key',cap:'Klucz!'});return;}
    if(o.coin&&!o.taken){o.taken=1;S.money+=o.coin;hooks.onMoney&&hooks.onMoney(o.coin);beep(988,.07,'triangle',.07);setTimeout(()=>beep(1319,.1,'triangle',.07),70);tell('Znalazłeś '+o.coin+' $');return;}
    if(o.fur){tell(o.taken?'Już przeszukane.':NOTHING[Math.random()*NOTHING.length|0]);return;}
    if(o.text)say(o.text,{pose:o.pose||'think',prop:o.prop||'none',cap:o.cap});}
  function mobUse(o){const nm=o.name||'Zwierzę';
    if(o.needs&&S.has(o.needs)){if(o.consume)S.inv[o.needs]--;setF(o.hide);beep(600,.1,'triangle',.08);setTimeout(()=>beep(900,.15,'triangle',.08),100);say(o.ok||nm+' ucieka w popłochu!',{pose:'cheer',cap:nm+' ucieka'});}
    else say(o.no||nm+' warczy groźnie. Nie przejdziesz, dopóki go czymś nie odstraszysz.',{pose:'think',cap:nm});}
  function critTake(o){if(o.gone)return;o.gone=1;S.rooms[S.room].objs=S.rooms[S.room].objs.filter(q=>q!==o);beep(1100,.08,'sine',.07);setTimeout(()=>beep(1500,.12,'sine',.07),70);
    if(o.boost==='speed'){S.speedT=15;tell('Przyspieszenie na 15 s!');}
    else if(o.boost==='time'){S.bonus+=10;tell('Bonus: −10 s do czasu!');}
    else{const c=2+(Math.random()*3|0);S.money+=c;hooks.onMoney&&hooks.onMoney(c);tell('Stworek podarował Ci '+c+' $');}}
  function riddle(o){const R=o.riddle,fl='rd_'+(o.id||o.x+'_'+o.y),sc={pose:'talk',npc:o.look,cap:o.name};
    if(S.f(fl))return say(R.after||'Już mi pomogłeś. Dziękuję!',sc);
    say(R.q,sc,()=>ask(R.lock,()=>{setF(fl);if(R.sets)setF(R.sets);say([...(R.done||['Brawo! Zgadza się!']),...give(R.give)],{...sc,pose:'cheer'});}));}
  function solved(P,grp){setF(P.sets);melody([330,440,554,659]);
    if(P.timer){S.timed[P.sets]={t:P.timer,grp};tell('Przejście otwarte! Masz '+P.timer+' s.');}else say(P.msg||'Mechanizm kliknął! Coś się otworzyło.',{pose:'cheer',cap:'Udało się!'});}
  function resetPuz(grp){S.seq[grp]=[];Object.values(S.rooms).forEach(R=>R.objs.forEach(o=>{if(o.k==='cycle'&&o.grp===grp)S.cyc[grp][o.i]=o.s0||0;}));}
  function pressBtn(o){const P=(L.puzzles||{})[o.grp];if(!P||S.f(P.sets)){tell(P&&S.timed[P.sets]?'Śpiesz się, przejście jest otwarte!':'Przycisk nie reaguje.');return;}const q=S.seq[o.grp]=S.seq[o.grp]||[];q.push(o.i);beep(300+o.i*90,.12,'triangle',.08);
    if(q.every((v,k)=>v===P.seq[k])){if(q.length===P.seq.length)solved(P,o.grp);else tell('Dobrze… ('+q.length+'/'+P.seq.length+')');}
    else{S.seq[o.grp]=[];beep(120,.3,'sawtooth',.08);tell('Zła kolejność – mechanizm się resetuje.');}}
  function rotate(o){const P=(L.puzzles||{})[o.grp];if(P&&S.f(P.sets)){tell('Mechanizm zastygł.');return;}
    if(o.needs&&!S.has(o.needs)){say(o.no||'Czegoś tu brakuje, żeby to uruchomić.',{pose:'think',cap:'Hmm...'});return;}
    const a=S.cyc[o.grp];a[o.i]=(a[o.i]+1)%o.n;beep(300+a[o.i]*110,.1,'triangle',.08);
    if(P&&P.sol.every((v,i)=>a[i]===v))solved(P,o.grp);}
  function goal(o){const need=o.need||[],needF=o.needF||[],miss=need.filter(i=>!S.has(i)).map(iname),sc={prop:o.prop||(o.a==='boat'?'boat':o.a==='portal'?'portal':'door')};
    if(miss.length||needF.some(f=>!S.f(f))){return say([...[].concat(o.no||'Jeszcze nie jesteś gotowy.'),...(miss.length?['Brakuje: '+miss.join(', ')]:[])],{pose:'think',...sc,cap:'Jeszcze nie...'});}
    S.done=true;say(o.ok,{pose:'cheer',...sc,sail:1,oar:1,cap:'Sukces!'},()=>{mode='won';melody([523,659,784,1047],.09);
      const pen=S.hints*(L.penalty===undefined?20:L.penalty),secs=Math.max(1,Math.floor(S.time)-S.bonus);hooks.onWin&&hooks.onWin({money:S.money,bonus:S.bonus,secs,hints:S.hints,penalty:pen,total:secs+pen,finds:S.found,fmax:S.findsTotal});});}
  function interact(){if(S.moving||msg||lockUI)return;const[dx,dy]=DIRS[S.dir];
    const o=objAt(S.x+dx,S.y+dy,o=>o.k!=='item'&&o.k!=='plate'&&(o.k!=='deco'||o.text||o.fur)&&!(o.k==='door'&&open(o)));if(o){beep(330,.05,'square',.04);use(o);}}
  /* ---- podpowiedzi ---- */
  function hint(){if(msg||lockUI||S.moving||S.done)return;
    if(!L.hints)return say('Na tym poziomie nie ma żadnych podpowiedzi. Radź sobie sam!',{pose:'think',cap:'Brak podpowiedzi'});
    if(L.hints<99&&S.hints>=L.hints)return say('Wykorzystałeś wszystkie podpowiedzi na tym poziomie.',{pose:'think',cap:'Brak podpowiedzi'});
    const pen=L.penalty===undefined?20:L.penalty;
    if(performance.now()-(S.armed||0)>4000){S.armed=performance.now();return tell(pen?'Podpowiedź kosztuje +'+pen+' s. Naciśnij H jeszcze raz.':'Naciśnij H jeszcze raz, aby użyć podpowiedzi.');}
    S.armed=0;const st=(L.steps||[]).find(s=>!s[0](S));S.hints++;
    say(st?st[1]:'Wygląda na to, że masz już wszystko. Spróbuj użyć celu poziomu!',{pose:'think',cap:'Podpowiedź '+S.hints+(L.hints<99?'/'+L.hints:'')});}
  /* ---- ruch ---- */
  function checkPlates(){const R=cur(),cfg=R.cfg;
    R.objs.forEach(p=>{if(p.k==='plate'&&p.sets&&!S.f(p.sets)&&R.objs.some(c=>c.k==='crate'&&c.x===p.x&&c.y===p.y)){setF(p.sets);melody([260,330,420],.08);setTimeout(()=>say(p.msg||'Płyta kliknęła. Gdzieś w oddali coś się poruszyło...',{pose:'cheer',cap:'Mechanizm!'}),250);}});
    if(!cfg.plates||S.f(cfg.plates))return;const pl=R.objs.filter(o=>o.k==='plate');
    if(pl.length&&pl.every(p=>R.objs.some(c=>c.k==='crate'&&c.x===p.x&&c.y===p.y))){setF(cfg.plates);melody([220,180,140],.08);setTimeout(()=>say(cfg.platesMsg||'Gdzieś w skale coś zazgrzytało... Przejście zostało otwarte!',{pose:'cheer',cap:'Mechanizm!'}),250);}}
function wantDir(){let dx=(held.includes('right')?1:0)-(held.includes('left')?1:0),dy=(held.includes('down')?1:0)-(held.includes('up')?1:0); 
  if(!dx&&!dy){const m=Math.hypot(jv.x,jv.y);if(m>.3){const nx=jv.x/m,ny=jv.y/m;dx=Math.abs(nx)>.55?Math.sign(nx):0;dy=Math.abs(ny)>.55?Math.sign(ny):0;}}return[dx,dy];}
  function tryMove(dx,dy){
    const mv=(ax,ay,np)=>{const nx=S.x+ax,ny=S.y+ay;
      if(ax&&ay){if(blocked(nx,ny)||blocked(S.x+ax,S.y)||blocked(S.x,S.y+ay)||objAt(nx,ny,o=>o.k==='door'))return false;}
      else{S.dir=ax?(ax>0?'right':'left'):(ay>0?'down':'up');const c=objAt(nx,ny,o=>o.k==='crate');
        if(c){if(np)return false;const cx=nx+ax,cy=ny+ay;
          if(blocked(cx,cy)||objAt(cx,cy,o=>o.k==='door')){if(!S.tipT||performance.now()-S.tipT>6000){S.tipT=performance.now();tell('Blok się zaklinował? Przycisk akcji odciąga go do siebie.');}return false;}
          c.x=cx;c.y=cy;beep(110,.12,'sawtooth',.06);checkPlates();}
        else if(blocked(nx,ny)){const d=objAt(nx,ny,o=>o.k==='door'&&!open(o)),mb=objAt(nx,ny,o=>o.k==='mob');if(d&&!S.bump){S.bump=1;tell('Zamknięte – użyj przycisku akcji.');}else if(mb&&!S.bump){S.bump=1;tell((mb.name||'Zwierzę')+' warczy! Użyj przycisku akcji.');}return false;}}
      S.bump=0;S.diag=!!(ax&&ay);if(ax&&ay)S.dir=ax>0?'right':'left';S.fx=S.x;S.fy=S.y;S.x=nx;S.y=ny;S.moving=true;S.prog=0;return true;};
    if(dx&&dy){if(mv(dx,dy))return;if(!mv(dx,0,1))mv(0,dy,1);}else mv(dx,dy);}
  function pull(o){const[dx,dy]=DIRS[S.dir],bx=S.x-dx,by=S.y-dy;
    if(Math.abs(o.x-(S.x+dx))+Math.abs(o.y-(S.y+dy))!==0||S.moving)return;
    if(blocked(bx,by)||objAt(bx,by,q=>q.k==='door')){tell('Za tobą nie ma miejsca, by odciągnąć blok.');return;}
    o.x=S.x;o.y=S.y;S.fx=S.x;S.fy=S.y;S.x=bx;S.y=by;S.moving=true;S.diag=false;S.prog=0;beep(130,.12,'sawtooth',.06);checkPlates();}
  function arrive(){const R=cur(),tg=objAt(S.x,S.y,o=>(o.k==='gate'||o.k==='door')&&o.flag&&S.timed[o.flag]);if(tg){delete S.timed[tg.flag];tell('Zdążyłeś! Przejście zostaje otwarte.');}
    const d=objAt(S.x,S.y,o=>o.k==='door');if(d){const nd=S.noDoor;if(!(S.doorT>0&&nd&&nd.room===S.room&&nd.x===d.x&&nd.y===d.y)&&open(d))return changeRoom(d.to,d.tx,d.ty);}
    const cr=objAt(S.x,S.y,o=>o.k==='crit');if(cr)critTake(cr);
    const sp=objAt(S.x,S.y,o=>o.k==='plate'&&o.step&&o.sets&&!S.f(o.sets));if(sp){setF(sp.sets);melody([260,330,420],.08);say(sp.msg||'Coś kliknęło pod twoimi stopami...',{pose:'think',cap:'Płyta naciskowa'});}
    const it=objAt(S.x,S.y,o=>o.k==='item');if(it){R.objs=R.objs.filter(o=>o!==it);const i=it.item;S.inv[i]=(S.inv[i]||0)+(it.n||1);beep(880,.1,'triangle',.08);setTimeout(()=>beep(1175,.14,'triangle',.08),90);
      const ic=(L.items[i]||[])[1];if(it.quiet)tell('Zdobyto: '+iname(i));else say(it.text?[].concat(it.text).concat('Zdobyto: '+iname(i)):['Zdobyto: '+iname(i)+(S.n(i)>1?' (masz: '+S.n(i)+')':'')],{pose:'pick',prop:'item',icon:ic,cap:'Znalezisko!'});}}
  function changeRoom(to,tx,ty){const nr=S.rooms[to];
    if(nr.cfg.dark&&L.light&&!S.has(L.light)){S.x=S.fx;S.y=S.fy;S.rx=S.x;S.ry=S.y;S.moving=false;S.cool=.4;return say(nr.cfg.darkMsg||'Tu jest zupełnie ciemno. Bez światła nie ma sensu wchodzić.',{pose:'think',cap:'Za ciemno'});}
    const from=S.room;S.room=to;S.doorT=2;const pd=nr.objs.find(o=>o.k==='door'&&o.to===from&&Math.abs(o.x-tx)+Math.abs(o.y-ty)===1);S.noDoor=pd?{room:to,x:pd.x,y:pd.y}:null;S.x=S.rx=S.fx=tx;S.y=S.ry=S.fy=ty;S.moving=false;S.fade=1;S.cool=.3;beep(240,.08,'sine',.05);
    if(nr.cfg.enter&&!S.f('seen_'+to)){setF('seen_'+to);say(nr.cfg.enter,{pose:'think',cap:nr.cfg.name});}}
  /* ---- pętla ---- */
  function update(dt){if(mode==='off')return;if(toast){toast.age+=dt;if(toast.age>2.2)toast=null;}if(msg)msg.t+=dt;if(mode!=='play'||paused||overlay)return;
    if(touchOn&&innerHeight>innerWidth)return;
    if(!S.done)S.time+=dt;if(S.fade>0)S.fade=Math.max(0,S.fade-dt*3.2);if(S.cool>0)S.cool-=dt;if(S.doorT>0)S.doorT-=dt;if(S.speedT>0)S.speedT-=dt;
    for(const f in S.timed){const z=S.timed[f];z.t-=dt;if(z.t<=0){delete S.timed[f];delete S.flags[f];resetPuz(z.grp);tell('Przejście zatrzasnęło się! Zacznij od nowa.');beep(110,.4,'sawtooth',.08);}}
    if(S.moving){S.prog+=dt*(S.speedT>0?1.45:1)*(S.diag?3.2:4.2);if(S.prog>=1){S.prog=1;S.moving=false;S.rx=S.x;S.ry=S.y;arrive();}else{S.rx=S.fx+(S.x-S.fx)*S.prog;S.ry=S.fy+(S.y-S.fy)*S.prog;}}
    else if(!msg&&!lockUI&&S.cool<=0&&!S.done){const[dx,dy]=wantDir();if(dx||dy)tryMove(dx,dy);}}
  function drawObj(o,t){const w=(o.w||1)*T,h=(o.h||1)*T,x=o.x*T,y=o.y*T,R=cur();
    switch(o.k){
      case'note':Art.draw(ctx,'note',x,y,w,h,t,{a:o.a});break;
      case'chest':Art.draw(ctx,'chest',x,y,w,h,t,{open:S.f('open_'+(o.id||o.x+'_'+o.y))});break;
      case'cycle':{const P=(L.puzzles||{})[o.grp];Art.draw(ctx,'cycle',x,y,w,h,t,{s:S.cyc[o.grp][o.i],n:o.n,a:o.a,ok:P&&S.f(P.sets)});break;}
      case'gate':if(!open(o))Art.draw(ctx,'gate',x,y,w,h,t,{style:o.style,lock:!!o.lock});break;
      case'door':Art.draw(ctx,'door',x,y,w,h,t,{side:o.side,open:open(o),style:o.style});break;
      case'crate':Art.draw(ctx,'crate',x,y,w,h,t,{});break;
      case'plate':Art.draw(ctx,'plate',x,y,w,h,t,{on:R.objs.some(c=>c.k==='crate'&&c.x===o.x&&c.y===o.y)});break;
      case'station':Art.draw(ctx,'station',x,y,w,h,t,{a:o.a});break;
      case'goal':Art.draw(ctx,'goal',x,y,w,h,t,{a:o.a,col:o.col,ok:!(o.need||[]).some(i=>!S.has(i))&&!(o.needF||[]).some(f=>!S.f(f)),sail:S.has('zagiel')||o.sail,oar:S.has('wiosla')||o.oar});break;
      case'dig':Art.draw(ctx,'dig',x,y,w,h,t,{done:S.f('dug_'+o.x+'_'+o.y)});break;
      case'item':Art.draw(ctx,'item',x,y,w,h,t,{icon:(L.items[o.item]||[])[1],x:o.x});break;
      case'npc':if(window.Sprite&&Sprite.npc){ctx.save();ctx.translate(x,y);Sprite.npc(ctx,o.look,t,o.face||'down');ctx.restore();}else Art.draw(ctx,'npcsprite',x,y,w,h,t,{look:o.look});break;
      case'mob':ctx.save();ctx.translate(x,y);Sprite.mob(ctx,o.kind,t,o.face||'left',o);ctx.restore();break;
      case'crit':ctx.save();ctx.translate(x,y+Math.sin(t*3+o.x)*2);Sprite.mob(ctx,o.kind,t,'right',{ph:(t*1.5)%1});ctx.restore();break;
      case'btn':Art.draw(ctx,'btn',x,y,w,h,t,{i:o.i,lab:o.lab,on:(S.seq[o.grp]||[]).includes(o.i)});break;
      case'deco':Art.draw(ctx,o.a,x,y,w,h,t,o);break;}}
  function wrap(text,maxW){const out=[];let cur='';text.split(' ').forEach(w=>{const tst=cur?cur+' '+w:w;if(ctx.measureText(tst).width>maxW&&cur){out.push(cur);cur=w;}else cur=tst;});if(cur)out.push(cur);return out;}
  function render(t){ctx.setTransform(K,0,0,K,0,0);ctx.clearRect(0,0,CW,CH);if(mode==='off'||!S)return;
    const R=cur(),cfg=R.cfg,th=Tex.TH[cfg.theme];if(!R.layer)R.layer=Tex.layer(R.grid,th,cfg.floor);
    ctx.drawImage(R.layer,0,0,MW,MAPH);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(R.grid[y][x]==='~')Tex.water(ctx,x,y,t,th.water||'#2f6fb0');
    const flat=[],list=[];R.objs.forEach(o=>{if(!vis(o)||(o.k==='gate'&&open(o)))return;(o.k==='item'||o.k==='plate'||o.k==='dig'||(o.k==='deco'&&Art.flat.has(o.a))?flat:list).push(o);});
    flat.forEach(o=>drawObj(o,t));
    const ents=list.map(o=>({y:o.y+(o.h||1),d:()=>drawObj(o,t)}));ents.push({y:S.ry+1.01,d:()=>{ctx.save();ctx.translate(S.rx*T,S.ry*T);if(window.Sprite&&Sprite.hero)Sprite.hero(ctx,S.dir,S.moving?S.prog:0,S.moving,window.G&&G.look,t);else Portrait.heroMap(ctx,S.dir,S.moving?S.prog:0,S.moving);ctx.restore();}});
    ents.sort((a,b)=>a.y-b.y).forEach(e=>e.d());
    ctx.globalCompositeOperation='lighter';R.objs.forEach(o=>{if(o.k==='deco'&&(o.a==='torch'||o.a==='campfire'||o.a==='candle')){const cx=o.x*T+20,cy=o.y*T+(o.a==='torch'?14:22),r=o.a==='candle'?50:95,g=ctx.createRadialGradient(cx,cy,2,cx,cy,r);g.addColorStop(0,'rgba(255,170,60,'+(.32+.06*Math.sin(t*9+o.x))+')');g.addColorStop(1,'rgba(255,120,20,0)');ctx.fillStyle=g;ctx.fillRect(cx-r,cy-r,r*2,r*2);}});
    ctx.globalCompositeOperation='source-over';
    if(cfg.dark){const cx=S.rx*T+20,cy=S.ry*T+20,r=175+Math.sin(t*6)*4,g=ctx.createRadialGradient(cx,cy,10,cx,cy,r);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.55,'rgba(0,0,0,.3)');g.addColorStop(1,'rgba(0,0,0,.96)');ctx.fillStyle=g;ctx.fillRect(0,0,MW,MAPH);
      const g2=ctx.createRadialGradient(cx,cy,5,cx,cy,r*.8);g2.addColorStop(0,'rgba(255,170,60,.14)');g2.addColorStop(1,'rgba(255,170,60,0)');ctx.fillStyle=g2;ctx.fillRect(0,0,MW,MAPH);}
    ctx.drawImage(Tex.vignette(),0,0);
    if(S.fade>0){ctx.fillStyle='rgba(0,0,0,'+S.fade+')';ctx.fillRect(0,0,MW,MAPH);}
    hud();
    if(toast){ctx.font='bold 15px "Segoe UI",Arial';const w=ctx.measureText(toast.t).width+28;ctx.fillStyle='rgba(10,12,20,.88)';rrect(ctx,MW/2-w/2,10,w,32,16);ctx.fill();ctx.strokeStyle='#c9a24b';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(toast.t,MW/2,31);}
    {const ks=Object.keys(S.timed);if(ks.length){const z=S.timed[ks[0]];ctx.font='bold 20px "Segoe UI",Arial';ctx.textAlign='left';ctx.fillStyle='rgba(10,12,20,.85)';rrect(ctx,10,10,190,34,10);ctx.fill();ctx.fillStyle=z.t<2?'#ff7a6a':'#ffd36a';ctx.fillText('⏱ Przejście: '+z.t.toFixed(1)+' s',20,34);}}
    if(msg)drawMsg(t);}
  function hud(){const x0=MW,px=x0+14,w=PW-26;ctx.fillStyle='#10141c';ctx.fillRect(x0,0,PW,MAPH);ctx.fillStyle='#c9a24b';ctx.fillRect(x0,0,2,MAPH);ctx.textAlign='left';
    ctx.font='bold 12px "Segoe UI",Arial';ctx.fillStyle='#c9a24b';ctx.fillText('POZIOM '+L.id,px,24);
    ctx.font='bold 17px "Segoe UI",Arial';ctx.fillStyle='#f2d98a';const nl=wrap(L.name,w);nl.slice(0,2).forEach((t,i)=>ctx.fillText(t,px,46+i*20));let y=46+Math.min(2,nl.length)*20+4;
    ctx.font='13px "Segoe UI",Arial';ctx.fillStyle='#b8c6de';ctx.fillText(cur().cfg.name,px,y);y+=40;
    const s=Math.floor(S.time),pen=S.hints*(L.penalty===undefined?20:L.penalty);ctx.font='bold 34px Consolas,monospace';ctx.fillStyle=S.done?'#7CFC9A':'#fff';
    ctx.fillText(String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0'),px,y);y+=22;
    ctx.font='12px "Segoe UI",Arial';ctx.fillStyle='#b8c6de';ctx.fillText(!L.hints?'Bez podpowiedzi':'Podpowiedzi: '+(L.hints>=99?S.hints+' (∞)':S.hints+'/'+L.hints),px,y);
    if(pen){y+=16;ctx.fillStyle='#e8a07a';ctx.fillText('Kara: +'+pen+' s',px,y);}
    if(S.findsTotal){y+=16;ctx.fillStyle='#e8c35a';ctx.fillText('🔑 Klucze: '+S.found+'/'+S.findsTotal,px,y);}
    y+=16;ctx.fillStyle='#8fd18f';ctx.fillText('$ '+((hooks.money?hooks.money():0))+(S.money?'  (+'+S.money+')':''),px,y);
    if(S.speedT>0){y+=16;ctx.fillStyle='#7fd0ff';ctx.fillText('Przyspieszenie: '+Math.ceil(S.speedT)+' s',px,y);}if(S.bonus){y+=16;ctx.fillStyle='#c9a2ff';ctx.fillText('Bonus czasu: −'+S.bonus+' s',px,y);}y+=14;
    ctx.fillStyle='#2b3560';ctx.fillRect(px,y-12,w,1);ctx.font='bold 11px "Segoe UI",Arial';ctx.fillStyle='#7d8597';ctx.fillText('EKWIPUNEK',px,y+6);y+=18;
    const ids=Object.keys(S.inv).filter(i=>S.inv[i]>0&&L.items[i]);
    ids.forEach(i=>{Art.icon(ctx,L.items[i][1],px-2,y,28);ctx.font='12px "Segoe UI",Arial';ctx.fillStyle='#e4e9f5';let nm=L.items[i][0];while(ctx.measureText(nm).width>w-62&&nm.length>3)nm=nm.slice(0,-2);if(nm!==L.items[i][0])nm+='…';
      ctx.fillText(nm,px+32,y+19);if(S.inv[i]>1){ctx.font='bold 12px "Segoe UI",Arial';ctx.fillStyle='#f2d98a';ctx.textAlign='right';ctx.fillText('×'+S.inv[i],px+w,y+19);ctx.textAlign='left';}y+=30;});
    if(!ids.length){ctx.font='italic 12px "Segoe UI",Arial';ctx.fillStyle='#5a6070';ctx.fillText('(pusto)',px,y+14);}
    if(!touchOn){ctx.font='11px "Segoe UI",Arial';ctx.fillStyle='#7d8597';['E / Spacja – akcja','H – podpowiedź','J – dziennik','P – pauza','M – dźwięk'].forEach((t,i)=>ctx.fillText(t,px,MAPH-86+i*16));}}
  function drawMsg(t){const bx=10,by=MAPH-176,bw=MW-20,bh=166;ctx.fillStyle='rgba(10,12,20,.95)';rrect(ctx,bx,by,bw,bh,14);ctx.fill();ctx.strokeStyle='#c9a24b';ctx.lineWidth=2;ctx.stroke();
    const l=msg.lines[msg.i],shown=Math.floor(msg.t*55),typing=shown<l.length,card=!!msg.scene;if(card)Scene.draw(ctx,bx+10,by+8,msg.scene,t,typing);
    const tx=bx+(card?224:22),tw=bw-(card?224:22)-22;let fs=22;ctx.font=fs+'px "Segoe UI",Arial';let ls=wrap(l,tw);if(ls.length>5){fs=18;ctx.font=fs+'px "Segoe UI",Arial';ls=wrap(l,tw);}
    ctx.fillStyle='#fff';ctx.textAlign='left';let n=shown;ls.forEach((s,i)=>{ctx.fillText(s.slice(0,Math.max(0,n)),tx,by+38+i*(fs+6));n-=s.length+1;});
    if(!typing){ctx.fillStyle='#f2d98a';ctx.font='13px "Segoe UI",Arial';ctx.textAlign='right';ctx.fillText((msg.i<msg.lines.length-1?'dalej':'zamknij')+' ▼  [E]',bx+bw-16,by+bh-12);}}
  function frame(now){raf=requestAnimationFrame(frame);$('rotate').classList.toggle('on',touchOn&&innerHeight>innerWidth);const dt=Math.min(.05,(now-last)/1000);last=now;update(dt);render(now/1000);}
  /* ---- wejście ---- */
  const KD={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
  const press=d=>{if(!held.includes(d))held.push(d);},rel=d=>{const i=held.indexOf(d);if(i>=0)held.splice(i,1);};
  function act(){if(mode!=='play'||paused||overlay)return;if(lockUI)return;if(msg)advance();else interact();}
  function setPause(v){if(mode!=='play')return;paused=v;$('pause').classList.toggle('on',v);held.length=0;}
  function setJournal(v){if(mode!=='play')return;overlay=v;$('journal').classList.toggle('on',v);if(v&&hooks.journal)$('jbody').innerHTML=hooks.journal();held.length=0;}
  addEventListener('keydown',e=>{if(mode==='off')return;if(lockUI){lockUI.key(e);e.preventDefault();return;}
    if(KD[e.code]||e.code==='Space')e.preventDefault();if(e.code==='Escape'||e.code==='KeyP'){if(overlay)setJournal(false);else setPause(!paused);return;}
    if(mode!=='play'||paused)return;if(overlay){if(e.code==='KeyJ')setJournal(false);return;}
    if(KD[e.code]){press(KD[e.code]);return;}if(e.repeat)return;
    if(e.code==='KeyE'||e.code==='Space'||e.code==='Enter')act();else if(e.code==='KeyH')hint();else if(e.code==='KeyJ')setJournal(true);else if(e.code==='KeyM'){opts.sound=!opts.sound;tell(opts.sound?'Dźwięk włączony':'Dźwięk wyłączony');}});
  addEventListener('keyup',e=>{if(KD[e.code])rel(KD[e.code]);});addEventListener('blur',()=>{held.length=0;});
  cv.addEventListener('pointerdown',()=>{if(msg&&!paused)advance();});
  const jz=$('joy'),jb=$('joyBase'),jk=$('joyKnob'),JR=46;let jid=null,jc=null;
  function jmove(e){let dx=e.clientX-jc.x,dy=e.clientY-jc.y;const m=Math.hypot(dx,dy);if(m>JR){dx=dx/m*JR;dy=dy/m*JR;}jk.style.transform='translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px))';jv.x=dx/JR;jv.y=dy/JR;}
  jz.addEventListener('pointerdown',e=>{e.preventDefault();if(msg&&!lockUI&&!paused&&!overlay){advance();return;}if(jid!==null)return;jid=e.pointerId;try{jz.setPointerCapture(jid);}catch(x){}
    const r=jz.getBoundingClientRect();jc={x:Math.min(Math.max(e.clientX,r.left+JR+10),r.right-JR-10),y:Math.min(Math.max(e.clientY,r.top+JR+10),r.bottom-JR-10)};
    jb.style.left=jc.x+'px';jb.style.top=jc.y+'px';jb.classList.add('on');$('joyGhost').style.opacity=0;jmove(e);});
  jz.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmove(e);});
  ['pointerup','pointercancel'].forEach(n=>jz.addEventListener(n,e=>{if(e.pointerId!==jid)return;jid=null;jv.x=jv.y=0;jb.classList.remove('on');jk.style.transform='translate(-50%,-50%)';$('joyGhost').style.opacity='';}));
  const bind=(id,fn)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();fn();});};
  bind('bAct',act);bind('bHint',()=>{if(mode==='play'&&!paused&&!overlay)hint();});bind('bJ',()=>setJournal(!overlay));bind('bPause',()=>setPause(!paused));
  $('jclose').onclick=()=>setJournal(false);
  function applyTouch(){const on=opts.touch==='on'||(opts.touch==='auto'&&(('ontouchstart'in window)||navigator.maxTouchPoints>0));touchOn=on&&mode!=='off';$('touch').classList.toggle('show',touchOn);if(!touchOn)$('rotate').classList.remove('on');}
  /* ---- API ---- */
  return{
    start(lv,h){L=lv;hooks=h||{};S=build(lv);mode='play';paused=false;overlay=false;msg=null;lockUI=null;toast=null;held.length=0;
      ['pause','journal','lock'].forEach(i=>$(i).classList.remove('on'));applyTouch();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);fit();
      say(lv.intro,{pose:'think',cap:lv.name});},
    stop(){mode='off';cancelAnimationFrame(raf);held.length=0;msg=null;lockUI=null;['pause','journal','lock'].forEach(i=>$(i).classList.remove('on'));applyTouch();},
    pause:setPause,resetCrates(){if(mode!=='play')return;const R=cur();if(S.f(R.cfg.plates||'~')){tell('Mechanizm już działa.');return;}R.objs.forEach(o=>{if(o.k==='crate'){o.x=o.x0;o.y=o.y0;}});
      if(objAt(S.x,S.y,o=>o.k==='crate')){const sp=S.rooms[S.room];}setPause(false);tell('Bloki wróciły na miejsca.');},restart(){if(L)this.start(L,hooks);},setOpts(o){Object.assign(opts,o);applyTouch();},beep,
    dbg:{S:()=>S,L:()=>L,use,say,interact,tryMove,mode:()=>mode,build,cur,solid,open,setF,give,reach:(r)=>reach(r,[],[]),arrive,hint,rotate,msg:()=>msg,advance}
  };
})();
