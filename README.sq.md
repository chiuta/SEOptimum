# SEOptimum

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësimi i fundit:** 22 nëntor 2026

**Statusi:** i qëndrueshëm · **Offline:** i plotë; "Try fetch" kërkon internet dhe pëlqimin CORS të sajtit objektiv

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një punishte SEO në një skedar të vetëm HTML: njëzet e një mjete që punojnë në shfletues.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/SEOptimum/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

SEOptimum ("banka e punës SEO offline") bashkon mjete për auditimin on-page, të dhënat e strukturuara, skedarët teknikë, përmbajtjen, SEO-n off-page dhe atë lokale. Analiza bëhet në skedën e shfletuesit, mbi tekstin ose HTML-në që ngjitni; aplikacioni nuk ka llogari dhe nuk ka analitikë. Ndërfaqja ofrohet në anglisht dhe rumanisht (butonat "EN" / "RO").

## Funksionet

Menuja përmban 21 mjete, të grupuara si vijon:

- **Përmbajtja dhe on-page:** analizuesi on-page (titulli, titujt, imazhet, lidhjet, meta, të dhënat e strukturuara, fjala kyçe e synuar), pamja paraprake SERP dhe sociale (Google desktop/mobile, Facebook/LinkedIn, X/Twitter), gjeneratori i etiketave meta, Schema / JSON-LD (ndërtim dhe validim, pamje paraprake e rezultateve të pasura), kërkimi i fjalëve kyçe (dendësia dhe n-gramet, grupimi, qëllimi dhe long-tail, kanibalizimi), lexueshmëria (gjashtë formula, kontrolli i featured snippet), kontrolluesi i përmbajtjes së dyfishuar, krahasimi me konkurrentët.
- **Teknike:** skedarët teknikë (robots.txt, sitemap.xml, ridrejtimet, hreflang, llms.txt dhe skedarë të tjerë të gjeneruar në aplikacion), analizuesi i log-eve, struktura e brendshme dhe thellësia e klikimeve, auditimi i sajtit, optimizuesi i slug-ut, kontrolli i Core Web Vitals (vlerëson vlerat që shkruani; nuk mat asgjë).
- **Off-page dhe lokale:** analizuesi i anchor text, kontrolluesi i konsistencës NAP.
- **Shërbime:** ndërtuesi UTM, kontrolluesi i kontrastit WCAG 2.2, validuesi GTIN / barkod (UPC-A, EAN-8, EAN-13, GTIN-14).
- **Referencë:** lista kontrolluese SEO (eksport në Markdown) dhe fleta e referencës.
- **Kontroll i shpejtë i të dhënave të strukturuara:** në analizuesin on-page, çdo bllok JSON-LD i gjetur ka butonin "Check required fields in the Schema tool →", që e dërgon te skeda Validate dhe e nis validimin.
- **Shkurtore tastiere:** `Ctrl/Cmd+Enter` në një fushë teksti shtyp butonin kryesor më të afërt (Analyze, Generate, Check etj.).
- **Plani i veprimit (2.0):** nën analizën on-page, rregullimet renditen sipas ndikimit të vlerësuar, pastaj sipas përpjekjes (vlerësime sipas rregullit të gishtit, jo garanci renditjeje). Ruani një bazë krahasimi, ndryshoni faqen, analizoni përsëri: shihni çfarë u rregullua, çfarë është e re dhe si lëvizën metrikat. Fotografitë (snapshot) mund të shkarkohen/ngarkohen si `.json`.
- Eksporti i raportit on-page (`on-page-report.md`) dhe printimi.

## Udhëzues përdorimi

1. Hapni faqen dhe zgjidhni gjuhën me "EN" / "RO"; tema mund të ndryshohet nga koka e faqes.
2. Nga menuja majtas zgjidhni një mjet (për shembull `<on-page/>`).
3. Te analizuesi on-page, ngjitni kodin HTML të faqes (në shfletues: Ctrl/Cmd+U, kopjoni) te "Page HTML source", plotësoni nëse dëshironi "Focus keyword" dhe shtypni "Analyze".
4. Opsionalisht, plotësoni "Page URL" dhe shtypni "Try fetch" për të provuar shkarkimin e drejtpërdrejtë; shumica e sajteve e bllokojnë kërkesën (CORS), dhe në atë rast ngjitni manualisht.
5. Përdorni "Export report" për të shkarkuar raportin `.md` ose "Print report".
6. Te gjeneratorët (meta, schema, UTM etj.) plotësoni fushat dhe shtypni "Copy".
7. Te ndërtuesi UTM, "Save to list" i ruan lidhjet e ruajtura në këtë shfletues.
8. Te "SEO audit checklist" shënoni artikujt; gjendja ruhet lokalisht, dhe eksporti prodhon `seo-checklist.md`.

## Privatësia dhe rrjeti

- **Ruajtja lokale:** `localStorage`, çelësa me prefiksin `seoFF.` (gjuha, tema, lista e UTM të ruajtura, gjendja e listës kontrolluese).
- **Rrjeti:** aplikacioni bën kërkesa vetëm me veprime të qarta të përdoruesit: butoni "Try fetch" (`fetch` te URL-ja që shkruani, në çdo sajt) dhe pamja paraprake e një imazhi `og:image` të dhënë me URL (shfletuesi e ngarkon imazhin nga ajo URL). CSP-ja e faqes lejon këto lidhje (`connect-src *`, `img-src https: http:`). Përndryshe analiza zhvillohet lokalisht; nuk ka CDN, shkronja të jashtme apo analitikë.
- Domenet `example.com`, `schema.org` etj. në kod shfaqen si shembuj ose identifikues fjalori, jo si burime të ngarkuara.

- **CSP:** skriptet lejohen vetëm përmes një hash-i `sha256` (pa `'unsafe-inline'` për skriptet); dritarja e printimit të raportit nuk përdor më skript inline (printimi nisët nga skeda kryesore). Stilet inline mbeten të lejuara.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` dhe hapeni në një shfletues; punon pa internet. Vetëm "Try fetch" dhe pamja paraprake e imazheve të largëta kërkojnë lidhje.

## Licenca

MIT për kodin dhe strukturën e aplikacionit — shihni skedarin `LICENSE`. Çdo bibliotekë e palëve të treta e përfshirë në skedar ruan licencat e veta.

## Auditimi

Auditimi: 2026-10-10 — verifikuar me Playwright dhe axe-core (WCAG 2.1 AA); u rregulluan kontrasti i ngjyrave dhe tejkalimi horizontal në ekrane të ngushta. Direktiva `frame-ancestors` u hoq nga meta e CSP-së (shfletuesit e injorojnë në `<meta>`; vepron vetëm si kokë HTTP, gjë që GitHub Pages nuk e lejon). `connect-src *` dhe `img-src https: http:` mbeten qëllimisht të gjera, sepse "Try fetch" dhe pamja paraprake e `og:image` ngarkojnë URL arbitrare të shkruara nga përdoruesi; nuk mund të kufizohen pa prishur funksionin.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

SEOptimum është një punishte SEO me një skedar të vetëm me 21 mjete (analizues on-page, pamje paraprake SERP/sociale, gjeneratorë meta dhe JSON-LD, kërkim fjalësh kyçe, lexueshmëri, robots/sitemap/hreflang/llms.txt, analizues log-esh, auditim sajti, ndërtues UTM, kontrast WCAG, validues GTIN, listë kontrolluese). Ndërfaqe anglisht/rumanisht. Analiza ekzekutohet lokalisht; rrjeti përdoret vetëm për butonin opsional "Try fetch" dhe pamjet paraprake të og:image të largëta. Preferencat ruhen në localStorage (çelësat `seoFF.`).

## Burime të verifikuara më 11.10.2026

- Lista e robotëve të AI në fletën e referencës (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended etj.) u rikontrollua me udhëzues publikë të vitit 2026 (p.sh. searchenginejournal.com/ai-crawler-user-agents-list, anagram.ai/blog/ai-crawler-user-agent-list-2026-14-bots-and-robotstxt-tokens-to-know); emrat përputhen, por sjellja e robotëve ndryshon — lista mbetet e shënuar si e prishshme në aplikacion.

## Të rejat në 2.1.0, kufijtë dhe ajo që nuk është zbatuar (2026-10-27)

- **Kufiri CORS, i deklaruar qartë në aplikacion:** ekrani Home tani ka një shënim: aplikacioni nuk bën crawl dhe nuk shkarkon sajte të tjera vetë; "Try fetch" funksionon vetëm nëse sajti tjetër lejon kërkesa cross-origin (CORS) — shumica nuk e lejojnë — dhe rruga e zakonshme është ngjitja e kodit burimor HTML. Shënimi ekziston në rumanisht dhe anglisht (gjuhët e tjera e shfaqin në anglisht).
- **Mjet i ri: Core Web Vitals (i 21-i).** Shkruani LCP, INP dhe CLS të matura diku tjetër (PageSpeed Insights, Search Console, Lighthouse/DevTools); mjeti i vlerëson "good / needs improvement / poor" sipas pragjeve të publikuara (LCP ≤ 2.5 s dhe > 4 s; INP ≤ 200 ms dhe > 500 ms; CLS ≤ 0.1 dhe > 0.25, kontrolluar më 2026-10-27 me burime publike; Google mund t'i ndryshojë) dhe shpjegon çfarë mat secila, shkaqet e zakonshme dhe rregullimet tipike. **Nuk mat asgjë** dhe nuk mund t'i llogarisë këto vlera nga HTML-ja e ngjitur. Tekstet e reja janë vetëm në rumanisht dhe anglisht.
- **Kontrolli i të dhënave të strukturuara:** ekzistonte tashmë (mjeti Schema / JSON-LD, skeda Validate, i arritshëm nga analizuesi on-page).
- **Të pazbatuara:** matja reale e Core Web Vitals (kërkon vizita reale ose një shfletues laboratorik, e pamundur offline nga HTML-ja), dhe analiza e drejtpërdrejtë e faqeve të jashtme që bllokojnë CORS (do të kërkonte një server ndërmjetës — në kundërshtim me parimin "pa server").

## 2.2.0: sugjerime statike CLS/LCP në analizuesin on-page (2026-10-27)

- Karta "Performance heuristics" e analizuesit on-page tani raporton edhe, vetëm nga HTML-ja e ngjitur: elementët `<img>` **pa `width`/`height`** (ose `aspect-ratio`/`width`+`height` te `style`) si rrezik zhvendosjeje të faqes (CLS); **imazhin e parë `<img>` që përdor `loading="lazy"`** (nëse është elementi më i madh i dukshëm, ngarkimi i vonuar e vonon LCP — imazhi i parë në markup nuk është domosdoshmërisht elementi LCP); dhe, si informacion, mungesën e `fetchpriority="high"` ose `<link rel="preload" as="image">`. Imazhet brenda `<noscript>` injorohen. Tekste në 8 gjuhë (fr/it/es/pt/hu/de: përkthim automatik).
- Këto janë **heuristika statike të markup-it; nuk matet asgjë**. LCP/INP/CLS reale kërkojnë prapë PageSpeed Insights / Search Console / Lighthouse. Mjeti ekzistues Core Web Vitals (shpjegime dhe pragje) nuk ndryshon.
- JSON-LD / të dhëna të strukturuara: mjeti Schema / JSON-LD (12 lloje, ndërtim dhe validim) ekzistonte tashmë; në këtë raund nuk u shtua asgjë e re.
- **Ende të pazbatuara:** matja e Core Web Vitals; analiza e faqeve të jashtme që bllokojnë CORS.
- Testet: `tests/perf-static.test.mjs` (15 kontrolle), `tests/audit.test.mjs` (46 kontrolle) kalojnë.

## Historiku / Changelog

### 2.2.0 — 2026-10-27 (e mëparshme: 2.1.0)

Sugjerime statike CLS/LCP (imazhe pa përmasa, imazhi i parë lazy, sugjerim LCP) në analizuesin on-page; nuk matet asgjë.

### 2.1.0 — 2026-10-27 (e mëparshme: 2.0.0)

Mjet i ri "Core Web Vitals" (shpjegues, nuk mat asgjë); shënim CORS te Home; 21 mjete.

### 2.0.0 — 2026-10-26
- Plan veprimi i renditur sipas ndikimit dhe krahasim midis dy versioneve të një faqeje (bazë e ruajtur lokalisht ose snapshot JSON).

### 1.3.9 — 2026-10-23

- Fushat e formularëve tani kanë etiketa të lidhura programatikisht (`for`/`aria-labelledby`) në vend që të mbështeten vetëm te `placeholder`.

### 1.3.8 — 2026-10-23

- Objektiva prekjeje prej të paktën 44 px në pajisjet me prekje (`pointer:coarse`); desktopi nuk ndryshon.

### 1.3.7 — 2026-10-23

- Dialogët native `confirm()` u zëvendësuan me `FFF.dialog` të aksesueshëm dhe të përkthyer (kit 1.2.0); sjellja nuk ndryshon.

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale teksti.

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600,000 përsëritje, mbrojtje kundër clickjacking

### 1.3.3 — 2026-10-22
- Aksesueshmëria: faqja tani shfaq saktësisht një titull të nivelit 1 për çdo pamje (titujt e mjeteve janë elementë të nivelit 2 të njoftuar si nivel 1, kështu pamja nuk ndryshon).
- Mobile: i gjithë teksti i vogël u ngrit në të paktën 12 px; demo e faqes kryesore nuk tejkalon më ekranin 360 px.

### 1.3.2 — 2026-10-22
- Shembulli i fshehur (placeholder) i skedës llms.txt (“Running shoes and gear, tested by trail runners.”) tani është përkthyer në të gjitha gjuhët e ndërfaqes.

### 1.3.1 — 2026-10-22
- Rregullime përkthimi: titulli i faqes dhe etiketat meta ndjekin gjuhën e ndërfaqes; etiketat, placeholder-at dhe tekstet demo të formularit të të dhënave të strukturuara (schema) tani janë përkthyer në të 8 gjuhët.

- 1.2.0 — 2026-10-18: Te "On-page", një lidhje drejt ScryVeil me domenin nga fusha URL (vetëm lidhje, pa kërkesë rrjeti; e fshehur për IP/localhost).
- 1.1.0 — 2026-10-14: Kopje rezervë dhe etiketim i të dhënave (fff-kit).

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- **11 tetor 2026** (raundi 7) — analizuesi on-page njeh edhe formën e vjetër `<meta http-equiv="Content-Type" content="...; charset=...">` (më parë raportonte gabimisht "Charset not set"); mungesa e plotë e charset mbetet paralajmërim (WARN), verifikuar me dy faqe testi; 0 gabime, axe 0 shkelje në 1280×800 dhe 360×740.
- **11 tetor 2026** — CSP me hash për skriptin (pa `'unsafe-inline'` te `script-src`) dhe `form-action 'none'`; buton për kontrollin e blloqeve JSON-LD të analizuesit on-page në validuesin Schema; shkurtorja Ctrl/Cmd+Enter; dy pamje ekrani të humbura u hoqën (`s_1280.png`, `s_360.png`); testuar me CSP aktive (0 gabime, axe-core 0 shkelje në 1280×800 dhe 360×740).
- **11 tetor 2026** — Përshkrimi i Schema / JSON-LD (EN dhe RO): drejton shprehimisht te skeda "Validate" (zbulueshmëri); shënimi mbi robotët e AI përmend rikontrollin e 11.10.2026; verifikuar me Playwright dhe axe-core (0 shkelje në 1280×800 dhe 360×740, pa tejkalim horizontal). Aplikacioni nuk ka numër versioni.
