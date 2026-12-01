---
title: "{{PRODUCT_NAME}} Organisations"
summary: "Her müşteri kuruluşu için üyelikler, roller ve şirket girişi. Kişi içeri girdikten sonra modül her işlemi tek tek tartar ve kararını her seferinde yeniden verir."
slug: "organisations"
status: "published"
demo: true
---

## {{PRODUCT_NAME}} Organisations nedir?

{{PRODUCT_NAME}} Organisations, müşteri kuruluşlarındaki üyelikleri, rolleri ve şirket girişini yöneten modüldür. Giriş yapıldıktan sonra her işlem için ayrı karar verir.

## Giriş yetki değildir

Salı sabahı, saat dokuzu biraz geçiyor. Bir çalışan giriş yaptı, panel açık, kahvesinden hâlâ buhar yükseliyor. Şimdi sipariş verebilir mi? Bir iş arkadaşını davet edebilir mi? Tutarı beş haneli bir faturayı onaylayabilir mi?

Birçok uygulama bu sorunun yanıtını belirteçteki rolden okur. Belirteç, girişten sonra uygulamaya taşınan kısa bir kayıttır. Ne var ki o rol giriş anında yazılmıştır ve çoktan eskimiş olabilir. Belki de kişi daha dün başka bir bölüme geçmiştir.

{{PRODUCT_NAME}} Organisations bu soruyu her işlemde yeniden sorar. Ürünün uygulama katmanı, kişinin her kuruluştaki üyeliğini ve oradaki rolünü bilir. Üyelik yoksa işlem kapalı kalır. Belirleyici olan, belirteçteki eski bir mühür değil, işlem anındaki gerçek durumdur.

<div data-embed="capabilities"></div>

## Modül nasıl karar verir?

Modül her işlemden önce, hep aynı sırayla üç soru sorar:

1. Bu denetim bu işlem için geçerli mi?
2. Geçerliyse zorunlu mu?
3. Güncel kanıt ne söylüyor?

Kanıtı sunucu kendi kayıtlarından toplar. Tarayıcının yanında getirdiği rollere ve kanıtlara hiç bakmaz. Bitiş zamanı olmayan kanıt geçerli sayılmaz. Bir kural henüz boşsa sonuç “yapılandırma gerekiyor” olur. Uygulama katmanı bu durumda yönetici rolü için bir görev açar. Böylece kurallardaki bir boşluk açık bir kapıya değil, birinin masasındaki bir göreve dönüşür.

Bu ayrımın ardındaki düşünceyi [Giriş yetki değildir](resource:signing-in-not-permission) yazısı anlatır.

## Her kuruluş için şirket girişi

Müşterileriniz kendi kuruluşları için şirket girişini zorunlu kılabilir. O zaman çalışanları kişisel hesaplarıyla giremez. Şirketin kimlik sağlayıcısı, e-posta adresinin doğrulandığını bildirmek zorundadır. Sağlayıcı bunu bildirmiyorsa onaylanmış bir istisna kaydı gerekir. Burada dört göz ilkesi geçerlidir. Kaydı bir kişi ister, başka bir kişi onaylar. Ayrıntıları [Zorunlu şirket girişi](solution:company-enforced-sign-in) çözümünde okuyun.

## Fiyatlar

Organisations modülü bir {{PRODUCT_NAME}} planının üzerine eklenir. Bütün fiyatlar aylık, avro cinsinden ve KDV hariçtir.

<div data-embed="pricing"></div>

## Sık sorulan sorular

<details>
<summary>Organisations modülünü bugün kullanabilir miyim?</summary>

Henüz değil. {{PRODUCT_NAME}} canlıya geçmedi. İşlem kararı uygulama katmanına bağlandı ve yerel testlerden geçti. Ama canlı bir sunucuda henüz denenmedi.

</details>

<details>
<summary>Üyelik henüz yoksa ne olur?</summary>

Modül bu ara durumu ayrıca kaydeder. Diyelim ki şirket girişi tamamlandı ama üyelik bilgisi henüz gelmedi. Sonuç o zaman “hizmet sonucu bekleniyor” olur. Üyelik gelene kadar işlem kapalı kalır.

</details>

<details>
<summary>Sınırlı bir hak iki kez kullanılabilir mi?</summary>

Hayır. Sınırlı bir hak yalnızca bir kez kullanılır. Örneğin iki istek aynı anda gelirse son boş lisans yerini bunlardan yalnız biri alabilir.

</details>

<details>
<summary>İşlem sırasında kural değişirse ne olur?</summary>

Daha önce verilmiş “hazır” sonucu o anda geçerliliğini yitirir. Modül işlemi yeni kurala göre baştan denetler.

</details>

<details>
<summary>Modül alan adının kuruluşa ait olduğunu denetler mi?</summary>

Bu DNS denetimi planlandı. DNS, alan adlarının kayıtlarını tutan sistemdir. Denetimin kodu henüz yazılmadı. O güne kadar istisna kaydı bir kanıt ister. Herkese açık e-posta servislerinin alan adları hiçbir zaman şirket alan adı sayılmaz.

</details>
