# SEOptimum

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno; „Try fetch” treba internet i CORS suglasnost ciljne stranice

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

SEO radionica u jednoj HTML datoteci: dvadeset i jedan alat koji radi u pregledniku.

**Aplikacija uživo:** https://chiuta.github.io/SEOptimum/

![Snimka zaslona](screenshot.en.png)

## Što je to

SEOptimum („SEO radni stol izvan mreže”) objedinjuje alate za reviziju na stranici, strukturirane podatke, tehničke datoteke, sadržaj, off-page i lokalni SEO. Analiza se obavlja u kartici preglednika, nad tekstom ili HTML-om koje zalijepite; aplikacija nema korisničkih računa ni analitike. Sučelje je dostupno na engleskom i rumunjskom (gumbi „EN” / „RO”).

## Značajke

Izbornik sadrži 21 alat, grupiran ovako:

- **Sadržaj i on-page:** on-page analizator (title, naslovi, slike, poveznice, meta, strukturirani podaci, ciljna ključna riječ), pregled SERP-a i društvenih mreža (Google desktop/mobilni, Facebook/LinkedIn, X/Twitter), generator meta oznaka, Schema / JSON-LD (izrada i validacija, pregled obogaćenih rezultata), istraživanje ključnih riječi (gustoća i n-grami, grupiranje, namjera i long-tail, kanibalizacija), čitljivost (šest formula, provjera istaknutog isječka), provjera dupliciranog sadržaja, usporedba s konkurencijom.
- **Tehničko:** tehničke datoteke (robots.txt, sitemap.xml, preusmjeravanja, hreflang, llms.txt i druge datoteke generirane u aplikaciji), analizator zapisnika, unutarnja struktura i dubina klikova, revizija stranice, optimizator slugova, provjera Core Web Vitals (ocjenjuje vrijednosti koje upišete; ništa ne mjeri).
- **Off-page i lokalno:** analizator anchor tekstova, provjera dosljednosti NAP-a.
- **Pomoćni alati:** UTM builder, provjera kontrasta WCAG 2.2, validator GTIN / crtičnih kodova (UPC-A, EAN-8, EAN-13, GTIN-14).
- **Referenca:** SEO kontrolni popis (izvoz u Markdown) i referentni list.
- **Brza provjera strukturiranih podataka:** u on-page analizatoru svaki pronađeni JSON-LD blok ima gumb „Check required fields in the Schema tool →”, koji ga šalje na karticu Validate i pokreće validaciju.
- **Tipkovnički prečac:** `Ctrl/Cmd+Enter` u tekstnom polju pritišće najbliži glavni gumb (Analyze, Generate, Check itd.).
- **Akcijski plan (2.0):** ispod on-page analize ispravci su navedeni prema procijenjenom učinku, zatim prema trudu (okvirne procjene, ne jamstva rangiranja). Spremite početno stanje, promijenite stranicu, analizirajte ponovno: vidite što je ispravljeno, što je novo i kako su se promijenile metrike. Snimke se mogu preuzimati/učitavati kao `.json`.
- Izvoz on-page izvješća (`on-page-report.md`) i ispis.

## Korisnički vodič

1. Otvorite stranicu i odaberite jezik gumbima „EN” / „RO”; tema se može promijeniti iz zaglavlja.
2. U lijevom izborniku odaberite alat (na primjer `<on-page/>`).
3. U on-page analizatoru zalijepite HTML izvorni kod stranice (u pregledniku: Ctrl/Cmd+U, kopirati) u „Page HTML source”, po želji ispunite „Focus keyword” i pritisnite „Analyze”.
4. Po želji ispunite „Page URL” i pritisnite „Try fetch” za pokušaj izravnog preuzimanja; većina stranica blokira zahtjev (CORS), i tada se koristi ručno lijepljenje.
5. Koristite „Export report” za preuzimanje izvješća `.md` ili „Print report”.
6. U generatorima (meta, schema, UTM itd.) ispunite polja i pritisnite „Copy”.
7. U UTM builderu „Save to list” sprema spremljene poveznice u ovom pregledniku.
8. U „SEO audit checklist” označavajte stavke; stanje se čuva lokalno, a izvoz stvara `seo-checklist.md`.

## Privatnost i mreža

- **Lokalna pohrana:** `localStorage`, ključevi s prefiksom `seoFF.` (jezik, tema, spremljeni UTM popis, stanje kontrolnog popisa).
- **Mreža:** aplikacija šalje zahtjeve samo na izričite radnje korisnika: gumb „Try fetch” (`fetch` na URL koji upišete, na bilo koju stranicu) i pregled slike `og:image` zadane putem URL-a (preglednik učitava sliku s tog URL-a). CSP stranice dopušta te veze (`connect-src *`, `img-src https: http:`). Inače se analiza odvija lokalno; nema CDN-a, vanjskih fontova ni analitike.
- Domene `example.com`, `schema.org` itd. u kodu pojavljuju se kao primjeri ili identifikatori rječnika, a ne kao učitani resursi.

- **CSP:** skripte su dopuštene samo putem `sha256` hasha (bez `'unsafe-inline'` za skripte); prozor za ispis izvješća više ne koristi ugrađenu skriptu (ispis se pokreće iz glavne kartice). Ugrađeni stilovi ostaju dopušteni.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta. Vezu trebaju samo „Try fetch” i pregled udaljenih slika.

## Licenca

MIT za kod i strukturu aplikacije — vidi datoteku `LICENSE`. Sve knjižnice trećih strana uključene u datoteku zadržavaju vlastite licence.

## Revizija

Revizija: 2026-10-10 — provjereno pomoću Playwrighta i axe-corea (WCAG 2.1 AA); ispravljeni su kontrast boja i horizontalno preljevanje na uskim zaslonima. Direktiva `frame-ancestors` uklonjena je iz CSP metaoznake (preglednici je u `<meta>` zanemaruju; radi samo kao HTTP zaglavlje, što GitHub Pages ne dopušta). `connect-src *` i `img-src https: http:` namjerno ostaju široki jer „Try fetch” i pregled `og:image` učitavaju proizvoljne URL-ove koje unosi korisnik; ne mogu se ograničiti bez narušavanja funkcije.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

SEOptimum je SEO radni stol u jednoj datoteci s 21 alatom (on-page analizator, pregled SERP-a/društvenih mreža, generatori meta i JSON-LD, istraživanje ključnih riječi, čitljivost, robots/sitemap/hreflang/llms.txt, analizator zapisnika, revizija stranice, UTM builder, WCAG kontrast, GTIN validator, kontrolni popis). Sučelje na engleskom/rumunjskom. Analiza se odvija lokalno; mreža se koristi samo za neobavezni gumb „Try fetch” i preglede udaljenih og:image slika. Postavke se pohranjuju u localStorage (ključevi `seoFF.`).

## Izvori provjereni 11.10.2026.

- Popis AI botova u referentnom listu (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended itd.) ponovno je provjeren prema javnim vodičima iz 2026. (npr. searchenginejournal.com/ai-crawler-user-agents-list, anagram.ai/blog/ai-crawler-user-agent-list-2026-14-bots-and-robotstxt-tokens-to-know); nazivi se podudaraju, ali ponašanje botova se mijenja — popis u aplikaciji ostaje označen kao kvarljiv.

## Novosti u 2.1.0, ograničenja i što nije implementirano (2026-10-27)

- **CORS ograničenje, izričito navedeno u aplikaciji:** početni zaslon sada ima napomenu: aplikacija sama ne pretražuje niti preuzima druge stranice; „Try fetch” radi samo ako druga stranica dopušta cross-origin (CORS) zahtjeve — većina ne dopušta — a uobičajeni put je lijepljenje HTML izvora. Napomena postoji na rumunjskom i engleskom (ostali jezici je prikazuju na engleskom).
- **Novi alat: Core Web Vitals (21.).** Upisujete LCP, INP i CLS izmjerene drugdje (PageSpeed Insights, Search Console, Lighthouse/DevTools); alat ih ocjenjuje kao „dobro / treba poboljšati / loše” prema objavljenim pragovima (LCP ≤ 2,5 s i > 4 s; INP ≤ 200 ms i > 500 ms; CLS ≤ 0,1 i > 0,25, provjereno 2026-10-27 prema javnim izvorima; Google ih može promijeniti) i objašnjava što svaki mjeri, uobičajene uzroke i tipične ispravke. **Ništa ne mjeri** i ne može izračunati te vrijednosti iz zalijepljenog HTML-a. Novi tekstovi postoje samo na rumunjskom i engleskom.
- **Provjera strukturiranih podataka:** već je postojala (alat Schema / JSON-LD, kartica Validate, dostupna iz on-page analizatora).
- **Nije implementirano:** stvarno mjerenje Core Web Vitals (potrebni su stvarni posjeti ili laboratorijski preglednik, izvan mreže iz HTML-a nije moguće) i izravna analiza vanjskih stranica koje blokiraju CORS (trebao bi posrednički poslužitelj — suprotno načelu „bez poslužitelja”).

## 2.2.0: statički savjeti za CLS/LCP u on-page analizatoru (2026-10-27)

- Kartica „Performance heuristics” on-page analizatora sada također prijavljuje, samo iz zalijepljenog HTML-a: elemente `<img>` **bez `width`/`height`** (ili `aspect-ratio`/`width`+`height` u `style`) kao rizik pomaka izgleda (CLS); **prvi `<img>` koji koristi `loading="lazy"`** (ako je to najveći vidljivi element, lijeno učitavanje odgađa LCP — prva slika u označavanju nije nužno LCP element); i, informativno, izostanak `fetchpriority="high"` ili `<link rel="preload" as="image">`. Slike unutar `<noscript>` se zanemaruju. Tekstovi na 8 jezika (fr/it/es/pt/hu/de: strojni prijevod).
- Ovo su **statičke heuristike označavanja; ništa se ne mjeri**. Za stvarne LCP/INP/CLS i dalje su potrebni PageSpeed Insights / Search Console / Lighthouse. Postojeći alat Core Web Vitals (objašnjenja i pragovi) nije promijenjen.
- JSON-LD / strukturirani podaci: alat Schema / JSON-LD (12 tipova, izrada i validacija) već je postojao; u ovom krugu nije dodano ništa novo.
- **I dalje nije implementirano:** mjerenje Core Web Vitals; analiza vanjskih stranica koje blokiraju CORS.
- Testovi: `tests/perf-static.test.mjs` (15 provjera), `tests/audit.test.mjs` (46 provjera) prolaze.

## Povijest / Dnevnik promjena

### 2.2.0 — 2026-10-27 (prethodna: 2.1.0)

Statički savjeti za CLS/LCP (slike bez dimenzija, lijena prva slika, savjet za LCP) u on-page analizatoru; ništa se ne mjeri.

### 2.1.0 — 2026-10-27 (prethodna: 2.0.0)

Novi alat „Core Web Vitals” (objašnjavajući, ništa ne mjeri); CORS napomena na početnom zaslonu; 21 alat.

### 2.0.0 — 2026-10-26
- Akcijski plan poredan po učinku i usporedba dviju verzija stranice (lokalno spremljeno početno stanje ili JSON snimka).

### 1.3.9 — 2026-10-23

- Polja obrazaca sada imaju programski povezane oznake (`for`/`aria-labelledby`) umjesto oslanjanja samo na `placeholder`.

### 1.3.8 — 2026-10-23

- Ciljevi dodira od najmanje 44 px na uređajima na dodir (`pointer:coarse`); desktop je nepromijenjen.

### 1.3.7 — 2026-10-23

- Izvorni dijalozi `confirm()` zamijenjeni su pristupačnim, prevedenim `FFF.dialog` (kit 1.2.0); ponašanje je nepromijenjeno.

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: ciljevi dodira i minimalna veličina teksta.

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracija, zaštita od clickjackinga

### 1.3.3 — 2026-10-22
- Pristupačnost: stranica sada izlaže točno jedan naslov prve razine po prikazu (naslovi alata su elementi druge razine koji se najavljuju kao prva, pa se izgled ne mijenja).
- Mobilni: sav mali tekst povećan je na najmanje 12 px; početni demo više ne preljeva zaslon širine 360 px.

### 1.3.2 — 2026-10-22
- Skriveni primjer rezerviranog teksta kartice llms.txt (“Running shoes and gear, tested by trail runners.”) sada je preveden na sve jezike sučelja.

### 1.3.1 — 2026-10-22
- Ispravci prijevoda: naslov stranice i meta oznake prate jezik sučelja; oznake, rezervirani tekstovi i demo tekstovi obrasca strukturiranih podataka (schema) sada su prevedeni na svih 8 jezika.

- 1.2.0 — 2026-10-18: U „On-page”, poveznica na ScryVeil s domenom iz polja URL (samo poveznica, bez mrežnog zahtjeva; skrivena za IP/localhost).
- 1.1.0 — 2026-10-14: Sigurnosna kopija i označavanje podataka (fff-kit).

- 1.0.0 — 2026-10-12: u aplikaciji se prikazuju verzija i datum zadnjeg ažuriranja
- **11. listopada 2026.** (7. krug) — on-page analizator prepoznaje i stari oblik `<meta http-equiv="Content-Type" content="...; charset=...">` (prije je lažno prijavljivao „Charset not set”); potpuni izostanak charseta ostaje upozorenje (WARN), provjereno na dvije probne stranice; 0 pogrešaka, axe 0 kršenja pri 1280×800 i 360×740.
- **11. listopada 2026.** — CSP s hashom za skriptu (bez `'unsafe-inline'` u `script-src`) i `form-action 'none'`; gumb za provjeru JSON-LD blokova on-page analizatora u Schema validatoru; prečac Ctrl/Cmd+Enter; uklonjene su dvije zalutale snimke zaslona (`s_1280.png`, `s_360.png`); testirano s aktivnim CSP-om (0 pogrešaka, axe-core 0 kršenja pri 1280×800 i 360×740).
- **11. listopada 2026.** — opis Schema / JSON-LD (EN i RO): izričito upućuje na karticu „Validate” (uočljivost); napomena o AI botovima spominje ponovnu provjeru od 11.10.2026.; provjereno pomoću Playwrighta i axe-corea (0 kršenja pri 1280×800 i 360×740, bez horizontalnog preljevanja). Aplikacija nije imala broj verzije.
