DZIESIĘĆ KLUCZY – gra przygodowa 2D (10 poziomów)
==================================================

KOMPUTER (Windows)
  Wypakuj cały ZIP do jednego folderu i kliknij start.bat. Gra otworzy się w przeglądarce.
  (Mac/Linux: otwórz index.html w przeglądarce.)

RANKING ONLINE: patrz FIREBASE.txt

TELEFON / TABLET (iPhone i Android) – trzy sposoby
  1) Ta sama sieć Wi-Fi: uruchom start-telefon.bat (wymaga Pythona), na telefonie otwórz adres,
     który wyświetli okno (np. http://192.168.0.12:8000).
  2) Hosting (zalecane, działa offline po instalacji): wrzuć cały folder na darmowy hosting,
     np. Netlify Drop (app.netlify.com/drop) albo GitHub Pages. Otwórz link na telefonie:
       - iPhone (Safari): Udostępnij -> "Dodaj do ekranu początkowego"
       - Android (Chrome): menu ⋮ -> "Zainstaluj aplikację" / "Dodaj do ekranu głównego"
     Gra uruchamia się wtedy jak zwykła aplikacja, na pełnym ekranie.
  3) Do sklepów (Google Play / App Store) trzeba opakować grę, np. w Capacitor.

STEROWANIE
  Komputer: WASD / strzałki – ruch, E lub Spacja – działaj, H – podpowiedź (naciśnij 2 razy),
            J – dziennik, P – pauza, M – dźwięk.
  Telefon:  krzyżak po lewej, przyciski po prawej (najlepiej grać poziomo).

ZASADY
  - Ukończenie poziomu odblokowuje następny.
  - Im wyższy poziom, tym mniej podpowiedzi i większa kara czasowa. Poziom 10 nie ma ich wcale.
  - Poziomy są coraz dłuższe: łańcuchy mechanizmów (blok -> płyta -> dźwignia -> przyciski -> ...).
  - W meblach i przedmiotach stojących ukryte są KLUCZE (2–3 na poziom) oraz monety $ – losowe przy każdym podejściu.
  - Za $ kupisz kolory czapki, bluzy, spodni i butów w zakładce Postać (zapis tylko na danym urządzeniu).
  - Dzikie zwierzęta blokują przejścia: wilk, niedźwiedź, dzik, wąż – trzeba mieć kij, rybę, mięso itp. (ze skrzyń).
  - Przyjazne zwierzątka (królik, wróżka, motyl) dają przyspieszenie, -10 s lub więcej $. Czasowe kraty zamykają się po kilku sekundach!
  - JEDEN ranking ogólny: punkty za mapę = 500 za ukończenie + 100 za każdy klucz + do 500 za tempo.
    Kliknięcie gracza pokazuje jego mapy, czasy i klucze.
  - Po każdym poziomie dostajesz wpis w Dzienniku (zakładka Dziennik / klawisz J).
    Niektóre zamki w kolejnych poziomach wymagają wskazówek z poprzednich.
