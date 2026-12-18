# SEOptimum

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima recensio:** 22 Novembris 2026

**Status:** stabilis · **Sine retiaculo:** plenus; "Try fetch" requirit interrete et consensum CORS situs destinati

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Officina SEO in uno tantum fasciculo HTML: viginti unum instrumenta quae in navigatro operantur.

**Applicatio viva:** https://chiuta.github.io/SEOptimum/

![Imago tabulae](screenshot.en.png)

## Quid sit

SEOptimum ("mensa operaria SEO sine retiaculo") instrumenta congregat ad examinationem in pagina (on-page), data structurata, fasciculos technicos, contentum, SEO extra paginam (off-page) et localem. Analysis in tabella navigatri fit, in textu vel HTML quod inseris; applicatio rationes non habet nec analytica. Interfacies Anglice et Romanice praesto est (puncta "EN" / "RO").

## Functiones

Index continet 21 instrumenta, ita ordinata:

- **Contentum et on-page:** analytes on-page (titulus, capita, imagines, nexus, meta, data structurata, verbum clavis destinatum), praevisio SERP et socialis (Google desktop/mobile, Facebook/LinkedIn, X/Twitter), generator notarum meta, Schema / JSON-LD (constructio et validatio, praevisio eventuum ditium), investigatio verborum clavium (densitas et n-grammata, aggregatio, propositum et long-tail, canibalizatio), legibilitas (sex formulae, examen featured snippet), examinator contenti duplicati, comparatio cum aemulis.
- **Technica:** fasciculi technici (robots.txt, sitemap.xml, redirectiones, hreflang, llms.txt aliique fasciculi in applicatione generati), analytes commentariorum (log), structura interna et profunditas clicorum, auditio situs, optimizator slug, examen Core Web Vitals (aestimat valores quos inscribis; nihil metitur).
- **Off-page et locale:** analytes anchor text, examinator constantiae NAP.
- **Utilitates:** constructor UTM, examinator contrastus WCAG 2.2, validator GTIN / codicis virgulati (UPC-A, EAN-8, EAN-13, GTIN-14).
- **Referentia:** index examinis SEO (exportatio in Markdown) et tabula referentiae.
- **Examen celere datorum structuratorum:** in analytete on-page, quisque truncus JSON-LD inventus pulsum habet "Check required fields in the Schema tool →", qui eum ad tabellam Validate mittit et validationem exsequitur.
- **Compendium claviaturae:** `Ctrl/Cmd+Enter` in campo textus proximum pulsum principalem premit (Analyze, Generate, Check, etc.).
- **Consilium actionis (2.0):** sub analysi on-page, emendationes secundum aestimatum momentum, deinde secundum laborem ordinantur (aestimationes empiricae, non promissa ordinis). Basim serva, paginam muta, iterum analyza: vide quid emendatum sit, quid novum, et quomodo metrica mota sint. Imagines momentaneae (snapshots) ut `.json` deponi/onerari possunt.
- Exportatio relationis on-page (`on-page-report.md`) et impressio.

## Manuale usus

1. Paginam aperi et linguam elige per "EN" / "RO"; thema ex capite mutari potest.
2. Ex indice sinistro instrumentum elige (exempli gratia `<on-page/>`).
3. In analytete on-page, fontem HTML paginae (in navigatro: Ctrl/Cmd+U, copia) in "Page HTML source" insere, si vis "Focus keyword" imple et preme "Analyze".
4. Si vis, "Page URL" imple et preme "Try fetch" ut directam depositionem tentes; plurima situs rogationem prohibent (CORS), quo in casu manu inseris.
5. Utere "Export report" ut relationem `.md` deponas vel "Print report".
6. In generatoribus (meta, schema, UTM, etc.) campos imple et preme "Copy".
7. In constructore UTM, "Save to list" nexus servatos in hoc navigatro conservat.
8. In "SEO audit checklist" res nota; status localiter servatur, et exportatio `seo-checklist.md` gignit.

## Secretum et retiaculum

- **Repositorium locale:** `localStorage`, claves cum praefixo `seoFF.` (lingua, thema, index UTM servatus, status indicis examinis).
- **Retiaculum:** applicatio rogationes facit tantum ex actionibus expressis usoris: pulsus "Try fetch" (`fetch` ad URL quam inscribis, ad quodvis situm) et praevisio imaginis `og:image` per URL datae (navigator imaginem ex illa URL onerat). CSP paginae has coniunctiones permittit (`connect-src *`, `img-src https: http:`). Alioquin analysis localiter fit; nullum CDN, nullae litterae externae, nulla analytica.
- Dominia `example.com`, `schema.org`, etc. in codice apparent ut exempla vel identificatores vocabularii, non ut res oneratae.

- **CSP:** scripta permittuntur tantum per hash `sha256` (sine `'unsafe-inline'` pro scriptis); fenestra impressionis relationis iam scripto inline non utitur (impressio e tabella principali incipitur). Stili inline permissi manent.

## Usus localis / sine retiaculo

Depone `index.html` et in navigatro aperi; sine interrete operatur. Tantum "Try fetch" et praevisio imaginum remotarum coniunctionem requirunt.

## Licentia

MIT pro codice et structura applicationis — vide fasciculum `LICENSE`. Bibliothecae tertiarum partium in fasciculo inclusae licentias suas retinent.

## Auditio

Auditio: 2026-10-10 — probatum cum Playwright et axe-core (WCAG 2.1 AA); contrastus colorum et exundatio horizontalis in tabulis angustis correcta sunt. Directiva `frame-ancestors` e meta CSP remota est (navigatra eam in `<meta>` neglegunt; tantum ut caput HTTP operatur, quod GitHub Pages non permittit). `connect-src *` et `img-src https: http:` de industria lata manent, quia "Try fetch" et praevisio `og:image` URL arbitrarias ab usore inscriptas onerant; restringi non possunt quin functio frangatur.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

SEOptimum est officina SEO uno fasciculo constans cum 21 instrumentis (analytes on-page, praevisio SERP/socialis, generatores meta et JSON-LD, investigatio verborum clavium, legibilitas, robots/sitemap/hreflang/llms.txt, analytes commentariorum, auditio situs, constructor UTM, contrastus WCAG, validator GTIN, index examinis). Interfacies Anglica/Romanica. Analysis localiter fit; retiaculum adhibetur tantum pro pulsu optionali "Try fetch" et pro praevisionibus og:image remotis. Praeferentiae in localStorage servantur (claves `seoFF.`).

## Fontes probati die 11.10.2026

- Index robotorum AI in tabula referentiae (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended, etc.) cum ductoribus publicis anni 2026 iterum comparatus est (v.g. searchenginejournal.com/ai-crawler-user-agents-list, anagram.ai/blog/ai-crawler-user-agent-list-2026-14-bots-and-robotstxt-tokens-to-know); nomina congruunt, sed mores robotorum mutantur — index in applicatione ut caducus notatus manet.

## Nova in 2.1.0, termini et quae non sunt perfecta (2026-10-27)

- **Terminus CORS, in applicatione expresse declaratus:** Domus (Home) nunc notam habet: applicatio per se alia situs non perreptat nec deponit; "Try fetch" operatur tantum si alterum situm rogationes inter origines diversas (CORS) permittit — plurima non permittunt — et via usitata est fontem HTML inserere. Nota Romanice et Anglice exstat (aliae linguae eam Anglice ostendunt).
- **Novum instrumentum: Core Web Vitals (unum et vicesimum).** LCP, INP et CLS alibi mensuratos inscribis (PageSpeed Insights, Search Console, Lighthouse/DevTools); instrumentum eos "good / needs improvement / poor" aestimat secundum limites publicatos (LCP ≤ 2.5 s et > 4 s; INP ≤ 200 ms et > 500 ms; CLS ≤ 0.1 et > 0.25, die 2026-10-27 cum fontibus publicis comparati; Google eos mutare potest) et explicat quid quisque metiatur, causas communes et emendationes typicas. **Nihil metitur** nec has valores ex HTML inserto computare potest. Novi textus sunt Romanice et Anglice tantum.
- **Examen datorum structuratorum:** iam exstabat (instrumentum Schema / JSON-LD, tabella Validate, ex analytete on-page accessibilis).
- **Non perfecta:** ipsa mensuratio Core Web Vitals (visitationes veras vel navigatrum laboratorii requirit, sine retiaculo ex HTML impossibilis), et analysis directa paginarum externarum quae CORS prohibent (servitorem intermedium requireret — contra principium "sine servitore").

## 2.2.0: indicia statica CLS/LCP in analytete on-page (2026-10-27)

- Tabella "Performance heuristics" analytetis on-page nunc etiam refert, ex HTML inserto tantum: elementa `<img>` **sine `width`/`height`** (vel `aspect-ratio`/`width`+`height` in `style`) ut periculum translationis dispositionis (CLS); **primam `<img>` quae `loading="lazy"` utitur** (si est maximum elementum visibile, onus tardum LCP retardat — prima imago in notatione non necessario est elementum LCP); et, ut informationem, absentiam `fetchpriority="high"` vel `<link rel="preload" as="image">`. Imagines intra `<noscript>` neglegentur. Textus in 8 linguis (fr/it/es/pt/hu/de: translatio automatica).
- Haec sunt **heuristica statica notationis; nihil mensuratur**. LCP/INP/CLS vera adhuc PageSpeed Insights / Search Console / Lighthouse requirunt. Instrumentum Core Web Vitals exstans (explicationes et limites) immutatum est.
- JSON-LD / data structurata: instrumentum Schema / JSON-LD (12 genera, constructio et validatio) iam exstabat; nihil novi hoc circuitu additum est.
- **Adhuc non perfecta:** mensuratio Core Web Vitals; analysis paginarum externarum quae CORS prohibent.
- Probationes: `tests/perf-static.test.mjs` (15 examina), `tests/audit.test.mjs` (46 examina) transeunt.

## Historia / Changelog

### 2.2.0 — 2026-10-27 (prior: 2.1.0)

Indicia statica CLS/LCP (imagines sine dimensionibus, prima imago lazy, indicium LCP) in analytete on-page; nihil mensuratur.

### 2.1.0 — 2026-10-27 (prior: 2.0.0)

Novum instrumentum "Core Web Vitals" (explicativum, nihil metitur); nota CORS in Domo; 21 instrumenta.

### 2.0.0 — 2026-10-26
- Consilium actionis secundum momentum ordinatum et comparatio inter duas versiones paginae (basis localiter servata vel imago JSON).

### 1.3.9 — 2026-10-23

- Campi formularum nunc titulos programmatice coniunctos habent (`for`/`aria-labelledby`) loco `placeholder` solius fidendi.

### 1.3.8 — 2026-10-23

- Scopi tactus saltem 44 px in machinis tactilibus (`pointer:coarse`); mensa immutata est.

### 1.3.7 — 2026-10-23

- Dialogi nativi `confirm()` per `FFF.dialog` accessibilem et translatum substituti sunt (kit 1.2.0); mores immutati.

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: scopi tactus et magnitudo textus minima.

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600.000 iterationibus, tutela contra clickjacking

### 1.3.3 — 2026-10-22
- Accessibilitas: pagina nunc exacte unum caput gradus primi pro quaque visu exhibet (tituli instrumentorum sunt elementa gradus secundi ut primi enuntiata, ita species immutata est).
- Mobile: omnis textus parvus ad saltem 12 px auctus est; demonstratio domus iam non exundat in tabula 360 px.

### 1.3.2 — 2026-10-22
- Exemplum latens (placeholder) tabellae llms.txt (“Running shoes and gear, tested by trail runners.”) nunc in omnes linguas interfaciei translatum est.

### 1.3.1 — 2026-10-22
- Emendationes translationis: titulus paginae et notae meta linguam interfaciei sequuntur; tituli, placeholders et textus demonstrativi formae datorum structuratorum (schema) nunc in omnes 8 linguas translati sunt.

- 1.2.0 — 2026-10-18: In "On-page", nexus ad ScryVeil cum dominio ex campo URL (nexus tantum, sine rogatione retiaculi; occultatus pro IP/localhost).
- 1.1.0 — 2026-10-14: Copia subsidiaria et titulatio datorum (fff-kit).

- 1.0.0 — 2026-10-12: versio et dies ultimae recensionis in applicatione ostenduntur
- **11 Octobris 2026** (circuitus 7) — analytes on-page etiam formam veterem `<meta http-equiv="Content-Type" content="...; charset=...">` agnoscit (antea falso "Charset not set" referebat); omnimoda absentia charset admonitio (WARN) manet, duabus paginis probationis comprobata; 0 errores, axe 0 violationes in 1280×800 et 360×740.
- **11 Octobris 2026** — CSP cum hash pro scripto (sine `'unsafe-inline'` in `script-src`) et `form-action 'none'`; pulsus ad examinandos truncos JSON-LD analytetis on-page in validatore Schema; compendium Ctrl/Cmd+Enter; duae imagines tabulae erraticae remotae (`s_1280.png`, `s_360.png`); probatum cum CSP activa (0 errores, axe-core 0 violationes in 1280×800 et 360×740).
- **11 Octobris 2026** — Descriptio Schema / JSON-LD (EN et RO): expresse ad tabellam "Validate" dirigit (inventibilitas); nota de robotis AI iterum comparationem diei 11.10.2026 commemorat; comprobatum cum Playwright et axe-core (0 violationes in 1280×800 et 360×740, nulla exundatio horizontalis). Applicatio numerum versionis non habet.
