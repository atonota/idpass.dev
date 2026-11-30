---
title: "Bütün uygulamalarınız için tek giriş"
nav: "Ana sayfa"
summary: "{{PRODUCT_NAME}} Keycloak üzerine kurulan ortak giriş kapısıdır. Kimin girdiğine ve neyi yapabileceğine ayrı ayrı karar verir."
path: ""
status: "published"
demo: true
---

<h2 id="permission">Giriş yetki değildir</h2>

Bir kişi giriş yapmış olabilir. Bu, kişinin her işlemi yapabileceği anlamına gelmez. Örneğin kişinin kuruluş üyeliği yoksa o kuruluşta sipariş veremez.

{{PRODUCT_NAME}} bu yüzden iki soruyu ayrı yanıtlar. Keycloak kişinin kim olduğunu doğrular. Frappe tarafı kişinin bu işlemi yapıp yapamayacağına karar verir. Ayrıntılar [Giriş yetki değildir](resource:signing-in-not-permission) rehberindedir.

<h2 id="steps">Dört adımda giriş</h2>

1. **Düğmeye basarsınız.** Uygulamada “{{PRODUCT_NAME}} ile giriş yapın” düğmesine basarsınız.
2. **Giriş ekranı açılır.** Adres çubuğunda `{{LOGIN_HOST}}` adresi görünür.
3. **Kimliğinizi doğrularsınız.** Parolanızı, e-posta bağlantısını ya da bildiğiniz bir hesabı kullanırsınız.
4. **Uygulamaya dönersiniz.** Uygulama işlem izninizi ayrıca sorar.

<div data-embed="stats"></div>

<div data-embed="logos"></div>

<div data-embed="testimonials"></div>
