"use strict";
/* ===== Poprawki poziomów: skrzynie zamiast luźnych przedmiotów, tematyczne przedmioty, portale,
   grupy NPC, zagadki, agresywne zwierzęta, klucze i czasowe przejścia ===== */
(function(){
  const LV=id=>G.LEVELS.find(l=>l.id===id),W=20,H=14;
  const inR=(rs,x,y)=>(rs||[]).some(r=>x>=r[0]&&x<r[0]+r[2]&&y>=r[1]&&y<r[1]+r[3]);
  const foot=o=>{const a=[];for(let j=0;j<(o.h||1);j++)for(let i=0;i<(o.w||1);i++)a.push([o.x+i,o.y+j]);return a;};
  /* wolne miejsce: z dala od ścian, drzwi (strefy przejść) i innych obiektów; wybór deterministyczny */
  function spot(L,room,opts){const R=L.rooms[room],o=opts||{},occ=new Set();
    R.objs.forEach(q=>foot(q).forEach(c=>{for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)occ.add((c[0]+dx)+','+(c[1]+dy));}));
    if(L.start.room===room)for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++)occ.add((L.start.x+dx)+','+(L.start.y+dy));
    const fp=new Set();R.objs.forEach(q=>foot(q).forEach(c=>fp.add(c[0]+','+c[1])));
    const cells=[];for(let y=2;y<=H-3;y++)for(let x=2;x<=W-3;x++){
      if(inR(R.w,x,y)||inR(R.wat,x,y)||inR(R.br,x,y)||occ.has(x+','+y))continue;
      if((x<=3||x>=W-4)&&y>=5&&y<=9)continue;if((y<=2||y>=H-3)&&x>=8&&x<=11)continue;
      if(o.ring&&[[1,0],[-1,0],[0,1],[0,-1]].some(d=>{const a=x+d[0],b=y+d[1];return inR(R.w,a,b)||inR(R.wat,a,b)||fp.has(a+','+b)||a<1||b<1||a>W-2||b>H-2;}))continue;
      const d=Math.min(x-1,y-1,W-2-x,H-2-y);cells.push([x,y,(o.edge===false?0:d)+(hseed(L.id+room+x+"_"+y)%3)]);}
    cells.sort((a,b)=>a[2]-b[2]);const c=cells[(o.n||0)%Math.max(1,cells.length)];if(!c)throw new Error('brak miejsca '+L.id+room);return[c[0],c[1]];}
  const put=(L,room,obj,opts)=>{const p=spot(L,room,opts);obj.x=p[0];obj.y=p[1];L.rooms[room].objs.push(obj);return obj;};
  const defItem=(L,id,name,icon)=>{L.items[id]=[name,icon];};
  const strMap=(v,f)=>typeof v==='string'?f(v):Array.isArray(v)?v.map(x=>strMap(x,f)):(v&&typeof v==='object'&&!(v instanceof Function))?(Object.keys(v).forEach(k=>{v[k]=strMap(v[k],f);}),v):v;

  /* 1. luźne przedmioty -> skrzynie */
  G.LEVELS.forEach(L=>{for(const r in L.rooms){const R=L.rooms[r];R.objs=R.objs.map(o=>o.k==='item'?{k:'chest',id:'p_'+o.item+'_'+o.x+'_'+o.y,x:o.x,y:o.y,give:o.item,text:o.text||'Otwierasz skrzynię i znajdujesz coś przydatnego.'}:o);}});
  /* 2. portale na końcu każdego poziomu */
  G.LEVELS.forEach(L=>{for(const r in L.rooms)L.rooms[r].objs.forEach(o=>{if(o.k==='goal')o.a='portal';});});
  const L1=LV(1);for(const r in L1.rooms)L1.rooms[r].objs.forEach(o=>{if(o.k==='goal'){o.no=['Kamienny portal nad zatoką jest uśpiony. Wyryto na nim zarys żagla i wioseł.','Rozbitkowie mówią, że ożyje, gdy położysz przed nim ostatnie szczątki tratwy.'];o.ok=['Układasz żagiel i wiosła pod kamiennym łukiem. Portal rozbłyska turkusowym światłem!','Wchodzisz w światło – wyspa znika za plecami…'];}});
  /* 3. ikony: korba to korba */
  G.LEVELS.forEach(L=>{if(L.items.korba)L.items.korba=['Korba','crank'];});
  /* 4. laboratorium: fiolki i narzędzia zamiast trybików */
  {const L=LV(6);defItem(L,'trybik','Fiolka z odczynnikiem','vial');defItem(L,'cewka','Zestaw narzędzi','toolkit');defItem(L,'ogniwo','Ogniwo zasilania','battery');
    strMap(L,s=>s.replace('potrzebuję trybika i cewki','potrzebuję fiolki z odczynnikiem i zestawu narzędzi').replace('Trybik i cewka!','Fiolka i narzędzia!').replace('W skrzyni leży lśniący trybik.','W skrzyni stoi fiolka z jarzącym się odczynnikiem.').replace('Na podłodze leży cewka indukcyjna.','W skrzynce z narzędziami leży komplet kluczy i szczypiec.').replace('Gdzieś w magazynie leży cewka.','Gdzieś w magazynie jest skrzynka z narzędziami.').replace('trybika i cewki','fiolki i narzędzi'));}
  /* 5. klucze (znajdźki) i monety */
  const FIN=[2,2,3,2,3,3,2,3,3,3];G.LEVELS.forEach((L,i)=>{L.finds=FIN[i];});
  /* 6. czasowe przejścia w nowych pokojach */
  const TM={5:['maszyna',8],6:['serwer',7],8:['skladdyn',6],9:['dzwonnica',6],10:['sklep',6]};
  for(const id in TM){const L=LV(+id),k=TM[id][0];for(const g in L.puzzles)if(g==='g_'+k+'1'&&L.puzzles[g].seq)L.puzzles[g].timer=TM[id][1];}
  [[5,'maszyna'],[6,'serwer'],[8,'skladdyn'],[9,'dzwonnica'],[10,'sklep']].forEach(([id,k])=>{const L=LV(id),g='g_'+k+'1';if(L.puzzles[g]&&L.puzzles[g].timer){const T0=L.puzzles[g].timer;
    L.steps.forEach(s=>{if(typeof s[1]==='string'&&s[1].indexOf(L.rooms[k].name)===0&&/kolejność kolorów/.test(s[1]))s[1]+=' Kratę otwiera tylko na '+T0+' s – potem biegnij!';});}});

  /* 7. agresywne zwierzęta strzegące przejść */
  function guard(id,room,to,mob,src){const L=LV(id);defItem(L,src.item,src.name,src.icon);
    put(L,L.start.room,{k:'chest',id:'src_'+src.item,give:src.item,text:src.text});
    L.rooms[room].objs.push(Object.assign({k:'mob',id:'mob_'+room+'_'+to,guard:to,x:0,y:0,needs:src.item},mob));
    if(L.steps&&L.steps.length)L.steps.splice(Math.max(0,L.steps.length-1),0,[S=>S.f('mob_'+room+'_'+to),mob.name+' blokuje przejście. '+src.hint]);}
  guard(1,'las','przystan',{kind:'wolf',name:'Wilk',no:'Wilk warczy i szczerzy kły. Bez czegoś, czym go odstraszysz, nie przejdziesz.',ok:'Wymachujesz maczugą. Wilk skomli i ucieka w las!'},{item:'maczuga',name:'Maczuga',icon:'club',text:'W skrzyni leży solidna maczuga. Przyda się na dzikie zwierzęta.',hint:'W skrzyni w chacie jest maczuga – odstraszy go.'});
  guard(2,'oaza','ruiny',{kind:'snake',name:'Wąż',no:'Wąż syczy i zwija się do ataku. Potrzebujesz czegoś, czym go odpędzisz.',ok:'Odpędzasz węża kijem. Zwija się i znika w piasku.'},{item:'kij',name:'Kij',icon:'club',text:'W skrzyni leży mocny kij. Odgoni zwierzę.',hint:'Kij leży w skrzyni w oazie.'});
  guard(4,'przelecz','lodowa',{kind:'bear',name:'Niedźwiedź',consume:true,no:'Wielki niedźwiedź ryczy. Może uda się go czymś zająć – jest wyraźnie głodny.',ok:'Rzucasz rybę. Niedźwiedź rzuca się na nią i zostawia przejście wolne!'},{item:'ryba',name:'Świeża ryba',icon:'fish',text:'W skrzyni leży ryba. Niedźwiedzie za nimi przepadają.',hint:'Niedźwiedź jest głodny. Ryba z przełęczy go zająć.'});
  guard(7,'przedsionek','krypta',{kind:'boar',name:'Dzik',no:'Dzik ryje kopytem ziemię. Nie przejdziesz, dopóki go nie odstraszysz.',ok:'Machasz pochodnią z kijem. Dzik ucieka w krzaki.'},{item:'kijpoch',name:'Kij z pochodnią',icon:'torch',text:'W skrzyni leży kij owinięty szmatami nasączonymi smołą.',hint:'Kij znajdziesz w skrzyni w przedsionku.'});
  guard(10,'wejscie','hala2',{kind:'wolf',name:'Wilk',consume:true,no:'Wilk blokuje drogę i patrzy wygłodniale. Potrzebujesz czegoś, czym go zwabisz.',ok:'Rzucasz mięso. Wilk chwyta je i znika w lesie.'},{item:'mieso',name:'Kawałek mięsa',icon:'meat',text:'W skrzyni leży kawałek mięsa. Wilki je uwielbiają.',hint:'Kawałek mięsa leży w skrzyni przy wejściu.'});

  /* 8. grupy NPC i zagadki */
  const CHAT={
    wyspa:['Rozbitek: Trzy dni na tej wyspie i wciąż nie rozumiem, skąd się wzięły te kamienne łuki.','Marynarz: Mówią, że las strzeże wilk. Lepiej go nie drażnić.','Rozbitek: Ognisko trzeba karmić, inaczej zgaśnie przed świtem.'],
    oboz:['Karawaniarz: Wielbłądy nie lubią wyjść z cienia. Przyznaję, ja też.','Nomada: Pustynia nocą jest zimna jak lód, a w dzień jak piec.','Karawaniarz: W ruinach podobno leżą klejnoty strażników.'],
    zamek:['Strażnik: Pilnuję tego dziedzińca od trzydziestu lat. Nic się nie dzieje.','Strażnik: Czarownik nie lubi gości. Ale ma słabość do piór feniksa.'],
    lod:['Traper: Zimą wilki schodzą z gór. Zawsze mam przy sobie ogień.','Traper: Chata jest zamknięta literową kłódką. Szukaj słowa w dzienniku.'],
    statek:['Marynarz: Ten statek ma więcej duchów niż załogi.','Marynarz: Nie idź nocą do ładowni. Coś tam stuka.'],
    swiat:['Mnich: Księżyc patrzy na nas od tysiąca lat. Nigdy nie mruga.','Mnich: Stare płyty zdradzają kolejność, jeśli patrzysz uważnie.'],
    kop:['Górnik: Dzwoni mi w uszach od tych młotów. Co mówisz?','Górnik: W szybach ciemno jak w worku. Weź lampę!'],
    lab:['Asystent: Doktor Zet tworzy coś wielkiego. Podobno bez zapłonu.','Asystentka: Nie dotykaj niczego świecącego. Nie pytaj dlaczego.'],
    wieza:['Uczeń: Zegary tu nigdy nie chodzą równo. Mistrz mówi, że to artyzm.','Uczeń: Trybik za trybikiem, godzina za godziną…'],
    las:['Pustelnik: Labirynt pamięta każdy krok. Idź pewnie.','Pustelnik: Wilk dawno tu nie jadł, uważaj.']};
  function group(id,room,looks,names,pool,fire){const L=LV(id);
    let fx=null;if(fire){const f=put(L,room,{k:'deco',a:'campfire',solid:true},{edge:false,n:2,ring:true});fx=f;}
    const cx=fx?fx.x:null,cy=fx?fx.y:null;
    looks.forEach((lk,i)=>{let n;if(fx){const off=[[-1,0],[1,0],[0,1],[0,-1]][i];n={k:'npc',id:'g'+i+room,name:names[i],look:lk,x:cx+off[0],y:cy+off[1],lines:pool,rand:1,face:i===0?'right':i===1?'left':'up'};L.rooms[room].objs.push(n);}
      else{n=put(L,room,{k:'npc',id:'g'+i+room,name:names[i],look:lk,lines:pool,rand:1},{n:i*3});}});}
  function dropChest(id,cid){const L=LV(id);for(const r in L.rooms)L.rooms[r].objs=L.rooms[r].objs.filter(o=>o.id!==cid);}
  function riddle(id,room,o){const L=LV(id);if(o.item)defItem(L,o.item[0],o.item[1],o.item[2]);
    put(L,room,{k:'npc',id:o.id,name:o.name,look:o.look,lines:o.lines||'…',riddle:{q:o.q,lock:{code:o.code,chars:'digits',title:o.title||'Wpisz odpowiedź'},give:o.give,done:o.done,after:o.after}},{n:o.n||5});}
  group(1,'przystan',['rybak','kapitan'],['Rozbitek','Marynarz'],CHAT.wyspa,true);
  group(2,'oboz',['nomada','handlarz'],['Karawaniarz','Handlarz'],CHAT.oboz,true);
  dropChest(2,'p_woda_6_11');
  riddle(2,'oboz',{id:'kupiec',name:'Kupiec z dalekich stron',look:'handlarz',q:['Kupiec: Dam ci wodę, jeśli policzysz. Karawana: cztery wielbłądy i trzech ludzi. Ile nóg w sumie?','(Wielbłąd ma cztery nogi, człowiek dwie.)'],code:'22',give:'woda',done:['Kupiec: Dwadzieścia dwie! Masz łeb. Weź bukłak.'],after:'Kupiec: Woda jest cenniejsza niż złoto.'});
  group(3,'dziedziniec',['straznik','straznik'],['Strażnik Orland','Strażnik Piotr'],CHAT.zamek,true);
  group(4,'przelecz',['traper','traper'],['Traper Bruno','Traper Olek'],CHAT.lod,true);
  group(5,'poklad',['kapitan','duch'],['Bosman','Cień marynarza'],CHAT.statek,false);
  group(7,'przedsionek',['mnich','mnich'],['Brat Tomasz','Brat Jan'],CHAT.swiat,true);
  group(8,'wejscie',['gornik','gornik'],['Górnik Stach','Górnik Heniek'],CHAT.kop,false);
  group(6,'hol',['naukowiec','naukowiec'],['Asystent','Asystentka'],CHAT.lab,false);
  group(9,'parter',['zegarmistrz'],['Uczeń zegarmistrza'],CHAT.wieza,false);
  dropChest(9,'p_kolo_2_3');
  riddle(9,'parter',{id:'uczen',name:'Uczeń',look:'zegarmistrz',q:['Uczeń: Koło zębate dostaniesz, gdy ustawisz godzinę. Mały wskazuje trzy, duży dwanaście. Wpisz godzinę i minuty bez dwukropka.'],code:'0300',give:'kolo',title:'Która godzina?',done:['Uczeń: Trzecia zero zero! Weź koło zębate.'],after:'Uczeń: Czas ucieka, ale zawsze wraca.'});
  group(10,'wejscie',['mnich','kapłanka'],['Pustelnik','Strażniczka'],CHAT.las,true);
  /* sprawdzenie długich zagadek: kod ma się zgadzać z długością 'digits' */
})();
