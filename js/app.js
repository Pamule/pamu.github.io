"use strict";
/* ===== Menu, postęp, ranking, opcje ===== */
(function(){
  const $=id=>document.getElementById(id),LV=G.LEVELS;
  const KEY='dziesiec_kluczy_v1';
  let SV={done:{},rank:{},opts:{name:'',sound:true,touch:'auto'}};
  try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)SV=Object.assign(SV,s);SV.opts=Object.assign({name:'',sound:true,touch:'auto'},SV.opts);}catch(e){}
  delete SV.unlockAll;
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV));}catch(e){}};
  if(!SV.uid){SV.uid=Array.from({length:20},()=>'abcdefghijklmnopqrstuvwxyz0123456789'[Math.random()*36|0]).join('');save();}
  /* ---- ranking online (Firebase Realtime Database przez REST) ---- */
  const DB=((window.DK_CONFIG||{}).databaseURL||'').replace(/\/+$/,'');
  async function jfetch(url,opt){const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);try{const r=await fetch(url,Object.assign({signal:c.signal},opt||{}));if(!r.ok)throw new Error('HTTP '+r.status);return await r.json();}finally{clearTimeout(t);}}
  /* punkty za poziom: 500 za ukończenie + 100 za każdą znajdźkę + do 500 za tempo względem czasu wzorcowego (par) */
  const calcPts=(l,total,finds)=>500+100*finds+Math.round(500*Math.max(0,Math.min(1,1-total/(2*(l.par||600)))));
  const myName=()=>((SV.opts.name||'Gracz').trim()||'Gracz').slice(0,14);
  function profile(){const lv={};let pts=0,finds=0,done=0;LV.forEach(l=>{const d=SV.done[l.id];if(!d||d.pts===undefined)return;lv[l.id]={p:d.pts,t:Math.round(d.best),h:d.hints||0,f:d.finds||0,m:d.fmax||0};pts+=d.pts;finds+=d.finds||0;done++;});
    return {name:myName(),pts,finds,done,ts:Date.now(),lv};}
  async function fetchBoard(){const d=await jfetch(DB+'/players.json?orderBy=%22pts%22&limitToLast=25');return Object.keys(d||{}).map(k=>Object.assign({},d[k],{uid:k})).sort((a,b)=>b.pts-a.pts||b.finds-a.finds);}
  async function submitOnline(){if(!DB)return null;
    try{await jfetch(DB+'/players/'+SV.uid+'.json',{method:'PUT',body:JSON.stringify(profile())});}catch(e){return null;}
    try{const b=await fetchBoard(),i=b.findIndex(r=>r.uid===SV.uid);return i>=0?i+1:'>25';}catch(e){return null;}}
  const fmt=s=>String(s/60|0).padStart(2,'0')+':'+String(Math.floor(s)%60).padStart(2,'0');
  const unlocked=i=>i===0||!!SV.done[LV[i-1].id];
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let curLevel=0;

  function showTab(t){document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
    document.querySelectorAll('.tab').forEach(s=>s.classList.toggle('on',s.id==='t-'+t));
    if(t==='rank')renderRank();if(t==='journal')renderJournal();if(t==='levels')renderLevels();}
  document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>showTab(b.dataset.t));

  function renderLevels(){
    const g=$('grid');g.innerHTML='';const nd=Object.keys(SV.done).length;
    $('keys').innerHTML=LV.map(l=>'<i class="'+(SV.done[l.id]?'on':'')+'"></i>').join('');
    LV.forEach((l,i)=>{const ok=unlocked(i),d=SV.done[l.id],el=document.createElement('div');el.className='lv'+(ok?'':' locked')+(d?' done':'');
      el.innerHTML='<div class="bar" style="background:'+l.col+'"></div>'+(d?'<span class="ck">✔</span>':!ok?'<span class="ck">🔒</span>':'')+
        '<div class="n" style="color:'+l.col+'">'+l.id+'</div><div class="t">'+esc(l.name)+'</div><div class="d">'+esc(l.sub)+'</div>'+
        '<div class="f"><span class="star">'+[1,2,3,4,5].map(n=>n<=l.diff?'<b>★</b>':'★').join('')+'</span><span>'+(d?'🔑 '+(d.finds||0)+'/'+(d.fmax||l.finds||0)+' · '+(d.pts||0)+' pkt':(l.hints?'💡 '+(l.hints>=99?'∞':l.hints):'bez podpowiedzi'))+'</span></div>';
      if(ok)el.onclick=()=>startLevel(i);else el.onclick=()=>{};g.appendChild(el);});}
  function rankRow(r,i,me){const lv=r.lv||{};const det=LV.filter(l=>lv[l.id]).map(l=>{const x=lv[l.id];return '<tr><td>'+l.id+'. '+esc(l.name)+'</td><td>'+fmt(x.t)+'</td><td>'+x.h+'</td><td>'+x.f+'/'+x.m+'</td><td>'+x.p+'</td></tr>';}).join('');
    return '<div class="rk'+(me?' me':'')+'"><div class="hd"><span class="p">'+(i>=0?i+1:'–')+'</span><span class="nm">'+esc(r.name)+(me?' (ty)':'')+'</span><span class="st">🔑 '+(r.finds||0)+' · '+(r.done||0)+'/10</span><b>'+r.pts+' pkt</b></div>'+
      '<div class="dt">'+(det?'<table><tr><th>Mapa</th><th>Czas</th><th>Podp.</th><th>Znajdźki</th><th>Pkt</th></tr>'+det+'</table>':'<div class="empty">Brak ukończonych map.</div>')+'</div></div>';}
  function renderRank(){const box=$('rankbox'),mine=profile();
    const foot='<p style="color:var(--mut);font-size:12px;margin-top:14px">Punkty za mapę: 500 za ukończenie + 100 za każdą znajdźkę + do 500 za tempo (czas gry z karami za podpowiedzi). Liczy się najlepszy wynik na każdej mapie. Kliknij gracza, aby zobaczyć jego mapy.</p>';
    const bind=()=>box.querySelectorAll('.rk .hd').forEach(h=>h.onclick=()=>h.parentNode.classList.toggle('open'));
    const local=note=>{box.innerHTML='<div class="empty" style="margin-bottom:10px">'+note+'</div>'+rankRow(mine,-1,true)+foot;bind();};
    if(!DB){local('Ranking lokalny (tylko to urządzenie).');return;}
    box.innerHTML='<div class="empty">Ładowanie rankingu online…</div>';
    fetchBoard().then(b=>{box.innerHTML='<div style="font-size:12px;color:var(--ok);margin-bottom:8px">● online</div>'+(b.length?b.map((r,i)=>rankRow(r,i,r.uid===SV.uid)).join(''):'<div class="empty">Nikt jeszcze nie ukończył mapy.</div>')+
        (b.some(r=>r.uid===SV.uid)||!mine.done?'':'<div style="color:var(--mut);font-size:12px;margin:10px 0 4px">Twój wynik (poza pierwszą 25):</div>'+rankRow(mine,-1,true))+foot+'<button class="btn ghost" id="rkRef">Odśwież</button>';$('rkRef').onclick=renderRank;bind();})
      .catch(()=>local('Nie udało się połączyć z rankingiem online – pokazuję wyniki lokalne.'));}
  function journalItems(upto){return LV.filter(l=>l.secret&&SV.done[l.id]&&(upto===undefined||l.id<upto));}
  function journalHTML(upto){const it=journalItems(upto);if(!it.length)return '<div class="empty">Dziennik jest pusty. Ukończ poziom, aby dostać pierwszą wskazówkę.</div>';
    return it.map(l=>'<div class="note"><small>Z poziomu '+l.id+' – '+esc(l.name)+'</small><b>'+esc(l.secret.t)+'</b><br>'+esc(l.secret.x)+'</div>').join('');}
  function renderJournal(){$('jlist').innerHTML=journalHTML();}

  /* ---- start / koniec poziomu ---- */
  const isTouch=()=>('ontouchstart'in window)||navigator.maxTouchPoints>0;
  function enterFS(){if(!isTouch()||SV.opts.touch==='off')return;try{const e=document.documentElement,rq=e.requestFullscreen||e.webkitRequestFullscreen,lock=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{});}catch(x){}};
      if(rq&&!(document.fullscreenElement||document.webkitFullscreenElement)){const r=rq.call(e);if(r&&r.then)r.then(lock).catch(()=>{});}else lock();}catch(x){}}
  function leaveOrient(){try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock();}catch(x){}}
  function startLevel(i){if(!nameOk(SV.opts.name)){askName(()=>startLevel(i));return;}curLevel=i;enterFS();$('menu').classList.add('hide');$('stage').classList.add('on');$('result').classList.remove('on');
    Eng.setOpts({sound:SV.opts.sound,touch:SV.opts.touch});
    Eng.start(LV[i],{onWin:res=>win(i,res),journal:()=>journalHTML(LV[i].id)});}
  function toMenu(){Eng.stop();leaveOrient();$('stage').classList.remove('on');$('menu').classList.remove('hide');$('result').classList.remove('on');showTab('levels');}
  function win(i,res){const l=LV[i],prev=SV.done[l.id],finds=res.finds||0,pts=calcPts(l,res.total,finds),
      better=!prev||prev.pts===undefined||pts>prev.pts,best=prev?Math.min(prev.best,res.total):res.total;
    SV.done[l.id]=better?{best:Math.min(best,res.total),hints:res.hints,pts,finds,fmax:res.fmax||0,secs:res.secs}:Object.assign({},prev,{best});
    if(better&&prev&&prev.best<res.total)SV.done[l.id].best=prev.best;save();
    const last=i===LV.length-1,tot=profile();
    $('rbox').innerHTML='<div class="big">'+(last?'WYGRAŁEŚ!':'Poziom ukończony!')+'</div><div style="color:#f2d98a;margin-bottom:10px">'+l.id+'. '+esc(l.name)+'</div>'+
      '<div class="row"><span>Czas gry</span><b>'+fmt(res.secs)+'</b></div><div class="row"><span>Podpowiedzi</span><b>'+res.hints+(res.penalty?' (+'+res.penalty+' s)':'')+'</b></div>'+
      '<div class="row"><span>Czas końcowy</span><b>'+fmt(res.total)+'</b></div><div class="row"><span>Znajdźki</span><b>'+finds+'/'+(res.fmax||0)+'</b></div>'+
      '<div class="row"><span>Punkty</span><b>'+pts+(better&&prev?' ★ rekord':'')+'</b></div><div class="row"><span>Suma punktów</span><b>'+tot.pts+'</b></div>'+
      (l.secret?'<div class="note" style="text-align:left;margin-top:14px"><small>Nowy wpis w Dzienniku</small><b>'+esc(l.secret.t)+'</b><br>'+esc(l.secret.x)+'</div>':'')+
      (res.fmax&&finds<res.fmax?'<p style="color:#9aa4c0;font-size:13px">Nie znalazłeś wszystkich znajdźek – szukaj w meblach przy ścianach!</p>':'')+
      (last?'<p style="color:#f2d98a">Zebrałeś wszystkie klucze. Dziękuję za grę!</p>':'')+
      '<div style="margin-top:12px">'+(last?'':'<button class="btn" id="rNext">Następny poziom</button>')+'<button class="btn ghost" id="rAgain">Zagraj jeszcze raz</button><button class="btn ghost" id="rMenu">Menu</button></div>';
    $('result').classList.add('on');
    if(DB){const row=document.createElement('div');row.className='row';row.innerHTML='<span>Miejsce online</span><b id="rOn">…</b>';const rows=$('rbox').querySelectorAll('.row');rows[rows.length-1].after(row);
      submitOnline().then(p=>{const e=$('rOn');if(e)e.textContent=p?'#'+p:'brak połączenia';});}
    if($('rNext'))$('rNext').onclick=()=>startLevel(i+1);$('rAgain').onclick=()=>startLevel(i);$('rMenu').onclick=toMenu;}

  $('pResume').onclick=()=>Eng.pause(false);$('pReset').onclick=()=>Eng.resetCrates();
  $('pRestart').onclick=()=>{Eng.pause(false);startLevel(curLevel);};$('pExit').onclick=toMenu;

  /* ---- opcje ---- */
  const oName=$('oName'),oSound=$('oSound'),oTouch=$('oTouch');
  oName.value=SV.opts.name||'';oSound.classList.toggle('on',SV.opts.sound);oTouch.value=SV.opts.touch;
  oName.oninput=()=>{SV.opts.name=oName.value;save();};
  oSound.onclick=()=>{SV.opts.sound=!SV.opts.sound;oSound.classList.toggle('on',SV.opts.sound);Eng.setOpts({sound:SV.opts.sound});save();if(SV.opts.sound)Eng.beep(660,.1,'triangle',.08);};
  oTouch.onchange=()=>{SV.opts.touch=oTouch.value;Eng.setOpts({touch:oTouch.value});save();};
  $('oFull').onclick=()=>{const d=document,e=d.documentElement;try{if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else(e.requestFullscreen||e.webkitRequestFullscreen||(()=>alert('Ta przeglądarka nie obsługuje pełnego ekranu. Na iPhonie użyj „Dodaj do ekranu początkowego”.'))).call(e);}catch(x){}};
  $('oReset').onclick=()=>{if(confirm('Na pewno skasować cały postęp? (Wynik online zostaje – baza nie pozwala go obniżyć.)')){SV.done={};SV.rank={};save();renderLevels();alert('Postęp skasowany.');}};
  /* ---- pytanie o nazwę przy pierwszym wejściu ---- */
  const nameOk=n=>(n||'').trim().length>=2;
  function askName(then){const ov=$('nameov'),inp=$('nameIn');inp.value=SV.opts.name||'';ov.classList.add('on');setTimeout(()=>inp.focus(),50);
    const go=()=>{const v=inp.value.trim().slice(0,14);if(v.length<2){$('nameErr').textContent='Wpisz co najmniej 2 znaki.';return;}SV.opts.name=v;oName.value=v;save();ov.classList.remove('on');if(then)then();};
    $('nameGo').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go();};}
  oName.onchange=()=>{if(!nameOk(oName.value)){oName.value=SV.opts.name||'';}};
  if(!nameOk(SV.opts.name))askName();
  addEventListener('keydown',e=>{if($('result').classList.contains('on')&&(e.code==='Enter')){const n=$('rNext')||$('rMenu');if(n)n.click();}});

  if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
  Eng.setOpts({sound:SV.opts.sound,touch:SV.opts.touch});
  renderLevels();
  window.__app={SV:()=>SV,startLevel,toMenu,LV};
})();
