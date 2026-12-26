---
title: "{{PRODUCT_NAME}} nedir?"
summary: "Bu kısa not {{PRODUCT_NAME}} ürününü tanıtır. Not, yayımlayan şirketi, kodu ve fiyatı da yazar."
slug: "idp-pass-nedir"
status: "published"
---

{{PRODUCT_NAME}}, uygulamalar için ortak bir giriş hizmetidir. Uygulamalar bu hizmete OpenID Connect ile bağlanır. OpenID Connect, kısaca OIDC, girişi denetleyen açık bir standarttır. Giriş ekranı `{{LOGIN_HOST}}` adresinde çalışır.

Bu bilgileri {{date:2026-12-26}} günü denetledik. Kaynak, herkese açık ürün deposudur: [{{PRODUCT_REPO}}](ext:productRepo). Her bilginin yanında kaynağı yazar.

## Kısaca

- **Hizmet kişiyi doğrular.** Hizmet, kişinin kim olduğunu doğrular. Kişinin ne yapabileceğine her uygulama kendisi karar verir. Giriş yapmak tek başına yetki vermez. Kaynak: [`README.md`](ext:productFile/README.md).
- **Uygulama OIDC ile bağlanır.** Uygulama bir OIDC istemcisi olarak bağlanır. Bağlantı yetki kodu akışını ve PKCE korumasını kullanır. Kaynak: [`README.md`](ext:productFile/README.md#L13).
- **Siteyi bir şirket yayımlar.** Bu siteyi AtonotA Arge Teknolojileri A.Ş. yayımlar. AtonotA, {{PRODUCT_NAME}} ve corecore ürünlerinin bağlı olduğu şirkettir. Ayrıntılar [hakkımızda sayfasındadır](page:company).
- **Kod herkese açıktır.** Kod MIT lisansıyla yayımlanır. Kaynak: [`LICENSE`](ext:productFile/LICENSE).
- **Güncel sürüm 0.1.0'dır.** Bu sürüm {{date:2026-12-25}} günü yayımlandı. Kaynak: [0.1.0 sürümü](ext:productRelease).
- **Giriş ekranı üç dil bilir.** Ekran Türkçe, İngilizce ve Arapça gösterilir. Kaynak: [`README.md`](ext:productFile/README.md#L576).
- **Her ay ilk 10.000 kullanıcı ücretsizdir.** Sonraki her 1.000 kullanıcı 2 ABD dolarıdır. Kaynak: IP-U01 kararı, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md). Fiyatlar [ürün sayfasında da yazar](product:idp-pass#fiyatlar).

## Ne değildir?

- Hizmet, uygulamanızın yetki sistemi değildir. İşlem kurallarınız uygulamanızda kalır.
- Hizmet bugün canlı ödeme almaz. Canlı ödeme ayrı bir onaydan sonra açılır. Kaynak: IP-U01 kararı, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).

## Öteki bilgi notları

<ul class="link-list" role="list">
<li><a href="resource:facts-features">{{PRODUCT_NAME}} neler yapar?</a></li>
<li><a href="resource:facts-specifications">{{PRODUCT_NAME}} teknik bilgileri</a></li>
<li><a href="resource:facts-architecture">{{PRODUCT_NAME}} hangi parçalardan oluşur?</a></li>
<li><a href="resource:facts-security">{{PRODUCT_NAME}} güvenlik bilgileri</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 ve Okta karşılaştırması</a></li>
<li><a href="resource:facts-faq">{{PRODUCT_NAME}} hakkında sorular ve cevaplar</a></li>
<li><a href="resource:facts-releases">{{PRODUCT_NAME}} sürüm notları</a></li>
</ul>
