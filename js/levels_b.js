"use strict";
/* ===== Poziomy 4-6 ===== */
G.LEVELS.push({
  id:4,name:'Lodowa Przełęcz',sub:'Drewno, kilof i zamarznięta jaskinia.',col:'#4aa3d8',diff:3,hints:4,penalty:30,par:600,light:'lampa',
  intro:['Śnieżyca zmusza cię do schronienia na górskiej przełęczy. Za szczytem stoi schronisko, w którym możesz przeczekać zamieć.','Potrzebujesz klucza do schroniska i kilofa, by przebić się przez lód. Nie zapomnij o Dzienniku (J).'],
  start:{room:'przelecz',x:3,y:11},
  items:{drewno:['Drewno','rope'],lampa:['Latarnia','lamp'],kilof:['Kilof','pick'],klucz:['Klucz schroniska','key']},
  rooms:{
    przelecz:{theme:'snow',name:'Przełęcz',w:[[5,4,3,2],[12,9,3,2],[16,3,2,2]],objs:[
      {k:'item',item:'drewno',x:7,y:9,quiet:1},{k:'item',item:'drewno',x:15,y:6,quiet:1},
      {k:'deco',a:'snowman',x:9,y:11,pose:'think',text:'Bałwan wygląda, jakby pilnował czegoś ważnego. Ma kamyki zamiast oczu.'},
      {k:'note',a:'sign',x:4,y:6,text:['Zasypana tabliczka:','„Trapera szukaj na wschodzie. Zbiera drewno na opał – potrzebuje trzech szczap.”']}]},
    chata:{theme:'wood',name:'Chata trapera',objs:[
      {k:'deco',a:'campfire',x:4,y:3,text:'Ognisko ciepło trzaska. Jak miło odpocząć...'},{k:'deco',a:'bed',x:14,y:2,w:2,text:'Posłanie z futer. Pachnie dymem.'},
      {k:'npc',id:'traper',name:'Traper',look:'traper',x:10,y:5,lines:['Traper: Zimno, co? Mam tu ognisko, ale brakuje mi drewna.'],after:['Traper: Latarnia ci się przyda w jaskini. Uważaj na lód!'],
        trade:{want:{drewno:3},give:'lampa',ask:['Traper: Ognisko gaśnie. Przynieś trzy szczapy drewna, a dam ci latarnię.','Traper: Leżą na przełęczy, ale jedna chyba została u mnie w kącie.'],done:['Traper: Drewno! Teraz zrobi się ciepło. Weź tę latarnię.']}},
      {k:'item',item:'drewno',x:3,y:11,quiet:1},
      {k:'chest',id:'ct',x:16,y:10,lock:{code:'LOD',chars:'letters',title:'Skrzynia trapera'},give:'kilof',text:'W skrzyni leży solidny górski kilof.'}]},
    lodowa:{theme:'ice',name:'Lodowa jaskinia',dark:true,plates:'lod_open',darkMsg:'Jaskinia lodowa jest zupełnie ciemna. Potrzebujesz latarni.',w:[[1,1,6,2],[9,1,10,2],[3,5,2,1],[15,5,2,1]],objs:[
      {k:'crate',x:5,y:8},{k:'crate',x:13,y:8},{k:'plate',x:7,y:5},{k:'plate',x:10,y:5},
      {k:'gate',x:7,y:2,w:2,flag:'lod_open',style:'ice',msg:'Gruba warstwa lodu. Gdzieś w podłodze jest mechanizm.'},
      {k:'chest',id:'sk',x:7,y:1,give:'klucz',text:'Pod warstwą szronu leży klucz do schroniska!'},
      {k:'note',a:'tablet',x:2,y:11,text:'Wyryte w lodzie: „Dwa bloki, dwie płyty.”'}]},
    szczyt:{theme:'snow',name:'Szczyt',objs:[
      {k:'goal',a:'door',x:9,y:3,w:2,h:2,need:['klucz'],no:'Drzwi schroniska są zamknięte na klucz.',ok:['Klucz przekręca się w zamku. Do środka bucha ciepło!','Schronisko jest bezpieczne. Przeczekasz tu każdą burzę.']}]}
  },
  doors:[['przelecz',[19,7],'chata',[0,7]],['przelecz',[10,0],'lodowa',[10,13]],['przelecz',[16,0],'szczyt',[16,13],{flag:'szczyt',style:'ice',lock:{item:'kilof',msg:'Zamarznięta zapora z lodu. Potrzebujesz czegoś ciężkiego, by ją rozbić.',ok:'Uderzasz kilofem w lód. Zapora pęka z hukiem!'}}]],
  steps:[[S=>S.f('tr_traper'),'Traper chce trzy szczapy drewna. Dwie leżą na przełęczy, jedna w jego chacie.'],[S=>S.f('open_ct'),'Skrzynia trapera ma zamek literowy: słowo z Dziennika (J).'],
    [S=>S.f('open_sk'),'W lodowej jaskini ustaw bloki na płytach.'],[S=>S.f('szczyt'),'Zamarznięta zapora na przełęczy pęka od kilofa.'],[S=>false,'Idź na szczyt i użyj drzwi schroniska.']],
  secret:{t:'Wiadomość w schronisku',x:'Na ścianie schroniska: „Kajuta kapitana Statku Widmo ma szyfr 0731.” Zapamiętaj literę: Y'}
});

G.LEVELS.push({
  id:5,name:'Statek Widmo',sub:'Szyfr Cezara i cyfry wypalone w drewnie.',col:'#2d6fa8',diff:4,hints:3,penalty:40,par:660,
  intro:['Mgła rozstępuje się, odsłaniając statek widmo. Pokład skrzypi, a na dziobie stoi przezroczysta postać.','Odzyskaj skarb kapitana. Musisz dostać się do kajuty i ładowni – a kajuta jest zamknięta.'],
  start:{room:'poklad',x:4,y:6},
  items:{mapa:['Mapa skarbów','scroll'],kompas:['Kompas','orb'],klucz:['Klucz skarbca','key']},
  rooms:{
    poklad:{theme:'ship',name:'Pokład',decor:{n:5,k:['rope','barrel','sack']},wat:[[1,1,18,2],[1,11,18,2]],objs:[
      {k:'deco',a:'wheel',x:3,y:7,text:'Ster okrętowy. Koło obraca się samo, jakby ktoś nim kręcił.'},
      {k:'npc',id:'duch',name:'Duch kapitana',look:'duch',x:10,y:5,lines:['Duch: Szukam swojego skarbu od stu lat...'],after:['Duch: Nareszcie spokój. Skarbiec jest twój.'],
        trade:{want:{mapa:1,kompas:1},give:'klucz',ask:['Duch: Moja mapa i mój kompas zostały gdzieś na statku. Przynieś je, a oddam ci klucz skarbca.','Duch: Mapa spoczywa w kajucie, kompas w ładowni.'],done:['Duch: Mapa i kompas! Weź klucz skarbca.']}},
      {k:'goal',a:'door',x:14,y:4,w:2,h:2,need:['klucz'],no:'Skarbiec kapitana. Drzwi mają potężny zamek na klucz.',ok:['Klucz pasuje! Drzwi skarbca się otwierają.','Złoto kapitana błyszczy w świetle latarni. Duch uśmiecha się po raz ostatni.']}]},
    kajuta:{theme:'wood',name:'Kajuta kapitana',objs:[
      {k:'deco',a:'bed',x:2,y:2,w:2,text:'Hamak kapitana, wciąż jeszcze kołysze się sam.'},
      {k:'deco',a:'table',x:5,y:6,w:2,pose:'read',prop:'paper',cap:'Zaszyfrowane',text:['Na stole leży zaszyfrowana kartka: „PRUCH”.','Dopisek: „Przesunąłem każdą literę o trzy miejsca do przodu w alfabecie. Cofnij, a poznasz hasło do skrzyni.”']},
      {k:'chest',id:'mp',x:16,y:3,lock:{code:'MORZE',chars:'letters',title:'Skrzynia kapitana'},give:'mapa',text:'W skrzyni leży pożółkła mapa skarbów.'}]},
    ladownia:{theme:'ship',name:'Ładownia',decor:{n:4,k:['sack','rope']},objs:[
      {k:'deco',a:'cannon',x:4,y:4,text:'Na lufie działa wypalono: „4”.'},{k:'deco',a:'barrel',x:8,y:8,text:'Na klepkach beczki wypalono: „1”.'},{k:'deco',a:'crate2',x:13,y:4,text:'Na skrzyni ktoś namalował: „7”.'},
      {k:'note',a:'paper',x:10,y:10,text:'Notatka: „Kombinacja skrzyni z kompasem to cyfry z działa, beczki i skrzyni – w tej kolejności.”'},
      {k:'chest',id:'kp',x:16,y:10,lock:{code:'417',title:'Skrzynia z kompasem'},give:'kompas',text:'Wewnątrz tkwi stary mosiężny kompas.'}]}
  },
  doors:[['poklad',[19,7],'kajuta',[0,7],{flag:'kajuta',style:'iron',lock:{code:'0731',title:'Drzwi kajuty',ok:'Kod pasuje! Drzwi kajuty skrzypią i się otwierają.'},msg:'Drzwi kajuty zamyka zamek na cztery cyfry.'}],['poklad',[0,7],'ladownia',[19,7]]],
  steps:[[S=>S.f('kajuta'),'Kod do kajuty zostawił ci kapitan na poprzednim poziomie – sprawdź Dziennik (J).'],[S=>S.f('open_mp'),'To szyfr Cezara: cofnij każdą literę o 3 w alfabecie.'],
    [S=>S.f('open_kp'),'Cyfry kodu są wypalone na przedmiotach w ładowni: działo, beczka, skrzynia.'],[S=>S.f('tr_duch'),'Duch chce mapy i kompasu.']],
  secret:{t:'Dziennik naukowca',x:'Wśród skarbów kartka: „Panel w laboratorium Dr. Zeta ma kod 3141.” Zapamiętaj literę: F'}
});

G.LEVELS.push({
  id:6,name:'Laboratorium Dr. Zeta',sub:'Protokół zasilania, plątanina przewodów.',col:'#27b39a',diff:4,hints:3,penalty:40,par:720,
  intro:['Zaginiony naukowiec zbudował w laboratorium maszynę, która może otworzyć portal. Ktoś musi ją uruchomić.','Zbierz części, złóż rdzeń i uruchom reaktor. Zasilanie wymaga właściwego protokołu.'],
  start:{room:'hol',x:3,y:10},
  items:{trybik:['Trybik','gear'],cewka:['Cewka','wrench'],rdzen:['Rdzeń','orb']},
  rooms:{
    hol:{theme:'lab',name:'Hol laboratorium',objs:[
      {k:'cycle',grp:'rz',i:0,n:2,a:'lever',s0:1,x:5,y:3},{k:'cycle',grp:'rz',i:1,n:2,a:'lever',s0:0,x:8,y:3},{k:'cycle',grp:'rz',i:2,n:2,a:'lever',s0:0,x:11,y:3},{k:'cycle',grp:'rz',i:3,n:2,a:'lever',s0:1,x:14,y:3},
      {k:'note',a:'screen',x:17,y:8,text:['Ekran: „ZASILANIE REAKTORA: WYMAGANY PROTOKÓŁ.”','Protokół znajdziesz w magazynie.']},
      {k:'npc',id:'naukowiec',name:'Naukowiec',look:'naukowiec',x:10,y:7,lines:['Naukowiec: Brakuje mi dwóch części do rdzenia.'],after:['Naukowiec: Rdzeń gotowy. Powodzenia z reaktorem!'],
        trade:{want:{trybik:1,cewka:1},give:'rdzen',ask:['Naukowiec: Złożę rdzeń reaktora, ale potrzebuję trybika i cewki. Szukaj ich w magazynie.'],done:['Naukowiec: Trybik i cewka! Rdzeń złożony. Zanieś go do reaktora.']}}]},
    magazyn:{theme:'lab',name:'Magazyn',plates:'mag_open',w:[[1,1,13,2],[16,1,3,2]],objs:[
      {k:'crate',x:10,y:8},{k:'crate',x:6,y:9},{k:'plate',x:14,y:5},{k:'plate',x:11,y:5},
      {k:'gate',x:14,y:2,w:2,flag:'mag_open',style:'iron',msg:'Zamknięta krata. Mechanizm w podłodze ma dwie płyty.'},
      {k:'chest',id:'tr',x:14,y:1,give:'trybik',text:'W skrzyni leży lśniący trybik.'},
      {k:'item',item:'cewka',x:2,y:11,text:'Na podłodze leży cewka indukcyjna.'},
      {k:'note',a:'screen',x:4,y:4,text:['Protokół zasilania (od lewej): dźwignia 1 – dół, dźwignia 2 – góra, dźwignia 3 – góra, dźwignia 4 – dół.','„Góra” to dźwignia podniesiona.']}]},
    reaktor:{theme:'lab',name:'Reaktor',wd:'torch',objs:[
      {k:'goal',a:'portal',x:9,y:3,w:2,h:2,need:['rdzen'],no:'Reaktor jest wyłączony. Brakuje mu rdzenia.',ok:['Wkładasz rdzeń do reaktora. Maszyna ożywa!','Portal otwiera się z hukiem energii.']}]}
  },
  doors:[['hol',[19,7],'magazyn',[0,7],{flag:'mag',style:'iron',lock:{code:'3141',title:'Panel magazynu',ok:'Panel pika zielono. Drzwi magazynu się otwierają.'},msg:'Drzwi magazynu zamyka panel z czterocyfrowym kodem.'}],
    ['hol',[10,0],'reaktor',[10,13],{flag:'reaktor',style:'iron',msg:'Drzwi do reaktora są zasilane. Cztery dźwignie w holu muszą być we właściwym położeniu.'}]],
  puzzles:{rz:{sol:[0,1,1,0],sets:'reaktor',msg:'Zasilanie włączone! Drzwi do reaktora z sykiem się otwierają.'}},
  steps:[[S=>S.f('mag'),'Kod do magazynu masz w Dzienniku (J).'],[S=>S.has('trybik')||S.f('tr_naukowiec'),'W magazynie ustaw dwa bloki na płytach, by otworzyć skrzynię.'],
    [S=>S.has('cewka')||S.f('tr_naukowiec'),'Gdzieś w magazynie leży cewka.'],[S=>S.f('tr_naukowiec'),'Naukowiec złoży rdzeń z trybika i cewki.'],[S=>S.f('reaktor'),'Ustaw dźwignie w holu według ekranu w magazynie.'],[S=>false,'Zanieś rdzeń do reaktora.']],
  secret:{t:'Odzyskany zapis',x:'Zapis w maszynie: „Symbole świątyni, po kolei: Księżyc, Słońce, Księżyc, Gwiazda.” Zapamiętaj literę: R'}
});
