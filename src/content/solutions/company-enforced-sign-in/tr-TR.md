---
title: "Zorunlu şirket girişi"
summary: "Çalışanlarınız yalnız şirket girişiyle girer. Kişisel hesapla giremezler. İstisna ancak ikinci bir kişinin onayıyla açılır."
slug: "zorunlu-sirket-girisi"
status: "published"
demo: true
---

## Kimin için ve hangi sorun?

Bir şirket çalışanlarının nasıl giriş yaptığını yönetmek ister. Bir kişi şirketten ayrılır. Bilgi işlem ekibi bu kişinin şirket hesabını kapatır. Ama kişi kişisel Google hesabıyla girdiyse erişimi sürer.

İkinci risk, önceden ele geçirmedir. Önceden ele geçirme, başkasının e-postasıyla o kişiden önce hesap açmaktır. Bir sistem hesapları yalnız e-postayla bağlıyor olabilir. O zaman bu kişi sonra sizin hesabınızı ele geçirir.

## Önerdiğimiz yol

### Şirket girişini zorunlu kılın

Kuruluşunuz {{PRODUCT_NAME}} ürününde kendi şirket girişini zorunlu kılar. O zaman çalışanlarınız sosyal hesapla giremez. Bu kural bir role bağlıdır. Rolü üyelikten veren kod henüz yazılmadı.

### Hesapları e-postayla bağlamayın

{{PRODUCT_NAME}} dış hesabı platformun adıyla bağlar. Platformun değişmeyen kullanıcı numarasını da kullanır. Kural şöyle çalışır:

1. Platform e-postanın doğrulandığını bildirmezse sistem girişi reddeder.
2. Aynı e-postalı hesap yoksa yeni hesap açılır. Kişi e-posta adresini kendisi yazamaz.
3. Aynı e-postalı hesap varsa Keycloak kişiye sorar. Kişi bağlamayı onaylar.
4. Sonra kişi var olan hesabın parolasıyla yeniden giriş yapar.

E-postaya gelen bağlantı da hesap bağlamaz.

### İstisna için ikinci kişi gerekir

Şirketin giriş sistemi e-postanın doğrulandığını bildirmelidir. Bu kural yoksa Frappe'de bir istisna kaydı gerekir. Kaydı bir kişi ister. Başka bir kişi kaydı onaylar. Onaylanan kayıt değişmez ve silinmez. Değişiklik için yeni bir kayıt açılır. Sosyal platform hiçbir zaman istisna alamaz. Kayıttaki alan adı kuruluşa ait olmalıdır.

## Bu çözümün kullandığı özellikler

<div data-embed="capabilities"></div>

## Henüz eksik olan

Alan adının DNS ile denetlenmesi henüz planlandı. DNS, alan adlarının kaydını tutan sistemdir. O zamana kadar istisna kaydı bir kanıt ister. Hesap bağlamanın ayrıntılarını [E-posta neden hesap bağlamaz?](resource:email-linking) yazısında okuyun.
