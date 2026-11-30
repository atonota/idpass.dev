---
title: "{{PRODUCT_NAME}} Organisations"
summary: "Bu modül her müşteri kuruluşu için üyelik, rol ve şirket girişi sunar. Modül girişten sonra her işleme ayrı karar verir."
slug: "organisations"
status: "published"
demo: true
---

## Giriş yetki değildir

Bir kişi giriş yaptı. Bu kişi şimdi sipariş verebilir mi? Birini davet edebilir mi? Bir faturayı onaylayabilir mi? Birçok uygulama bu yanıtı giriş belgesindeki rolden okur. Giriş belgesi, girişten sonra uygulamaya giden kısa bir kayıttır. Bu kayıttaki rol çoktan eskimiş olabilir.

{{PRODUCT_NAME}} Organisations bu soruyu her işlemde yeniden yanıtlar. Ürünün Frappe tarafı kişinin her kuruluştaki üyeliğini bilir. Kişinin o kuruluştaki rolünü de bilir. Üyelik yoksa işlem kapalı kalır.

<div data-embed="capabilities"></div>

## Modül nasıl karar verir?

Modül her işlemde üç soru sorar:

1. Bu denetim bu işleme uygulanıyor mu?
2. Denetim uygulanıyorsa şart mı?
3. Güncel kanıt ne diyor?

Sunucu kanıtı kendi kayıtlarından toplar. Sunucu tarayıcıdan gelen rolleri ve kanıtları okumaz. Bitiş zamanı olmayan kanıt geçerli sayılmaz. Bir kural henüz boşsa sonuç “yapılandırma gerekiyor” olur. Frappe o zaman “System Manager” rolüne bir görev açar.

Bu kuralın temel fikrini [Giriş yetki değildir](resource:signing-in-not-permission) yazısında okuyun.

## Her kuruluş için şirket girişi

Müşterileriniz kendi kuruluşları için şirket girişini zorunlu kılabilir. O zaman çalışanları kişisel hesapla giremez. Şirketin giriş sistemi e-postanın doğrulandığını bildirmelidir. Bu kural yoksa onaylı bir istisna kaydı gerekir. Kaydı bir kişi ister. Başka bir kişi kaydı onaylar. Ayrıntıları [Zorunlu şirket girişi](solution:company-enforced-sign-in) çözümünde okuyun.

## Fiyatlar

Organisations modülü bir {{PRODUCT_NAME}} planına eklenir. Fiyatlar aylıktır ve avro cinsindendir. KDV fiyata dahil değildir.

<div data-embed="pricing"></div>

## Sık sorulan sorular

<details>
<summary>Organisations modülünü bugün kullanabilir miyim?</summary>

Henüz kullanamazsınız. {{PRODUCT_NAME}} henüz canlıda değildir. İşlem kararı Frappe tarafına bağlandı. Karar yerel testlerden geçti. Karar canlı sunucuda denenmedi.

</details>

<details>
<summary>Üyelik henüz yoksa ne olur?</summary>

Modül bu durumu ayrı tutar. Örneğin şirket girişi tamamdır. Ama üyelik bilgisi henüz gelmemiştir. O zaman sonuç “hizmet sonucu bekleniyor” olur. İşlem o zamana kadar kapalı kalır.

</details>

<details>
<summary>Sınırlı bir hak iki kez kullanılabilir mi?</summary>

Hayır. Sınırlı hak tek kez kullanılır. Örneğin son boş lisans yeri iki ayrı istekle iki kez alınamaz.

</details>

<details>
<summary>İşlem sırasında kural değişirse ne olur?</summary>

O zaman eski “hazır” sonucu geçersiz olur. Modül işlemi yeni kuralla yeniden denetler.

</details>

<details>
<summary>Modül alan adının kuruluşa ait olduğunu denetler mi?</summary>

Bu DNS denetimi planlandı. DNS, alan adlarının kaydını tutan sistemdir. Denetimin kodu henüz yazılmadı. O zamana kadar istisna kaydı bir kanıt ister. Herkese açık e-posta servisleri şirket alan adı olarak kabul edilmez.

</details>
