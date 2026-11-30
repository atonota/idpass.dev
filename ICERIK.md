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

## Örnek içeriği değiştirmek

Sitedeki bazı içerikler örnektir. Örneğin müşteri hikâyeleri, fiyatlar ve ekip üyeleri örnektir. Bu kişiler ve şirketler gerçek değildir.

Örnek içeriğin yanında `demo: true` işareti vardır. Bu işaret ekranda görünmez. İşaret yalnız dosyada durur.

Örnek içeriği şu sırayla değiştirin:

1. `npm run demo:report` komutunu çalıştırın.
2. `DEMO-ICERIK-LISTESI.md` dosyasını açın.
3. Listedeki her dosyada örnek metni gerçek metinle değiştirin.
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
