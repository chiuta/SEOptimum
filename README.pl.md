# SEOptimum

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** pełny; „Try fetch" wymaga internetu i zgody CORS witryny docelowej

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Warsztat SEO w jednym pliku HTML: dwadzieścia jeden narzędzi działających w przeglądarce.

**Aplikacja online:** https://chiuta.github.io/SEOptimum/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

SEOptimum („offline'owy warsztat SEO") łączy narzędzia do audytu on-page, danych strukturalnych, plików technicznych, treści, off-page i lokalnego SEO. Analiza odbywa się w karcie przeglądarki, na tekście lub kodzie HTML, który wklejasz; aplikacja nie ma kont ani analityki. Interfejs jest dostępny po angielsku i rumuńsku (przyciski „EN" / „RO").

## Funkcje

Menu zawiera 21 narzędzi, pogrupowanych następująco:

- **Treść i on-page:** analizator on-page (title, nagłówki, obrazy, linki, meta, dane strukturalne, docelowe słowo kluczowe), podgląd SERP i mediów społecznościowych (Google desktop/mobile, Facebook/LinkedIn, X/Twitter), generator meta tagów, Schema / JSON-LD (budowanie i walidacja, podgląd rich result), badanie słów kluczowych (gęstość i n-gramy, klastrowanie, intencja i long-tail, kanibalizacja), czytelność (sześć wzorów, sprawdzenie featured snippet), kontrola zduplikowanej treści, porównanie z konkurencją.
- **Techniczne:** pliki techniczne (robots.txt, sitemap.xml, przekierowania, hreflang, llms.txt i inne pliki generowane w aplikacji), analizator logów, struktura wewnętrzna i głębokość kliknięć, audyt witryny, optymalizator slugów, sprawdzanie Core Web Vitals (ocenia wpisane wartości; niczego nie mierzy).
- **Off-page i lokalne:** analizator anchor textów, kontrola spójności NAP.
- **Narzędzia pomocnicze:** kreator UTM, kontrola kontrastu WCAG 2.2, walidator GTIN / kodów kreskowych (UPC-A, EAN-8, EAN-13, GTIN-14).
- **Materiały referencyjne:** lista kontrolna SEO (eksport do Markdown) i arkusz referencyjny.
- **Szybkie sprawdzenie danych strukturalnych:** w analizatorze on-page każdy znaleziony blok JSON-LD ma przycisk „Check required fields in the Schema tool →", który wysyła go do karty Validate i uruchamia walidację.
- **Skrót klawiszowy:** `Ctrl/Cmd+Enter` w polu tekstowym naciska najbliższy główny przycisk (Analyze, Generate, Check itd.).
- **Plan działania (2.0):** pod analizą on-page poprawki są wymienione według szacowanego wpływu, a następnie nakładu pracy (szacunki orientacyjne, nie gwarancje pozycji). Zapisz stan wyjściowy, zmień stronę, przeanalizuj ponownie: zobaczysz, co poprawiono, co jest nowe i jak zmieniły się metryki. Migawki można pobierać/wczytywać jako `.json`.
- Eksport raportu on-page (`on-page-report.md`) i drukowanie.

## Instrukcja obsługi

1. Otwórz stronę i wybierz język przyciskami „EN" / „RO"; motyw można zmienić w nagłówku.
2. Z lewego menu wybierz narzędzie (na przykład `<on-page/>`).
3. W analizatorze on-page wklej kod źródłowy HTML strony (w przeglądarce: Ctrl/Cmd+U, kopiuj) w polu „Page HTML source", opcjonalnie wypełnij „Focus keyword" i naciśnij „Analyze".
4. Opcjonalnie wypełnij „Page URL" i naciśnij „Try fetch", aby spróbować pobrać bezpośrednio; większość witryn blokuje takie żądanie (CORS), wtedy należy użyć ręcznego wklejania.
5. Użyj „Export report", aby pobrać raport `.md`, lub „Print report".
6. W generatorach (meta, schema, UTM itd.) wypełnij pola i naciśnij „Copy".
7. W kreatorze UTM „Save to list" zachowuje zapisane linki w tej przeglądarce.
8. W „SEO audit checklist" zaznaczaj pozycje; stan jest przechowywany lokalnie, a eksport tworzy `seo-checklist.md`.

## Prywatność i sieć

- **Pamięć lokalna:** `localStorage`, klucze z prefiksem `seoFF.` (język, motyw, zapisana lista UTM, stan listy kontrolnej).
- **Sieć:** aplikacja wysyła żądania wyłącznie w wyniku wyraźnych działań użytkownika: przycisku „Try fetch" (`fetch` na wpisany URL, do dowolnej witryny) oraz podglądu obrazu `og:image` podanego przez URL (przeglądarka ładuje obraz z tego URL). CSP strony zezwala na te połączenia (`connect-src *`, `img-src https: http:`). Poza tym analiza odbywa się lokalnie; nie ma CDN, zewnętrznych czcionek ani analityki.
- Domeny `example.com`, `schema.org` itp. w kodzie występują jako przykłady lub identyfikatory słownika, a nie jako ładowane zasoby.

- **CSP:** skrypty są dozwolone wyłącznie za pomocą skrótu `sha256` (bez `'unsafe-inline'` dla skryptów); okno drukowania raportu nie używa już skryptu inline (drukowanie jest uruchamiane z karty głównej). Style inline pozostają dozwolone.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu. Połączenia wymagają tylko „Try fetch" i podgląd zdalnych obrazów.

## Licencja

MIT dla kodu i struktury aplikacji — zob. plik `LICENSE`. Ewentualne biblioteki stron trzecich zawarte w pliku zachowują własne licencje.

## Audyt

Audyt: 2026-10-10 — zweryfikowano za pomocą Playwright i axe-core (WCAG 2.1 AA); poprawiono kontrast kolorów i poziome przepełnienie na wąskich ekranach. Dyrektywa `frame-ancestors` została usunięta z meta CSP (przeglądarki ignorują ją w `<meta>`; działa tylko jako nagłówek HTTP, na co GitHub Pages nie pozwala). `connect-src *` i `img-src https: http:` pozostają celowo szerokie, ponieważ „Try fetch" i podgląd `og:image` ładują dowolne URL wpisane przez użytkownika; nie można ich ograniczyć bez zepsucia funkcji.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

SEOptimum to jednoplikowy warsztat SEO z 21 narzędziami (analizator on-page, podgląd SERP/social, generatory meta i JSON-LD, badanie słów kluczowych, czytelność, robots/sitemap/hreflang/llms.txt, analizator logów, audyt witryny, kreator UTM, kontrast WCAG, walidator GTIN, lista kontrolna). Interfejs po angielsku/rumuńsku. Analiza działa lokalnie; sieć jest używana tylko przez opcjonalny przycisk „Try fetch" i zdalne podglądy og:image. Preferencje są zapisywane w localStorage (klucze `seoFF.`).

## Źródła zweryfikowane 11.10.2026

- Lista botów AI w arkuszu referencyjnym (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended itd.) została ponownie sprawdzona z publicznymi poradnikami z 2026 roku (np. searchenginejournal.com/ai-crawler-user-agents-list, anagram.ai/blog/ai-crawler-user-agent-list-2026-14-bots-and-robotstxt-tokens-to-know); nazwy się zgadzają, ale zachowanie botów się zmienia — lista pozostaje w aplikacji oznaczona jako szybko się starzejąca.

## Nowości w 2.1.0, ograniczenia i to, czego nie zaimplementowano (2026-10-27)

- **Ograniczenie CORS, wyraźnie podane w aplikacji:** ekran główny ma teraz notatkę: aplikacja sama nie przeszukuje ani nie pobiera innych witryn; „Try fetch" działa tylko wtedy, gdy druga witryna zezwala na żądania cross-origin (CORS) — większość nie zezwala — a zwykłą drogą jest wklejenie kodu źródłowego HTML. Notatka istnieje po rumuńsku i angielsku (inne języki pokazują ją po angielsku).
- **Nowe narzędzie: Core Web Vitals (21.).** Wpisujesz LCP, INP i CLS zmierzone gdzie indziej (PageSpeed Insights, Search Console, Lighthouse/DevTools); narzędzie ocenia je jako „good / needs improvement / poor" według opublikowanych progów (LCP ≤ 2,5 s i > 4 s; INP ≤ 200 ms i > 500 ms; CLS ≤ 0,1 i > 0,25, sprawdzone 2026-10-27 w publicznych źródłach; Google może je zmienić) oraz wyjaśnia, co mierzy każda z nich, typowe przyczyny i typowe poprawki. **Niczego nie mierzy** i nie potrafi obliczyć tych wartości z wklejonego HTML. Nowe teksty są tylko po rumuńsku i angielsku.
- **Sprawdzanie danych strukturalnych:** już istniało (narzędzie Schema / JSON-LD, karta Validate, dostępne z analizatora on-page).
- **Niezaimplementowane:** faktyczny pomiar Core Web Vitals (wymaga prawdziwych wizyt lub przeglądarki laboratoryjnej, offline z HTML nie jest to możliwe) oraz bezpośrednia analiza zewnętrznych stron blokujących CORS (wymagałaby serwera pośredniczącego — wbrew zasadzie „bez serwera").

## 2.2.0: statyczne wskazówki CLS/LCP w analizatorze on-page (2026-10-27)

- Karta „Performance heuristics" analizatora on-page zgłasza teraz także, wyłącznie na podstawie wklejonego HTML: elementy `<img>` **bez `width`/`height`** (lub `aspect-ratio`/`width`+`height` w `style`) jako ryzyko przesunięcia układu (CLS); **pierwszy `<img>` używający `loading="lazy"`** (jeśli jest największym widocznym elementem, leniwe ładowanie opóźnia LCP — pierwszy obraz w kodzie nie musi być elementem LCP); oraz, informacyjnie, brak `fetchpriority="high"` lub `<link rel="preload" as="image">`. Obrazy wewnątrz `<noscript>` są ignorowane. Teksty w 8 językach (fr/it/es/pt/hu/de: tłumaczenie maszynowe).
- To **statyczne heurystyki znaczników; niczego się nie mierzy**. Rzeczywiste LCP/INP/CLS nadal wymagają PageSpeed Insights / Search Console / Lighthouse. Istniejące narzędzie Core Web Vitals (wyjaśnienia i progi) bez zmian.
- JSON-LD / dane strukturalne: narzędzie Schema / JSON-LD (12 typów, budowanie i walidacja) już istniało; w tej rundzie nic nowego nie dodano.
- **Nadal niezaimplementowane:** pomiar Core Web Vitals; analiza zewnętrznych stron blokujących CORS.
- Testy: `tests/perf-static.test.mjs` (15 sprawdzeń), `tests/audit.test.mjs` (46 sprawdzeń) przechodzą.

## Historia / Changelog

### 2.2.0 — 2026-10-27 (poprzednia: 2.1.0)

Statyczne wskazówki CLS/LCP (obrazy bez wymiarów, leniwy pierwszy obraz, wskazówka LCP) w analizatorze on-page; niczego się nie mierzy.

### 2.1.0 — 2026-10-27 (poprzednia: 2.0.0)

Nowe narzędzie „Core Web Vitals" (objaśniające, niczego nie mierzy); notatka o CORS na ekranie głównym; 21 narzędzi.

### 2.0.0 — 2026-10-26
- Plan działania uporządkowany według wpływu i porównanie dwóch wersji strony (lokalnie zapisany stan wyjściowy lub migawka JSON).

### 1.3.9 — 2026-10-23

- Pola formularzy mają teraz programowo powiązane etykiety (`for`/`aria-labelledby`) zamiast polegać wyłącznie na `placeholder`.

### 1.3.8 — 2026-10-23

- Cele dotykowe o wielkości co najmniej 44 px na urządzeniach dotykowych (`pointer:coarse`); desktop bez zmian.

### 1.3.7 — 2026-10-23

- Natywne okna `confirm()` zastąpiono dostępnym, przetłumaczonym `FFF.dialog` (kit 1.2.0); zachowanie bez zmian.

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu.

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.3.3 — 2026-10-22
- Dostępność: strona udostępnia teraz dokładnie jeden nagłówek poziomu 1 na widok (tytuły narzędzi są elementami poziomu 2 ogłaszanymi jako poziom 1, więc wygląd się nie zmienia).
- Mobile: cały mały tekst powiększono do co najmniej 12 px; demo na ekranie głównym nie wychodzi już poza ekran 360 px.

### 1.3.2 — 2026-10-22
- Ukryty przykładowy placeholder karty llms.txt („Running shoes and gear, tested by trail runners.") jest teraz przetłumaczony we wszystkich językach interfejsu.

### 1.3.1 — 2026-10-22
- Poprawki tłumaczeń: tytuł strony i meta tagi podążają za językiem interfejsu; etykiety, placeholdery i teksty demonstracyjne formularza danych strukturalnych (schema) są teraz przetłumaczone na wszystkie 8 języków.

- 1.2.0 — 2026-10-18: W „On-page" link do ScryVeil z domeną z pola URL (tylko link, bez żądania sieciowego; ukryty dla IP/localhost).
- 1.1.0 — 2026-10-14: Kopia zapasowa i oznaczanie danych (fff-kit).

- 1.0.0 — 2026-10-12: w aplikacji wyświetlana jest wersja i data ostatniej aktualizacji
- **11 października 2026** (runda 7) — analizator on-page rozpoznaje także starą postać `<meta http-equiv="Content-Type" content="...; charset=...">` (wcześniej błędnie zgłaszał „Charset not set"); całkowity brak charsetu pozostaje ostrzeżeniem (WARN), zweryfikowano na dwóch stronach testowych; 0 błędów, axe 0 naruszeń przy 1280×800 i 360×740.
- **11 października 2026** — CSP ze skrótem dla skryptu (bez `'unsafe-inline'` w `script-src`) i `form-action 'none'`; przycisk sprawdzania bloków JSON-LD z analizatora on-page w walidatorze Schema; skrót Ctrl/Cmd+Enter; usunięto dwa zabłąkane zrzuty ekranu (`s_1280.png`, `s_360.png`); przetestowano z aktywnym CSP (0 błędów, axe-core 0 naruszeń przy 1280×800 i 360×740).
- **11 października 2026** — Opis Schema / JSON-LD (EN i RO): wyraźnie wskazuje kartę „Validate" (łatwość odnalezienia); notatka o botach AI wspomina o ponownym sprawdzeniu z 11.10.2026; zweryfikowano za pomocą Playwright i axe-core (0 naruszeń przy 1280×800 i 360×740, brak poziomego przepełnienia). Aplikacja nie ma numeru wersji.
