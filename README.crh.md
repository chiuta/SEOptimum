# SEOptimum

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañalanuv:** 2026-11-22

**Vaziyet:** muvazzam · **Oflayn:** tam; "Try fetch" içün internet ve maqsat saytnıñ CORS razılığı kerek

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Bir HTML dosyasında SEO atölyesi: brauzerde işleyigen yigirmi bir alet.

**Canlı ilova:** https://chiuta.github.io/SEOptimum/

![Ekran körüntüsi](screenshot.en.png)

## Bu nedir

SEOptimum ("oflayn SEO iş tezgâhı") sayfa içi teftiş, tertipli veriler, tehnik dosyalar, munderice, sayfa tışı ve yerli SEO içün aletlerni birleştirir. Tahlil brauzer sekmesinde, siz yapıştırğan metin yaki HTML üzerinde yapıla; ilovada hesaplar ve analitika yoq. Interfeys inglizce ve romence mevcut ("EN" / "RO" düğmeleri).

## İmkânlar

Menyuda 21 alet bar, olar mında grupkâ ayırılğan:

- **Munderice ve sayfa içi:** sayfa içi tahlilçi (başlıq, serlevhalar, resimler, bağlantılar, meta, tertipli veriler, maqsat açar söz), SERP ve içtimaiy ögünden körüv (Google masaüstü/mobil, Facebook/LinkedIn, X/Twitter), meta etiket yaratıcı, Schema / JSON-LD (qurmaq ve tasdiqlamaq, zengin netice ögünden körüvi), açar söz araştırması (zıchlıq ve n-gramlar, kümelenüv, niyet ve uzun quyruq, kannibalizatsiya), oqulışlıq (altı formula, ög-çıqqan parça teşkerüvi), tekrarlanğan munderice teşkerüvçisi, rekabetçilerni mıqayese.
- **Tehnik:** tehnik dosyalar (robots.txt, sitemap.xml, yöneltmeler, hreflang, llms.txt ve ilovada yaratılğan diger dosyalar), jurnal tahlilçisi, ic qurulış ve basıp keçiv derinligi, sayt teftişi, slug optimizatorı, Core Web Vitals teşkerüvi (kirsetken qıymetlerniñizni baalay; hiç bir şey ölçmey).
- **Sayfa tışı ve yerli:** anchor text tahlilçisi, NAP uyğunlıq teşkerüvçisi.
- **Yardımcı aletler:** UTM qurıcısı, WCAG 2.2 kontrast teşkerüvçisi, GTIN / ştrih-kod tasdiqlayıcısı (UPC-A, EAN-8, EAN-13, GTIN-14).
- **Malümat:** SEO çek-listi (Markdown ihracı) ve malümat varağı.
- **Tez tertipli veriler teşkerüvi:** sayfa içi tahlilçide tapılğan er bir JSON-LD blokında "Check required fields in the Schema tool →" düğmesi bar; o onı Validate sekmesine yiberip tasdiqlavnı çalıştıra.
- **Klaviatura qısqartması:** metin quçağında `Ctrl/Cmd+Enter` eñ yaqın baş düğmeni (Analyze, Generate, Check ve ilh.) basa.
- **Areket planı (2.0):** sayfa içi tahlilniñ aşağısında tüzetmeler tahminiy tesir, soñra külfet boyunca tizile (parmaq-qaide tahminleri, sıralama kafaletleri degil). Bazaviy hal saqlañız, sayfanı deñiştiriñiz, yañıdan tahlil etiñiz: ne tüzetilgenini, ne yañı olğanını ve ölçülerniñ nasıl deñişkenini körüñiz. Snapshotlar `.json` olaraq indirilebile/yüklene.
- Sayfa içi esap ihracı (`on-page-report.md`) ve basma.

## Qullanıcı rehberi

1. Sayfanı açıñız ve "EN" / "RO" ile tilni saylañız; tema başlıqtan deñiştirile.
2. Solday menyudan bir alet saylañız (meselâ `<on-page/>`).
3. Sayfa içi tahlilçide sayfanıñ HTML menbasını (brauzerde: Ctrl/Cmd+U, kopiyalañız) "Page HTML source" alanına yapıştırıñız, istegen olsañız "Focus keyword" toldurıñız ve "Analyze" basıñız.
4. İstegen olsañız, "Page URL" toldurıp, doğrudan indirmege tırışmaq içün "Try fetch" basıñız; çoq saytlar soraunı kesip qoya (CORS), bu halda qolnen yapıştırmaq qullanıla.
5. `.md` esabını indirmek içün "Export report" yaki "Print report" qullanıñız.
6. Yaratıcılarda (meta, schema, UTM ve ilh.) alanlarnı toldurıñız ve "Copy" basıñız.
7. UTM qurıcısında "Save to list" saqlanğan bağlantılarnı bu brauzerde saqlay.
8. "SEO audit checklist" içinde maddelerni işaretleñiz; vaziyet yerinde saqlana, ihraç `seo-checklist.md` yarata.

## Mahfiylik ve şebeke

- **Yerli saqlav:** `localStorage`, `seoFF.` ögeki ile açarlar (til, tema, saqlanğan UTM listi, çek-list vaziyeti).
- **Şebeke:** ilova soraunı yalıñız qullanıcınıñ açıq areketlerinde yapa: "Try fetch" düğmesi (kirsetken URL-ge, qaysı olsa da saytqa `fetch`) ve URL ile berilgen `og:image` resiminiñ ögünden körüvi (brauzer resimni o URL-den yükley). Sayfanıñ CSP bu bağlantılarğa izin bere (`connect-src *`, `img-src https: http:`). Aksi halda tahlil yerinde keçe; CDN, tış şriftler yaki analitika yoq.
- Kodda `example.com`, `schema.org` ve ilh. domenler yüklengen resurs olaraq degil, misal yaki leksika añlatıcıları olaraq körüne.

- **CSP:** skriptlerge yalıñız `sha256` hash ile izin berile (skriptler içün `'unsafe-inline'` yoq); esap basma penceresi artıq inline skript qullanmay (basma baş sekmeden başlatıla). Inline stiller izinli qala.

## Yerli / oflayn çalıştırıv

`index.html` indirip brauzerde açıñız; internetsiz çalışa. Yalıñız "Try fetch" ve uzaq resimlerniñ ögünden körüvi bağlantı talap ete.

## Lisenziya

İlovanıñ kodı ve qurulışı içün MIT — `LICENSE` dosyasına baqıñız. Dosyağa kirgen üçünci taraf kitaphanelerı öz lisenziyalarını saqlay.

## Teftiş

Teftiş: 2026-10-10 — Playwright ve axe-core (WCAG 2.1 AA) ile tekşerildi; renk kontrastı ve dar ekranlarda gorizontal taşuv tüzetildi. `frame-ancestors` direktivası CSP meta-dan çıqarıldı (brauzerler onı `<meta>` içinde körmeyler; o yalıñız HTTP serlevhası olaraq çalışa, GitHub Pages ise ona izin bermey). `connect-src *` ve `img-src https: http:` qasten keniş qaldı, çünki "Try fetch" ve `og:image` ögünden körüvi qullanıcı kirsetken er hangi URL-ni yükley; olarnı fonksiyanı bozmadan sıñırlamaq mümkün degil.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## Hulâsa

SEOptimum — 21 aletli bir dosyalı SEO iş tezgâhı (sayfa içi tahlilçi, SERP/içtimaiy ögünden körüv, meta ve JSON-LD yaratıcıları, açar söz araştırması, oqulışlıq, robots/sitemap/hreflang/llms.txt, jurnal tahlilçisi, sayt teftişi, UTM qurıcısı, WCAG kontrast, GTIN tasdiqlayıcısı, çek-list). İngilizce/romence interfeys. Tahlil yerinde keçe; şebeke yalıñız ihtiyariy "Try fetch" düğmesi ve uzaq og:image ögünden körüvleri içün qullanıla. Tercihler localStorage-de saqlana (`seoFF.` açarları).

## 11.10.2026 tarihında tekşerilgen menbalar

- Malümat varağındaki AI botları listi (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended ve ilh.) 2026 yılından açıq rehberlerge (meselâ searchenginejournal.com/ai-crawler-user-agents-list, anagram.ai/blog/ai-crawler-user-agent-list-2026-14-bots-and-robotstxt-tokens-to-know) qarşı yañıdan tekşerildi; adlar uyğun kele, amma botlarnıñ areketi deñişe — liste ilovada çabuq eskirgen olaraq işaretli qala.

## 2.1.0 yañılıqları, sıñırlar ve tatbiq etilmegenler (2026-10-27)

- **CORS sıñırı, ilovada açıq körsetilgen:** Ev ekranında endi bir qayd bar: ilova diger saytlarnı özü taramay ve indirmey; "Try fetch" yalıñız diger sayt cross-origin (CORS) soraularına izin bergende çalışa — çoğı bermey — ve adetiy yol HTML menbasını yapıştırmaqtır. Qayd romence ve inglizce mevcut (diger tillerde inglizce körsetile).
- **Yañı alet: Core Web Vitals (21-nci).** LCP, INP ve CLS qıymetlerini başqa yerde ölçülgen olaraq kirsetesiñiz (PageSpeed Insights, Search Console, Lighthouse/DevTools); alet olarnı neşir etilgen eşiklerge köre "yahşı / yahşılanuv kerek / fena" olaraq baalay (LCP ≤ 2,5 s ve > 4 s; INP ≤ 200 ms ve > 500 ms; CLS ≤ 0,1 ve > 0,25, 2026-10-27 tarihında açıq menbalarğa qarşı tekşerildi; Google olarnı deñiştirebilir) ve er biriniñ neni ölçgenini, adetiy sebeplerni ve tipik tüzetmelerni añlata. O **hiç bir şey ölçmey** ve bu qıymetlerni yapıştırılğan HTML-den esaplay almay. Yañı metinler yalıñız romence ve inglizce.
- **Tertipli veriler teşkerüvi:** evelden bar edi (Schema / JSON-LD aleti, Validate sekmesi, sayfa içi tahlilçiden erişilir).
- **Tatbiq etilmegen:** Core Web Vitals-nı aqiqiy ölçüv (aqiqiy ziyaretler yaki laboratoriya brauzeri kerek, HTML-den oflayn mümkün degil) ve CORS-nı blokâlağan tış sayfalarnıñ doğrudan tahlili (aralıqçı server kerek ola — "server yoq" prensipine zıt).

## 2.2.0: sayfa içi tahlilçide statik CLS/LCP işaretleri (2026-10-27)

- Sayfa içi tahlilçiniñ "Performance heuristics" kartı endi yalıñız yapıştırılğan HTML-den şunı da bildire: **`width`/`height` olmağan** `<img>` elementleri (yaki `style` içinde `aspect-ratio`/`width`+`height`) — yerleşim kaymasınıñ (CLS) tehlükesi olaraq; **`loading="lazy"` qullanğan ilk `<img>`** (eger eñ büyük körünüvçi element olsa, tembel yüklev LCP-ni keçiktire — markupdaki ilk resim mecburen LCP elementi degil); ve malümat olaraq, `fetchpriority="high"` yaki `<link rel="preload" as="image">` yoqluğı. `<noscript>` içindeki resimler ögünden keçile. 8 tilde metinler (fr/it/es/pt/hu/de: maşina tercümesi).
- Bular **statik markup evristikaları; hiç bir şey ölçülmey**. Aqiqiy LCP/INP/CLS içün yine PageSpeed Insights / Search Console / Lighthouse kerek. Bar olğan Core Web Vitals aleti (añlatmalar ve eşikler) deñişmey.
- JSON-LD / tertipli veriler: Schema / JSON-LD aleti (12 tür, qurmaq ve tasdiqlamaq) evelden bar edi; bu devirde yañı bir şey qoşulmadı.
- **Aman tatbiq etilmegen:** Core Web Vitals ölçüvi; CORS-nı blokâlağan tış sayfalarnıñ tahlili.
- Testler: `tests/perf-static.test.mjs` (15 teşkerüv), `tests/audit.test.mjs` (46 teşkerüv) keçe.

## Tarih / Deñişiklikler jurnalı

### 2.2.0 — 2026-10-27 (evelki: 2.1.0)

Sayfa içi tahlilçide statik CLS/LCP işaretleri (ölçüsiz resimler, tembel ilk resim, LCP işareti); hiç bir şey ölçülmey.

### 2.1.0 — 2026-10-27 (evelki: 2.0.0)

Yañı "Core Web Vitals" aleti (añlatıcı, hiç bir şey ölçmey); Ev ekranında CORS qaydı; 21 alet.

### 2.0.0 — 2026-10-26
- Tesir boyunca tertiplengen areket planı ve sayfanıñ eki versiyası arasında mıqayese (yerinde saqlanğan bazaviy hal yaki JSON snapshot).

### 1.3.9 — 2026-10-23

- Forma alanları endi yalıñız `placeholder`ge tayanmay, programma yolunen bağlanğan etiketlerge (`for`/`aria-labelledby`) saip.

### 1.3.8 — 2026-10-23

- Sensorlı cihazlarda (`pointer:coarse`) eñ az 44 px tuqunuv maqsatları; masaüstü deñişmey.

### 1.3.7 — 2026-10-23

- Yerli `confirm()` dialogları añlaşılır, tercime etilgen `FFF.dialog` ile deñiştirildi (kit 1.2.0); areket deñişmey.

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: tuqunuv maqsatları ve eñ az metin ölçüsi.

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteratsiya, clickjacking-ge qarşı qorçalav

### 1.3.3 — 2026-10-22
- Añlaşılırlıq: sayfa endi er körünüşte tam bir birinci daraca serlevha çıqara (alet başlıqları ikinci daraca elementlerdir, birinci daraca olaraq añdırıla, şöyle körünüş deñişmey).
- Mobil: bütün kiçik metin eñ az 12 px-ke köterildi; ev demosı artıq 360 px ekranğa sığa.

### 1.3.2 — 2026-10-22
- llms.txt sekmesiniñ gizli misal yer tutıcısı (“Running shoes and gear, tested by trail runners.”) endi bütün interfeys tillerinde tercime etilgen.

### 1.3.1 — 2026-10-22
- Tercime tüzetmeleri: sayfa başlığı ve meta etiketler interfeys tilini ögete; tertipli veriler (schema) forması etiketleri, yer tutıcıları ve demo metinleri endi 8 tilniñ episinde tercime etilgen.

- 1.2.0 — 2026-10-18: "On-page" içinde URL alanındaki domen ile ScryVeil'ge bağlantı (yalıñız bağlantı, şebeke soraunı yoq; IP/localhost içün gizli).
- 1.1.0 — 2026-10-14: Yedek nusha ve malümatnı etiketlev (fff-kit).

- 1.0.0 — 2026-10-12: versiya ve soñki yañalanuv tarihı ilovada körsetile
- **11 ekim 2026** (7-nci devir) — sayfa içi tahlilçi endi eski `<meta http-equiv="Content-Type" content="...; charset=...">` şeklini de tanıy (evelden yañlışlıqnen "Charset not set" bildire edi); charset-niñ tamamen yoqluğı ihtar (WARN) olaraq qala, eki sına sayfası ile tekşerildi; 0 hata, axe 1280×800 ve 360×740 de 0 bozuv.
- **11 ekim 2026** — skript içün hashlı CSP (`script-src` içinde `'unsafe-inline'` yoq) ve `form-action 'none'`; sayfa içi tahlilçiniñ JSON-LD bloklarını Schema tasdiqlayıcısında teşkerüv içün düğme; Ctrl/Cmd+Enter qısqartması; eki qasaveti ekran resmi çıqarıldı (`s_1280.png`, `s_360.png`); aktiv CSP ile sınaldı (0 hata, axe-core 1280×800 ve 360×740 de 0 bozuv).
- **11 ekim 2026** — Schema / JSON-LD tarifi (EN ve RO): "Validate" sekmesine açıq işaret ete (tapılıvcanlığı); AI botları haqqındaki qayd 11.10.2026 tekşerüvini añdıra; Playwright ve axe-core ile tekşerildi (1280×800 ve 360×740 de 0 bozuv, gorizontal taşuv yoq). İlovada versiya nomeri yoq edi.
