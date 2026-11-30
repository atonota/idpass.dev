---
title: "{{PRODUCT_NAME}} Verify"
summary: "Hassas bir işlem başlamadan önce kimlik belgesi ve yüz incelenir. Sonuç doğrudan işlem kararına girer."
slug: "verify"
status: "published"
demo: true
---

## İşlemi kimin yaptığını bilin

Bazı işlemler girişten fazlasını ister. Yeni bir müşteri hesap açar. Bir kişi banka bilgisini değiştirir. Bir satıcı daha yüksek bir sınır ister. Bu durumlarda ekranın başında gerçekten kimin olduğunu bilmek istersiniz.

{{PRODUCT_NAME}} Verify bu denetimi üstlenecek. Dış bir sağlayıcı kimlik belgesini inceleyecek. Sağlayıcı yüzü de belgedeki fotoğrafla karşılaştıracak. {{PRODUCT_NAME}} ürününün Frappe tarafı sonucu kendi kurallarıyla değerlendirecek. İşlem ancak bundan sonra açılacak.

<div data-embed="capabilities"></div>

## Doğrulama nasıl yürüyecek?

1. Uygulamanız bir işlem için kimlik doğrulama ister.
2. Kişi kimlik belgesini ve yüzünü kameraya gösterir.
3. Sağlayıcı sonucu imzalı bir bildirimle gönderir.
4. {{PRODUCT_NAME}} imzayı denetler. Her bildirimi yalnız bir kez işler.
5. İşlem kararı bu sonucu kanıt olarak kullanır.

Kamera açılmazsa kişi telefonuna geçebilir. Kişi izin verilen başka bir yolu da seçebilir.

## Baştan gizliliği koruyan yapı

Belgenin ve yüzün ham verisi karar kaydına kopyalanmaz. Platformun verileri Hetzner sunucularında durur. Sağlayıcının verileri ayrı durur. Bu verilerin bölgesi sağlayıcı seçilince belli olur.

## Fiyatlar

Verify modülü bir {{PRODUCT_NAME}} planına eklenir. Fiyatlar aylıktır ve avro cinsindendir. KDV fiyata dahil değildir.

<div data-embed="pricing"></div>

## Sık sorulan sorular

<details>
<summary>Verify modülünü bugün kullanabilir miyim?</summary>

Hayır. Verify modülü planlandı. Doğrulama sağlayıcısı henüz seçilmedi. Doğrulamayı başlatan kod henüz yok.

</details>

<details>
<summary>Bugün ne yapıldı?</summary>

Doğrulama bildirimlerini alan kod Frappe'de var. Bu kod imzası geçersiz bildirimi reddeder. Aynı bildirimi iki kez işlemez. Sağlayıcı seçilene kadar kod her bildirimi geri çevirir.

</details>

<details>
<summary>Belgeleri hangi sağlayıcı inceleyecek?</summary>

Bu henüz belli değil. Sağlayıcı seçilince adını bu sayfaya yazacağız.

</details>

<details>
<summary>{{PRODUCT_NAME}} kimlik belgemin görüntüsünü saklar mı?</summary>

Karar kaydında belgenin ve yüzün ham verisi bulunmaz. Kayıt yalnız sonucu ve kanıtını tutar.

</details>

<details>
<summary>Yüz kontrolü hesabı kurtarmaya yeter mi?</summary>

Hayır. Yüz kontrolü tek başına yetmez. Hesap kurtarma [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) modülünde ayrı bir inceleme olacak.

</details>
