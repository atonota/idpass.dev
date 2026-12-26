---
title: "{{PRODUCT_NAME}} Verify"
summary: "Planlanan modül. Hassas bir işlem başlamadan önce kimlik belgesi ve yüz incelenecek. Sonuç doğrudan o işlem hakkındaki karara akacak."
slug: "verify"
status: "published"
demo: true
---

## {{PRODUCT_NAME}} Verify nedir?

{{PRODUCT_NAME}} Verify, kimlik belgesi ve yüz eşleştirmesiyle kimlik doğrulaması yapacak, planlanmış bir modüldür. Modülün sonucu, hassas bir işlemle ilgili kararda doğrudan kullanılacak.

## İşlemi gerçekten kimin yaptığını bilin

Cuma öğleden sonra, hafta sonuna az kalmış. Bir hesap yeni bir banka bilgisi istiyor ve bu isteğin arkasındaki giriş kusursuz. Peki hattın öbür ucunda gerçekten hesap sahibi mi oturuyor? Yoksa yalnızca onun parolasını bilen biri mi?

Bazı işlemler girişten fazlasını ister. Yeni bir müşteri hesap açar. Biri banka bilgilerini değiştirir. Bir satıcı daha yüksek bir sınır talep eder. Böyle anlarda ekranın başında gerçekten kimin oturduğunu bilmek istersiniz.

{{PRODUCT_NAME}} Verify bu denetimi üstlenecek. Dış bir sağlayıcı kimlik belgesini inceleyecek ve yüzü belgedeki fotoğrafla karşılaştıracak. {{PRODUCT_NAME}} ürününün uygulama katmanı sonucu kendi kurallarıyla tartacak. İşlem ancak bundan sonra açılacak.

<div data-embed="capabilities"></div>

## Doğrulama nasıl yürüyecek?

1. Uygulamanız bir işlem için kimlik doğrulaması ister.
2. Kişi kimlik belgesini kameraya tutar ve yüzünü gösterir.
3. Doğrulama sağlayıcısı sonucu imzalı bir bildirimle gönderir.
4. {{PRODUCT_NAME}} imzayı denetler ve her bildirimi yalnızca bir kez işler.
5. İşlem hakkındaki karar bu sonucu kanıt olarak kullanır.

Kamera açılmazsa kişi telefonuna geçebilecek ya da izin verilen başka bir yolu seçebilecek. Kimse kararmış bir kamera önizlemesine bakakalmayacak.

## Gizlilik en baştan

Belgenin ve yüzün ham verisi karar kaydına hiç girmez. Kayıt yalnızca sonucu ve kanıtını tutar. Platformun verileri Almanya'daki veri merkezlerinde (AB) saklanır. Doğrulama sağlayıcısının verileri bunlardan ayrı tutulur. Bu verilerin bölgesi, sağlayıcı seçildiğinde belli olacak.

<!-- demo -->

## Fiyatlar

Verify modülü bir {{PRODUCT_NAME}} planının üzerine eklenir. Bütün fiyatlar aylık, avro cinsinden ve KDV hariçtir.

<div data-embed="pricing"></div>

<!-- /demo -->

## Sık sorulan sorular

<details>
<summary>Verify modülünü bugün kullanabilir miyim?</summary>

Hayır. Verify modülü planlandı. Doğrulama sağlayıcısı henüz seçilmedi. Doğrulamayı başlatan kod da henüz yok.

</details>

<details>
<summary>Bugüne kadar ne yapıldı?</summary>

Doğrulama bildirimlerini karşılayan kod uygulama katmanında zaten var. Bu kod imzası geçersiz her bildirimi reddeder ve aynı bildirimi asla iki kez işlemez. Sağlayıcı seçilene kadar gelen her bildirimi geri çevirir.

</details>

<details>
<summary>Belgeleri hangi sağlayıcı inceleyecek?</summary>

Bu henüz belli değil. Sağlayıcı seçilir seçilmez adını bu sayfada paylaşacağız.

</details>

<details>
<summary>{{PRODUCT_NAME}} kimlik belgemin görüntüsünü saklar mı?</summary>

Karar kaydında belgenin ve yüzün ham verisi yer almaz. Kayıt yalnızca sonucu ve kanıtını saklar.

</details>

<details>
<summary>Yüz kontrolü hesabı kurtarmaya yeter mi?</summary>

Hayır. Yüz kontrolü tek başına yetmez. Hesap kurtarma, [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) modülünde ayrı bir inceleme olacak.

</details>
