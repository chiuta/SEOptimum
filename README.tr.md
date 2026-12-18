# SEOptimum

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam; "Try fetch" internet ve hedef sitenin CORS iznini gerektirir

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tek bir HTML dosyasında SEO atölyesi: tarayıcıda çalışan yirmi bir araç.

**Canlı uygulama:** https://chiuta.github.io/SEOptimum/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

SEOptimum ("çevrimdışı SEO çalışma tezgâhı"), sayfa içi denetim, yapılandırılmış veriler, teknik dosyalar, içerik, sayfa dışı ve yerel SEO için araçları bir araya getirir. Analiz, yapıştırdığınız metin veya HTML üzerinde tarayıcı sekmesinde yapılır; uygulamada hesap ve analitik yoktur. Arayüz İngilizce ve Romence olarak sunulur ("EN" / "RO" düğmeleri).

## Özellikler

Menüde 21 araç bulunur ve şu şekilde gruplandırılmıştır:

- **İçerik ve on-page:** on-page çözümleyici (title, başlıklar, görseller, bağlantılar, meta, yapılandırılmış veriler, hedef anahtar kelime), SERP ve sosyal medya önizlemesi (Google masaüstü/mobil, Facebook/LinkedIn, X/Twitter), meta etiketi oluşturucu, Schema / JSON-LD (oluşturma ve doğrulama, zengin sonuç önizlemesi), anahtar kelime araştırması (yoğunluk ve n-gramlar, kümeleme, niyet ve long-tail, kanibalizasyon), okunabilirlik (altı formül, öne çıkan snippet denetimi), yinelenen içerik denetleyicisi, rakip karşılaştırması.
- **Teknik:** teknik dosyalar (robots.txt, sitemap.xml, yönlendirmeler, hreflang, llms.txt ve uygulamada üretilen diğer dosyalar), log çözümleyici, iç yapı ve tıklama derinliği, site denetimi, slug iyileştirici, Core Web Vitals denetimi (yazdığınız değerleri derecelendirir; hiçbir şey ölçmez).
- **Sayfa dışı ve yerel:** anchor metin çözümleyici, NAP tutarlılık denetleyicisi.
- **Yardımcı araçlar:** UTM oluşturucu, WCAG 2.2 kontrast denetleyicisi, GTIN / barkod doğrulayıcı (UPC-A, EAN-8, EAN-13, GTIN-14).
- **Başvuru:** SEO kontrol listesi (Markdown dışa aktarımı) ve başvuru sayfası.
- **Hızlı yapılandırılmış veri denetimi:** on-page çözümleyicide bulunan her JSON-LD bloğunun "Check required fields in the Schema tool →" düğmesi vardır; bu düğme bloğu Validate sekmesine gönderir ve doğrulamayı çalıştırır.
- **Klavye kısayolu:** Bir metin alanında `Ctrl/Cmd+Enter`, en yakın ana düğmeye (Analyze, Generate, Check vb.) basar.
- **Eylem planı (2.0):** on-page analizinin altında düzeltmeler tahmini etkiye, ardından çabaya göre listelenir (pratik kurallara dayalı tahminler, sıralama garantisi değildir). Bir temel durum kaydedin, sayfayı değiştirin, yeniden analiz edin: neyin düzeltildiğini, neyin yeni olduğunu ve ölçümlerin nasıl değiştiğini görün. Anlık görüntüler `.json` olarak indirilebilir/yüklenebilir.
- On-page raporunun dışa aktarımı (`on-page-report.md`) ve yazdırma.

## Kullanım kılavuzu

1. Sayfayı açın ve "EN" / "RO" ile dili seçin; tema başlıktan değiştirilebilir.
2. Soldaki menüden bir araç seçin (örneğin `<on-page/>`).
3. On-page çözümleyicide sayfanın HTML kaynağını (tarayıcıda: Ctrl/Cmd+U, kopyala) "Page HTML source" alanına yapıştırın, isterseniz "Focus keyword" alanını doldurun ve "Analyze" düğmesine basın.
4. İsterseniz "Page URL" alanını doldurup doğrudan indirmeyi denemek için "Try fetch" düğmesine basın; çoğu site isteği engeller (CORS), bu durumda elle yapıştırma kullanılır.
5. `.md` raporunu indirmek için "Export report" veya "Print report" düğmesini kullanın.
6. Oluşturucularda (meta, schema, UTM vb.) alanları doldurun ve "Copy" düğmesine basın.
7. UTM oluşturucuda "Save to list", kaydedilen bağlantıları bu tarayıcıda saklar.
8. "SEO audit checklist" içinde maddeleri işaretleyin; durum yerel olarak saklanır ve dışa aktarma `seo-checklist.md` dosyasını üretir.

## Gizlilik ve ağ

- **Yerel depolama:** `localStorage`, `seoFF.` önekli anahtarlar (dil, tema, kaydedilmiş UTM listesi, kontrol listesi durumu).
- **Ağ:** uygulama yalnızca kullanıcının açık eylemleri üzerine istek yapar: "Try fetch" düğmesi (girdiğiniz URL'ye, herhangi bir siteye `fetch`) ve URL ile verilen bir `og:image` görselinin önizlemesi (tarayıcı görseli o URL'den yükler). Sayfanın CSP'si bu bağlantılara izin verir (`connect-src *`, `img-src https: http:`). Bunun dışında analiz yerel olarak gerçekleşir; CDN, harici yazı tipi veya analitik yoktur.
- Koddaki `example.com`, `schema.org` vb. alan adları örnek veya sözlük tanımlayıcısı olarak geçer, yüklenen kaynak değildir.

- **CSP:** betiklere yalnızca `sha256` karması ile izin verilir (betikler için `'unsafe-inline'` yoktur); rapor yazdırma penceresi artık satır içi betik kullanmaz (yazdırma ana sekmeden başlatılır). Satır içi stillere izin verilmeye devam eder.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirip bir tarayıcıda açın; internetsiz çalışır. Yalnızca "Try fetch" ve uzak görsellerin önizlemesi bağlantı gerektirir.

## Lisans

Uygulamanın kodu ve yapısı için MIT — `LICENSE` dosyasına bakın. Dosyaya dahil edilen üçüncü taraf kütüphaneler kendi lisanslarını korur.

## Denetim

Denetim: 2026-10-10 — Playwright ve axe-core ile doğrulandı (WCAG 2.1 AA); renk kontrastı ve dar ekranlardaki yatay taşma düzeltildi. `frame-ancestors` yönergesi CSP meta etiketinden kaldırıldı (tarayıcılar `<meta>` içinde bunu yok sayar; yalnızca HTTP başlığı olarak çalışır, GitHub Pages buna izin vermez). `connect-src *` ve `img-src https: http:` bilerek geniş bırakılmıştır, çünkü "Try fetch" ve `og:image` önizlemesi kullanıcının girdiği rastgele URL'leri yükler; özellik bozulmadan kısıtlanamaz.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

SEOptimum, 21 araçlı tek dosyalık bir SEO çalışma tezgâhıdır (on-page çözümleyici, SERP/sosyal önizleme, meta ve JSON-LD oluşturucular, anahtar kelime araştırması, okunabilirlik, robots/sitemap/hreflang/llms.txt, log çözümleyici, site denetimi, UTM oluşturucu, WCAG kontrastı, GTIN doğrulayıcı, kontrol listesi). Arayüz İngilizce/Romence. Analiz yerel olarak çalışır; ağ yalnızca isteğe bağlı "Try fetch" düğmesi ve uzak og:image önizlemeleri için kullanılır. Tercihler localStorage içinde saklanır (`seoFF.` anahtarları).

## 11.10.2026 tarihinde doğrulanan kaynaklar

- Başvuru sayfasındaki yapay zekâ botları listesi (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended vb.) 2026 tarihli herkese açık kılavuzlarla (ör. searchenginejournal.com/ai-crawler-user-agents-list, anagram.ai/blog/ai-crawler-user-agent-list-2026-14-bots-and-robotstxt-tokens-to-know) yeniden denetlendi; adlar uyuşuyor, ancak botların davranışı değişiyor — liste uygulamada çabuk eskiyen olarak işaretli kalmaktadır.

## 2.1.0 yenilikleri, sınırlar ve uygulanmayanlar (2026-10-27)

- **Uygulamada açıkça belirtilen CORS sınırı:** Ana ekranda artık bir not var: uygulama başka siteleri kendi başına taramaz veya indirmez; "Try fetch" yalnızca diğer site çapraz kaynak (CORS) isteklerine izin veriyorsa çalışır — çoğu vermez — ve olağan yol HTML kaynağını yapıştırmaktır. Not Romence ve İngilizce olarak vardır (diğer diller İngilizce gösterir).
- **Yeni araç: Core Web Vitals (21.).** Başka yerde (PageSpeed Insights, Search Console, Lighthouse/DevTools) ölçülen LCP, INP ve CLS değerlerini girersiniz; araç bunları yayımlanmış eşiklere göre "good / needs improvement / poor" olarak derecelendirir (LCP ≤ 2,5 s ve > 4 s; INP ≤ 200 ms ve > 500 ms; CLS ≤ 0,1 ve > 0,25, 2026-10-27 tarihinde herkese açık kaynaklara göre denetlendi; Google bunları değiştirebilir) ve her birinin neyi ölçtüğünü, yaygın nedenleri ve tipik çözümleri açıklar. **Hiçbir şey ölçmez** ve bu değerleri yapıştırılan HTML'den hesaplayamaz. Yeni metinler yalnızca Romence ve İngilizcedir.
- **Yapılandırılmış veri denetimi:** zaten vardı (Schema / JSON-LD aracı, Validate sekmesi, on-page çözümleyiciden erişilebilir).
- **Uygulanmayanlar:** Core Web Vitals'ı gerçekten ölçmek (gerçek ziyaretler veya laboratuvar tarayıcısı gerekir, HTML'den çevrimdışı mümkün değildir) ve CORS'u engelleyen harici sayfaların doğrudan analizi (bir ara sunucu gerektirir — "sunucu yok" ilkesine aykırı).

## 2.2.0: on-page çözümleyicide statik CLS/LCP ipuçları (2026-10-27)

- On-page çözümleyicinin "Performance heuristics" kartı artık yalnızca yapıştırılan HTML'den şunları da bildirir: **`width`/`height` olmayan** (veya `style` içinde `aspect-ratio`/`width`+`height` olmayan) `<img>` öğelerini düzen kayması (CLS) riski olarak; **`loading="lazy"` kullanan ilk `<img>`** (en büyük görünür öğeyse, tembel yükleme LCP'yi geciktirir — işaretlemedeki ilk görsel mutlaka LCP öğesi değildir); ve bilgi olarak `fetchpriority="high"` veya `<link rel="preload" as="image">` bulunmamasını. `<noscript>` içindeki görseller yok sayılır. Metinler 8 dilde (fr/it/es/pt/hu/de: makine çevirisi).
- Bunlar **statik işaretleme sezgileridir; hiçbir şey ölçülmez**. Gerçek LCP/INP/CLS için hâlâ PageSpeed Insights / Search Console / Lighthouse gerekir. Mevcut Core Web Vitals aracı (açıklamalar ve eşikler) değişmedi.
- JSON-LD / yapılandırılmış veri: Schema / JSON-LD aracı (12 tür, oluşturma ve doğrulama) zaten vardı; bu turda yeni bir şey eklenmedi.
- **Hâlâ uygulanmayanlar:** Core Web Vitals'ı ölçmek; CORS'u engelleyen harici sayfaları analiz etmek.
- Testler: `tests/perf-static.test.mjs` (15 denetim), `tests/audit.test.mjs` (46 denetim) geçiyor.

## Geçmiş / Değişiklik günlüğü

### 2.2.0 — 2026-10-27 (önceki: 2.1.0)

On-page çözümleyicide statik CLS/LCP ipuçları (boyutsuz görseller, tembel yüklenen ilk görsel, LCP ipucu); hiçbir şey ölçülmez.

### 2.1.0 — 2026-10-27 (önceki: 2.0.0)

Yeni "Core Web Vitals" aracı (açıklayıcı, hiçbir şey ölçmez); Ana ekranda CORS notu; 21 araç.

### 2.0.0 — 2026-10-26
- Etkiye göre sıralı eylem planı ve bir sayfanın iki sürümü arasında karşılaştırma (yerel olarak kaydedilen temel durum veya JSON anlık görüntüsü).

### 1.3.9 — 2026-10-23

- Form alanları artık yalnızca `placeholder`a güvenmek yerine programatik olarak ilişkilendirilmiş etiketlere (`for`/`aria-labelledby`) sahiptir.

### 1.3.8 — 2026-10-23

- Dokunmatik cihazlarda en az 44 px dokunma hedefleri (`pointer:coarse`); masaüstü değişmedi.

### 1.3.7 — 2026-10-23

- Yerel `confirm()` iletişim kutuları, erişilebilir ve çevrilmiş `FFF.dialog` ile değiştirildi (kit 1.2.0); davranış değişmedi.

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu.

### 1.3.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking koruması

### 1.3.3 — 2026-10-22
- Erişilebilirlik: sayfa artık her görünümde tam olarak bir birinci düzey başlık sunar (araç başlıkları birinci düzey olarak duyurulan ikinci düzey öğelerdir, bu yüzden görünüm değişmez).
- Mobil: tüm küçük metinler en az 12 px'e çıkarıldı; ana sayfadaki demo artık 360 px ekrandan taşmıyor.

### 1.3.2 — 2026-10-22
- llms.txt sekmesinin gizli örnek yer tutucusu ("Running shoes and gear, tested by trail runners.") artık tüm arayüz dillerinde çevrilmiştir.

### 1.3.1 — 2026-10-22
- Çeviri düzeltmeleri: sayfa başlığı ve meta etiketleri arayüz diline uyar; yapılandırılmış veri (schema) formu etiketleri, yer tutucuları ve demo metinleri artık 8 dilin tümünde çevrilmiştir.

- 1.2.0 — 2026-10-18: "On-page" içinde, URL alanındaki alan adıyla ScryVeil bağlantısı (yalnızca bağlantı, ağ isteği yok; IP/localhost için gizli).
- 1.1.0 — 2026-10-14: Yedekleme ve veri etiketleme (fff-kit).

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- **11 Ekim 2026** (7. tur) — on-page çözümleyici ayrıca eski `<meta http-equiv="Content-Type" content="...; charset=...">` biçimini de tanır (önceden yanlışlıkla "Charset not set" bildiriyordu); charset'in tamamen olmaması uyarı (WARN) olarak kalır, iki test sayfasıyla doğrulandı; 0 hata, 1280×800 ve 360×740'ta axe 0 ihlal.
- **11 Ekim 2026** — betik için karmalı CSP (`script-src` içinde `'unsafe-inline'` yok) ve `form-action 'none'`; on-page çözümleyicinin JSON-LD bloklarını Schema doğrulayıcıda denetleme düğmesi; Ctrl/Cmd+Enter kısayolu; iki gereksiz ekran görüntüsü kaldırıldı (`s_1280.png`, `s_360.png`); etkin CSP ile test edildi (0 hata, 1280×800 ve 360×740'ta axe-core 0 ihlal).
- **11 Ekim 2026** — Schema / JSON-LD açıklaması (EN ve RO): "Validate" sekmesini açıkça gösterir (keşfedilebilirlik); yapay zekâ botları notu 11.10.2026 tarihli yeniden denetimi belirtir; Playwright ve axe-core ile doğrulandı (1280×800 ve 360×740'ta 0 ihlal, yatay taşma yok). Uygulamanın sürüm numarası yoktur.
