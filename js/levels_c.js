"use strict";
/* ===== Poziomy 7-10 ===== */
G.LEVELS.push({
  id:7,name:'Świątynia Księżyca',sub:'Symbole, posągi i pradawne kamienie.',col:'#8e6bd8',diff:4,hints:2,penalty:50,par:780,
  intro:['Pradawna świątynia kryje księżycowe lustro i amulet. Tylko ten, kto zna kolejność symboli, otworzy jej bramę.','Pamiętaj o notatkach z laboratorium. Do wnętrza prowadzi tylko jedno przejście.'],
  start:{room:'przedsionek',x:3,y:10},
  items:{lustro:['Księżycowe lustro','orb'],amulet:['Amulet','gem']},
  rooms:{
    przedsionek:{theme:'ruins',name:'Przedsionek',w:[[5,6,1,2],[14,8,2,1]],objs:[
      {k:'cycle',grp:'sw',i:0,n:6,a:'stone',s0:0,x:7,y:3},{k:'cycle',grp:'sw',i:1,n:6,a:'stone',s0:1,x:9,y:3},{k:'cycle',grp:'sw',i:2,n:6,a:'stone',s0:2,x:11,y:3},{k:'cycle',grp:'sw',i:3,n:6,a:'stone',s0:3,x:13,y:3},
      {k:'note',a:'tablet',x:3,y:6,text:['Pradawna płyta:','„Cztery symbole otwierają bramę. Pierwszy i trzeci są takie same.”']}]},
    sala:{theme:'temple',name:'Sala posągów',plates:'sala_open',w:[[1,1,8,2],[12,1,7,2]],wd:'torch',objs:[
      {k:'crate',x:4,y:8},{k:'crate',x:15,y:9},{k:'plate',x:9,y:6},{k:'plate',x:11,y:6},
      {k:'gate',x:9,y:2,w:3,flag:'sala_open',style:'stone',msg:'Kamienna płyta zamyka alkowę. W podłodze są dwie płyty naciskowe.'},
      {k:'chest',id:'lustro',x:10,y:1,give:'lustro',text:'W alkowie spoczywa księżycowe lustro.'},
      {k:'deco',a:'statue',x:3,y:4,text:'Na cokole wyryto literę: L',cap:'Posąg'},{k:'deco',a:'statue',x:6,y:4,text:'Na cokole wyryto literę: U',cap:'Posąg'},
      {k:'deco',a:'statue',x:13,y:4,text:'Na cokole wyryto literę: N',cap:'Posąg'},{k:'deco',a:'statue',x:16,y:4,text:'Na cokole wyryto literę: A',cap:'Posąg'},
      {k:'note',a:'tablet',x:8,y:11,text:'Napis: „Czytaj posągi od lewej do prawej.”'},
      {k:'chest',id:'amulet',x:17,y:11,lock:{code:'LUNA',chars:'letters',title:'Skrzynia z amuletem'},give:'amulet',text:'W skrzyni połyskuje srebrny amulet.'}]},
    sanktuarium:{theme:'temple',name:'Sanktuarium',floor:'carpet',wd:'torch',objs:[
      {k:'goal',a:'portal',x:16,y:6,w:2,h:2,need:['lustro','amulet'],no:'Portal księżyca jest uśpiony. Czeka na lustro i amulet.',ok:['Lustro odbija światło amuletu.','Księżycowy portal rozbłyska srebrem!']}]}
  },
  doors:[['przedsionek',[10,0],'sala',[10,13],{flag:'swiatynia',style:'stone',msg:'Wielka brama świątyni. Cztery kamienie z symbolami czekają na właściwą kolejność.'}],['sala',[19,7],'sanktuarium',[0,7]]],
  puzzles:{sw:{sol:[1,0,1,2],sets:'swiatynia',msg:'Kamienie rozbłysły! Brama świątyni otwiera się z hukiem.'}},
  steps:[[S=>S.f('swiatynia'),'Kolejność symboli zapisałeś w Dzienniku (J). Kamienie czytaj od lewej.'],[S=>S.f('open_lustro')&&S.f('open_amulet'),'Bloki na płyty, a litery z posągów odczytaj od lewej do prawej.']],
  secret:{t:'Wiadomość mnicha',x:'„Wagoniki w kopalni zamyka kod 5805.” Zapamiętaj literę: Y'}
});

G.LEVELS.push({
  id:8,name:'Kopalnia',sub:'Ciemne sztolnie, dynamit i wagoniki.',col:'#c0793a',diff:5,hints:1,penalty:60,par:840,light:'lampa',
  intro:['Opuszczona kopalnia ukrywa diament, który uruchomi windę na powierzchnię.','Sztolnie są ciemne, a drzwi chronią kody. Jedna podpowiedź musi ci wystarczyć.'],
  start:{room:'wejscie',x:3,y:10},
  items:{lampa:['Lampa górnicza','lamp'],dynamit:['Dynamit','fuse'],diament:['Diament','gem']},
  rooms:{
    wejscie:{theme:'mine',name:'Wejście do kopalni',decor:{n:12},objs:[
      {k:'item',item:'lampa',x:3,y:4,text:'Na haku wisi górnicza lampa. Jest jeszcze sprawna.'},
      {k:'npc',id:'gornik',name:'Górnik',look:'gornik',x:10,y:6,lines:['Górnik: Dalsze sztolnie są ciemne. Weź lampę z haka.','Górnik: A tamte drzwi zamyka kod. Mnich ze świątyni wiedział, jaki.']}]},
    szyb1:{theme:'mine',name:'Pierwsza sztolnia',dark:true,plates:'szyb_open',decor:{n:8},w:[[1,1,10,2],[13,1,6,2]],objs:[
      {k:'crate',x:4,y:6},{k:'crate',x:15,y:9},{k:'plate',x:8,y:5},{k:'plate',x:11,y:5},
      {k:'gate',x:11,y:2,w:2,flag:'szyb_open',style:'stone',msg:'Zasypane przejście. Wagoniki na płytach mogłyby uruchomić mechanizm.'},
      {k:'chest',id:'dyn',x:11,y:1,give:'dynamit',text:'W skrzyni leży laska dynamitu.'}]},
    szyb2:{theme:'mine',name:'Druga sztolnia',dark:true,decor:{n:8},w:[[1,1,7,2],[12,1,7,2]],objs:[
      {k:'gate',x:8,y:2,w:4,flag:'rubble',style:'stone',lock:{item:'dynamit',use:true,msg:'Rumowisko skalne blokuje korytarz. Trzeba je rozsadzić czymś mocnym.',ok:'Podkładasz dynamit i odpalasz lont. BUM! Rumowisko znika.'}},
      {k:'chest',id:'dia',x:9,y:1,give:'diament',text:'Pod gruzem leży ogromny diament!'},
      {k:'goal',a:'portal',x:16,y:6,w:2,h:2,need:['diament'],no:'Winda na powierzchnię. Mechanizm ma wnękę na diament.',ok:['Diament wskakuje w mechanizm windy.','Wyjeżdżasz na powierzchnię w blasku słońca!']}]}
  },
  doors:[['wejscie',[19,7],'szyb1',[0,7]],['szyb1',[19,7],'szyb2',[0,7],{flag:'szyb2',style:'iron',lock:{code:'5805',title:'Kod wagonika',ok:'Kod pasuje! Drzwi sztolni się otwierają.'},msg:'Drzwi zamyka zamek cyfrowy na cztery cyfry.'}]],
  steps:[[S=>S.f('szyb2'),'Kod do drugiej sztolni to wiadomość od mnicha (Dziennik, J).'],[S=>false,'Dynamit odsłoni diament w drugiej sztolni.']],
  secret:{t:'Wiadomość zegarmistrza',x:'Na biletach windy: „Godzina prawdy zegarmistrza: dziewiąta czterdzieści pięć.”'}
});

G.LEVELS.push({
  id:9,name:'Wieża Zegarmistrza',sub:'Trybiki, godziny i dużo zagadek.',col:'#c9a24b',diff:5,hints:1,penalty:60,par:900,
  intro:['Wieża zegarowa nie bije od lat. Zegarmistrz zamknął się w środku z ostatnim wahadłem.','Zbierz trzy koła zębate, a zegarmistrz zrobi dla ciebie wahadło. Drzwi na górę chronią godziny.'],
  start:{room:'parter',x:3,y:10},
  items:{kolo:['Koło zębate','gear'],wahadlo:['Wahadło','orb']},
  rooms:{
    parter:{theme:'tower',name:'Parter wieży',wd:'torch',objs:[
      {k:'item',item:'kolo',x:2,y:3,text:'Pod stołem leży koło zębate.'},
      {k:'npc',id:'zegarmistrz',name:'Zegarmistrz',look:'zegarmistrz',x:10,y:6,lines:['Zegarmistrz: Tik-tak, tik-tak... Wszystko zależy od czasu.'],after:['Zegarmistrz: Wahadło gotowe. Idź na szczyt!'],
        trade:{want:{kolo:3},give:'wahadlo',ask:['Zegarmistrz: Zrobię wahadło, ale potrzebuję trzech kół zębatych. Są w wieży.','Zegarmistrz: Wejdź wyżej – kod to godzina prawdy.'],done:['Zegarmistrz: Trzy koła! Wahadło gotowe.']}}]},
    pietro1:{theme:'tower',name:'Pierwsze piętro',plates:'p1_open',wd:'torch',w:[[1,1,3,2],[6,1,3,2],[12,1,7,2]],objs:[
      {k:'crate',x:12,y:8},{k:'crate',x:7,y:9},{k:'plate',x:4,y:5},{k:'plate',x:8,y:5},
      {k:'gate',x:4,y:2,w:2,flag:'p1_open',style:'iron',msg:'Krata nie puszcza. Dwie płyty w podłodze to jej mechanizm.'},
      {k:'chest',id:'k2',x:4,y:1,give:'kolo',text:'W skrzyni leży koło zębate.'},
      {k:'chest',id:'czas',x:17,y:11,lock:{code:'CZAS',chars:'letters',title:'Skrzynia zegarmistrza'},give:'kolo',text:'W środku tkwi koło zębate.'},
      {k:'note',a:'paper',x:3,y:11,text:'Kartka: „Ucieka, choć nie ma nóg. Płynie, choć nie ma rzeki. Cztery litery.”'},
      {k:'deco',a:'clock',x:13,y:10,hr:7,text:'Zegar wskazuje godzinę siódmą.'},{k:'deco',a:'clock',x:15,y:10,hr:2,text:'Zegar wskazuje godzinę drugą.'},{k:'deco',a:'clock',x:11,y:10,hr:5,text:'Zegar wskazuje godzinę piątą.'},
      {k:'cycle',grp:'cf',i:0,n:10,a:'dial',s0:0,x:8,y:3},{k:'cycle',grp:'cf',i:1,n:10,a:'dial',s0:0,x:10,y:3},{k:'cycle',grp:'cf',i:2,n:10,a:'dial',s0:0,x:12,y:3},
      {k:'note',a:'paper',x:14,y:6,text:'Notatka: „Ustaw cyfry tak, jak godziny na zegarach – od lewej do prawej.” (Zegary stoją przy prawej ścianie.)'}]},
    pietro2:{theme:'tower',name:'Zegar na szczycie',wd:'torch',objs:[
      {k:'deco',a:'cog',x:5,y:3,text:'Wielkie koło zębate obraca się powoli.'},{k:'deco',a:'cog',x:14,y:3,text:'Ruchome koło zębate.'},
      {k:'goal',a:'portal',x:9,y:3,w:2,h:2,need:['wahadlo'],no:'Mechanizm zegara czeka na wahadło.',ok:['Wahadło zawisa na swoim miejscu.','Wielki zegar ożywa i bije dwunastą! Droga wolna.']}]}
  },
  doors:[['parter',[19,7],'pietro1',[0,7],{flag:'p1',style:'iron',lock:{code:'0945',title:'Drzwi na piętro',ok:'Godzina prawdy pasuje! Drzwi się otwierają.'},msg:'Drzwi zamyka zamek na cztery cyfry – godzina i minuty.'}],
    ['pietro1',[10,0],'pietro2',[10,13],{flag:'p2',style:'iron',msg:'Drzwi na szczyt wieży są zamknięte. Trzy tarcze na ścianie mogą być zamkiem.'}]],
  puzzles:{cf:{sol:[7,2,5],sets:'p2',msg:'Tarcze kliknęły! Drzwi na szczyt wieży się otwierają.'}},
  steps:[[S=>S.f('p1'),'Kod do pierwszego piętra to godzina z Dziennika (J), zapisana jako cztery cyfry.'],[S=>S.n('kolo')+S.f('tr_zegarmistrz')*3>=3,'Trzy koła: jedno na parterze, dwa na piętrze. Jedno ukrywa skrzynia z hasłem.']],
  secret:{t:'Ostatnia wskazówka',x:'Zegarmistrz szepcze: „Serce labiryntu otworzy hasło z sześciu liter, które zebrałeś w Dzienniku – w kolejności poziomów.”'}
});

G.LEVELS.push({
  id:10,name:'Serce Labiryntu',sub:'Finał. Bez podpowiedzi. Wszystko, czego się nauczyłeś.',col:'#d0434f',diff:5,hints:0,penalty:0,par:1100,
  intro:['Oto Serce Labiryntu. Trzy relikwie otwierają portal, a portal otwiera drogę do domu.','Nie ma tu podpowiedzi. Zajrzyj do Dziennika (J) i skorzystaj z liter, które zbierałeś po drodze.'],
  start:{room:'wejscie',x:3,y:11},
  items:{lopata:['Łopata','shovel'],rel1:['Relikwia Słońca','gem'],rel2:['Relikwia Księżyca','gem'],rel3:['Relikwia Gwiazd','gem']},
  rooms:{
    wejscie:{theme:'forest',name:'Wejście do labiryntu',w:[[6,4,2,2],[12,9,2,2],[3,8,2,1]],objs:[
      {k:'item',item:'lopata',x:4,y:3,text:'W trawie leży stara łopata.'},
      {k:'dig',x:16,y:10,needs:'lopata',give:'rel1',text:'Kopiesz... Pod ziemią leży złota Relikwia Słońca!'},
      {k:'note',a:'sign',x:3,y:6,text:['Zniszczona tablica:','„Trzy relikwie otwierają portal. Zachód: sala bloków, wschód: sala symboli, a zachodnie drzwi zamyka hasło z sześciu liter.”']}]},
    hala1:{theme:'hall',name:'Sala bloków',plates:'h1_open',wd:['torch','banner'],w:[[1,1,13,2],[16,1,3,2]],objs:[
      {k:'crate',x:10,y:8},{k:'crate',x:6,y:9},{k:'plate',x:14,y:5},{k:'plate',x:11,y:5},
      {k:'gate',x:14,y:2,w:2,flag:'h1_open',style:'iron',msg:'Krata nie ustępuje. W podłodze są dwie płyty.'},
      {k:'chest',id:'r2',x:14,y:1,give:'rel2',text:'W skrzyni połyskuje Relikwia Księżyca.'}]},
    hala2:{theme:'temple',name:'Sala symboli',wd:'torch',w:[[1,1,8,2],[12,1,7,2]],objs:[
      {k:'cycle',grp:'h2',i:0,n:6,a:'stone',s0:0,x:7,y:5},{k:'cycle',grp:'h2',i:1,n:6,a:'stone',s0:1,x:10,y:5},{k:'cycle',grp:'h2',i:2,n:6,a:'stone',s0:2,x:13,y:5},
      {k:'note',a:'tablet',x:4,y:9,text:'Płyta: „Kropla, Romb, Trójkąt – tak brzmi kolejność.”'},
      {k:'gate',x:9,y:2,w:3,flag:'h2_open',style:'stone',msg:'Kamienna płyta zasłania alkowę. Trzy kamienie z symbolami to jej zamek.'},
      {k:'chest',id:'r3',x:10,y:1,give:'rel3',text:'W alkowie leży Relikwia Gwiazd.'}]},
    serce:{theme:'castle',name:'Serce Labiryntu',wd:['torch','banner'],objs:[
      {k:'goal',a:'portal',x:8,y:6,w:2,h:2,need:['rel1','rel2','rel3'],no:'Portal w sercu labiryntu czeka na trzy relikwie.',ok:['Trzy relikwie układają się w trójkąt światła.','Portal otwiera się. Labirynt został pokonany, a droga do domu wolna!']}]}
  },
  doors:[['wejscie',[10,0],'hala1',[10,13]],['wejscie',[19,7],'hala2',[0,7]],['wejscie',[0,7],'serce',[19,7],{flag:'serce',style:'iron',lock:{code:'SZYFRY',chars:'letters',title:'Hasło sześciu liter',ok:'Hasło pasuje! Żelazna brama serca się otwiera.'},msg:'Żelazna brama ma zamek na sześć liter. Odpowiedź ukrywa się w Dzienniku.'}]],
  puzzles:{h2:{sol:[3,5,4],sets:'h2_open',msg:'Kamienie zaświeciły! Płyta w alkowie odsuwa się.'}},
  steps:[]
});
