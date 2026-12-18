# SEOptimum

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní · **Offline:** úplně; „Try fetch" vyžaduje internet a souhlas CORS cílového webu

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

SEO dílna v jediném souboru HTML: jedenadvacet nástrojů, které běží v prohlížeči.

**Živá aplikace:** https://chiuta.github.io/SEOptimum/

![Snímek obrazovky](screenshot.en.png)

## Co to je

SEOptimum („offline SEO pracovna") sdružuje nástroje pro on-page audit, strukturovaná data, technické soubory, obsah, off-page a lokální SEO. Analýza probíhá na kartě prohlížeče, nad textem nebo HTML, který vložíte; aplikace nemá žádné účty ani analytiku. Rozhraní je k dispozici v angličtině a rumunštině (tlačítka „EN" / „RO").

## Funkce

Nabídka obsahuje 21 nástrojů, seskupených takto:

- **Obsah a on-page:** on-page analyzátor (title, nadpisy, obrázky, odkazy, meta, strukturovaná data, cílové klíčové slovo), náhled SERP a sociálních sítí (Google desktop/mobile, Facebook/LinkedIn, X/Twitter), generátor meta tagů, Schema / JSON-LD (tvorba a validace, náhled rich result), průzkum klíčových slov (hustota a n-gramy, shlukování, záměr a long-tail, kanibalizace), čitelnost (šest vzorců, kontrola featured snippetu), kontrola duplicitního obsahu, srovnání s konkurencí.
- **Technické:** technické soubory (robots.txt, sitemap.xml, přesměrování, hreflang, llms.txt a další soubory generované v aplikaci), analyzátor logů, vnitřní struktura a hloubka kliků, audit webu, optimalizátor slugů, kontrola Core Web Vitals (hodnotí hodnoty, které zadáte; nic neměří).
- **Off-page a lokální:** analyzátor anchor textů, kontrola konzistence NAP.
- **Nástroje:** tvůrce UTM, kontrola kontrastu WCAG 2.2, validátor GTIN / čárových kódů (UPC-A, EAN-8, EAN-13, GTIN-14).
- **Reference:** SEO checklist (export do Markdownu) a referenční list.
- **Rychlá kontrola strukturovaných dat:** v on-page analyzátoru má každý nalezený blok JSON-LD tlačítko „Check required fields in the Schema tool →", které jej odešle na kartu Validate a spustí validaci.
- **Klávesová zkratka:** `Ctrl/Cmd+Enter` v textovém poli stiskne nejbližší hlavní tlačítko (Analyze, Generate, Check atd.).
- **Akční plán (2.0):** pod on-page analýzou jsou opravy seřazeny podle odhadovaného dopadu a poté podle náročnosti (orientační odhady, nikoli záruky pozic). Uložte výchozí stav, upravte stránku, analyzujte znovu: uvidíte, co bylo opraveno, co je nové a jak se změnily metriky. Snímky lze stáhnout/načíst jako `.json`.
- Export on-page reportu (`on-page-report.md`) a tisk.

## Návod k použití

1. Otevřete stránku a vyberte jazyk tlačítky „EN" / „RO"; motiv lze změnit v záhlaví.
2. V levé nabídce vyberte nástroj (například `<on-page/>`).
3. V on-page analyzátoru vložte zdrojový kód HTML stránky (v prohlížeči: Ctrl/Cmd+U, zkopírovat) do pole „Page HTML source", případně vyplňte „Focus keyword" a stiskněte „Analyze".
4. Volitelně vyplňte „Page URL" a stiskněte „Try fetch" pro pokus o přímé stažení; většina webů požadavek blokuje (CORS), v takovém případě použijte ruční vložení.
5. Pomocí „Export report" stáhněte report `.md` nebo použijte „Print report".
6. V generátorech (meta, schema, UTM atd.) vyplňte pole a stiskněte „Copy".
7. V tvůrci UTM tlačítko „Save to list" uchovává uložené odkazy v tomto prohlížeči.
8. V „SEO audit checklist" zaškrtávejte položky; stav se uchovává lokálně a export vytvoří `seo-checklist.md`.

## Soukromí a síť

- **Lokální úložiště:** `localStorage`, klíče s předponou `seoFF.` (jazyk, motiv, uložený seznam UTM, stav checklistu).
- **Síť:** aplikace odesílá požadavky pouze na základě výslovných akcí uživatele: tlačítko „Try fetch" (`fetch` na zadanou URL, na libovolný web) a náhled obrázku `og:image` zadaného přes URL (prohlížeč načte obrázek z této URL). CSP stránky tato spojení povoluje (`connect-src *`, `img-src https: http:`). Jinak analýza probíhá lokálně; nepoužívá se žádné CDN, externí písma ani analytika.
- Domény `example.com`, `schema.org` atd. se v kódu objevují jako příklady nebo identifikátory slovníku, nikoli jako načítané zdroje.

- **CSP:** skripty jsou povoleny pouze pomocí hashe `sha256` (žádné `'unsafe-inline'` pro skripty); tiskové okno reportu již nepoužívá inline skript (tisk se spouští z hlavní karty). Inline styly zůstávají povoleny.

## Lokální spuštění / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje bez internetu. Připojení potřebuje pouze „Try fetch" a náhled vzdálených obrázků.

## Licence

MIT pro kód a strukturu aplikace — viz soubor `LICENSE`. Případné knihovny třetích stran obsažené v souboru si ponechávají vlastní licence.

## Audit

Audit: 2026-10-10 — ověřeno pomocí Playwright a axe-core (WCAG 2.1 AA); byl opraven barevný kontrast a horizontální přetékání na úzkých obrazovkách. Direktiva `frame-ancestors` byla z CSP meta odstraněna (prohlížeče ji v `<meta>` ignorují; funguje pouze jako hlavička HTTP, což GitHub Pages neumožňuje). `connect-src *` a `img-src https: http:` zůstávají záměrně široké, protože „Try fetch" a náhled `og:image` načítají libovolné URL zadané uživatelem; nelze je omezit, aniž by se funkce rozbila.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

SEOptimum je jednosouborová SEO pracovna s 21 nástroji (on-page analyzátor, náhled SERP/sociálních sítí, generátory meta a JSON-LD, průzkum klíčových slov, čitelnost, robots/sitemap/hreflang/llms.txt, analyzátor logů, audit webu, tvůrce UTM, kontrast WCAG, validátor GTIN, checklist). Rozhraní v angličtině/rumunštině. Analýza běží lokálně; síť se používá pouze pro volitelné tlačítko „Try fetch" a vzdálené náhledy og:image. Předvolby se ukládají do localStorage (klíče `seoFF.`).

## Zdroje ověřené 11. 10. 2026

- Seznam AI botů v referenčním listu (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended atd.) byl znovu zkontrolován podle veřejných příruček z roku 2026 (např. searchenginejournal.com/ai-crawler-user-agents-list, anagram.ai/blog/ai-crawler-user-agent-list-2026-14-bots-and-robotstxt-tokens-to-know); názvy souhlasí, ale chování botů se mění — seznam zůstává v aplikaci označen jako rychle zastarávající.

## Novinky ve verzi 2.1.0, omezení a co není implementováno (2026-10-27)

- **Omezení CORS, výslovně uvedené v aplikaci:** domovská obrazovka má nyní poznámku: aplikace sama neprochází ani nestahuje jiné weby; „Try fetch" funguje, jen pokud druhý web povoluje požadavky cross-origin (CORS) — většina je nepovoluje — a obvyklou cestou je vložení zdrojového kódu HTML. Poznámka existuje v rumunštině a angličtině (ostatní jazyky ji zobrazují v angličtině).
- **Nový nástroj: Core Web Vitals (21.).** Zadáte LCP, INP a CLS změřené jinde (PageSpeed Insights, Search Console, Lighthouse/DevTools); nástroj je ohodnotí „good / needs improvement / poor" podle zveřejněných prahových hodnot (LCP ≤ 2,5 s a > 4 s; INP ≤ 200 ms a > 500 ms; CLS ≤ 0,1 a > 0,25, ověřeno 2026-10-27 ve veřejných zdrojích; Google je může změnit) a vysvětlí, co každá měří, časté příčiny a typické opravy. **Nic neměří** a tyto hodnoty nedokáže vypočítat z vloženého HTML. Nové texty jsou pouze v rumunštině a angličtině.
- **Kontrola strukturovaných dat:** už existovala (nástroj Schema / JSON-LD, karta Validate, dostupná z on-page analyzátoru).
- **Neimplementováno:** skutečné měření Core Web Vitals (vyžaduje reálné návštěvy nebo laboratorní prohlížeč, offline z HTML to není možné) a přímá analýza externích stránek, které blokují CORS (vyžadovala by zprostředkující server — v rozporu se zásadou „bez serveru").

## 2.2.0: statické nápovědy CLS/LCP v on-page analyzátoru (2026-10-27)

- Karta „Performance heuristics" on-page analyzátoru nyní hlásí také, pouze z vloženého HTML: prvky `<img>` **bez `width`/`height`** (nebo `aspect-ratio`/`width`+`height` ve `style`) jako riziko posunu rozvržení (CLS); **první `<img>` používající `loading="lazy"`** (pokud je největším viditelným prvkem, líné načítání zpožďuje LCP — první obrázek v kódu není nutně prvkem LCP); a informativně nepřítomnost `fetchpriority="high"` nebo `<link rel="preload" as="image">`. Obrázky uvnitř `<noscript>` se ignorují. Texty v 8 jazycích (fr/it/es/pt/hu/de: strojový překlad).
- Jde o **statické heuristiky značkování; nic se neměří**. Skutečné LCP/INP/CLS stále vyžadují PageSpeed Insights / Search Console / Lighthouse. Stávající nástroj Core Web Vitals (vysvětlení a prahové hodnoty) je beze změny.
- JSON-LD / strukturovaná data: nástroj Schema / JSON-LD (12 typů, tvorba a validace) již existoval; v tomto kole nebylo nic nového přidáno.
- **Stále neimplementováno:** měření Core Web Vitals; analýza externích stránek, které blokují CORS.
- Testy: `tests/perf-static.test.mjs` (15 kontrol), `tests/audit.test.mjs` (46 kontrol) projdou.

## Historie / Changelog

### 2.2.0 — 2026-10-27 (předchozí: 2.1.0)

Statické nápovědy CLS/LCP (obrázky bez rozměrů, líně načítaný první obrázek, nápověda LCP) v on-page analyzátoru; nic se neměří.

### 2.1.0 — 2026-10-27 (předchozí: 2.0.0)

Nový nástroj „Core Web Vitals" (vysvětlující, nic neměří); poznámka o CORS na domovské obrazovce; 21 nástrojů.

### 2.0.0 — 2026-10-26
- Akční plán seřazený podle dopadu a srovnání dvou verzí stránky (lokálně uložený výchozí stav nebo snímek JSON).

### 1.3.9 — 2026-10-23

- Pole formulářů mají nyní programově přiřazené popisky (`for`/`aria-labelledby`) místo spoléhání pouze na `placeholder`.

### 1.3.8 — 2026-10-23

- Dotykové cíle alespoň 44 px na dotykových zařízeních (`pointer:coarse`); desktop je beze změny.

### 1.3.7 — 2026-10-23

- Nativní dialogy `confirm()` nahrazeny přístupným, přeloženým `FFF.dialog` (kit 1.2.0); chování beze změny.

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu.

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 1.3.3 — 2026-10-22
- Přístupnost: stránka nyní zpřístupňuje přesně jeden nadpis úrovně 1 na zobrazení (názvy nástrojů jsou prvky úrovně 2 ohlašované jako úroveň 1, takže vzhled se nemění).
- Mobil: všechen malý text zvětšen alespoň na 12 px; domovské demo již nepřetéká na obrazovce 360 px.

### 1.3.2 — 2026-10-22
- Skrytý ukázkový placeholder karty llms.txt („Running shoes and gear, tested by trail runners.") je nyní přeložen do všech jazyků rozhraní.

### 1.3.1 — 2026-10-22
- Opravy překladů: titulek stránky a meta tagy následují jazyk rozhraní; popisky, placeholdery a ukázkové texty formuláře strukturovaných dat (schema) jsou nyní přeloženy do všech 8 jazyků.

- 1.2.0 — 2026-10-18: V „On-page" odkaz na ScryVeil s doménou z pole URL (pouze odkaz, žádný síťový požadavek; skrytý pro IP/localhost).
- 1.1.0 — 2026-10-14: Záloha a označování dat (fff-kit).

- 1.0.0 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace
- **11. října 2026** (kolo 7) — on-page analyzátor rozpoznává i starý tvar `<meta http-equiv="Content-Type" content="...; charset=...">` (dříve chybně hlásil „Charset not set"); úplná absence charsetu zůstává varováním (WARN), ověřeno dvěma testovacími stránkami; 0 chyb, axe 0 porušení při 1280×800 a 360×740.
- **11. října 2026** — CSP s hashem pro skript (žádné `'unsafe-inline'` v `script-src`) a `form-action 'none'`; tlačítko pro kontrolu bloků JSON-LD z on-page analyzátoru ve validátoru Schema; zkratka Ctrl/Cmd+Enter; odstraněny dva zbloudilé snímky obrazovky (`s_1280.png`, `s_360.png`); testováno s aktivním CSP (0 chyb, axe-core 0 porušení při 1280×800 a 360×740).
- **11. října 2026** — Popis Schema / JSON-LD (EN a RO): výslovně odkazuje na kartu „Validate" (dohledatelnost); poznámka o AI botech zmiňuje opětovnou kontrolu z 11. 10. 2026; ověřeno pomocí Playwright a axe-core (0 porušení při 1280×800 a 360×740, žádné horizontální přetékání). Aplikace nemá číslo verze.
