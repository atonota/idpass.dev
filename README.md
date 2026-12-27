# idp pass web sitesi

Bu depo idp pass ürününün web sitesini tutar. Site statiktir. Site Astro ile yapılır.

Site üç dilde yayımlanır. Sıra şöyledir: Almanca, İngilizce, Türkçe. Varsayılan dil Almancadır.

## Siteyi yerelde açmak

Şu komutları sırayla çalıştırın:

1. `npm ci`
2. `npm run build`
3. `npm run preview`

Sonra tarayıcıda `http://localhost:4321/` adresini açın. Bu adres Almanca ana sayfaya gider.

Canlı site `https://idpass.dev` adresindedir. Site alan adının kökünde durur. Başka bir yolda denemek isterseniz derlemeden önce `SITE_BASE` değerini verin. Örneğin `SITE_BASE=/idpass.dev npm run build` komutunu çalıştırın.

## Testler

- `npm run build && npm run test:e2e` bütün tarayıcı testlerini çalıştırır. Testler Chromium ve WebKit kullanır.
- `npm run build:pseudo && npm run test:pseudo` uzun metin testini çalıştırır.
- `npm run test:form` formları bir deneme adresiyle sınar. Form adresi boşken sitede form görünmez.
- `npm run test:turkce` Türkçe sayfaları yalın dil kurallarına göre tarar. Site sahibi 1 Aralık 2026 Salı günü sayfa metinleri için zengin dili seçti. Bu yüzden komut yalnız rapor verir. Hata sayısını görmek için komutu çalıştırın. Komutun hata verip durması için `--strict` ekleyin.

## Fotoğraflar

Fotoğraflar `src/assets/images` klasöründedir. Bilgileri `src/data/photos.json` dosyasındadır. Kaynak listesi `GORSEL-KAYNAKLARI.md` dosyasındadır. Bu listeyi `npm run images:credits` komutu yazar.

Site fotoğrafları derleme sırasında hazırlar. Her fotoğraf AVIF, WebP ve JPEG biçiminde birkaç genişlikte üretilir. Tarayıcı ekrana uyan dosyayı seçer.

Site başka bir sunucudan fotoğraf istemez. Bütün dosyalar sitenin kendi adresinden gelir.

## Ağ bütçesi

Ağ testi ilk ekranda inen dosyaları ölçer. Test Chromium ve WebKit ile çalışır. Chromium ekranı 1 piksel yoğunlukla açar. WebKit ekranı 2 piksel yoğunlukla açar. Bu yüzden WebKit daha büyük fotoğraf indirir. Test ana sayfayı ve yedi iç sayfayı 320, 390 ve 1366 piksel genişlikte açar.

Sınırlar şunlardır:

- JavaScript en çok 10 KB olabilir. Bu değer sıkıştırılmış boyuttur.
- CSS en çok 30 KB olabilir. Bu değer sıkıştırılmış boyuttur.
- Yazı tipleri en çok 100 KB olabilir. Sınır 26 Aralık 2026 Cumartesi günü 90 KB'tan 100 KB'a çıktı. Nedeni şirketin gerçek adıdır. Alt bilgideki “A.Ş.” yazısı her dilde ek bir yazı tipi dosyası ister. Bu dosya 14,5 KB tutar.
- HTML en çok 40 KB olabilir. Bu değer sıkıştırılmış boyuttur.
- Telefonda fotoğraflar en çok 200 KB olabilir. Bu sınır 320 ve 390 piksel genişlik için geçerlidir.
- 1366 piksel genişlikte fotoğraflar en çok 400 KB olabilir.
- Tek bir fotoğraf dosyası en çok 250 KB olabilir.

1 Aralık 2026 Salı günü ölçülen en yüksek değerler şunlardır:

- JavaScript 2,4 KB oldu.
- CSS 7,2 KB oldu.
- Yazı tipleri Chromium'da 52,1 KB, WebKit'te 83,5 KB oldu.
- HTML 12,9 KB oldu. Bu değer ürün sayfasına aittir.
- Hareketli logo 19,0 KB oldu. Logo yalnız ana sayfada iner.
- 390 piksel genişlikte fotoğraflar Chromium'da 43,2 KB, WebKit'te 39,0 KB oldu.
- 1366 piksel genişlikte fotoğraflar Chromium'da 89,2 KB, WebKit'te 103,2 KB oldu.
- Derlemedeki en büyük AVIF dosyası 86,5 KB, en büyük WebP dosyası 143,4 KB oldu. En büyük JPEG dosyası 183,7 KB oldu. JPEG dosyasını yalnız AVIF ve WebP göstermeyen tarayıcılar indirir.

## İçerik

İçerik `src/content` klasöründedir. İçeriği nasıl düzenleyeceğiniz `ICERIK.md` dosyasında yazar.

Sitede örnek içerik vardır. Örnek içeriğin listesi `DEMO-ICERIK-LISTESI.md` dosyasındadır. Liste bir yayın engeli değildir.

Arama motorları siteyi şimdilik dizine eklemez. Bunu `src/site.config.mjs` dosyasındaki `SEARCH_INDEXING` ayarı yönetir. Ayrıntılar `ICERIK.md` dosyasındadır.

## Adresler

Adreslerin sonunda eğik çizgi olmaz. Kök adres Almanca ana sayfaya gider.

Site GitHub Pages üzerinde yayımlanır. Alan adı depo ayarlarında tanımlıdır. Bu yüzden derleme `CNAME` dosyası yazmaz.

GitHub Pages kalıcı yönlendirme yanıtı veremez. Bu yüzden kök sayfa tarayıcıyı yenileme etiketiyle yönlendirir. Gerçek bir 301 yanıtı için alan adı sunucusu ya da bir vekil sunucu gerekir.

## Lisans

Kod MIT lisanslıdır. Lisans metni `LICENSE` dosyasındadır.
