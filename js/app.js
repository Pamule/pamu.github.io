"use strict";
/* ===== Menu, postęp, ranking, opcje ===== */
(function(){
  const $=id=>document.getElementById(id),LV=G.LEVELS;
  const KEY='dziesiec_kluczy_v1';
  let SV={done:{},rank:{},opts:{name:'',sound:true,touch:'auto'},unlockAll:false};
  try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)SV=Object.assign(SV,s);SV.opts=Object.assign({name:'',sound:true,touch:'auto'},SV.opts);}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV));}catch(e){}};
  const fmt=s=>String(s/60|0).padStart(2,'0')+':'+String(Math.floor(s)%60).padStart(2,'0');
  const unlocked=i=>SV.unlockAll||i===0||!!SV.done[LV[i-1].id];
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
    const l=LV[rankLevel-1],arr=(SV.rank[rankLevel]||[]).slice(0,10);
    $('rankbox').innerHTML='<h3>'+l.id+'. '+esc(l.name)+'</h3>'+(arr.length?'<table><tr><th>#</th><th>Gracz</th><th>Wynik</th><th>Czas</th><th>Podp.</th><th>Data</th></tr>'+
      arr.map((r,i)=>'<tr class="'+(r.me?'me':'')+'"><td>'+(i+1)+'</td><td>'+esc(r.name)+'</td><td>'+fmt(r.total)+'</td><td>'+fmt(r.secs)+'</td><td>'+r.hints+'</td><td>'+esc(r.date)+'</td></tr>').join('')+'</table>':'<div class="empty">Brak wyników. Ukończ ten poziom, aby trafić do rankingu.</div>')+
      '<p style="color:var(--mut);font-size:12px;margin-top:14px">Wynik = czas gry + kary za podpowiedzi. Ranking zapisuje się lokalnie na tym urządzeniu.</p>';}
  function journalItems(upto){return LV.filter(l=>l.secret&&SV.done[l.id]&&(upto===undefined||l.id<upto));}
  function journalHTML(upto){const it=journalItems(upto);if(!it.length)return '<div class="empty">Dziennik jest pusty. Ukończ poziom, aby dostać pierwszą wskazówkę.</div>';
    return it.map(l=>'<div class="note"><small>Z poziomu '+l.id+' – '+esc(l.name)+'</small><b>'+esc(l.secret.t)+'</b><br>'+esc(l.secret.x)+'</div>').join('');}
  function renderJournal(){$('jlist').innerHTML=journalHTML();}

  /* ---- start / koniec poziomu ---- */
  function startLevel(i){curLevel=i;$('menu').classList.add('hide');$('stage').classList.add('on');$('result').classList.remove('on');
    Eng.setOpts({sound:SV.opts.sound,touch:SV.opts.touch});
    Eng.start(LV[i],{onWin:res=>win(i,res),journal:()=>journalHTML(LV[i].id)});}
  function toMenu(){Eng.stop();$('stage').classList.remove('on');$('menu').classList.remove('hide');$('result').classList.remove('on');showTab('levels');}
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
  $('oUnlock').onclick=()=>{if(confirm('Odblokować wszystkie poziomy? (Tryb testowy – bez wpisów do Dziennika.)')){SV.unlockAll=true;save();renderLevels();showTab('levels');}};
  $('oReset').onclick=()=>{if(confirm('Na pewno skasować cały postęp i ranking?')){SV.done={};SV.rank={};SV.unlockAll=false;save();renderLevels();alert('Postęp skasowany.');}};
  addEventListener('keydown',e=>{if($('result').classList.contains('on')&&(e.code==='Enter')){const n=$('rNext')||$('rMenu');if(n)n.click();}});

  if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
  Eng.setOpts({sound:SV.opts.sound,touch:SV.opts.touch});
  renderLevels();
  window.__app={SV:()=>SV,startLevel,toMenu,LV};
})();
