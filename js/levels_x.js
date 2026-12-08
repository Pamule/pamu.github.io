"use strict";
/* ===== Rozszerzenia poziomów: łańcuchy mechanizmów, znajdźki, dłuższa rozgrywka ===== */
(function(){
  const LV=id=>G.LEVELS.find(l=>l.id===id);
  const COL=['czerwony','zielony','niebieski','żółty','fioletowy'];
  /* Pomieszczenie-łańcuch: dolna część (L) -> brama A -> górna lewa (U) -> brama B -> prawa górna (nagroda).
     etapy: crate | lever | crank | btn */
  const REG={
    L:{crate:{crate:[4,9],plate:[8,7]},lever:[[10,9],[12,9]],crank:[10,9],btn:[[5,10],[8,10],[11,10]],note:[8,8]},
    U:{crate:{crate:[4,2],plate:[9,2]},lever:[[5,3],[8,3]],crank:[6,3],btn:[[4,3],[7,3],[10,3]],note:[7,1]}};
  function stage(kind,reg,key,sets,o,out){
    const R=REG[reg],g='g_'+key;
    if(kind==='crate'){out.objs.push({k:'crate',x:R.crate.crate[0],y:R.crate.crate[1]},{k:'plate',x:R.crate.plate[0],y:R.crate.plate[1],sets,msg:o.platemsg||'Płyta kliknęła! Gdzieś w pobliżu coś zazgrzytało...'});return 'Przesuń blok na płytę w podłodze (reset bloków w menu pauzy).';}
    if(kind==='lever'){R.lever.forEach((p,i)=>out.objs.push({k:'cycle',grp:g,i,n:2,a:'lever',s0:0,x:p[0],y:p[1]}));out.puz[g]={sol:[1,1],sets,msg:'Obie dźwignie opadły z hukiem. Mechanizm ruszył!'};return 'Przestaw obie dźwignie w górę.';}
    if(kind==='crank'){out.objs.push({k:'cycle',grp:g,i:0,n:3,a:'hand',s0:0,x:R.crank[0],y:R.crank[1],needs:o.crankItem,no:o.crankNo||'Korba jest wyrwana z mechanizmu. Potrzebujesz jakiejś korby.'});out.puz[g]={sol:[2],sets,msg:'Mechanizm zazgrzytał i ruszył z miejsca!'};return 'Do mechanizmu potrzebna jest korba – poszukaj jej w innych pomieszczeniach.';}
    if(kind==='btn'){const seq=o.seq||[2,0,1];[...new Set(seq)].sort().forEach((c,n)=>out.objs.push({k:'btn',grp:g,i:c,x:R.btn[n][0],y:R.btn[n][1]}));out.puz[g]={seq,sets,msg:'Przyciski kliknęły w odpowiedniej kolejności. Coś się otworzyło!'};
      out.objs.push({k:'note',a:'paper',x:R.note[0],y:R.note[1],text:['Poplamiona kartka:','„Wciskaj w tej kolejności: '+seq.map(i=>COL[i]).join(' → ')+'. Pomyłka resetuje mechanizm.”']});return 'Na kartce jest kolejność kolorów. Wciśnij przyciski dokładnie tak.';}
  }
  function chain(o){/* o:{key,name,theme,stages:[..],reward:[id,txt],sx...} */
    const out={objs:[],puz:{},steps:[]},A=o.key+'_a',B=o.key+'_b',two=o.stages.length>1;
    out.steps.push([S=>S.f(A),o.name+': '+stage(o.stages[0],'L',o.key+'1',A,o,out)]);
    out.objs.push({k:'gate',x:9,y:5,w:2,flag:A,style:o.gate||'iron',msg:'Ciężka krata. Gdzieś w tym pomieszczeniu jest mechanizm, który ją otwiera.'});
    let w=[[1,5,8,1],[11,5,8,1]];
    if(two){out.steps.push([S=>S.f(B),o.name+' (dalej): '+stage(o.stages[1],'U',o.key+'2',B,o,out)]);
      out.objs.push({k:'gate',x:12,y:4,flag:B,style:o.gate||'iron',msg:'Druga krata. Ten mechanizm musi być gdzieś za pierwszą.'});w.push([12,1,1,3]);}
    out.objs.push({k:'chest',id:'r_'+o.key,x:two?16:6,y:two?2:2,give:o.reward[0],text:o.reward[1]});
    out.steps.push([S=>S.has(o.reward[0]),o.name+': w skrzyni na końcu jest to, czego szukasz.']);
    const room={theme:o.theme,name:o.name,w,objs:out.objs};if(o.dark)room.dark=true;
    return {room,puz:out.puz,steps:out.steps};}
  function ext(id,e){const L=LV(id);L.finds=e.finds;if(e.par)L.par=e.par;
    Object.assign(L.items,e.items||{});
    (e.add||[]).forEach(([r,obj])=>L.rooms[r].objs.push(obj));
    const hints=[];
    (e.rooms||[]).forEach(c=>{const ch=chain(c);L.rooms[c.key]=ch.room;Object.assign(L.puzzles=L.puzzles||{},ch.puz);L.doors.push([c.from[0],c.from[1],c.key,[0,7],c.door||{}]);hints.push(...ch.steps);});
    (e.addPuz||[]).forEach(p=>Object.assign(L.puzzles,p));
    if(e.need){for(const r in L.rooms)L.rooms[r].objs.forEach(o=>{if(o.k==='goal'){o.need=o.need.concat(e.need);if(e.no)o.no=e.no;}});}
    if(L.steps.length){const last=L.steps.length-1;L.steps.splice(e.at===undefined?last:e.at,0,...(e.steps||[]),...hints);}}

  ext(1,{finds:3,par:260});

  ext(2,{finds:5,par:440,
    items:{kluczsk:['Mosiężny klucz','key'],skarabeusz:['Skarabeusz','gem']},
    add:[['oaza',{k:'dig',x:17,y:5,needs:'lopata',give:'kluczsk',text:'Pod piaskiem tkwi zielony od patyny mosiężny klucz! Pasuje do jakichś drzwi...'}]],
    rooms:[{key:'sklad',name:'Skład karawany',theme:'desert',stages:['crate','lever'],reward:['skarabeusz','W skrzyni leży złoty skarabeusz – pasuje do czegoś w piramidzie.'],from:['oboz',[19,7]],
      door:{lock:{item:'kluczsk',msg:'Zamknięte na klucz. Drewniane drzwi składu karawany.'},style:'wood'}}],
    need:['skarabeusz'],no:'Portal skarbca jest uśpiony. Czeka na trzy klejnoty strażników i jeszcze jedną pamiątkę – skarabeusza.',
    steps:[[S=>S.has('kluczsk'),'W oazie, w innym miejscu niż rubin, kryje się coś jeszcze. Pokop szpadlem w piasku.']]});

  ext(3,{finds:4,par:380,
    items:{pieczec:['Pieczęć czarownika','gem']},
    rooms:[{key:'piwnica',name:'Piwnica zamku',theme:'hall',stages:['btn'],seq:[1,3,0],reward:['pieczec','W skrzyni leży ciężka pieczęć z herbem czarownika.'],from:['sala',[10,0]],door:{}}],
    need:['pieczec'],no:'Portal jest uśpiony. Potrzebujesz piórka, różdżki i pieczęci czarownika.'});

  ext(4,{finds:6,par:560,
    items:{lina:['Lina','rope']},
    add:[['przelecz',{k:'cycle',grp:'kz',i:0,n:2,a:'lever',s0:0,x:2,y:3}]],
    addPuz:[{kz:{sol:[1],sets:'kuznia',msg:'Z oddali dobiegło głuche „klang!”. Ktoś otworzył zamek.'}}],
    rooms:[{key:'kuznia',name:'Opuszczona kuźnia',theme:'cave',stages:['lever','crate'],gate:'stone',reward:['lina','W skrzyni leży mocna lina.'],from:['przelecz',[0,7]],door:{flag:'kuznia',style:'stone',msg:'Zamknięte drzwi kuźni. Gdzieś na przełęczy musi być zwora.'}}],
    need:['lina'],no:'Drzwi na szczyt są otwarte, ale bez liny nie zejdziesz po drugiej stronie.',
    steps:[[S=>S.f('kuznia'),'Dźwignia na przełęczy (w lewym górnym rogu) otwiera kuźnię.']]});

  ext(5,{finds:6,par:520,
    items:{zwoj:['Zwój nawigatora','scroll']},
    rooms:[{key:'maszyna',name:'Maszynownia',theme:'ship',stages:['btn','lever'],seq:[0,2,1],gate:'iron',reward:['zwoj','W skrzyni leży zwój z rysunkiem gwiazd.'],from:['ladownia',[10,0]],door:{}}],
    need:['zwoj'],no:'Drzwi do kajuty kapitana otwarte. Bez zwoju nawigatora nie ruszysz w morze.'});

  ext(6,{finds:8,par:800,
    items:{korba:['Korba','wrench'],ogniwo:['Ogniwo zasilania','gear']},
    rooms:[{key:'serwer',name:'Serwerownia',theme:'lab',stages:['btn','crate'],seq:[3,1,2],reward:['korba','W skrzyni leży ręczna korba od awaryjnego generatora.'],from:['hol',[0,7]],door:{}},
           {key:'chlodnia',name:'Chłodnia',theme:'lab',stages:['crank','lever'],crankItem:'korba',reward:['ogniwo','W skrzyni leży błyszczące ogniwo zasilania.'],from:['magazyn',[10,13]],door:{}}],
    need:['ogniwo'],no:'Portal reaktora nie reaguje. Brakuje ogniwa zasilania.'});

  ext(7,{finds:7,par:700,
    items:{korba:['Korba','wrench'],pieczec:['Kamienna pieczęć','gem']},
    rooms:[{key:'krypta',name:'Krypta',theme:'ruins',stages:['crate','btn'],seq:[1,4,2],reward:['korba','W skrzyni leży stara korba.'],from:['przedsionek',[19,7]],door:{}},
           {key:'obserw',name:'Obserwatorium',theme:'temple',stages:['lever','crank'],crankItem:'korba',gate:'stone',reward:['pieczec','W skrzyni leży kamienna pieczęć księżyca.'],from:['sala',[0,7]],door:{}}],
    need:['pieczec'],no:'Portal sanktuarium śpi. Potrzebuje pieczęci księżyca.'});

  ext(8,{finds:9,par:1000,
    items:{korba:['Korba','wrench'],bezp:['Bezpiecznik','fuse']},
    rooms:[{key:'skladdyn',name:'Skład dynamitu',theme:'mine',stages:['btn','lever'],seq:[2,1,0],reward:['korba','W skrzyni leży korba od wciągarki.'],from:['wejscie',[10,0]],door:{}},
           {key:'szybb',name:'Szyb boczny',theme:'mine',stages:['crank','crate'],crankItem:'korba',reward:['bezp','W skrzyni leży bezpiecznik do dźwigu.'],from:['szyb1',[10,13]],door:{}}],
    need:['bezp'],no:'Portal wyjściowy bez prądu. Potrzebny bezpiecznik do dźwigu.'});

  ext(9,{finds:8,par:880,
    items:{korba:['Korba','wrench'],sprezyna:['Sprężyna','gear']},
    rooms:[{key:'warsztat',name:'Warsztat',theme:'tower',stages:['crate','lever'],reward:['korba','W skrzyni leży korba do nakręcania mechanizmów.'],from:['parter',[0,7]],door:{}},
           {key:'dzwonnica',name:'Dzwonnica',theme:'tower',stages:['btn','crank'],seq:[3,0,2],crankItem:'korba',reward:['sprezyna','W skrzyni leży sprężyna główna zegara.'],from:['pietro2',[0,7]],door:{}}],
    need:['sprezyna'],no:'Zegar nie ruszy. Brakuje sprężyny głównej.'});

  ext(10,{finds:10,par:1300,
    items:{korba:['Korba','wrench'],klejnot:['Klejnot labiryntu','gem'],kryszt:['Kryształ serca','orb']},
    rooms:[{key:'sklep',name:'Skarbiec strażnika',theme:'hall',stages:['btn','crate'],seq:[4,2,0],reward:['korba','Znajdujesz korbę ukrytą pod aksamitem.'],from:['wejscie',[10,13]],door:{}},
           {key:'zbrojownia',name:'Zbrojownia',theme:'castle',stages:['crank','btn'],seq:[1,3,4],crankItem:'korba',reward:['klejnot','Znajdujesz klejnot labiryntu.'],from:['hala1',[0,7]],door:{}},
           {key:'obserw10',name:'Sala luster',theme:'temple',stages:['lever','crate'],gate:'stone',reward:['kryszt','Znajdujesz kryształ serca.'],from:['hala2',[10,13]],door:{}}],
    need:['klejnot','kryszt'],no:'Portal serca śpi. Potrzebuje dwóch skarbów labiryntu.'});
})();
