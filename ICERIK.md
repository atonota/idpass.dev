# İçerik nasıl düzenlenir?

Bu rehber site sahibi içindir. Rehber içeriği nasıl değiştireceğinizi anlatır.

## Kayıt nedir?

Sitedeki her sayfa bir kayıttan gelir. Her kayıt bir klasördür. Klasörler `src/content` altındadır.

Bir kayıt klasöründe dört dosya vardır:

- `record.json` dosyası kaydın ortak bilgilerini tutar. Örneğin kaydın kimliği ve ilişkileri buradadır.
- `de-DE.md` dosyası Almanca metni tutar.
- `en-GB.md` dosyası İngilizce metni tutar.
- `tr-TR.md` dosyası Türkçe metni tutar.

Dil dosyasının başında bir bilgi bloğu vardır. Blok `---` satırıyla başlar ve biter. Blokta başlık, kısa açıklama ve durum yazar.

## Klasörlerin düzeni

`src/content` altında her kayıt türünün bir klasörü vardır. Her kaydın da kendi klasörü vardır. Örneğin ürün kaydı şöyle durur:

```text
src/content/
  products/
    idp-pass/
      record.json
      de-DE.md
      en-GB.md
      tr-TR.md
```

Kayıt türlerinin klasörleri şunlardır:

- `pages` klasörü sabit sayfaları tutar. Örneğin ana sayfa ve iletişim sayfası buradadır.
- `products` klasörü ürünleri tutar.
- `services` klasörü hizmetleri tutar.
- `solutions` klasörü çözümleri tutar.
- `customer-stories` klasörü müşteri hikâyelerini tutar.
- `resources` klasörü rehberleri, raporları, etkinlikleri ve haberleri tutar.
- `jobs` klasörü iş ilanlarını tutar.

Kayıt klasörünün adı kaydın kimliğidir. Bu adı değiştirmeyin. Başka kayıtlar bu adla bağlantı kurar.

Yeni kayıt eklemek için var olan bir kayıt klasörünü kopyalayın. Sonra klasörün adını ve `record.json` dosyasındaki `id` değerini aynı yapın.

## Bir metni değiştirmek

1. İlgili kayıt klasörünü açın.
2. Dil dosyasını açın.
3. Metni değiştirin.
4. Dosyayı kaydedin.
5. `npm run build` komutunu çalıştırın.

Metinde ürün adını elle yazmayın. Ürün adı yerine `{{PRODUCT_NAME}}` yazın. Tarih yazacaksanız `{{date:2026-11-30}}` biçimini kullanın.

## Bir çeviriyi yayımlamak

Dil dosyasındaki `status` satırı çevirinin durumunu gösterir.

- Çeviri hazır değilse `status: "draft"` yazın. Bu sayfa o dilde görünmez.
- Çeviri hazırsa `status: "published"` yazın. Sayfa o dilde görünür.

Taslak sayfa menüde, alt bilgide ve site haritasında görünmez. Dil seçicide “Henüz mevcut değil” notuyla görünür.

Bugün bir kaydın iki dili taslaktır. Yönerge belgeleri rehberi yalnız Türkçe yayındadır.

## Durum adları

Her özellik bugünkü durumunu bir etiketle gösterir. Etiketler üç dilde şöyledir:

- Hazır özelliğin etiketi “Verfügbar”, “Available” ve “Hazır” olur.
- Süren işin etiketi “In der Endphase”, “Final stage” ve “Son aşamada” olur.
- Planlanan işin etiketi “Geplant”, “Planned” ve “Planlandı” olur.

Etiketler bu listede Almanca, İngilizce ve Türkçe sırasıyla yazar.

Etiketler `src/i18n` klasöründeki dil dosyalarında durur. Etiketi değiştirirseniz `src/i18n/glossary.json` dosyasını da değiştirin.

## Örnek içeriği değiştirmek

Sitedeki bazı içerikler örnektir. Örneğin müşteri hikâyeleri, fiyatlar ve ekip üyeleri örnektir. Bu kişiler ve şirketler gerçek değildir.

Örnek içeriğin yanında `demo: true` işareti vardır. Bu işaret ekranda görünmez. İşaret yalnız dosyada durur.

Örnek içeriği şu sırayla değiştirin:

1. `npm run demo:report` komutunu çalıştırın.
2. `DEMO-ICERIK-LISTESI.md` dosyasını açın.
3. Listedeki her maddede örnek metni gerçek metinle değiştirin. Liste taslak çevirileri de gösterir.
4. Metin gerçek olunca o dosyadaki `demo: true` satırını silin.
5. Listede satır kalmayana kadar işi sürdürün.

### Örnek içerik yayında görünmez

Proje sahibi 26 Aralık 2026 Cumartesi günü bir karar verdi. Sitede yalnız gerçek bilgi yayımlanır. Arama motorları ve yapay zekâ botları siteyi okur. Örnek içerik yayında kalırsa gerçek bilgi gibi öğrenilir.

Bu yüzden derlenen sitede örnek içerik yer almaz. Örnek içeriği yalnız geliştirme sunucusu gösterir. Geliştirme sunucusunu `npm run dev` komutu açar.

Örnek içeriği üç işaret ayırır:

1. `"demo_whole": true` satırı kaydın bütünüyle uydurma olduğunu söyler. Bu satır `record.json` dosyasında durur. Site bu kayıt için sayfa üretmez. Kayıt site haritasına, `llms.txt` dosyasına, menüye ve listelere de girmez. Başka sayfalardaki bağlantısı düz metne döner.
2. Bir liste öğesindeki `"demo": true` satırı yalnız o öğeyi dışarıda bırakır. Örneğin bir kişi, bir alıntı ya da bir fiyat planı böyle işaretlidir.
3. Markdown metninde `<!-- demo -->` ile `<!-- /demo -->` arasındaki bölüm dışarıda kalır. Gerçek bir sayfadaki örnek cümleyi bu işaretle gizleyin.

Kaynak kayıtları silmeyin. Kayıtlar gerçek içerik için örnek olarak kalır. Gerçek bilgiyi yazınca ilgili işareti silin. `tests/demo-publish.spec.ts` testi derlenen sitede örnek içerik arar.

### Yatırımcı hikâyesi

AtonotA, corecore ve idp pass ürünlerine yatırım yapan şirkettir. Yatırımcı ilişkileri sayfası bu yatırımı anlatır. Şirket sayfası ve yatırım haberi de AtonotA adını taşır.

Bu sayfalardaki rakamlar, tarihler ve alıntılar örnektir. Örneğin yatırım tutarı ve AtonotA ortağının sözleri örnektir. Gerçek bilgileri yazınca `demo: true` satırlarını silin. AtonotA bağlantısı `src/site.config.mjs` dosyasında `ATONOTA` alanındadır.

## Fotoğraflar

Sitedeki fotoğraflar ücretsiz stok fotoğraflardır. Fotoğrafların hepsi Unsplash sitesinden indirildi. Unsplash lisansı ticari kullanıma izin verir. Lisans ödeme istemez.

Fotoğraflarla ilgili üç yer vardır:

- Fotoğraf dosyaları `src/assets/images` klasöründedir.
- Her fotoğrafın bilgisi `src/data/photos.json` dosyasındadır.
- Fotoğrafların kaynak listesi `GORSEL-KAYNAKLARI.md` dosyasındadır.

Her fotoğraf örnek içeriktir. `DEMO-ICERIK-LISTESI.md` dosyası her fotoğrafı ayrı listeler.

### Bir fotoğrafı değiştirmek

1. Yeni fotoğrafı JPEG dosyası olarak hazırlayın.
2. Fotoğrafın uzun kenarı en çok 2400 piksel olsun. Kısa kenarı en az 600 piksel olsun.
3. Dosyaya eski dosyanın adını verin. Örneğin `head-products.jpg` adını kullanın.
4. Dosyayı `src/assets/images` klasörüne koyun. Eski dosyanın üstüne yazın.
5. `src/data/photos.json` dosyasını açın. Aynı adı taşıyan kaydı bulun.
6. Kayıttaki kaynak bilgisini değiştirin. Kaynak bilgisi şu alanlardadır: `source`, `source_url`, `author`, `author_url`, `licence`, `licence_url` ve `downloaded`.
7. Fotoğraf sizin kendi fotoğrafınızsa `source` alanına `Owner` yazın. Bu durumda `source_url` alanını boş bırakabilirsiniz.
8. `alt` alanına üç dilde kısa bir açıklama yazın. Açıklama fotoğrafta ne olduğunu söyler. Örneğin “İki kişi masada belgeleri inceliyor.” yazın.
9. `focus` alanını ayarlayın. Bu alan fotoğrafın önemli yerini gösterir. Site fotoğrafı keserken bu yeri korur. Örneğin yüz fotoğrafın üst kısmındaysa `50% 25%` yazın.
10. Fotoğrafı onaylıyorsanız `"demo": true` satırını silin.
11. `npm run images:credits` komutunu çalıştırın. Komut `GORSEL-KAYNAKLARI.md` dosyasını yeniden yazar.
12. `npm run build` komutunu çalıştırın.

Yeni bir fotoğraf eklemek de aynı yoldan yapılır. Yeni kaydın `id` değeri dosya adıyla aynı olmalıdır. Fotoğrafı bir kayda bağlamak için kaydın `record.json` dosyasına `"image": "<id>"` satırını ekleyin.

### Portreler neden yayımlanmaz?

Sitedeki portreler stok fotoğraflardır. Fotoğraftaki kişiler gerçek insanlardır. Bu kişiler sitedeki örnek adları ve alıntıları bilmez.

Bir stok portresi bir adın, bir alıntının ya da bir unvanın yanında durursa okur yanılır. Okur fotoğraftaki kişinin o sözü söylediğini sanır. Okur o kişinin ürünü önerdiğini de sanabilir.

Pexels lisansı bunu açıkça yasaklar. Unsplash da bunu yapmamayı önerir. Bu yüzden sitedeki portrelerin hepsi Unsplash sitesinden gelir. Yine de her portre yalnız örnek olarak durur.

Yayından önce her portreyi gerçek bir kişinin fotoğrafıyla değiştirin. Bu kişi, fotoğrafının sitede adıyla birlikte görünmesine izin vermiş olmalıdır. Portreler `DEMO-ICERIK-LISTESI.md` dosyasında ayrıca işaretlidir.

## Şirket bilgileri

Şirket bilgileri `src/site.config.mjs` dosyasındadır. Bilgiler `COMPANY` alanında durur.

Şu iki alanı doldurun: şirketin yasal adı ve kayıtlı adresi. Doldurulan bilgi alt bilgide görünür. Boş alan görünmez.

Vergi dairesi ve vergi numarası yalnız künye sayfasında görünür. Bu bilgiler de `COMPANY` alanında durur.

Sicil bilgisi sitede yer almaz. Şirketi kimin temsil ettiği de sitede yer almaz.

Sosyal medya hesaplarını `social_links` alanına yazın. Her satırda platformun adı ve hesabın adresi olsun. Örneğin `{ label: "GitHub", url: "…" }` yazın.

Almanca yayın için künye zorunludur. Künye üç dilde yayındadır. Sayfa şirketin gerçek adını, adresini, vergi bilgisini ve iletişim yollarını gösterir. Metin değişirse metni yeniden hukukçuya gösterin.

## Sayfa bölümleri

Sayfalarda hazır bölümler vardır. Örneğin sık sorulan sorular, adım adım akış ve karşılaştırma tablosu birer bölümdür. Bölümler kaydın `record.json` dosyasında `sections` listesinde durur.

Her bölümün dört temel alanı vardır:

- `id` bölümün adıdır. Ad sayfada tektir.
- `type` bölümün türüdür.
- `title` bölümün başlığıdır. Başlık üç dilde yazılır.
- `items` bölümün maddeleridir.

Bölüm türleri şunlardır:

- `icons` simgeli kısa maddeleri gösterir.
- `steps` numaralı adımları gösterir.
- `faq` açılıp kapanan soruları gösterir.
- `bento` farklı boyda kutulardan bir ızgara kurar.
- `compare` karşılaştırma tablosu kurar.
- `statusboard` durum panosunu gösterir.
- `certificates` sertifika kartlarını gösterir.
- `tabs` sekmeli bir alan kurar.
- `pullquote` büyük bir alıntıyı gösterir.
- `stats` rakam şeridini gösterir.
- `logos` müşteri adlarını yazı logoları olarak gösterir.
- `timeline` tarihli kilometre taşlarını gösterir.
- `cta` sayfanın sonundaki çağrı kutusunu gösterir.

Bir bölüm metnin içinde de durabilir. Bunun için Markdown dosyasına `<div data-embed="section:ID"></div>` satırını yazın. `ID` yerine bölümün `id` değerini yazın. Metinde geçmeyen bölümler sayfanın sonunda kendiliğinden görünür. Bölümde `"place": "before"` yazarsa bölüm listeden önce görünür.

Örnek bölüm içeren her bölümde `"demo": true` işareti vardır. Metni gerçek metinle değiştirince bu işareti silin.

## Liste sayfaları

Liste sayfaları geniş ekranda üç sütun gösterir. Tablette iki sütun, telefonda bir sütun görünür. Her liste sayfasının kendi görünümü vardır:

- Ürünler sayfasında ana ürün geniş bir kartta öne çıkar. Altında modüller ve bir karşılaştırma tablosu durur.
- Çözümler sayfası lacivert kutular gösterir. Her kutuda bir sonuç rakamı vardır. Rakam kaydın `outcome` alanındadır.
- Müşteri hikâyeleri sonuç rakamıyla başlar. Rakam kaydın `metric` alanındadır.
- Kaynaklar sayfasında tür düğmeleri vardır. Öne çıkan kaynak kaydında `"featured": true` yazar.
- Haberler sayfasında en yeni haber öne çıkar. Diğer haberler tarih çizgisinde durur.
- Kariyer sayfası açık pozisyonları tabloda gösterir.

## İş ilanları

İlan adı üç parçadan oluşur: düzey, teknoloji ya da alan ve rol. Örneğin “Kıdemli Python Backend Geliştirici” yazın. Kullandığımız yazılımların ve sağlayıcıların adları ne başlıkta ne de metinde yer alır. Aranan nitelikler bölümüne yalnız alan ve dil adı yazın. Örneğin “ERP sistemleri”, “IAM” ya da “Python” yazın.

Her ilanın `record.json` dosyasında `level` alanı vardır. Değer şu dördünden biridir: `junior`, `mid`, `senior` ya da `lead`. Kariyer sayfası düzeyi tabloda gösterir. Ziyaretçi ilanları düzeye göre süzebilir.

İlan adı değişince adresi de değişir. Eski adres çalışmaya devam etmelidir. Bunun için eski adres parçasını `old_slugs` alanına yazın. Site eski adreste küçük bir yönlendirme sayfası üretir. Bu sayfa ziyaretçiyi yeni adrese gönderir.

## Çerez bildirimi

Site ilk ziyarette ekranın altında bir çerez bildirimi gösterir. Bildirimde üç düğme vardır: “Tümünü kabul et”, “Tümünü reddet” ve “Ayarlar”. Kabul ve ret düğmeleri aynı görünür. Kurallar bunu ister.

Ziyaretçinin seçimi yalnız kendi tarayıcısında kalır. Seçim `idpass-consent` adıyla saklanır. Seçim 12 ay geçerlidir. Alt bilgideki “Çerez ayarları” bağlantısı bildirimi yeniden açar.

Proje sahibi 26 Aralık 2026 Cumartesi günü ölçüm kararı verdi. Site ziyaretleri üç hizmetle ölçer: Google Analytics 4, Yandex Metrica ve Microsoft Clarity. Site bu üç hizmeti Google Tag Manager ile yükler. Tag Manager kapsayıcısının kimliği `src/site.config.mjs` dosyasında `GTM_CONTAINER_ID` alanındadır.

Ziyaretçi ölçüme ya da pazarlamaya izin vermezse hiçbir şey yüklenmez. Site o zaman hiçbir çerez de bırakmaz. Ziyaretçi izin verince `src/scripts/measurement.ts` dosyası çalışır. Bu dosya önce Google'ın onay sinyallerini gönderir. Sonra Tag Manager'ı bir kez yükler.

Ziyaretçi onayını geri alınca dosya yeni sinyali gönderir. Ölçüm onayı geri alınırsa dosya ölçüm çerezlerini de siler. Sayfa yeniden yüklenmez.

Kapsayıcıdaki üç etiket `analytics_storage` iznini ister. Bu yüzden yalnız pazarlama onayı üç hizmeti başlatmaz. Ziyaretçi ölçüm onayını geri alırsa Clarity de kapanır.

Yeni bir hizmet eklenecekse önce çerez politikasını güncelleyin. Hizmeti Tag Manager içine ekleyin. Hizmet, Google'ın onay sinyallerine uymalıdır.

Çerez politikası bir taslaktır. Politikadaki çerez adlarını ve sürelerini her hizmetin güncel belgesiyle karşılaştırın. Metni yayından önce bir hukukçuya inceletin.

## Formlar

Sitede bugün form görünmez. Çünkü formun mesajı göndereceği bir adres yoktur. Proje sahibi 27 Aralık 2026 Pazar günü bu kararı verdi.

Form yerine e-posta adresi görünür. Adres `src/site.config.mjs` dosyasında `COMPANY.support_email` alanındadır. Dört yer bu kurala uyar:

- İletişim sayfası adresi sayfanın başında gösterir. Altı konunun her biri hazır konu satırıyla e-posta açar.
- Destek sayfası adresi bir kutuda gösterir.
- Etik bildirim sayfası adresi bir kutuda gösterir. Kutu, e-postanın isimsiz olmadığını da söyler.
- İş ilanı adresi bir kutuda gösterir. Konu satırında ilanın adı yazar.

Teşekkür sayfasına bugün hiçbir bağlantı gitmez. Sayfanın adresi yine çalışır. Sayfa, mesaj almadığını söyler ve e-posta adresini verir.

### Formu açmak

Formların görünmesi için bir form adresi gerekir. Şu adımları izleyin:

1. Adresi `src/site.config.mjs` dosyasında `CONTACT_CHANNELS.form_endpoint` alanına yazın.
2. Gizlilik bildirimini bu duruma göre güncelleyin.
3. Teşekkür sayfasının metnini güncelleyin.
4. Kurumsal yönetim ve tedarikçi sayfalarındaki etik bildirim cümlesini güncelleyin.
5. İletişim sayfasının özetini güncelleyin. Özet bugün yalnız e-postayı anlatır.
6. `npm run test:form` komutunu çalıştırın.

Adres yazılınca dört yerde de form görünür. Formlar bilgileri o adrese gönderir.

`npm run test:form` komutu formları deneme adresiyle açar ve sınar. Komut gerçek bir adrese hiçbir şey göndermez.

İletişim formunda konu bir açılır listeden seçilir. Bildirim formunda da tür bir açılır listeden seçilir. JavaScript kapalıysa aynı seçenekler düğmeli liste olarak görünür.

## Arama motorları

Site 1 Aralık 2026 Salı günü `https://idpass.dev` adresinde yayına açıldı. Arama motorları siteyi şimdilik dizine eklemez.

Bunu tek bir ayar yönetir. Ayar `src/site.config.mjs` dosyasında `SEARCH_INDEXING` alanıdır. Bugün değeri `false` olur.

Değer `false` iken her sayfa arama motorlarına “bu sayfayı dizine ekleme ve bağlantılarını izleme” der. Bu işaretin adı `noindex, nofollow` olur. Arama motorları siteyi yine de okuyabilir. Bu yüzden `robots.txt` dosyası taramaya izin verir.

Siteyi arama motorlarına açmak için şu adımları izleyin:

1. `src/site.config.mjs` dosyasını açın.
2. `SEARCH_INDEXING = false` satırını bulun.
3. `false` yerine `true` yazın.
4. `npm run build` komutunu çalıştırın.

Bundan sonra sayfalardaki `noindex, nofollow` işareti kalkar. Teşekkür sayfası ve bulunamadı sayfası yine dizine eklenmez.

Ayar `true` olunca yayın akışı bir şey daha yapar. Akış, yayından sonra sayfa adreslerini IndexNow hizmetine gönderir. Bu işi `npx bulunabilirlik indexnow` komutu yapar. IndexNow, Bing ve Yandex gibi arama motorlarına yeni sayfaları haber verir. Ayar `false` iken akış hiçbir şey göndermez.

## Yapay zekâ ve makine dosyaları

Sahip 26 Aralık 2026 Cumartesi günü yeni bir karar verdi. Bu karar 1 Aralık 2026 Salı günkü eski kararın yerine geçer.

Yeni karar şudur: Bütün yapay zekâ botları ve dil modelleri siteyi okuyabilir. Bu botlar kendi içeriğimizi alıntılayabilir. Bu botlar kendi içeriğimizle model eğitebilir. Arama botları da siteyi okuyabilir.

İzin yalnız kendi içeriğimizi kapsar. Kendi içeriğimiz site metinleri, kendi görsellerimiz, logolarımız ve koddur. Başka kaynaklardan gelen fotoğraflar kendi lisanslarıyla kalır. Bu lisanslar `GORSEL-KAYNAKLARI.md` dosyasındadır.

Eğitim botlarını engelleyen kuralı geri eklemeyin. Örneğin `robots.txt` dosyasına bir eğitim botu için `Disallow` satırı yazmayın. Testler bu engeli yakalar ve hata verir. Bu kuralı yalnız sahibin yeni kararı değiştirir.

Bu karar beş dosyada yazılıdır:

- `robots.txt` arama botlarına izin verir. Eğitim ve veri seti botlarına da izin verir.
- `ai.txt` okumaya, alıntılamaya ve eğitime izin verir.
- `/.well-known/tdmrep.json` metin ve veri madenciliği için hak saklamaz. Dosyadaki değer `0` olur.
- Sayfalarda `tdm-reservation` etiketi yoktur. Sayfalarda `noai` ve `noimageai` işareti de yoktur.
- `llms.txt` yapay zekâ araçlarına sitenin sayfalarını tanıtır. `llms-full.txt` sayfaların metnini taşır.

Bu dosyaları elle düzenlemeyin. Ortak `bulunabilirlik` paketi bu dosyaları her derlemede yeniden üretir. Paket [atonota/bulunabilirlik](https://github.com/atonota/bulunabilirlik) deposundadır. Üç site aynı paketi kullanır.

- Paketin ayarları `bulunabilirlik.config.mjs` dosyasındadır.
- Bot listesi paketin `src/crawlers.mjs` dosyasındadır.
- Paket her sayfanın düz Markdown kopyasını da yazar. Kopya, sayfanın adresine `.md` eklenerek açılır. Örneğin `/de/produkte.md` adresi `/de/produkte` sayfasının kopyasıdır.
- Paket IndexNow anahtar dosyasını da yazar.

Site haritası da her derlemede üretilir. Paket biten siteyi tarar. Yalnız gerçekten var olan sayfaları `sitemap.xml` ve `sitemap.txt` dosyalarına yazar. Yayındaki bir sayfa derlemede yoksa derleme hata verir.

Çerez bandı sayfanın sonundadır. Bant ana içerikten sonra gelir. Böylece arama motoru önce ürün metnini okur. Bant görünürken sayfanın başında ikinci bir atlama bağlantısı çıkar. Klavye kullanan kişi bu bağlantıyla banda geçer.

Yayın akışı derlemeden sonra paketin denetimini çalıştırır. Komut `npx bulunabilirlik check --dist dist` olur. Denetim şu durumlarda derlemeyi durdurur:

- bir arama ya da yapay zekâ botu engellidir,
- bir yerde model eğitimi yasağı yazılıdır,
- bir sayfa JavaScript olmadan gerçek içerik göstermez,
- yapısal veri geçersizdir,
- dil bağlantıları karşılıklı değildir,
- asıl adres ya da site haritası kaydı eksiktir,
- `llms.txt` dosyası eskidir,
- çerez bandı ana içerikten önce gelir.

Denetim düşerse site yayımlanmaz.

## Bilgi notları ve yanıt motorları

Yapay zekâ arama araçları ve arama motorları kısa ve kaynaklı sayfaları sever. Bu yüzden sitede sekiz bilgi notu vardır. Notlar `src/content/resources` klasöründe `facts-` adıyla başlar. Kayıt türleri `"kind": "facts"` olur.

Notlar şunlardır: ürün nedir, işlevler, teknik bilgiler, ürünün parçaları, güvenlik, Auth0 ve Okta karşılaştırması, sorular ve cevaplar, sürüm notları.

Her not şu kurallara uyar:

1. Her bilginin yanında kaynak yazar. Kaynak, ürün deposundaki bir dosya ya da bir karar kaydıdır.
2. Kaynak bağlantıları ürün deposunun belli bir sürümünü açar. Bu sürüm `src/site.config.mjs` dosyasında `PRODUCT_FACTS_COMMIT` alanındadır.
3. Notun başında denetim tarihi yazar. Bugünkü tarih 26 Aralık 2026 Cumartesi olur.
4. Her not öteki yedi nota bağlantı verir.
5. Kodda olmayan bir bilgi nota yazılmaz.

Ürün değişince notları yeniden denetleyin. Sonra `PRODUCT_FACTS_COMMIT` değerini ve denetim tarihini değiştirin.

### Sayfa tarihleri

Her sayfanın bir son değişiklik tarihi vardır. Tarih üç yerde aynıdır: site haritası, yapısal veri ve sayfanın başı.

Tarihi `src/lib/dates.mjs` dosyası bulur. Dil dosyasında `updated: "2026-12-26"` yazarsa bu tarih kullanılır. Bu satır yoksa tarih Git geçmişinden gelir. Tarih, kayıt dosyasının ve dil dosyasının son değiştiği gündür. Derleme saati hiçbir zaman kullanılmaz.

Yayın akışı bu yüzden Git geçmişinin tamamını indirir. Geçmiş eksikse derleme durur.

### Yanıt motoru denetimi

Yayın akışı derlemeden sonra `node scripts/check-answer-engine.mjs dist` komutunu çalıştırır. Komut şu durumlarda yayını durdurur:

- bir yapısal veri bloğu okunamaz ya da zorunlu alanı eksiktir,
- yapısal veri sayfada görünmeyen bir şey söyler,
- bir sayfa JavaScript olmadan başlığını, metnini, tablolarını ya da soru cevaplarını göstermez,
- bir sayfanın tarihi gerçek içerik tarihinden farklıdır,

Aynı denetimi yerelde `npm run check:answer-engine` komutu yapar.

## Renkler

Sitede sekiz pastel renk vardır. Renkler kırmızı, turuncu, sarı, yeşil, camgöbeği, mavi, mor ve eflatundur.

Renkleri bir betik hesaplar. Betiğin adı `scripts/palette.mjs` dosyasıdır. Bir rengi elle değiştirmeyin. Betiği değiştirin ve yeniden çalıştırın.

Betik renkleri logodan başlatır. Logonun altı rengi sabit noktadır. Turuncu, kırmızı ile sarının tam ortasındadır. Mor, mavi ile eflatunun tam ortasındadır.

Sekiz rengin açıklığı aynıdır. Sekiz rengin canlılığı da aynıdır. Böylece hiçbir renk ötekinden fazla göze batmaz.

### Bir öğe rengini nasıl alır?

Bileşen kendi rengini seçmez. Bileşen yalnız bir işaret yazar. Sayfa derlenirken `src/middleware.ts` dosyası işarete renk verir.

İki işaret vardır:

1. `data-hue="auto"` işareti sıradaki rengi alır. Örneğin adım numaraları, baş harf yuvarlakları ve kart etiketleri bu işareti kullanır.
2. `data-hue="mirror:i:n"` işareti simetrik sıralar içindir. Örneğin simge listeleri ve sayı şeritleri bu işareti kullanır.

Bir sayfa önce en az kullandığı rengi seçer. Eşitlik olursa renkleri hep aynı sırayla alır. Sıra şudur: kırmızı, mor, turuncu, mavi, sarı, camgöbeği, yeşil, eflatun. Sekiz renk bitmeden hiçbir renk tekrar gelmez.

Yan yana gelen iki renk hep belirgin biçimde farklıdır. Renk körlüğü olan okur da bu farkı görür. Betik bu sırayı bütün sıralamaları deneyerek bulur.

Her sayfa sıraya başka bir renkten başlar. Başlangıç rengi sayfanın adresinden çıkar. Böylece sitenin genelinde her renk yaklaşık sekizde bir oranında kullanılır.

### Simetri kuralı

Simetrik bir sıra ortasına göre aynadaki gibi boyanır.

Sırada tek sayıda öğe varsa iki uçtaki öğe aynı rengi alır. İçe doğru her çift de aynı rengi alır. Ortadaki öğe başka bir renk alır. Örneğin üç kutulu bir sırada soldaki ve sağdaki kutu aynı renktedir.

Sırada çift sayıda öğe varsa iki uçtaki öğe karşıt renk alır. Karşıt renk, renk çemberinde tam karşıdaki renktir. Örneğin dört kutulu bir sırada soldaki kutu kırmızıysa sağdaki kutu camgöbeği olur.

Bu kuralın nedeni şudur: Renk körü okur sıcak ve soğuk renkleri ayırır. Yan yana iki sıcak rengi ayırmakta zorlanır. Bu yüzden sıradaki renkler sıcak ve soğuk olarak sırayla gelir.

Dört karşıt çift vardır:

- kırmızı ile camgöbeği,
- turuncu ile mavi,
- sarı ile mor,
- yeşil ile eflatun.

### Testler

`tests/palette.spec.ts` dosyası renkleri denetler. Test şu durumlarda başarısız olur:

- Bir rengin sitedeki payı yüzde 12,5'ten 3 puandan fazla saparsa.
- Uzun bir sayfada bir renk, başka bir renkten iki kat fazla kullanılırsa.
- Yazı ile zemini arasındaki fark WCAG AA ölçütünü karşılamazsa.
- Yan yana iki renk renk körü okur için fazla benzerse.

Gövde yazısı açık zeminde hiçbir zaman pastel renkte olmaz. Pastel renkler yalnız süs içindir. Markanın zemin rengi lacivert kalır.

## Fotoğraf şeritleri

Fotoğraf şeridi, sayfa genişliğinde bir fotoğraftır. Fotoğrafın üstünde bir başlık, bir paragraf ve bir düğme durur. Şerit kaydırılırken fotoğraf yerinde kalır.

Şeritleri `src/lib/bands.ts` dosyası planlar. Bir şeridi elle sayfaya eklemeyin.

Şu sayfalarda şerit vardır:

1. Ana sayfada iki şerit vardır. Ortadaki şerit tanıtım ister. Sondaki şerit görüşme ister.
2. Her liste sayfası ve her ayrıntı sayfası bir şeritle biter.
3. Sayfada iki bölüm grubu varsa grupların arasına ikinci bir şerit gelir.
4. İletişim, teşekkür ve site haritası sayfalarında şerit yoktur.

Şeridin düğmesi sayfaya göre seçilir:

- Ürün, çözüm ve hizmet sayfaları tanıtım ister.
- Kaynak, haber ve müşteri hikâyesi sayfaları ürüne götürür.
- İş ilanları kariyer sayfasına götürür.
- Şirket, yönetim ve sorumluluk sayfaları yatırımcı sayfasına götürür.
- Öteki sayfalar görüşme ister.

Sayfanın kendi eylem kutusu varsa kapanış şeridi o kutunun başlığını ve metnini kullanır.

Bir sayfa aynı fotoğrafı iki kez göstermez. Şerit, sayfada zaten görünen fotoğrafları atlar.

## Kayan sayfada yerinde duran parçalar

Uzun okuma sayfalarında sayfa içeriği metnin yanında durur. İçerik listesi, metin kaydırılırken ekranda kalır. Okunan bölüm listede işaretlidir. Sayfanın üstünde ince bir okuma çubuğu da vardır.

Bu düzen şu sayfalarda vardır:

- kaynaklar, haberler, müşteri hikâyeleri ve iş ilanları, en az üç bölümü varsa,
- gizlilik, çerez, künye, kullanım koşulları, veri işleme ve alt işleyen sayfaları,
- erişilebilirlik, yönetim, sorumluluk ve güven merkezi sayfaları.

Telefonda içerik listesi metnin üstünde durur ve kaymaz. Ekran kısa olduğunda da liste kaymaz.

Ürün sayfalarında ürün özeti ve tanıtım düğmesi metnin yanında durur. Özet, uzun özellik ve plan listeleri kayarken ekranda kalır.

Üst bilgi de sayfa kayarken ekranın üstünde kalır. Üst bilgi ekranın yüzde 30'undan fazlasını kaplayacaksa yapışmaz. Örneğin yüzde 200 yazı boyutunda ya da yan tutulan telefonda yapışmaz.
