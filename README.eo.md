# SEOptimum

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 22-a de novembro 2026

**Stato:** stabila · **Senrete:** plena; "Try fetch" bezonas interreton kaj la CORS-konsenton de la cela retejo

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

SEO-laborejo en unu sola HTML-dosiero: dudek unu iloj, kiuj funkcias en la retumilo.

**Aplikaĵo rete:** https://chiuta.github.io/SEOptimum/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

SEOptimum ("senreta SEO-laborbenko") kunigas ilojn por on-page-kontrolado, strukturitaj datumoj, teknikaj dosieroj, enhavo, off-page-SEO kaj loka SEO. La analizo okazas en la retumila langeto, sur la teksto aŭ HTML, kiun vi algluas; la aplikaĵo ne havas kontojn kaj ne havas analizilojn. La interfaco disponeblas en la angla kaj la rumana (la butonoj "EN" / "RO").

## Funkcioj

La menuo enhavas 21 ilojn, grupigitajn jene:

- **Enhavo kaj on-page:** on-page-analizilo (titolo, subtitoloj, bildoj, ligiloj, meta, strukturitaj datumoj, cela ŝlosilvorto), SERP- kaj socia antaŭrigardo (Google desktop/mobile, Facebook/LinkedIn, X/Twitter), generilo de meta-etikedoj, Schema / JSON-LD (kreado kaj validigo, antaŭrigardo de riĉaj rezultoj), esploro de ŝlosilvortoj (denseco kaj n-gramoj, grupigo, intenco kaj long-tail, kanibaligo), legebleco (ses formuloj, kontrolo de featured snippet), kontrolilo de duobligita enhavo, komparo kun konkurantoj.
- **Teknikaj:** teknikaj dosieroj (robots.txt, sitemap.xml, alidirektoj, hreflang, llms.txt kaj aliaj dosieroj generitaj en la aplikaĵo), protokol-analizilo, interna strukturo kaj klak-profundo, retejo-kontrolo, slug-optimumigilo, kontrolo de Core Web Vitals (taksas valorojn, kiujn vi tajpas; mezuras nenion).
- **Off-page kaj loka:** analizilo de anchor text, kontrolilo de NAP-konsekvenco.
- **Utilaĵoj:** UTM-konstruilo, kontrolilo de kontrasto laŭ WCAG 2.2, validigilo de GTIN / strekokodo (UPC-A, EAN-8, EAN-13, GTIN-14).
- **Referenco:** SEO-kontrolisto (eksporto al Markdown) kaj referenca folio.
- **Rapida kontrolo de strukturitaj datumoj:** en la on-page-analizilo, ĉiu trovita JSON-LD-bloko havas la butonon "Check required fields in the Schema tool →", kiu sendas ĝin al la langeto Validate kaj ruligas la validigon.
- **Klavkombino:** `Ctrl/Cmd+Enter` en tekstkampo premas la plej proksiman ĉefan butonon (Analyze, Generate, Check ktp.).
- **Agoplano (2.0):** sub la on-page-analizo, riparoj estas listigitaj laŭ taksita efiko, poste laŭ peno (proksimumaj taksoj, ne garantioj de rangigo). Konservu bazlinion, ŝanĝu la paĝon, analizu denove: vidu kio estis riparita, kio estas nova kaj kiel moviĝis la metrikoj. Momentkopioj (snapshots) povas esti elŝutataj/ŝargataj kiel `.json`.
- Eksporto de la on-page-raporto (`on-page-report.md`) kaj presado.

## Uzogvidilo

1. Malfermu la paĝon kaj elektu la lingvon per "EN" / "RO"; la etoso povas esti ŝanĝita el la kapo.
2. El la maldekstra menuo elektu ilon (ekzemple `<on-page/>`).
3. En la on-page-analizilo, algluu la HTML-fonton de la paĝo (en la retumilo: Ctrl/Cmd+U, kopiu) en "Page HTML source", laŭvole plenigu "Focus keyword" kaj premu "Analyze".
4. Laŭvole, plenigu "Page URL" kaj premu "Try fetch" por provi rektan elŝuton; la plej multaj retejoj blokas la peton (CORS), kaj tiam oni algluas permane.
5. Uzu "Export report" por elŝuti la `.md`-raporton aŭ "Print report".
6. En la generiloj (meta, schema, UTM ktp.) plenigu la kampojn kaj premu "Copy".
7. En la UTM-konstruilo, "Save to list" konservas la konservitajn ligilojn en ĉi tiu retumilo.
8. En la "SEO audit checklist" markuu la erojn; la stato estas konservata loke, kaj la eksporto produktas `seo-checklist.md`.

## Privateco kaj reto

- **Loka konservado:** `localStorage`, ŝlosiloj kun la prefikso `seoFF.` (lingvo, etoso, konservita UTM-listo, stato de la kontrolisto).
- **Reto:** la aplikaĵo faras petojn nur per eksplicitaj agoj de la uzanto: la butono "Try fetch" (`fetch` al la URL, kiun vi enigas, al ajna retejo) kaj la antaŭrigardo de bildo `og:image` donita per URL (la retumilo ŝargas la bildon de tiu URL). La CSP de la paĝo permesas tiujn konektojn (`connect-src *`, `img-src https: http:`). Alie la analizo okazas loke; ne ekzistas CDN, eksteraj tiparoj nek analiziloj.
- La domajnoj `example.com`, `schema.org` ktp. en la kodo aperas kiel ekzemploj aŭ vortprovizaj identigiloj, ne kiel ŝargitaj rimedoj.

- **CSP:** skriptoj estas permesataj nur per `sha256`-haketo (sen `'unsafe-inline'` por skriptoj); la presfenestro de la raporto ne plu uzas enliniigitan skripton (presado estas startigata de la ĉefa langeto). Enliniaj stiloj restas permesataj.

## Loka / senreta ruligo

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi funkcias sen interreto. Nur "Try fetch" kaj la antaŭrigardo de foraj bildoj bezonas konekton.

## Licenco

MIT por la kodo kaj strukturo de la aplikaĵo — vidu la dosieron `LICENSE`. Ĉiuj triaj bibliotekoj inkluzivitaj en la dosiero konservas siajn proprajn licencojn.

## Revizio

Revizio: 2026-10-10 — kontrolita per Playwright kaj axe-core (WCAG 2.1 AA); koloro-kontrasto kaj horizontala superfluo sur mallarĝaj ekranoj estis riparitaj. La direktivo `frame-ancestors` estis forigita el la CSP-meta (retumiloj ignoras ĝin en `<meta>`; ĝi funkcias nur kiel HTTP-kapo, kion GitHub Pages ne permesas). `connect-src *` kaj `img-src https: http:` restas intence vastaj, ĉar "Try fetch" kaj la antaŭrigardo de `og:image` ŝargas arbitrajn URL-ojn enigitajn de la uzanto; ili ne povas esti limigitaj sen rompi la funkcion.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

SEOptimum estas unudosiera SEO-laborejo kun 21 iloj (on-page-analizilo, SERP/socia antaŭrigardo, generiloj de meta kaj JSON-LD, esploro de ŝlosilvortoj, legebleco, robots/sitemap/hreflang/llms.txt, protokol-analizilo, retejo-kontrolo, UTM-konstruilo, WCAG-kontrasto, GTIN-validigilo, kontrolisto). Angla/rumana interfaco. La analizo okazas loke; la reto estas uzata nur por la laŭvola butono "Try fetch" kaj foraj og:image-antaŭrigardoj. Preferoj estas konservataj en localStorage (ŝlosiloj `seoFF.`).

## Fontoj kontrolitaj la 11.10.2026

- La listo de AI-robotoj en la referenca folio (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended ktp.) estis rekontrolita laŭ publikaj gvidiloj de 2026 (ekz. searchenginejournal.com/ai-crawler-user-agents-list, anagram.ai/blog/ai-crawler-user-agent-list-2026-14-bots-and-robotstxt-tokens-to-know); la nomoj kongruas, sed la konduto de la robotoj ŝanĝiĝas — la listo restas markita kiel facile eksdatiĝanta en la aplikaĵo.

## Novaĵoj en 2.1.0, limoj kaj kio ne estas realigita (2026-10-27)

- **La CORS-limo, eksplicite deklarita en la aplikaĵo:** la Hejma ekrano nun havas noton: la aplikaĵo mem ne rampas nek elŝutas aliajn retejojn; "Try fetch" funkcias nur se la alia retejo permesas inter-originajn (CORS) petojn — la plej multaj ne permesas — kaj la kutima vojo estas algluado de la HTML-fonto. La noto ekzistas en la rumana kaj la angla (aliaj lingvoj montras ĝin en la angla).
- **Nova ilo: Core Web Vitals (la 21-a).** Vi enigas LCP, INP kaj CLS mezuritajn aliloke (PageSpeed Insights, Search Console, Lighthouse/DevTools); la ilo taksas ilin "good / needs improvement / poor" laŭ la publikigitaj sojloj (LCP ≤ 2.5 s kaj > 4 s; INP ≤ 200 ms kaj > 500 ms; CLS ≤ 0.1 kaj > 0.25, kontrolitaj la 2026-10-27 laŭ publikaj fontoj; Google povas ŝanĝi ilin) kaj klarigas, kion ĉiu mezuras, oftajn kaŭzojn kaj tipajn riparojn. Ĝi **mezuras nenion** kaj ne povas kalkuli tiujn valorojn el algluita HTML. La novaj tekstoj estas nur en la rumana kaj la angla.
- **Kontrolo de strukturitaj datumoj:** jam ekzistis (ilo Schema / JSON-LD, langeto Validate, atingebla el la on-page-analizilo).
- **Ne realigite:** reala mezurado de Core Web Vitals (bezonas realajn vizitojn aŭ laboratorian retumilon, neeble senrete el HTML), kaj rekta analizo de eksteraj paĝoj, kiuj blokas CORS (bezonus perantan servilon — kontraŭ la principo "sen servilo").

## 2.2.0: statikaj CLS/LCP-sugestoj en la on-page-analizilo (2026-10-27)

- La karto "Performance heuristics" de la on-page-analizilo nun raportas ankaŭ, nur el la algluita HTML: elementojn `<img>` **sen `width`/`height`** (aŭ `aspect-ratio`/`width`+`height` en `style`) kiel riskon de enpaĝiga ŝoviĝo (CLS); **la unuan `<img>` uzantan `loading="lazy"`** (se ĝi estas la plej granda videbla elemento, malrapida ŝargado prokrastas LCP — la unua bildo en la markado ne nepre estas la LCP-elemento); kaj, kiel informon, la mankon de `fetchpriority="high"` aŭ `<link rel="preload" as="image">`. Bildoj en `<noscript>` estas ignorataj. Tekstoj en 8 lingvoj (fr/it/es/pt/hu/de: maŝintradukoj).
- Tiuj estas **statikaj heŭristikoj de markado; nenio estas mezurata**. Realaj LCP/INP/CLS ankoraŭ bezonas PageSpeed Insights / Search Console / Lighthouse. La ekzistanta ilo Core Web Vitals (klarigoj kaj sojloj) estas senŝanĝa.
- JSON-LD / strukturitaj datumoj: la ilo Schema / JSON-LD (12 specoj, kreado kaj validigo) jam ekzistis; nenio nova estis aldonita en ĉi tiu rondo.
- **Ankoraŭ ne realigite:** mezurado de Core Web Vitals; analizo de eksteraj paĝoj, kiuj blokas CORS.
- Testoj: `tests/perf-static.test.mjs` (15 kontroloj), `tests/audit.test.mjs` (46 kontroloj) trapasas.

## Historio / Changelog

### 2.2.0 — 2026-10-27 (antaŭa: 2.1.0)

Statikaj CLS/LCP-sugestoj (bildoj sen dimensioj, unua malrapide ŝargata bildo, LCP-sugesto) en la on-page-analizilo; nenio estas mezurata.

### 2.1.0 — 2026-10-27 (antaŭa: 2.0.0)

Nova ilo "Core Web Vitals" (klariga, mezuras nenion); CORS-noto en Hejmo; 21 iloj.

### 2.0.0 — 2026-10-26
- Agoplano ordigita laŭ efiko kaj komparo inter du versioj de paĝo (loke konservita bazlinio aŭ JSON-momentkopio).

### 1.3.9 — 2026-10-23

- Formularaj kampoj nun havas programe asociitajn etikedojn (`for`/`aria-labelledby`) anstataŭ fidi nur je `placeholder`.

### 1.3.8 — 2026-10-23

- Tuŝceloj de almenaŭ 44 px sur tuŝaj aparatoj (`pointer:coarse`); labortablo estas senŝanĝa.

### 1.3.7 — 2026-10-23

- Denaskaj dialogoj `confirm()` anstataŭitaj per la alirebla, tradukita `FFF.dialog` (kit 1.2.0); konduto senŝanĝa.

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco.

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 ripetoj, protekto kontraŭ clickjacking

### 1.3.3 — 2026-10-22
- Alirebleco: la paĝo nun montras ĝuste unu unuanivelan titolon por ĉiu vido (ilotitoloj estas duanivelaj elementoj anoncataj kiel unuanivelaj, do la aspekto estas senŝanĝa).
- Poŝtelefono: ĉiu malgranda teksto altigita al almenaŭ 12 px; la hejma demonstraĵo ne plu superfluas sur 360 px-ekrano.

### 1.3.2 — 2026-10-22
- La kaŝita ekzempla loktenilo (placeholder) de la langeto llms.txt (“Running shoes and gear, tested by trail runners.”) nun estas tradukita en ĉiujn interfacajn lingvojn.

### 1.3.1 — 2026-10-22
- Tradukriparoj: paĝa titolo kaj meta-etikedoj sekvas la interfacan lingvon; etikedoj, lokteniloj kaj demonstraj tekstoj de la formularo pri strukturitaj datumoj (schema) nun estas tradukitaj en ĉiuj 8 lingvojn.

- 1.2.0 — 2026-10-18: En "On-page", ligilo al ScryVeil kun la domajno el la URL-kampo (nur ligilo, sen reta peto; kaŝita por IP/localhost).
- 1.1.0 — 2026-10-14: Sekurkopio kaj etikedado de datumoj (fff-kit).

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo
- **11-a de oktobro 2026** (7-a rondo) — la on-page-analizilo ankaŭ rekonas la malnovan formon `<meta http-equiv="Content-Type" content="...; charset=...">` (antaŭe ĝi malĝuste raportis "Charset not set"); kompleta manko de charset restas averto (WARN), kontrolite per du testpaĝoj; 0 eraroj, axe 0 malobservoj ĉe 1280×800 kaj 360×740.
- **11-a de oktobro 2026** — CSP kun haketo por la skripto (sen `'unsafe-inline'` en `script-src`) kaj `form-action 'none'`; butono por kontroli la JSON-LD-blokojn de la on-page-analizilo en la Schema-validigilo; la klavkombino Ctrl/Cmd+Enter; du devojiĝintaj ekrankopioj forigitaj (`s_1280.png`, `s_360.png`); testita kun aktiva CSP (0 eraroj, axe-core 0 malobservoj ĉe 1280×800 kaj 360×740).
- **11-a de oktobro 2026** — Priskribo de Schema / JSON-LD (EN kaj RO): eksplicite montras al la langeto "Validate" (trovebleco); la noto pri AI-robotoj mencias la rekontrolon de 11.10.2026; kontrolita per Playwright kaj axe-core (0 malobservoj ĉe 1280×800 kaj 360×740, sen horizontala superfluo). La aplikaĵo ne havas versionumeron.
