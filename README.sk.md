# SEOptimum

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne; „Try fetch“ potrebuje internet a súhlas CORS cieľovej stránky

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

SEO dielňa v jedinom súbore HTML: dvadsaťjeden nástrojov, ktoré bežia v prehliadači.

**Živá aplikácia:** https://chiuta.github.io/SEOptimum/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

SEOptimum („offline SEO pracovný stôl“) združuje nástroje na audit na stránke, štruktúrované údaje, technické súbory, obsah, off-page a lokálne SEO. Analýza prebieha v karte prehliadača, na texte alebo HTML, ktoré vložíte; aplikácia nemá účty ani analytiku. Rozhranie je dostupné v angličtine a rumunčine (tlačidlá „EN“ / „RO“).

## Funkcie

Ponuka obsahuje 21 nástrojov, zoskupených takto:

- **Obsah a on-page:** on-page analyzátor (title, nadpisy, obrázky, odkazy, meta, štruktúrované údaje, cieľové kľúčové slovo), náhľad SERP a sociálnych sietí (Google desktop/mobil, Facebook/LinkedIn, X/Twitter), generátor meta značiek, Schema / JSON-LD (tvorba a validácia, náhľad rozšírených výsledkov), výskum kľúčových slov (hustota a n-gramy, zhlukovanie, zámer a long-tail, kanibalizácia), čitateľnosť (šesť vzorcov, kontrola zvýrazneného úryvku), kontrola duplicitného obsahu, porovnanie s konkurenciou.
- **Technické:** technické súbory (robots.txt, sitemap.xml, presmerovania, hreflang, llms.txt a ďalšie súbory generované v aplikácii), analyzátor logov, vnútorná štruktúra a hĺbka kliknutí, audit stránky, optimalizátor slugov, kontrola Core Web Vitals (hodnotí hodnoty, ktoré zadáte; nič nemeria).
- **Off-page a lokálne:** analyzátor kotviacich textov, kontrola konzistentnosti NAP.
- **Nástroje:** UTM builder, kontrola kontrastu WCAG 2.2, validátor GTIN / čiarových kódov (UPC-A, EAN-8, EAN-13, GTIN-14).
- **Referencie:** SEO kontrolný zoznam (export do Markdownu) a referenčný list.
- **Rýchla kontrola štruktúrovaných údajov:** v on-page analyzátore má každý nájdený blok JSON-LD tlačidlo „Check required fields in the Schema tool →“, ktoré ho pošle na kartu Validate a spustí validáciu.
- **Klávesová skratka:** `Ctrl/Cmd+Enter` v textovom poli stlačí najbližšie hlavné tlačidlo (Analyze, Generate, Check atď.).
- **Akčný plán (2.0):** pod on-page analýzou sú opravy uvedené podľa odhadovaného vplyvu, potom podľa náročnosti (orientačné odhady, nie záruky umiestnenia). Uložte východiskový stav, zmeňte stránku, analyzujte znova: uvidíte, čo sa opravilo, čo je nové a ako sa zmenili metriky. Snímky možno sťahovať/načítať ako `.json`.
- Export on-page správy (`on-page-report.md`) a tlač.

## Používateľská príručka

1. Otvorte stránku a vyberte jazyk tlačidlami „EN“ / „RO“; tému možno zmeniť v záhlaví.
2. V ľavej ponuke vyberte nástroj (napríklad `<on-page/>`).
3. V on-page analyzátore vložte zdrojový HTML kód stránky (v prehliadači: Ctrl/Cmd+U, skopírovať) do poľa „Page HTML source“, voliteľne vyplňte „Focus keyword“ a stlačte „Analyze“.
4. Voliteľne vyplňte „Page URL“ a stlačte „Try fetch“ na pokus o priame stiahnutie; väčšina stránok požiadavku blokuje (CORS), vtedy použijete ručné vloženie.
5. Použite „Export report“ na stiahnutie správy `.md` alebo „Print report“.
6. V generátoroch (meta, schema, UTM atď.) vyplňte polia a stlačte „Copy“.
7. V UTM builderi „Save to list“ ukladá uložené odkazy v tomto prehliadači.
8. V „SEO audit checklist“ odškrtávajte položky; stav sa uchováva lokálne a export vytvorí `seo-checklist.md`.

## Súkromie a sieť

- **Lokálne úložisko:** `localStorage`, kľúče s predponou `seoFF.` (jazyk, téma, uložený zoznam UTM, stav kontrolného zoznamu).
- **Sieť:** aplikácia posiela požiadavky len na výslovné akcie používateľa: tlačidlo „Try fetch“ (`fetch` na zadanú URL, na ľubovoľnú stránku) a náhľad obrázka `og:image` zadaného cez URL (prehliadač načíta obrázok z tejto URL). CSP stránky tieto spojenia povoľuje (`connect-src *`, `img-src https: http:`). Inak analýza prebieha lokálne; nie je tu CDN, externé písma ani analytika.
- Domény `example.com`, `schema.org` atď. sa v kóde objavujú ako príklady alebo identifikátory slovníka, nie ako načítavané zdroje.

- **CSP:** skripty sú povolené len cez hash `sha256` (bez `'unsafe-inline'` pre skripty); tlačové okno správy už nepoužíva vložený skript (tlač sa spúšťa z hlavnej karty). Vložené štýly zostávajú povolené.

## Spustenie lokálne / offline

Stiahnite `index.html` a otvorte ho v prehliadači; funguje bez internetu. Pripojenie potrebuje iba „Try fetch“ a náhľad vzdialených obrázkov.

## Licencia

MIT pre kód a štruktúru aplikácie — pozrite súbor `LICENSE`. Akékoľvek knižnice tretích strán zahrnuté v súbore si zachovávajú vlastné licencie.

## Audit

Audit: 2026-10-10 — overené pomocou Playwright a axe-core (WCAG 2.1 AA); opravil sa farebný kontrast a horizontálne pretekanie na úzkych obrazovkách. Direktíva `frame-ancestors` bola odstránená z CSP meta (prehliadače ju v `<meta>` ignorujú; funguje len ako HTTP hlavička, čo GitHub Pages nepovoľuje). `connect-src *` a `img-src https: http:` zostávajú zámerne široké, pretože „Try fetch“ a náhľad `og:image` načítavajú ľubovoľné URL zadané používateľom; nemožno ich obmedziť bez porušenia funkcie.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

SEOptimum je SEO pracovný stôl v jedinom súbore s 21 nástrojmi (on-page analyzátor, náhľad SERP/sociálnych sietí, generátory meta a JSON-LD, výskum kľúčových slov, čitateľnosť, robots/sitemap/hreflang/llms.txt, analyzátor logov, audit stránky, UTM builder, kontrast WCAG, validátor GTIN, kontrolný zoznam). Rozhranie v angličtine/rumunčine. Analýza prebieha lokálne; sieť sa používa len pre voliteľné tlačidlo „Try fetch“ a náhľady vzdialených og:image. Predvoľby sa ukladajú do localStorage (kľúče `seoFF.`).

## Zdroje overené 11.10.2026

- Zoznam AI botov v referenčnom liste (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended atď.) bol znovu skontrolovaný podľa verejných príručiek z roku 2026 (napr. searchenginejournal.com/ai-crawler-user-agents-list, anagram.ai/blog/ai-crawler-user-agent-list-2026-14-bots-and-robotstxt-tokens-to-know); názvy sa zhodujú, ale správanie botov sa mení — zoznam zostáva v aplikácii označený ako rýchlo zastarávajúci.

## Novinky v 2.1.0, obmedzenia a čo nie je implementované (2026-10-27)

- **Obmedzenie CORS, výslovne uvedené v aplikácii:** domovská obrazovka má teraz poznámku: aplikácia sama nepreskúmava ani nesťahuje iné stránky; „Try fetch“ funguje, len ak iná stránka povoľuje cross-origin (CORS) požiadavky — väčšina nie — a bežnou cestou je vloženie zdrojového HTML. Poznámka existuje v rumunčine a angličtine (ostatné jazyky ju zobrazujú v angličtine).
- **Nový nástroj: Core Web Vitals (21.).** Zadáte LCP, INP a CLS namerané inde (PageSpeed Insights, Search Console, Lighthouse/DevTools); nástroj ich ohodnotí „dobré / treba zlepšiť / slabé“ podľa zverejnených prahových hodnôt (LCP ≤ 2,5 s a > 4 s; INP ≤ 200 ms a > 500 ms; CLS ≤ 0,1 a > 0,25, overené 2026-10-27 podľa verejných zdrojov; Google ich môže zmeniť) a vysvetlí, čo každá meria, bežné príčiny a typické opravy. **Nič nemeria** a nevie tieto hodnoty vypočítať z vloženého HTML. Nové texty sú len v rumunčine a angličtine.
- **Kontrola štruktúrovaných údajov:** už existovala (nástroj Schema / JSON-LD, karta Validate, dostupná z on-page analyzátora).
- **Neimplementované:** skutočné meranie Core Web Vitals (vyžaduje skutočné návštevy alebo laboratórny prehliadač, offline z HTML nie je možné) a priama analýza externých stránok blokujúcich CORS (vyžadovalo by sprostredkovací server — v rozpore s princípom „bez servera“).

## 2.2.0: statické tipy CLS/LCP v on-page analyzátore (2026-10-27)

- Karta „Performance heuristics“ on-page analyzátora teraz tiež hlási, len z vloženého HTML: prvky `<img>` **bez `width`/`height`** (alebo `aspect-ratio`/`width`+`height` v `style`) ako riziko posunu rozloženia (CLS); **prvý `<img>` používajúci `loading="lazy"`** (ak je to najväčší viditeľný prvok, lenivé načítanie oneskoruje LCP — prvý obrázok v značkovaní nie je nutne prvkom LCP); a, informatívne, absenciu `fetchpriority="high"` alebo `<link rel="preload" as="image">`. Obrázky v `<noscript>` sa ignorujú. Texty v 8 jazykoch (fr/it/es/pt/hu/de: strojový preklad).
- Ide o **statické heuristiky značkovania; nič sa nemeria**. Na skutočné LCP/INP/CLS sú stále potrebné PageSpeed Insights / Search Console / Lighthouse. Existujúci nástroj Core Web Vitals (vysvetlenia a prahové hodnoty) sa nezmenil.
- JSON-LD / štruktúrované údaje: nástroj Schema / JSON-LD (12 typov, tvorba a validácia) už existoval; v tomto kole sa nič nové nepridalo.
- **Stále neimplementované:** meranie Core Web Vitals; analýza externých stránok blokujúcich CORS.
- Testy: `tests/perf-static.test.mjs` (15 kontrol), `tests/audit.test.mjs` (46 kontrol) prechádzajú.

## História / Zoznam zmien

### 2.2.0 — 2026-10-27 (predchádzajúca: 2.1.0)

Statické tipy CLS/LCP (obrázky bez rozmerov, lenivý prvý obrázok, tip LCP) v on-page analyzátore; nič sa nemeria.

### 2.1.0 — 2026-10-27 (predchádzajúca: 2.0.0)

Nový nástroj „Core Web Vitals“ (vysvetľujúci, nič nemeria); poznámka o CORS na domovskej obrazovke; 21 nástrojov.

### 2.0.0 — 2026-10-26
- Akčný plán zoradený podľa vplyvu a porovnanie dvoch verzií stránky (lokálne uložený východiskový stav alebo snímka JSON).

### 1.3.9 — 2026-10-23

- Polia formulárov majú teraz programovo priradené popisky (`for`/`aria-labelledby`) namiesto spoliehania sa len na `placeholder`.

### 1.3.8 — 2026-10-23

- Dotykové plochy aspoň 44 px na dotykových zariadeniach (`pointer:coarse`); desktop sa nemení.

### 1.3.7 — 2026-10-23

- Natívne dialógy `confirm()` nahradené prístupným, preloženým `FFF.dialog` (kit 1.2.0); správanie sa nezmenilo.

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu.

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.3.3 — 2026-10-22
- Prístupnosť: stránka teraz poskytuje presne jeden nadpis úrovne 1 na zobrazenie (názvy nástrojov sú prvky úrovne 2 oznamované ako úroveň 1, takže vzhľad sa nemení).
- Mobil: všetok malý text zväčšený aspoň na 12 px; domovské demo už nepretéka obrazovku široký 360 px.

### 1.3.2 — 2026-10-22
- Skrytý príklad zástupného textu karty llms.txt (“Running shoes and gear, tested by trail runners.”) je teraz preložený vo všetkých jazykoch rozhrania.

### 1.3.1 — 2026-10-22
- Opravy prekladov: titulok stránky a meta značky sledujú jazyk rozhrania; popisky, zástupné texty a demo texty formulára štruktúrovaných údajov (schema) sú teraz preložené vo všetkých 8 jazykoch.

- 1.2.0 — 2026-10-18: V „On-page“ odkaz na ScryVeil s doménou z poľa URL (iba odkaz, bez sieťovej požiadavky; skrytý pre IP/localhost).
- 1.1.0 — 2026-10-14: Zálohovanie a označovanie údajov (fff-kit).

- 1.0.0 — 2026-10-12: v aplikácii sa zobrazuje verzia a dátum poslednej aktualizácie
- **11. októbra 2026** (7. kolo) — on-page analyzátor rozpoznáva aj starú formu `<meta http-equiv="Content-Type" content="...; charset=...">` (predtým nesprávne hlásil „Charset not set“); úplná absencia charsetu zostáva varovaním (WARN), overené na dvoch testovacích stránkach; 0 chýb, axe 0 porušení pri 1280×800 a 360×740.
- **11. októbra 2026** — CSP s hashom pre skript (bez `'unsafe-inline'` v `script-src`) a `form-action 'none'`; tlačidlo na kontrolu blokov JSON-LD on-page analyzátora vo validátore Schema; skratka Ctrl/Cmd+Enter; odstránené dve zatúlané snímky obrazovky (`s_1280.png`, `s_360.png`); testované s aktívnym CSP (0 chýb, axe-core 0 porušení pri 1280×800 a 360×740).
- **11. októbra 2026** — popis Schema / JSON-LD (EN a RO): výslovne odkazuje na kartu „Validate“ (objaviteľnosť); poznámka o AI botoch spomína opätovnú kontrolu z 11.10.2026; overené pomocou Playwright a axe-core (0 porušení pri 1280×800 a 360×740, bez horizontálneho pretekania). Aplikácia nemala číslo verzie.
