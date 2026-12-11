"use strict";
/* ===== Menu, postęp, ranking, opcje ===== */
(function(){
  const $=id=>document.getElementById(id),LV=G.LEVELS;
  const KEY='dziesiec_kluczy_v1';
  let SV={done:{},rank:{},opts:{name:'',sound:true,touch:'auto'}};
  try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)SV=Object.assign(SV,s);SV.opts=Object.assign({name:'',sound:true,touch:'auto'},SV.opts);}catch(e){}
  delete SV.unlockAll;
  /* ---- postać i sklep ---- */
  const SLOTS=[['hat','Czapka',['#c0392b','#2e86de','#27ae60','#f1c40f','#8e44ad','#2d3436','#e67e22','#ecf0f1']],['top','Bluza',['#3a7ab8','#c0392b','#27ae60','#f1c40f','#8e44ad','#2d3436','#e67e22','#ecf0f1']],
    ['pants','Spodnie',['#2a2a3a','#3b5998','#556b2f','#8b5a2b','#6c3483','#111111','#7f8c8d','#c0392b']],['shoes','Buty',['#3b2a1a','#111111','#c0392b','#2e86de','#f1c40f','#ecf0f1','#27ae60','#8e44ad']]],PRICE=[0,3,3,4,5,6,8,10];
  let heroT=null;SV.money=SV.money||0;SV.own=SV.own||{};SV.look=SV.look||{};SLOTS.forEach(([k,,c])=>{SV.own[k]=SV.own[k]||[c[0]];SV.look[k]=SV.look[k]||c[0];});window.G.look=SV.look;
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV));}catch(e){}};
  if(!SV.uid){SV.uid=Array.from({length:20},()=>'abcdefghijklmnopqrstuvwxyz0123456789'[Math.random()*36|0]).join('');save();}
  /* ---- ranking online (Firebase Realtime Database przez REST) ---- */
  const CFG=window.DK_CONFIG||{},DB=(CFG.databaseURL||'').replace(/\/+$/,''),KEYAPI=CFG.apiKey||'',AUTH=!!(DB&&KEYAPI);
  async function jfetch(url,opt){const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);try{const r=await fetch(url,Object.assign({signal:c.signal},opt||{}));if(!r.ok){let m='';try{m=((await r.json())||{}).error||'';}catch(e){}throw new Error('HTTP '+r.status+(m?' – '+m:''));}return await r.json();}finally{clearTimeout(t);}}
  /* ---- konta: Firebase Authentication (e-mail wyliczany z nicku; hasło = hasło + PIN) ---- */
  const fakeMail=n=>n.trim().toLowerCase()+'@dziesieckluczy.game',nickKey=n=>n.trim().toLowerCase();
  async function pinHash(pin,uid){const t=pin+':'+uid+':dk';try{const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return Array.from(new Uint8Array(d)).map(x=>x.toString(16).padStart(2,'0')).join('');}catch(e){let h=5381;for(const c of t)h=((h<<5)+h+c.charCodeAt(0))|0;return 'x'+h;}}
  async function dbPut(path,val){const t=await token();if(!t)throw new Error('Sesja wygasła.');return jfetch(DB+path+'.json?auth='+t,{method:'PUT',body:JSON.stringify(val)});}
  async function idp(ep,body){let r;try{r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:'+ep+'?key='+KEYAPI,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});}catch(e){throw new Error('Brak połączenia z internetem.');}
    const j=await r.json();if(!r.ok){const m=(j.error&&j.error.message)||'';throw new Error(/EMAIL_EXISTS/.test(m)?'Ten nick jest już zajęty.':/INVALID_LOGIN|EMAIL_NOT_FOUND|INVALID_PASSWORD|INVALID_EMAIL/.test(m)?'Zły nick, hasło lub PIN.':/TOO_MANY/.test(m)?'Za dużo prób. Spróbuj za chwilę.':/WEAK_PASSWORD/.test(m)?'Hasło jest za słabe (min. 6 znaków).':/INVALID_EMAIL/.test(m)?'Niepoprawny adres e-mail.':/OPERATION_NOT_ALLOWED/.test(m)?'Logowanie hasłem nie jest włączone w Firebase (patrz FIREBASE.txt).':/API key/i.test(m)?'Zły klucz API w js/config.js.':'Błąd logowania: '+m);}return j;}
  function setSession(j,nick){SV.auth={nick,uid:j.localId,rt:j.refreshToken,it:j.idToken,exp:Date.now()+(+j.expiresIn||3600)*1000};save();}
  async function token(){const a=SV.auth;if(!a)return null;if(a.exp-60000>Date.now())return a.it;
    try{const r=await fetch('https://securetoken.googleapis.com/v1/token?key='+KEYAPI,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(a.rt)});const j=await r.json();
      if(!r.ok)throw 0;a.it=j.id_token;a.rt=j.refresh_token;a.exp=Date.now()+(+j.expires_in||3600)*1000;save();return a.it;}catch(e){return null;}}
  const meUid=()=>SV.auth?SV.auth.uid:null;
  /* punkty za poziom: 500 za ukończenie + 100 za każdy klucz + do 500 za tempo względem czasu wzorcowego (par) */
  const calcPts=(l,total,finds)=>500+100*finds+Math.round(500*Math.max(0,Math.min(1,1-total/(2*(l.par||600)))));
  const myName=()=>((SV.auth?SV.auth.nick:(SV.opts.name||'Gracz')).trim()||'Gracz').slice(0,14);
  function migrate(){let ch=false;LV.forEach(l=>{const d=SV.done[l.id];if(d&&d.pts===undefined){d.pts=calcPts(l,d.best||l.par*2,0);d.finds=0;d.fmax=0;d.secs=d.best;ch=true;}});if(ch)save();}
  migrate();
  function profile(){const lv={};let pts=0,finds=0,done=0;LV.forEach(l=>{const d=SV.done[l.id];if(!d||d.pts===undefined)return;lv[l.id]={p:d.pts,t:Math.round(d.best),h:d.hints||0,f:d.finds||0,m:d.fmax||0};pts+=d.pts;finds+=d.finds||0;done++;});
    return {name:myName(),pts,finds,done,ts:Date.now(),lv};}
  async function fetchBoard(){const d=await jfetch(DB+'/players.json?orderBy=%22pts%22&limitToLast=50');return Object.keys(d||{}).map(k=>Object.assign({},d[k],{uid:k})).sort((a,b)=>b.pts-a.pts||b.finds-a.finds);}
  async function putProfile(){const t=await token();if(!t)return false;try{await jfetch(DB+'/players/'+meUid()+'.json?auth='+t,{method:'PUT',body:JSON.stringify(profile())});return true;}catch(e){return false;}}
  async function submitOnline(){if(!AUTH||!SV.auth)return null;
    if(!await putProfile())return null;
    try{const b=await fetchBoard(),i=b.findIndex(r=>r.uid===meUid());return i>=0?i+1:'>50';}catch(e){return null;}}
  /* po zalogowaniu: dociągnij postęp z konta (na innym urządzeniu/po reinstalacji) i scal z lokalnym */
  async function syncDown(replace){let d=null;try{d=await jfetch(DB+'/players/'+meUid()+'.json');}catch(e){}
    if(replace)SV.done={};if(d&&d.lv)for(const id in d.lv){const x=d.lv[id],c=SV.done[id];if(!c||c.pts===undefined||x.p>c.pts)SV.done[id]={best:x.t,hints:x.h,pts:x.p,finds:x.f,fmax:x.m,secs:x.t};}
    SV.owner=meUid();save();return d;}
  const fmt=s=>String(s/60|0).padStart(2,'0')+':'+String(Math.floor(s)%60).padStart(2,'0');
  const unlocked=i=>i===0||!!SV.done[LV[i-1].id];
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let curLevel=0;

  function showTab(t){clearInterval(heroT);if(t==='hero'){renderHero();heroT=setInterval(drawHero,120);}
    document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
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
      '<div class="dt">'+(det?'<table><tr><th>Mapa</th><th>Czas</th><th>Podp.</th><th>Klucze</th><th>Pkt</th></tr>'+det+'</table>':'<div class="empty">Brak ukończonych map.</div>')+'</div></div>';}
  function renderRank(){const box=$('rankbox'),mine=profile();
    const foot='<p style="color:var(--mut);font-size:12px;margin-top:14px">Punkty za mapę: 500 za ukończenie + 100 za każdy klucz + do 500 za tempo (czas gry z karami za podpowiedzi). Liczy się najlepszy wynik na każdej mapie. Kliknij gracza, aby zobaczyć jego mapy.</p>';
    const bind=()=>box.querySelectorAll('.rk .hd').forEach(h=>h.onclick=()=>h.parentNode.classList.toggle('open'));
    const local=note=>{box.innerHTML='<div class="empty" style="margin-bottom:10px">'+note+'</div>'+rankRow(mine,-1,true)+foot;bind();};
    if(!DB){local('Ranking lokalny (tylko to urządzenie).');return;}
    box.innerHTML='<div class="empty">Ładowanie rankingu online…</div>';
    fetchBoard().then(b=>{box.innerHTML='<div style="font-size:12px;color:var(--ok);margin-bottom:8px">● online</div>'+(b.length?b.map((r,i)=>rankRow(r,i,r.uid===meUid())).join(''):'<div class="empty">Nikt jeszcze nie ukończył mapy.</div>')+
        (b.some(r=>r.uid===meUid())||!SV.auth?(SV.auth?'':'<div style="color:var(--mut);font-size:12px;margin:10px 0">Zaloguj się (Opcje), aby pojawić się w rankingu.</div>'):'<div style="color:var(--mut);font-size:12px;margin:10px 0 4px">Twój wynik (poza pierwszymi 50):</div>'+rankRow(mine,-1,true))+foot+'<button class="btn ghost" id="rkRef">Odśwież</button>';$('rkRef').onclick=renderRank;bind();})
      .catch(e=>local('Nie udało się pobrać rankingu online ('+esc(e&&e.message||'brak połączenia')+') – pokazuję wyniki lokalne.'));}
  function journalItems(upto){return LV.filter(l=>l.secret&&SV.done[l.id]&&(upto===undefined||l.id<upto));}
  function journalHTML(upto){const it=journalItems(upto);if(!it.length)return '<div class="empty">Dziennik jest pusty. Ukończ poziom, aby dostać pierwszą wskazówkę.</div>';
    return it.map(l=>'<div class="note"><small>Z poziomu '+l.id+' – '+esc(l.name)+'</small><b>'+esc(l.secret.t)+'</b><br>'+esc(l.secret.x)+'</div>').join('');}
  function renderJournal(){$('jlist').innerHTML=journalHTML();}

  /* ---- start / koniec poziomu ---- */
  const isTouch=()=>('ontouchstart'in window)||navigator.maxTouchPoints>0;
  function enterFS(){if(!isTouch()||SV.opts.touch==='off')return;try{const e=document.documentElement,rq=e.requestFullscreen||e.webkitRequestFullscreen,lock=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{});}catch(x){}};
      if(rq&&!(document.fullscreenElement||document.webkitFullscreenElement)){const r=rq.call(e);if(r&&r.then)r.then(lock).catch(()=>{});}else lock();}catch(x){}}
  function leaveOrient(){try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock();}catch(x){}}
  function startLevel(i){if(!loggedIn()){askLogin(()=>startLevel(i));return;}curLevel=i;enterFS();$('menu').classList.add('hide');$('stage').classList.add('on');$('result').classList.remove('on');
    Eng.setOpts({sound:SV.opts.sound,touch:SV.opts.touch});
    Eng.start(LV[i],{onWin:res=>win(i,res),journal:()=>journalHTML(LV[i].id),money:()=>SV.money,onMoney:d=>{SV.money+=d;save();}});}
  function drawHero(){const cv=$('heroCv');if(!cv||!window.Sprite||!Sprite.hero)return;const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(4,0,0,4,20,60);const t=performance.now()/1000;Sprite.hero(c,'down',0,false,SV.look,t);c.setTransform(1,0,0,1,0,0);}
  function renderHero(){$('heroMoney').textContent=SV.money;const box=$('heroSlots');box.innerHTML='';
    SLOTS.forEach(([k,nm,cols])=>{const d=document.createElement('div');d.className='slot';d.innerHTML='<h3>'+nm+'</h3><div class="sws"></div>';const sw=d.querySelector('.sws');
      cols.forEach((col,i)=>{const own=SV.own[k].includes(col),b=document.createElement('div');b.className='cs'+(SV.look[k]===col?' on':'')+(own?'':' lock');b.style.background=col;b.textContent=own?'':PRICE[i]+'$';b.title=own?'Załóż':'Kup za '+PRICE[i]+' $';
        b.onclick=()=>{if(!own){if(SV.money<PRICE[i]){b.textContent='brak';setTimeout(()=>renderHero(),700);return;}SV.money-=PRICE[i];SV.own[k].push(col);}SV.look[k]=col;save();renderHero();};sw.appendChild(b);});box.appendChild(d);});drawHero();}
  function toMenu(){Eng.stop();leaveOrient();$('stage').classList.remove('on');$('menu').classList.remove('hide');$('result').classList.remove('on');showTab('levels');}
  function win(i,res){const l=LV[i],prev=SV.done[l.id],finds=res.finds||0,pts=calcPts(l,res.total,finds),
      better=!prev||prev.pts===undefined||pts>prev.pts,best=prev?Math.min(prev.best,res.total):res.total;
    SV.done[l.id]=better?{best:Math.min(best,res.total),hints:res.hints,pts,finds,fmax:res.fmax||0,secs:res.secs}:Object.assign({},prev,{best});
    if(better&&prev&&prev.best<res.total)SV.done[l.id].best=prev.best;save();
    const last=i===LV.length-1,tot=profile();
    $('rbox').innerHTML='<div class="big">'+(last?'WYGRAŁEŚ!':'Poziom ukończony!')+'</div><div style="color:#f2d98a;margin-bottom:10px">'+l.id+'. '+esc(l.name)+'</div>'+
      '<div class="row"><span>Czas gry</span><b>'+fmt(res.secs)+'</b></div><div class="row"><span>Podpowiedzi</span><b>'+res.hints+(res.penalty?' (+'+res.penalty+' s)':'')+'</b></div>'+
      '<div class="row"><span>Czas końcowy</span><b>'+fmt(res.total)+'</b></div><div class="row"><span>Klucze</span><b>'+finds+'/'+(res.fmax||0)+'</b></div>'+
      '<div class="row"><span>Punkty</span><b>'+pts+(better&&prev?' ★ rekord':'')+'</b></div><div class="row"><span>Suma punktów</span><b>'+tot.pts+'</b></div>'+
      (l.secret?'<div class="note" style="text-align:left;margin-top:14px"><small>Nowy wpis w Dzienniku</small><b>'+esc(l.secret.t)+'</b><br>'+esc(l.secret.x)+'</div>':'')+
      (res.fmax&&finds<res.fmax?'<p style="color:#9aa4c0;font-size:13px">Nie znalazłeś wszystkich kluczy – przeszukuj stojące przedmioty!</p>':'')+
      (last?'<p style="color:#f2d98a">Zebrałeś wszystkie klucze. Dziękuję za grę!</p>':'')+
      '<div style="margin-top:12px">'+(last?'':'<button class="btn" id="rNext">Następny poziom</button>')+'<button class="btn ghost" id="rAgain">Zagraj jeszcze raz</button><button class="btn ghost" id="rMenu">Menu</button></div>';
    $('result').classList.add('on');
    if(AUTH&&SV.auth){const row=document.createElement('div');row.className='row';row.innerHTML='<span>Miejsce online</span><b id="rOn">…</b>';const rows=$('rbox').querySelectorAll('.row');rows[rows.length-1].after(row);
      submitOnline().then(p=>{const e=$('rOn');if(e)e.textContent=p?'#'+p:'brak połączenia';});}
    if($('rNext'))$('rNext').onclick=()=>startLevel(i+1);$('rAgain').onclick=()=>startLevel(i);$('rMenu').onclick=toMenu;}

  $('pResume').onclick=()=>Eng.pause(false);$('pReset').onclick=()=>Eng.resetCrates();
  $('pRestart').onclick=()=>{Eng.pause(false);startLevel(curLevel);};$('pExit').onclick=toMenu;

  /* ---- opcje ---- */
  const oSound=$('oSound'),oTouch=$('oTouch');
  oSound.classList.toggle('on',SV.opts.sound);oTouch.value=SV.opts.touch;
  oSound.onclick=()=>{SV.opts.sound=!SV.opts.sound;oSound.classList.toggle('on',SV.opts.sound);Eng.setOpts({sound:SV.opts.sound});save();if(SV.opts.sound)Eng.beep(660,.1,'triangle',.08);};
  oTouch.onchange=()=>{SV.opts.touch=oTouch.value;Eng.setOpts({touch:oTouch.value});save();};
  $('oFull').onclick=()=>{const d=document,e=d.documentElement;try{if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else(e.requestFullscreen||e.webkitRequestFullscreen||(()=>alert('Ta przeglądarka nie obsługuje pełnego ekranu. Na iPhonie użyj „Dodaj do ekranu początkowego”.'))).call(e);}catch(x){}};
  $('oReset').onclick=()=>{if(confirm('Na pewno skasować cały postęp? (Wynik online zostaje – baza nie pozwala go obniżyć.)')){SV.done={};SV.rank={};save();renderLevels();alert('Postęp skasowany.');}};
  /* ---- logowanie ---- */
  const loggedIn=()=>AUTH?!!(SV.auth||SV.guest):!!(SV.opts.name||'').trim();
  function accUI(){const a=$('oAcc'),b=$('oLogout');if(!AUTH){a.textContent='Konto: ranking tylko lokalny';b.style.display='none';return;}b.style.display='';
    if(SV.auth){a.textContent='Zalogowany: '+SV.auth.nick;b.textContent='Wyloguj';}else{a.textContent='Nie zalogowano (gra bez rankingu)';b.textContent='Zaloguj';}}
  $('oLogout').onclick=()=>{if(SV.auth){if(!confirm('Wylogować?'))return;SV.auth=null;SV.guest=false;save();accUI();renderLevels();renderRank();askLogin();}else askLogin();};
  let loginThen=null,regMode=false;
  function setMode(r){regMode=r;$('auNick').style.display=r?'':'none';$('auGo').textContent=r?'Załóż konto':'Zaloguj';$('auMode').textContent=r?'Mam już konto – zaloguj':'Nie mam konta – załóż';$('auMail').placeholder=r?'E-mail (do odzyskiwania hasła)':'E-mail (lub stary nick)';$('auForgot').style.display=r?'none':'';$('auPass').autocomplete=r?'new-password':'current-password';}
  function askLogin(then){loginThen=then||null;const ov=$('nameov');
    if(!AUTH){const n=prompt('Jak masz na imię? (nazwa do rankingu lokalnego)',SV.opts.name||'')||'';if(n.trim().length>=2){SV.opts.name=n.trim().slice(0,14);save();if(then)then();}return;}
    setMode(false);$('nameErr').textContent='';$('auPass').value='';$('auPin').value='';$('auMail').value=SV.lastMail||'';ov.classList.add('on');setTimeout(()=>$('auMail').focus(),50);}
  async function doAuth(){const reg=regMode,mailIn=$('auMail').value.trim(),nick=$('auNick').value.trim(),pw=$('auPass').value,pin=$('auPin').value,er=$('nameErr');
    const legacy=!mailIn.includes('@');
    if(reg&&!/^\S+@\S+\.\S+$/.test(mailIn)){er.textContent='Podaj poprawny adres e-mail.';return;}
    if(reg&&!/^[A-Za-z0-9_-]{3,14}$/.test(nick)){er.textContent='Nick: 3–14 znaków (litery bez polskich znaków, cyfry, _ lub -).';return;}
    if(!mailIn){er.textContent='Podaj e-mail.';return;}
    if(reg&&pw.length<6){er.textContent='Hasło musi mieć co najmniej 6 znaków.';return;}if(!pw){er.textContent='Podaj hasło.';return;}
    if(!/^\d{4}$/.test(pin)){er.textContent='PIN to dokładnie 4 cyfry.';return;}
    er.style.color='#e9dcc0';er.textContent='Chwileczkę…';$('auGo').disabled=true;
    try{
      const j=await idp(reg?'signUp':'signInWithPassword',{email:legacy?fakeMail(mailIn):mailIn,password:legacy?pw+'#'+pin:pw,returnSecureToken:true});
      const uid=j.localId,ph=await pinHash(pin,uid);
      setSession(j,reg?nick:mailIn.split('@')[0]);
      if(reg){const nk='/nicks/'+nickKey(nick);let owner=null,fail=null;
        try{owner=await jfetch(DB+nk+'.json?auth='+j.idToken);}catch(e){fail=e;}
        if(!fail&&owner&&owner!==uid)fail=new Error('TAKEN');
        if(!fail)try{await dbPut(nk,uid);}catch(e){fail=e;}
        if(fail){try{await idp('delete',{idToken:j.idToken});}catch(x){}SV.auth=null;save();
          throw new Error(fail.message==='TAKEN'?'Ten nick jest już zajęty.':/HTTP 401|HTTP 403|Permission/i.test(fail.message)?'Baza odrzuciła zapis nicku (brak uprawnień). Opublikuj aktualne reguły z pliku firebase-rules.json w Firebase → Realtime Database → Reguły.':'Nie udało się zapisać nicku: '+fail.message);}
        await dbPut('/pins/'+uid,ph);}
      else{let pe=null;try{pe=await jfetch(DB+'/pins/'+uid+'.json?auth='+j.idToken);}catch(e){}
        if(pe&&pe!==ph){SV.auth=null;save();throw new Error('Zły PIN.');}if(!pe)try{await dbPut('/pins/'+uid,ph);}catch(e){}}
      SV.lastMail=mailIn;SV.guest=false;
      const d=await syncDown(SV.owner&&SV.owner!==uid);
      if(!reg&&d&&d.name){SV.auth.nick=d.name;}else if(!reg){SV.auth.nick=legacy?mailIn:SV.auth.nick;}
      SV.opts.name=SV.auth.nick;save();
      await putProfile(); /* nowy gracz od razu trafia do rankingu z zerami */
      $('nameov').classList.remove('on');accUI();renderLevels();if($('t-rank').classList.contains('on'))renderRank();const t=loginThen;loginThen=null;if(t)t();}
    catch(e){er.style.color='#ff8a7a';er.textContent=e.message||'Błąd.';}
    $('auGo').disabled=false;}
  $('auGo').onclick=doAuth;$('auMode').onclick=e=>{e.preventDefault();setMode(!regMode);$('nameErr').textContent='';};
  $('auForgot').onclick=async e=>{e.preventDefault();const m=$('auMail').value.trim(),er=$('nameErr');if(!/^\S+@\S+\.\S+$/.test(m)){er.style.color='#ff8a7a';er.textContent='Wpisz w polu e-mail adres, na który założono konto.';return;}
    try{await idp('sendOobCode',{requestType:'PASSWORD_RESET',email:m});er.style.color='#7bd88f';er.textContent='Wysłano wiadomość z linkiem do zmiany hasła (sprawdź też spam). PIN pozostaje ten sam.';}catch(x){er.style.color='#ff8a7a';er.textContent=x.message;}};
  $('auGuest').onclick=()=>{SV.guest=true;SV.opts.name='Gracz';save();$('nameov').classList.remove('on');accUI();const t=loginThen;loginThen=null;if(t)t();};
  ['auMail','auNick','auPass','auPin'].forEach(id=>$(id).onkeydown=e=>{if(e.key==='Enter')doAuth();});
  accUI();if(AUTH&&SV.auth){token().then(t=>{if(t){syncDown(false).then(()=>{renderLevels();putProfile();});}else{SV.auth=null;save();accUI();}});}
  if(!loggedIn())askLogin();
  addEventListener('keydown',e=>{if($('result').classList.contains('on')&&(e.code==='Enter')){const n=$('rNext')||$('rMenu');if(n)n.click();}});

  if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
  Eng.setOpts({sound:SV.opts.sound,touch:SV.opts.touch});
  renderLevels();
  window.__app={SV:()=>SV,startLevel,toMenu,LV};
})();
