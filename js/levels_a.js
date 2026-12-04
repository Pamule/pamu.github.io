"use strict";
/* ===== Poziomy 1-3 ===== */
G.LEVELS.push({
  id:1,name:'Wyspa Rozbitka',sub:'Naucz się podstaw: szyfry, symbole i bloki.',col:'#3b8a5a',diff:1,hints:99,penalty:0,par:420,light:'lampa',
  intro:['Budzisz się w starej chacie na opuszczonej wyspie. W głowie wciąż dudni ci burza z zeszłej nocy.','Twoja łódź jest zniszczona. Musisz znaleźć żagiel i wiosła, żeby uciec z wyspy.','Rozejrzyj się. Gdy utkniesz, użyj podpowiedzi (H) – na tym poziomie są bezpłatne.'],
  start:{room:'chata',x:9,y:9},
  items:{lopata:['Łopata','shovel'],lampa:['Lampa','lamp'],zagiel:['Żagiel','sail'],wiosla:['Wiosła','oar'],muszla:['Muszla','shell']},
  rooms:{
    chata:{theme:'wood',name:'Chata',objs:[
      {k:'deco',a:'clock',x:9,y:1,pose:'read',text:['Stary zegar ścienny. Jego wskazówki zatrzymały się na 3:15.']},
      {k:'deco',a:'bed',x:2,y:2,w:2,text:'Twoje łóżko. Nie ma czasu na sen – musisz uciec z wyspy!'},
      {k:'deco',a:'bookcase',x:13,y:1,w:2,text:'Półka pełna zakurzonych książek. Nic przydatnego.'},
      {k:'deco',a:'table',x:5,y:5,w:2,pose:'read',prop:'book',cap:'Pamiętnik',text:['Na stole leży pamiętnik. Czytasz ostatni wpis:','„Burza uderzyła dokładnie wtedy, gdy zegar stanął. Zamek skrzyni nastawiłem na te trzy cyfry – godzinę bez dwukropka.”']},
      {k:'chest',id:'c1',x:17,y:2,lock:{code:'315',title:'Zamek skrzyni'},give:'lopata',text:'Klik! Zamek ustąpił. W środku leży stara łopata.'},
      {k:'item',item:'muszla',x:2,y:11,quiet:1}]},
    las:{theme:'forest',name:'Las',w:[[4,2,2,2],[15,2,1,2],[6,5,2,1],[11,8,2,2],[3,10,2,1]],objs:[
      {k:'note',a:'sign',x:7,y:4,text:['Drewniana tablica z napisem:','„Gwiazda wskazuje drogę, słońce ją oświetla, a księżyc strzeże wejścia.”']},
      {k:'cycle',grp:'st',i:0,n:3,a:'stone',s0:1,x:8,y:3},{k:'cycle',grp:'st',i:1,n:3,a:'stone',s0:2,x:10,y:3},{k:'cycle',grp:'st',i:2,n:3,a:'stone',s0:0,x:12,y:3},
      {k:'dig',x:16,y:10,needs:'lopata',give:'lampa',text:'Kopiesz łopatą w kopczyku... Znalazłeś starą lampę naftową!'},
      {k:'item',item:'muszla',x:17,y:4,quiet:1}]},
    jaskinia:{theme:'cave',name:'Jaskinia',dark:true,plates:'cave_open',darkMsg:'W jaskini jest zupełnie ciemno. Bez źródła światła nie ma sensu tam wchodzić.',
      w:[[1,1,8,2],[11,1,8,2],[6,5,2,1],[14,5,2,1],[4,10,2,1],[16,10,2,1]],objs:[
      {k:'crate',x:5,y:8},{k:'crate',x:14,y:8},{k:'plate',x:9,y:5},{k:'plate',x:11,y:5},
      {k:'gate',x:9,y:2,w:2,flag:'cave_open',style:'stone',msg:'Ciężka kamienna płyta blokuje przejście. Gdzieś musi być mechanizm...'},
      {k:'chest',id:'zagiel',x:9,y:1,give:'zagiel',text:'W skrzyni leży złożony, zakurzony żagiel!'},
      {k:'item',item:'muszla',x:10,y:1,quiet:1},
      {k:'note',a:'tablet',x:8,y:12,text:['Na ścianie wyryto napis:','„Ciężar otwiera przejście. Dwa bloki, dwie płyty.” (Utknąłeś? Zresetuj bloki w menu pauzy.)']}]},
    przystan:{theme:'dock',name:'Przystań',wat:[[10,1,9,12]],br:[[10,7,5,1]],objs:[
      {k:'npc',id:'rybak',name:'Rybak',look:'rybak',x:6,y:6,lines:['Rybak: Hej, rozbitku! Płyń ostrożnie!'],after:['Rybak: Powodzenia na morzu, przyjacielu!'],
        trade:{want:{muszla:3},give:'wiosla',ask:['Rybak: Hej, rozbitku! Zbieram muszle. Przynieś mi trzy, a oddam ci wiosła.','Rybak: Podobno leżą w chacie, w lesie i w jaskini.'],done:['Rybak: Trzy muszle! Wspaniale! Weź moje wiosła.']}},
      {k:'deco',a:'barrel',x:3,y:3,text:'Beczka śmierdzi rybami.'},{k:'deco',a:'barrel',x:4,y:3,text:'Pusta beczka.'},
      {k:'goal',a:'boat',x:15,y:7,w:2,need:['zagiel','wiosla'],no:'Twoja łódź. Maszt jest złamany, a wioseł brak. Potrzebujesz żagla i wioseł.',
        ok:['Mocujesz żagiel i wkładasz wiosła do dulek...','Wiatr napina płótno. Wyspa powoli znika za horyzontem!']}]}
  },
  doors:[['chata',[19,7],'las',[0,7]],['las',[19,7],'przystan',[0,7]],['las',[10,0],'jaskinia',[10,13],{flag:'brama',style:'stone',msg:'Wielka kamienna brama. Trzy kamienie przed nią mają wyryte symbole, które da się obracać.'}]],
  puzzles:{st:{sol:[2,0,1],sets:'brama',msg:'Kamienie rozbłysły! Ziemia zadrżała, a kamienna brama powoli się otworzyła.'}},
  steps:[[S=>S.f('open_c1'),'Pamiętnik na stole i zegar na ścianie w chacie podpowiadają szyfr do skrzyni.'],[S=>S.has('lampa'),'Łopatą możesz coś wykopać w lesie. Szukaj świeżego kopczyka ziemi.'],
    [S=>S.f('brama'),'Tablica w lesie mówi, w jakiej kolejności ustawić kamienie (od lewej do prawej). Podchodź i naciskaj E.'],
    [S=>S.f('open_zagiel'),'W jaskini przesuń oba bloki (idąc na nie) na płyty w podłodze.'],
    [S=>S.f('tr_rybak'),'Rybak na przystani chce 3 muszle. Leżą w chacie, w lesie i w jaskini.'],[S=>false,'Idź na koniec pomostu i użyj łodzi.']],
  secret:{t:'Mapa rozbitka',x:'Na odwrocie starej mapy: „Pustynna piramida kryje skarb. Kod do jej bramy to 274.”'}
});

G.LEVELS.push({
  id:2,name:'Pustynny Skarb',sub:'Woda, ruiny i zapomniany kod.',col:'#d19a3a',diff:2,hints:6,penalty:20,par:480,
  intro:['Łódź dobija do pustynnego brzegu. Gdzieś tu stoi piramida, o której pisała mapa rozbitka.','Zbierz trzy klejnoty strażników i otwórz portal skarbca. Pomocny będzie Dziennik (J).'],
  start:{room:'oaza',x:3,y:7},
  items:{woda:['Bukłak','potion'],lopata:['Szpadel','shovel'],rubin:['Rubin','gem'],szafir:['Szafir','gem'],szmaragd:['Szmaragd','gem']},
  rooms:{
    oaza:{theme:'desert',name:'Oaza',wat:[[8,4,4,2]],w:[[3,3,2,1],[12,11,3,1]],objs:[
      {k:'note',a:'sign',x:3,y:9,text:['Wyblakły napis na tabliczce:','„Kto da wodę wędrowcowi, ten dostanie narzędzie.”']},
      {k:'item',item:'woda',x:6,y:11,text:'Ktoś zostawił tu pełny bukłak z wodą.'},
      {k:'dig',x:15,y:9,needs:'lopata',give:'rubin',text:'Kopiesz szpadlem w piasku... Pod spodem błyszczy czerwony rubin!'}]},
    oboz:{theme:'desert',name:'Obóz nomadów',objs:[
      {k:'deco',a:'tent',x:4,y:3,w:2,text:'Namiot nomadów. W środku pusto.'},{k:'deco',a:'campfire',x:14,y:8,text:'Ognisko wciąż się tli.'},
      {k:'npc',id:'nomad',name:'Nomada',look:'nomada',x:10,y:5,lines:['Nomada: Słońce praży niemiłosiernie...'],after:['Nomada: Dziękuję za wodę, wędrowcze. Szpadel jest twój.'],
        trade:{want:{woda:1},give:'lopata',ask:['Nomada: Wody... Czy masz trochę wody? W zamian oddam ci mój szpadel.'],done:['Nomada: Och, wody! Dziękuję. Weź mój szpadel – przyda ci się w oazie.']}}]},
    ruiny:{theme:'ruins',name:'Ruiny strażników',plates:'ruiny_open',platesMsg:'Płyty kliknęły i pierwsza krata uniosła się z hukiem!',w:[[1,1,3,2],[6,1,8,2],[16,1,3,2]],objs:[
      {k:'crate',x:5,y:8},{k:'crate',x:9,y:9},{k:'plate',x:3,y:5},{k:'plate',x:7,y:5},
      {k:'gate',x:4,y:2,w:2,flag:'ruiny_open',style:'iron',msg:'Żelazna krata. Chyba otwiera ją jakiś mechanizm w podłodze.'},
      {k:'chest',id:'c_saf',x:4,y:1,give:'szafir',text:'W skrzyni połyskuje niebieski szafir.'},
      {k:'cycle',grp:'sy',i:0,n:4,a:'stone',s0:0,x:13,y:5},{k:'cycle',grp:'sy',i:1,n:4,a:'stone',s0:1,x:14,y:5},{k:'cycle',grp:'sy',i:2,n:4,a:'stone',s0:2,x:15,y:5},{k:'cycle',grp:'sy',i:3,n:4,a:'stone',s0:3,x:16,y:5},
      {k:'gate',x:14,y:2,w:2,flag:'sym_ok',style:'iron',msg:'Druga krata. Cztery kamienie z symbolami wyglądają jak zamek.'},
      {k:'chest',id:'c_szm',x:14,y:1,give:'szmaragd',text:'W skrzyni leży zielony szmaragd.'},
      {k:'note',a:'tablet',x:17,y:8,text:['Płyta z napisem:','„Najpierw wschodzi Gwiazda, potem płynie Kropla, dalej śpi Księżyc, a na końcu świeci Słońce.”']}]},
    piramida:{theme:'temple',name:'Piramida',wd:'torch',floor:'carpet',objs:[
      {k:'deco',a:'statue',x:5,y:4,text:'Posąg strażnika patrzy na ciebie pustymi oczami.'},{k:'deco',a:'statue',x:5,y:9,text:'Drugi strażnik. Wydaje się uśmiechać.'},
      {k:'goal',a:'portal',x:16,y:6,w:2,h:2,need:['rubin','szafir','szmaragd'],no:'Portal skarbca jest uśpiony. Trzy kamienne oczy czekają na klejnoty.',ok:['Wkładasz trzy klejnoty w oczy portalu.','Światło zalewa salę! Skarb piramidy jest twój.']}]}
  },
  doors:[['oaza',[10,0],'oboz',[10,13]],['oaza',[19,7],'ruiny',[0,7]],['ruiny',[19,7],'piramida',[0,7],{flag:'piramida',style:'stone',lock:{code:'274',title:'Brama piramidy',ok:'Kod pasuje! Kamienna brama piramidy z jękiem się unosi.'},msg:'Brama piramidy ma zamek szyfrowy z trzema cyframi.'}]],
  puzzles:{sy:{sol:[2,3,1,0],sets:'sym_ok',msg:'Kamienie zaświeciły! Druga krata powoli się unosi.'}},
  steps:[[S=>S.has('woda')||S.f('tr_nomad'),'W oazie leży bukłak z wodą. Nomada w obozie (na północ) bardzo jej potrzebuje.'],[S=>S.f('tr_nomad'),'Zanieś wodę nomadowi do obozu.'],
    [S=>S.has('rubin')||S.f('dug_15_9'),'Szpadlem pokop w oazie, w podejrzanie świeżym piasku.'],[S=>S.f('open_c_saf'),'W ruinach przesuń bloki na płyty w podłodze (reset w menu pauzy).'],
    [S=>S.f('open_c_szm'),'Płyta w ruinach opisuje kolejność symboli na czterech kamieniach.'],[S=>S.f('piramida'),'Kod do piramidy znajdziesz w Dzienniku (J) – zapisałeś go na poprzedniej wyspie.']],
  secret:{t:'Zapiski nomady',x:'„Dźwignie w zamku czarownika ustaw tak: góra, dół, góra, góra.” Zapamiętaj literę: S'}
});

G.LEVELS.push({
  id:3,name:'Zamek Czarownika',sub:'Dźwignie, księgi i magiczne kryształy.',col:'#7a5bd0',diff:3,hints:5,penalty:30,par:600,
  intro:['Zamek czarownika wznosi się nad urwiskiem. Jego brama jest zamknięta magią, a w środku czeka portal powrotny.','Potrzebujesz różdżki i magicznego kryształu. Wskazówki z poprzedniej przygody mogą się przydać.'],
  start:{room:'dziedziniec',x:10,y:10},
  items:{piorko:['Pióro feniksa','feather'],rozdzka:['Różdżka','torch']},
  rooms:{
    dziedziniec:{theme:'forest',name:'Dziedziniec',objs:[
      {k:'cycle',grp:'lv',i:0,n:2,a:'lever',s0:0,x:5,y:3},{k:'cycle',grp:'lv',i:1,n:2,a:'lever',s0:0,x:8,y:3},{k:'cycle',grp:'lv',i:2,n:2,a:'lever',s0:0,x:11,y:3},{k:'cycle',grp:'lv',i:3,n:2,a:'lever',s0:0,x:14,y:3},
      {k:'note',a:'sign',x:10,y:6,text:['Tabliczka przy bramie:','„Cztery dźwignie otwierają zamek. Kolejność zna tylko ten, kto odwiedził pustynię.”']}]},
    sala:{theme:'hall',name:'Sala rycerska',wd:['torch','banner'],objs:[
      {k:'deco',a:'rug',x:8,y:6,w:2,h:2,solid:false},
      {k:'npc',id:'mag',name:'Czarownik',look:'mag',x:10,y:5,lines:['Czarownik: Hmm? Gość w moim zamku...'],after:['Czarownik: Użyj różdżki mądrze, młody wędrowcze.'],
        trade:{want:{piorko:1},give:'rozdzka',ask:['Czarownik: Moja różdżka potrzebuje pióra feniksa. Leży w bibliotece w zaklętej skrzyni.','Czarownik: Zamek ma pięć liter, a otwiera go słowo dla magów.'],done:['Czarownik: Pióro feniksa! Doskonale. Oto moja różdżka.']}}]},
    biblioteka:{theme:'hall',name:'Biblioteka',wd:'torch',objs:[
      {k:'deco',a:'bookcase',x:3,y:1,w:2},{k:'deco',a:'bookcase',x:8,y:1,w:2},{k:'deco',a:'bookcase',x:13,y:1,w:2},
      {k:'note',a:'book',x:6,y:7,text:['Otwarta księga:','„Co sprawia, że czarownik jest czarownikiem? Pięć liter: M _ G _ A.”']},
      {k:'chest',id:'piorko',x:16,y:10,lock:{code:'MAGIA',chars:'letters',title:'Zaklęta skrzynia'},give:'piorko',text:'Skrzynia otwiera się z dźwiękiem dzwoneczków. W środku leży lśniące pióro.'}]},
    wieza:{theme:'tower',name:'Wieża',w:[[13,1,1,4],[13,9,1,4]],wd:'torch',objs:[
      {k:'cycle',grp:'kr',i:0,n:5,a:'crystal',s0:1,x:4,y:3},{k:'cycle',grp:'kr',i:1,n:5,a:'crystal',s0:4,x:7,y:3},{k:'cycle',grp:'kr',i:2,n:5,a:'crystal',s0:0,x:10,y:3},
      {k:'note',a:'paper',x:6,y:9,text:['Szkic na papierze: zachód słońca nad wieżą.','Od lewej: czerwony skraj nieba, żółta tarcza słońca, błękit nocy.']},
      {k:'gate',x:13,y:5,h:4,flag:'kr_ok',style:'iron',msg:'Żelazna kratę osłania magiczna pieczęć. Trzy kryształy rządzą jej zamkiem.'},
      {k:'goal',a:'portal',x:16,y:6,w:2,h:2,need:['rozdzka'],no:'Portal jest uśpiony. Potrzebna jest różdżka czarownika.',ok:['Dotykasz portalu różdżką.','Wir światła porywa cię w nieznane!']}]}
  },
  doors:[['dziedziniec',[10,0],'sala',[10,13],{flag:'most',style:'iron',msg:'Brama zamku jest zaryglowana magią. Cztery dźwignie na dziedzińcu muszą mieć właściwe położenie.'}],['sala',[0,7],'biblioteka',[19,7]],['sala',[19,7],'wieza',[0,7]]],
  puzzles:{lv:{sol:[1,0,1,1],sets:'most',msg:'Dźwignie zazgrzytały! Brama zamku powoli się otwiera.'},kr:{sol:[0,3,2],sets:'kr_ok',msg:'Kryształy rozbłysły w odpowiednich barwach! Pieczęć znika.'}},
  steps:[[S=>S.f('most'),'Dźwignie: „góra” to położenie podniesione. Kolejność (od lewej) znajdziesz w Dzienniku (J).'],[S=>S.f('open_piorko'),'W bibliotece skrzynia ma zamek literowy. Pytanie leży w księdze.'],
    [S=>S.f('tr_mag'),'Zanieś pióro czarownikowi w sali rycerskiej.'],[S=>S.f('kr_ok'),'Szkic w wieży podaje kolory kryształów od lewej do prawej.'],[S=>false,'Użyj różdżki przy portalu.']],
  secret:{t:'Szept czarownika',x:'„Skrzynię trapera w górach otwiera słowo LOD.” Zapamiętaj literę: Z'}
});
