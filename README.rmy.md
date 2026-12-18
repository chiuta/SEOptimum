# SEOptimum

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Palutni nevipe:** 2026-11-22

**Statusi:** stabili · **Offline:** sasto; „Try fetch“ kamel internet thaj e CORS-oskiri lav e ciljosko sajtosqiri

Čhiba e interfejsosqi: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh SEO-atelieri ando jekh HTML-fajli: biš thaj jekh instrumentura so kerena buti ando browseri.

**Bući aplikacia:** https://chiuta.github.io/SEOptimum/

![Fotografia e ekranosqi](screenshot.en.png)

## So si

SEOptimum („offline SEO workbench“) strinžel instrumentura vaš o audito pe e phuvjak (on-page), vaš e strukturime datumura, vaš e tehnikane fajlura, vaš o kontento, vaš o off-page thaj vaš o lokalno SEO. E analiza kerdjol ando tabi e browserosqi, pe o teksto vaj HTML so ličhes; e aplikacia nai la konturi thaj nai la analitika. O interfejsi si ando engleziko thaj ando romanikano čhib (e butonura „EN“ / „RO“).

## Funkcie

O meniu si 21 instrumentura, grupime kadaj:

- **Kontento thaj on-page:** analizatori on-page (title, sikavnipe, fotografie, linkuri, meta, strukturime datumura, ciljosko ključno lav), SERP thaj social previzualizacia (Google desktop/mobile, Facebook/LinkedIn, X/Twitter), generatori e meta-tagenqiro, Schema / JSON-LD (kerdipe thaj validacia, previzualizacia e bogate rezultatosqi), cirdipe ključno lavengiro (gustoćia thaj n-grame, klasterizacia, intenti thaj long-tail, kanibalizacia), čitibnaskeri (šov formule, kontrola e featured snippet), kontrola e duplo kontentosqi, paramisaripe le konkurentenca.
- **Tehnikano:** tehnikane fajlura (robots.txt, sitemap.xml, redirekturi, hreflang, llms.txt thaj aver fajlura generime ando aplikacia), analizatori e logurengiro, internal struktura thaj o godlipe e klikurengiro, audito e sajtosqo, optimizatori e slug-osqo, kontrola Core Web Vitals (vazdel e vrednostia so ličhes; ni merel khanči).
- **Off-page thaj lokalno:** analizatori e anchor-tekstosqo, kontrola e NAP-osqi konzistencia.
- **Utilitaturi:** UTM builderi, kontrola e kontrastosqi WCAG 2.2, validatori GTIN / barkodosqo (UPC-A, EAN-8, EAN-13, GTIN-14).
- **Referenca:** SEO-čeklista (eksporto ando Markdown) thaj referenca lil.
- **Lesni kontrola e strukturime datumengiri:** ando analizatori on-page, sakova JSON-LD blokosti so arakhlja ela o buton „Check required fields in the Schema tool →“, so bičhalel les ko tabi Validate thaj startil e validacia.
- **Lesni tastatura:** `Ctrl/Cmd+Enter` ando tekstosko them dabal o najašvo bari buton (Analyze, Generate, Check thaj aver).
- **Plano e butjako (2.0):** telal e on-page analiza, e koriguipe si listime pale e kalkulime ticipe, pale o zor (rule-of-thumb kalkulacie, na garancie vaš o ranking). Garav jekh bazno verzia, ruldes e paji, analizin pale: dikhes so si koriguime, so si nevo thaj sar roldile e metrike. E snapshoturi šaj te ledjon/te thovin sar `.json`.
- Eksporto e on-page raportosqo (`on-page-report.md`) thaj printipe.

## Ghid vaš o užitkaris

1. Putr e paji thaj alos e čhib le butonenca „EN“ / „RO“; e tema šaj rolil katar o header.
2. Katar o livo meniu alos jekh instrumenti (sar misal `<on-page/>`).
3. Ando analizatori on-page ladž o HTML-izvori e pajako (ando browseri: Ctrl/Cmd+U, kopiin) ando „Page HTML source“, kana kames pherdjar „Focus keyword“ thaj dab „Analyze“.
4. Kana kames, pherdjar „Page URL“ thaj dab „Try fetch“ te probines direktno ladipe; but sajtura phandena e rodipe (CORS), ando kava cazo ladžes aver sar.
5. Ker use la „Export report“ te ladžes o `.md` raporto vaj „Print report“.
6. Ando generaturi (meta, schema, UTM thaj aver) pherdjar e polje thaj dab „Copy“.
7. Ando UTM builderi, „Save to list“ garavel e garade linkuri ando kava browseri.
8. Ando „SEO audit checklist“ markir e punkturi; e stanje garadjol lokalno, thaj o eksporto kerel `seo-checklist.md`.

## Privatnost thaj mreža

- **Lokalno garavipe:** `localStorage`, ključuri le prefiksosa `seoFF.` (čhib, tema, garadi UTM lista, stanje e čeklistakiri).
- **Mreža:** e aplikacia kerel rodipe samo pe eksplicitno aktia e užitkarosqe: o buton „Try fetch“ (`fetch` ko URL so ličhes, ko vareso sajti) thaj e previzualizacia e `og:image` fotografiakiri dini prekal URL (o browseri ladžel e fotografia katar kodoj URL). E CSP e pajakiri ačhavel kala konekcie (`connect-src *`, `img-src https: http:`). Avral kodoleske e analiza kerdjol lokalno; nai CDN, avrutne fontura vaj analitika.
- E domene `example.com`, `schema.org` thaj aver ando kodo si misalura vaj identifikatora e rečnikosqe, na ladne resursura.

- **CSP:** e skripturi si ačhade samo prekal `sha256` hash (bi `'unsafe-inline'` vaš e skripturi); o printipe-prozori e raportosqo na ličhol po inline skripta (o printipe startil katar o bari tabi). E inline stilura ačhon ačhade.

## Startipe lokalno / offline

Ladž o `index.html` thaj putr les ando browseri; kerel buti bi internetosqo. Samo „Try fetch“ thaj e previzualizacia e dur fotografiengiri kamen konekcia.

## Licenca

MIT vaš o kodo thaj e struktura e aplikaciakiri — dikh o fajli `LICENSE`. Sa e trito-themutne biblioteke so si ando fajli ačhaven peskre licence.

## Audito

Audito: 2026-10-10 — kontrolime le Playwright thaj axe-core (WCAG 2.1 AA); korigime o kontrasti e kolorengiro thaj o horizontalno prelivipe pe tikne ekrana. E direktiva `frame-ancestors` si skoldi katar e CSP meta (e browserura na dikhen la ando `<meta>`; kerel buti samo sar HTTP-header, so o GitHub Pages na mukel). `connect-src *` thaj `img-src https: http:` ačhon namerno phare, ke „Try fetch“ thaj e `og:image` previzualizacia ladžen aver URL-ura so ličhen e užitkarisa; na šaj te limitin bi te phagen e funkcia.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

SEOptimum si jekh SEO-atelieri ando jekh fajli le 21 instrumentenca (analizatori on-page, SERP/social previzualizacia, meta thaj JSON-LD generaturi, ključno lavengiro cirdipe, čitibnaskeri, robots/sitemap/hreflang/llms.txt, analizatori e logurengiro, audito e sajtosqo, UTM builderi, kontrasti WCAG, validatori GTIN, čeklista). Interfejsi ando engleziko/romanikano čhib. E analiza kerdjol lokalno; e mreža ličhol samo vaš o opcionalno buton „Try fetch“ thaj e dur og:image previzualizacie. E preferince garadjon ando localStorage (ključuri `seoFF.`).

## Izvora kontrolime pe 11.10.2026

- E lista e AI-botengiri ando referenca lil (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended thaj aver) sas pale kontrolime le publikane ghidenca katar 2026 (sar misal searchenginejournal.com/ai-crawler-user-agents-list, anagram.ai/blog/ai-crawler-user-agent-list-2026-14-bots-and-robotstxt-tokens-to-know); e nava si ek-jekhe, ama e botura rolin pesko ačhipe — e lista ačhol markime ando aplikacia sar so lesko vakti nakhel sigo (perishable).

## Nevipe ando 2.1.0, limitura thaj so nai realizime (2026-10-27)

- **O CORS-limiti, phendo eksplicitno ando aplikacia:** o Home ekrani si akana le notaja: e aplikacia korkori na cirdel thaj na ladžel avere sajtura; „Try fetch“ kerel buti samo te o aver sajti mukel zahtevi maškar izvora (CORS) — but nane — thaj o sar sar si te ladžes o HTML-izvori. E nota si ando romanikano thaj ando engleziko (e averčhibi sikaven la ando engleziko).
- **Nevo instrumenti: Core Web Vitals (o 21-to).** Ladžes LCP, INP thaj CLS merime averthe (PageSpeed Insights, Search Console, Lighthouse/DevTools); o instrumenti vrednuil len sar „good / needs improvement / poor“ le publikime pragenca (LCP ≤ 2,5 s thaj > 4 s; INP ≤ 200 ms thaj > 500 ms; CLS ≤ 0,1 thaj > 0,25, kontrolime 2026-10-27 pe publikane izvora; o Google šaj te rolil len) thaj sikavel so merel sako, e uobičajena pričine thaj e tipikane koriguipe. **Ni merel khanči** thaj na šaj te kalkulil kala vrednostia katar ladžo HTML. E nevo tekstura si samo ando romanikano thaj ando engleziko.
- **Kontrola e strukturime datumengiri:** sas già (instrumenti Schema / JSON-LD, tabi Validate, dostupno katar o analizatori on-page).
- **Na realizime:** o čačipnasqo merdipe e Core Web Vitals (kamel čače posetipe vaj laboratorijsko browseri, na šaj offline katar HTML) thaj e direktno analiza e avrutne pajengiri so phandena o CORS (kamlas intermedijarno servero — pale o principi „bi serveri“).

## 2.2.0: statikane CLS/LCP nagovestura ando analizatori on-page (2026-10-27)

- E karta „Performance heuristics“ e on-page analizatorosqi akana vi raportil, samo katar o ladžo HTML: `<img>` elementura **bi `width`/`height`** (vaj `aspect-ratio`/`width`+`height` ando `style`) sar riziko vaš layout-shift (CLS); **o phralo `<img>` le `loading="lazy"`** (te si o majbaro dikhlo element, o lazy loading ačhavel o LCP — o phralo foto ando markup na si ni sa o LCP element); thaj, sar informacia, e nane le `fetchpriority="high"` vaj `<link rel="preload" as="image">`. E fotografie andar `<noscript>` si ignorime. Tekstura ando 8 čhibe (fr/it/es/pt/hu/de: mašinsko paruvipe).
- Kala si **statikane markup heuristike; ni merel khanči**. Vaš o čačo LCP/INP/CLS ačhol nevoja PageSpeed Insights / Search Console / Lighthouse. O instrumenti Core Web Vitals so si (sikavipe thaj pragura) na rolil.
- JSON-LD / strukturime datumura: o instrumenti Schema / JSON-LD (12 tipura, kerdipe thaj validacia) sas già; ando kava raundo na dodine khanči nevo.
- **Ačhol na realizime:** o merdipe e Core Web Vitals; e analiza e avrutne pajengiri so phandena o CORS.
- Testura: `tests/perf-static.test.mjs` (15 kontrole), `tests/audit.test.mjs` (46 kontrole) predal.

## Istorija / changelog

### 2.2.0 — 2026-10-27 (anglal: 2.1.0)

Statikane CLS/LCP nagovestura (fotografie bi dimensie, lazy phralo foto, LCP nagovestura) ando on-page analizatori; ni merel khanči.

### 2.1.0 — 2026-10-27 (anglal: 2.0.0)

Nevo instrumenti „Core Web Vitals“ (objasnivno, ni merel khanči); CORS-nota ko Home; 21 instrumentura.

### 2.0.0 — 2026-10-26
- Plano e butjako ordinime pale o ticipe thaj paramisaripe maškar duj verzie jekh pajakiri (lokalno garado bazno vaj JSON snapshot).

### 1.3.9 — 2026-10-23

- E polja e formularengere akana si le programatikane phandle labelenca (`for`/`aria-labelledby`) vasave te pačas samo ko `placeholder`.

### 1.3.8 — 2026-10-23

- Touch-ciljura bar 44 px pe touch aparatura (`pointer:coarse`); desktop-i na rolil.

### 1.3.7 — 2026-10-23

- E nativne `confirm()` dijalogura si zamenime le pristupačno, paruvdo `FFF.dialog` (kit 1.2.0); o ačhipe na rolil.

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: touch-ciljura thaj minimalno bariba e tekstosqo.

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, zaštita katar clickjacking

### 1.3.3 — 2026-10-22
- Pristupačnost: e paji akana sikavel tamam jekh sikavnipe e erdi nivelosqo pe sako pogled (e instrumentongere sikavnipa si elementura e dujto nivelosqe so phenen pe sar erdo, vaj o dikhipe na rolil).
- Mobilno: sa o tikno tekst si bariardo bar 12 px; o demo ko Home na prelivinel po ekrani le 360 px.

### 1.3.2 — 2026-10-22
- O garado misal-placeholderi e llms.txt tabosqo („Running shoes and gear, tested by trail runners.“) si akana paruvdo ando sa e čhibe e interfejsosqe.

### 1.3.1 — 2026-10-22
- Koriguipe e paruvipengere: o sikavnipe e pajako thaj e meta-tagura džan pale e čhib e interfejsosqi; labelura, placeholderura thaj demo-tekstura e strukturime datumengere (schema) formularengere si akana paruvde ando sa e 8 čhibe.

- 1.2.0 — 2026-10-18: Ando „On-page“, linki ko ScryVeil le domenosa katar o URL-polje (samo linki, bi mrežakere rodipnaskero; garado vaš IP/localhost).
- 1.1.0 — 2026-10-14: Backup thaj markiripe e datumengoro (fff-kit).

- 1.0.0 — 2026-10-12: e versia thaj e data e palutne nevipaskiri sikavni ando aplikacia
- **11 oktobro 2026** (7-to raundo) — o on-page analizatori vi pindžarel e purani forma `<meta http-equiv="Content-Type" content="...; charset=...">` (anglal falošes raportil „Charset not set“); e sasti nane charset-osqi ačhol upozorenje (WARN), kontrolime duje testimaske pajenca; 0 grešce, axe 0 violacie pe 1280×800 thaj 360×740.
- **11 oktobro 2026** — CSP le hash vaš e skripta (bi `'unsafe-inline'` ando `script-src`) thaj `form-action 'none'`; buton vaš e kontrola e JSON-LD blokosqi e on-page analizatorosqi ando Schema validatori; e tastatura Ctrl/Cmd+Enter; duj nevažne ekrana-fotografie scoldine (`s_1280.png`, `s_360.png`); testime le aktivno CSP (0 grešce, axe-core 0 violacie pe 1280×800 thaj 360×740).
- **11 oktobro 2026** — Opisi e Schema / JSON-LD-osqo (EN thaj RO): eksplicitno sikavel ko tabi „Validate“ (arakhipe); e nota vaš e AI-botura phenel e pale kontrola katar 11.10.2026; kontrolime le Playwright thaj axe-core (0 violacie pe 1280×800 thaj 360×740, bi horizontalno prelivipe). E aplikacia nane la nikana nomero e versiakoro.
