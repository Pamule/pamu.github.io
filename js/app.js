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
  async function fetchBoard(id){const d=await jfetch(DB+'/ranking/'+id+'.json?orderBy=%22total%22&limitToFirst=25');return Object.keys(d||{}).map(k=>Object.assign({},d[k],{uid:k})).sort((a,b)=>a.total-b.total);}
  async function submitOnline(id,res){if(!DB)return null;
    try{await jfetch(DB+'/ranking/'+id+'/'+SV.uid+'.json',{method:'PUT',body:JSON.stringify({name:((SV.opts.name||'Gracz').trim()||'Gracz').slice(0,14),total:res.total,secs:res.secs,hints:res.hints,ts:Date.now()})});}catch(e){/* gorszy wynik niż własny rekord jest odrzucany przez reguły – to normalne */}
    try{const b=await fetchBoard(id),i=b.findIndex(r=>r.uid===SV.uid);return i>=0?i+1:'>25';}catch(e){return null;}}
  const fmt=s=>String(s/60|0).padStart(2,'0')+':'+String(Math.floor(s)%60).padStart(2,'0');
  const unlocked=i=>i===0||!!SV.done[LV[i-1].id];
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let curLevel=0,rankLevel=1;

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
        '<div class="f"><span class="star">'+[1,2,3,4,5].map(n=>n<=l.diff?'<b>★</b>':'★').join('')+'</span><span>'+(d?'🏆 '+fmt(d.best):(l.hints?'💡 '+(l.hints>=99?'∞':l.hints):'bez podpowiedzi'))+'</span></div>';
      if(ok)el.onclick=()=>startLevel(i);else el.onclick=()=>{};g.appendChild(el);});}
  function renderRank(){
    const ch=$('chips');ch.innerHTML='';LV.forEach(l=>{const b=document.createElement('button');b.className='chip'+(l.id===rankLevel?' on':'');b.textContent=l.id;b.onclick=()=>{rankLevel=l.id;renderRank();};ch.appendChild(b);});
    const l=LV[rankLevel-1],box=$('rankbox'),mine=rankLevel;
    const table=(arr,meFn)=>arr.length?'<table><tr><th>#</th><th>Gracz</th><th>Wynik</th><th>Czas</th><th>Podp.</th></tr>'+arr.slice(0,10).map((r,i)=>'<tr class="'+(meFn(r)?'me':'')+'"><td>'+(i+1)+'</td><td>'+esc(r.name)+'</td><td>'+fmt(r.total)+'</td><td>'+fmt(r.secs)+'</td><td>'+r.hints+'</td></tr>').join('')+'</table>':'<div class="empty">Brak wyników. Ukończ ten poziom, aby trafić do rankingu.</div>';
    const foot=txt=>'<p style="color:var(--mut);font-size:12px;margin-top:14px">'+txt+'</p>';
    const local=note=>{box.innerHTML='<h3>'+l.id+'. '+esc(l.name)+'</h3>'+table((SV.rank[mine]||[]),r=>r.me)+foot(note+' Wynik = czas gry + kary za podpowiedzi.');};
    if(!DB){local('Ranking lokalny (tylko to urządzenie).');return;}
    box.innerHTML='<h3>'+l.id+'. '+esc(l.name)+'</h3><div class="empty">Ładowanie rankingu online…</div>';
    fetchBoard(mine).then(b=>{if(rankLevel!==mine)return;box.innerHTML='<h3>'+l.id+'. '+esc(l.name)+' <span style="font-size:12px;color:var(--ok)">● online</span></h3>'+table(b,r=>r.uid===SV.uid)+
      foot('Ranking wszystkich graczy. Wynik = czas gry + kary za podpowiedzi. Liczy się najlepszy wynik każdego gracza.')+'<button class="btn ghost" id="rkRef">Odśwież</button>';$('rkRef').onclick=renderRank;})
    .catch(()=>{if(rankLevel===mine)local('Nie udało się połączyć z rankingiem online – pokazuję wyniki lokalne.');});}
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
  function win(i,res){const l=LV[i],list=SV.rank[l.id]=SV.rank[l.id]||[],name=(SV.opts.name||'Gracz').trim()||'Gracz',d=new Date(),
      entry={name,total:res.total,secs:res.secs,hints:res.hints,date:d.toLocaleDateString('pl-PL'),me:1};
    list.forEach(r=>delete r.me);list.push(entry);list.sort((a,b)=>a.total-b.total);SV.rank[l.id]=list.slice(0,50);
    const pos=SV.rank[l.id].indexOf(entry)+1,prev=SV.done[l.id],isBest=!prev||res.total<prev.best;
    SV.done[l.id]={best:isBest?res.total:prev.best,hints:res.hints};save();
    const last=i===LV.length-1;
    $('rbox').innerHTML='<div class="big">'+(last?'WYGRAŁEŚ!':'Poziom ukończony!')+'</div><div style="color:#f2d98a;margin-bottom:10px">'+l.id+'. '+esc(l.name)+'</div>'+
      '<div class="row"><span>Czas gry</span><b>'+fmt(res.secs)+'</b></div><div class="row"><span>Podpowiedzi</span><b>'+res.hints+(res.penalty?' (+'+res.penalty+' s)':'')+'</b></div>'+
      '<div class="row"><span>Wynik</span><b>'+fmt(res.total)+(isBest?' ★ rekord':'')+'</b></div><div class="row"><span>Miejsce w rankingu</span><b>#'+pos+'</b></div>'+
      (l.secret?'<div class="note" style="text-align:left;margin-top:14px"><small>Nowy wpis w Dzienniku</small><b>'+esc(l.secret.t)+'</b><br>'+esc(l.secret.x)+'</div>':'')+
      (last?'<p style="color:#f2d98a">Zebrałeś wszystkie klucze. Dziękuję za grę!</p>':'')+
      '<div style="margin-top:12px">'+(last?'':'<button class="btn" id="rNext">Następny poziom</button>')+'<button class="btn ghost" id="rAgain">Zagraj jeszcze raz</button><button class="btn ghost" id="rMenu">Menu</button></div>';
    $('result').classList.add('on');
    if(DB){const row=document.createElement('div');row.className='row';row.innerHTML='<span>Miejsce online</span><b id="rOn">…</b>';const rows=$('rbox').querySelectorAll('.row');rows[rows.length-1].after(row);
      submitOnline(l.id,res).then(p=>{const e=$('rOn');if(e)e.textContent=p?'#'+p:'brak połączenia';});}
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
  $('oReset').onclick=()=>{if(confirm('Na pewno skasować cały postęp i lokalny ranking? (Wyniki online zostają.)')){SV.done={};SV.rank={};save();renderLevels();alert('Postęp skasowany.');}};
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
