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
- `npm run test:turkce` Türkçe sayfaları yalın dil kurallarına göre denetler.
- `npm run check:publish` yayın kilidini denetler.

## İçerik

İçerik `src/content` klasöründedir. İçeriği nasıl düzenleyeceğiniz `ICERIK.md` dosyasında yazar.

Sitede örnek içerik vardır. Örnek içeriğin listesi `DEMO-ICERIK-LISTESI.md` dosyasındadır. Örnek içerik kalırsa site yayımlanmaz.

## Adresler

Adreslerin sonunda eğik çizgi olmaz. Kök adres Almanca ana sayfaya gider.

GitHub Pages kalıcı yönlendirme yanıtı veremez. Bu yüzden kök sayfa tarayıcıyı yenileme etiketiyle yönlendirir. Gerçek bir 301 yanıtı için alan adı sunucusu ya da bir vekil sunucu gerekir.

## Lisans

Kod MIT lisanslıdır. Lisans metni `LICENSE` dosyasındadır.
