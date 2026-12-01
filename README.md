# idp pass web sitesi

Bu depo idp pass ürününün web sitesini tutar. Site statiktir. Site Astro ile yapılır.

Site üç dilde yayımlanır. Sıra şöyledir: Almanca, İngilizce, Türkçe. Varsayılan dil Almancadır.

## Siteyi yerelde açmak

Şu komutları sırayla çalıştırın:

1. `npm ci`
2. `npm run build`
3. `npm run preview`

Sonra tarayıcıda `http://localhost:4321/idpass.dev/` adresini açın. Bu adres Almanca ana sayfaya gider.

## Testler

- `npm run build && npm run test:e2e` bütün tarayıcı testlerini çalıştırır. Testler Chromium ve WebKit kullanır.
- `npm run build:pseudo && npm run test:pseudo` uzun metin testini çalıştırır.
- `npm run test:turkce` Türkçe sayfaları yalın dil kurallarına göre tarar. Site sahibi 1 Aralık 2026 Salı günü sayfa metinleri için zengin dili seçti. Bu yüzden komut yalnız rapor verir. Hata sayısını görmek için komutu çalıştırın. Komutun hata verip durması için `--strict` ekleyin.
- `npm run check:publish` yayın kilidini denetler.

## Fotoğraflar

Fotoğraflar `src/assets/images` klasöründedir. Bilgileri `src/data/photos.json` dosyasındadır. Kaynak listesi `GORSEL-KAYNAKLARI.md` dosyasındadır. Bu listeyi `npm run images:credits` komutu yazar.

Site fotoğrafları derleme sırasında hazırlar. Her fotoğraf AVIF, WebP ve JPEG biçiminde birkaç genişlikte üretilir. Tarayıcı ekrana uyan dosyayı seçer.

Site başka bir sunucudan fotoğraf istemez. Bütün dosyalar sitenin kendi adresinden gelir.

## İçerik

İçerik `src/content` klasöründedir. İçeriği nasıl düzenleyeceğiniz `ICERIK.md` dosyasında yazar.

Sitede örnek içerik vardır. Örnek içeriğin listesi `DEMO-ICERIK-LISTESI.md` dosyasındadır. Örnek içerik kalırsa site yayımlanmaz.

## Adresler

Adreslerin sonunda eğik çizgi olmaz. Kök adres Almanca ana sayfaya gider.

GitHub Pages kalıcı yönlendirme yanıtı veremez. Bu yüzden kök sayfa tarayıcıyı yenileme etiketiyle yönlendirir. Gerçek bir 301 yanıtı için alan adı sunucusu ya da bir vekil sunucu gerekir.

## Lisans

Kod MIT lisanslıdır. Lisans metni `LICENSE` dosyasındadır.
