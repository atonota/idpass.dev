---
title: "{{PRODUCT_NAME}}"
summary: "Uygulamalarınız için ortak giriş kapısı. Ürün Keycloak üzerine kurulur. Kimin girdiğine ve neyi yapabileceğine ayrı ayrı karar verir."
slug: "idp-pass"
status: "published"
demo: true
---

## {{PRODUCT_NAME}} hangi sorunu çözer?

Birçok uygulama kendi girişini kendisi yazar. O zaman her uygulama kendi parolalarını ve kurallarını saklar. Bu iş zaman alır. Güvenlik açıkları da doğar.

{{PRODUCT_NAME}} uygulamalar için ortak bir giriş kapısıdır. Kişi bir kez giriş yapar. Sonra birçok uygulamayı kullanır. Ürünü SaaS olarak biz işletiriz. Başka şirketler de ürünü ücret karşılığında kendi uygulamalarında kullanabilecek.

Ürün iki soruyu birbirinden ayırır. Keycloak kişinin kim olduğunu denetler. Ürünün Frappe tarafı kişinin bir işlemi yapıp yapamayacağını denetler.

<div data-embed="capabilities"></div>

## Bağlantı ve uyumluluk

- **OIDC.** Uygulamanız {{PRODUCT_NAME}} ürününe sıradan bir OIDC istemcisi olarak bağlanır. OIDC, uygulamaların girişi doğrulamak için kullandığı açık bir kuraldır.
- **Keycloak.** Keycloak girişi, giriş yöntemlerini ve oturumları yönetir. Keycloak'ın kodu değişmez.
- **Frappe.** Frappe tarafı üyelikleri ve işlem kararlarını yönetir. Bu taraf corecore SDK ile tamamlanacak.
- **corecore.** corecore varsayılan giriş olarak {{PRODUCT_NAME}} ürününü kullanır. Giriş sağlayıcısı değiştirilebilir. Ayrıntılar [corecore.dev](ext:corecoreDev) sitesindedir.
- **Adresler.** Giriş ekranı `{{LOGIN_HOST}}` adresinde çalışacak. Program kapısı `{{API_HOST}}` adresinde çalışacak. İki adres de ayardan gelir. DNS kaydı henüz yok.

Ayrıntıları [Uygulamayı OIDC ile bağlayın](resource:connect-oidc) rehberinde okuyun.

## Fiyatlar

Fiyatlar avro cinsindendir. KDV fiyata dahil değildir. Ödeme her ay alınır.

<div data-embed="pricing"></div>

<div data-embed="testimonials"></div>

## Sık sorulan sorular

<details>
<summary>{{PRODUCT_NAME}} ürününü bugün kullanabilir miyim?</summary>

Henüz kullanamazsınız. Ürün canlıda değildir. Bu sayfadaki her özellik bugünkü durumunu gösterir.

</details>

<details>
<summary>Hangi hesaplarla giriş yapabilirim?</summary>

Önce Google, Apple ve LinkedIn ile giriş yapabilirsiniz. Facebook ve X kapalı kalır. Bu iki platform e-postanın doğrulandığını bildirmez. Ek denetim bitince açılırlar.

</details>

<details>
<summary>Giriş yapan herkes her işi yapabilir mi?</summary>

Hayır. Giriş yetki değildir. Örneğin kişinin kuruluş üyeliği yoksa o kuruluşta sipariş veremez.

</details>

<details>
<summary>Biri benim e-postamla hesap açabilir mi?</summary>

Hayır. E-posta adresi tek başına hesap bağlamaz. Hesap bağlamak için sizin onayınız gerekir. Var olan hesabınızın parolası da gerekir.

</details>

<details>
<summary>Veriler nerede durur?</summary>

Platformun verileri Hetzner sunucularında durur. Dış doğrulama sağlayıcısının verileri ayrı durur. Bu verilerin bölgesi sağlayıcı seçilince belli olur.

</details>

<details>
<summary>Kod açık kaynak mı?</summary>

Evet. Ürünün kendi kodu MIT lisanslıdır. Keycloak Apache-2.0 lisanslıdır.

</details>

<details>
<summary>{{PRODUCT_NAME}} ile corecore arasında nasıl bir bağ var?</summary>

corecore girişi {{PRODUCT_NAME}} ürününden alır. {{PRODUCT_NAME}} ürününün Frappe tarafı corecore SDK ile yapılır. İki ürün bilerek birbirine bağlıdır.

</details>

<details>
<summary>Planımı sonra değiştirebilir miyim?</summary>

Evet. Her ayın başında başka bir plana geçebilirsiniz.

</details>
