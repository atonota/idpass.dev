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

Bugün iki kayıt bir dilde taslaktır:

- Künye sayfası yalnız Almanca yayındadır.
- Yönerge belgeleri rehberi yalnız Türkçe yayındadır.

## Durum adları

Her özellik bugünkü durumunu bir etiketle gösterir. Etiketler üç dilde şöyledir:

- Hazır özelliğin etiketi “Verfügbar”, “Available” ve “Hazır” olur.
- Süren işin etiketi “In Entwicklung”, “In development” ve “Geliştiriliyor” olur.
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

## Şirket bilgileri

Şirket bilgileri `src/site.config.mjs` dosyasındadır. Bilgiler `COMPANY` alanında durur.

Şu üç alanı doldurun: şirketin yasal adı, kayıtlı adresi ve sicil numarası. Doldurulan bilgi alt bilgide görünür. Boş alan görünmez.

Sosyal medya hesaplarını `social_links` alanına yazın. Her satırda platformun adı ve hesabın adresi olsun. Örneğin `{ label: "GitHub", url: "…" }` yazın.

Almanca yayın için künye zorunludur. Künye sayfası bugün örnek bilgiler taşır. Yayından önce künyeyi gerçek bilgilerle doldurun.

## Formlar

Formlar bugün hiçbir şey göndermez. Gönder düğmesi yalnız teşekkür sayfasını açar.

Formların gerçekten göndermesi için bir form adresi gerekir. Adresi `src/site.config.mjs` dosyasında `CONTACT_CHANNELS.form_endpoint` alanına yazın. Adres yazılınca formlar bilgileri o adrese gönderir. Gizlilik bildirimini de bu duruma göre güncelleyin.

## Yayın kilidi

Yayından önce `npm run check:publish` komutunu çalıştırın.

Komut şu durumlarda hata verir:

- Bir dosyada `demo: true` işareti kalmışsa.
- Form adresi boşsa.
- Şirket bilgisi boşsa.

Komut hata verirse site yayımlanmaz. Yayın akışı bu komutu her yayından önce çalıştırır.
