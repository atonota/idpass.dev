---
title: "Erişilebilirlik beyanı"
nav: "Erişilebilirlik"
summary: "Bu site herkes için rahatça kullanılabilir olmalı. Bu beyanda siteyi nasıl sınadığımızı, hâlâ hangi sınırlar bulunduğunu ve bize bir engeli nasıl bildirebileceğinizi anlatıyoruz."
path: "/erisilebilirlik"
status: "published"
---

## Amacımız

Herkes bu siteyi önüne hiçbir engel çıkmadan kullanabilmeli. Erişilebilir site, engelli kişilerin de rahatça kullanabildiği sitedir. Ölçütümüz WCAG 2.2 AA düzeyidir. WCAG, erişilebilir siteler için uluslararası bir kurallar dizisidir.

## Siteyi nasıl deniyoruz?

Siteyi birkaç yoldan sınarız:

- axe aracı her sayfayı otomatik olarak, hem açık hem koyu temada denetler.
- Siteyi yalnızca klavyeyle kullanarak deneriz.
- Siteyi önce 320 CSS piksel genişliğe göre kurarız. Bu genişlik küçük bir telefon ekranına denk gelir.
- Yazıyı yüzde 200 büyüterek deneriz.
- Sisteminiz az hareket isterse site hareketi azaltır. Bunu da ayrıca sınarız.
- Siteyi Chromium ve WebKit motorlarında deneriz. Tarayıcı motoru, sayfayı ekrana çizen yazılımdır.

Otomatik denetim bir ağa benzer: bazı engeller ağın gözlerinden kayıp gider.

## Bilinen sınırlar

Bugün bildiğimiz sınırlar şunlardır:

- Ekibimiz siteyi Aralık 2026'da gerçek cihazlarda denedi. Denemede iki sorun bulduk ve ikisini de düzelttik. Safari'de logo görünmüyordu. Telefonda tablolar ekrana sığmıyordu. Ekran okuyucuyla yapılacak denemeler hâlâ sırada bekliyor. Ekran okuyucu, ekrandaki yazıyı sesli okuyan programdır.
- Ana sayfadaki logo hareket eder. Hareketi bir düğmeyle durdurabilirsiniz. Sisteminiz az hareket isterse logo kıpırdamadan durur.
- Teknik belgeleri istek üzerine paylaşırız. Bu belgeler yalnızca Türkçedir. Türkçe bilmeyen okurlar için bu bir sınırdır.

## Bir engeli bize bildirin

Bir engelle mi karşılaştınız? Bunu duymak isteriz. Lütfen engeli [{{PRODUCT_REPO}}](ext:productIssues) deposunda bir konu olarak bildirin. Konu açmak için bir GitHub hesabı gerekir. Hangi sayfada olduğunuzu, cihazınızı ve neyin çalışmadığını yazın. Her bildirimi inceler, yanıtımızı konunun içinde veririz.

## Bu beyan hakkında

Bu beyan {{date:2026-11-30}} tarihinde hazırlandı. Yukarıda sıralanan denemelerle yaptığımız öz değerlendirmeye dayanır.
