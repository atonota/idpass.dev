---
title: "{{PRODUCT_NAME}} hangi parçalardan oluşur?"
summary: "Bu not {{PRODUCT_NAME}} ürününün beş parçasını anlatır. Not, bir girişin yolunu da adım adım gösterir."
slug: "parcalar"
status: "published"
---

{{PRODUCT_NAME}} beş parçadan oluşur. Her parçanın tek bir işi vardır.

Bu bilgileri {{date:2026-12-26}} günü denetledik. Kaynak, herkese açık ürün deposudur: [{{PRODUCT_REPO}}](ext:productRepo). Her bilginin yanında kaynağı yazar.

## Parçalar

1. **Kimlik katmanı kişiyi denetler.** Açık kaynaklı bir kimlik yazılımı, kişinin kim olduğunu denetler. Bu yazılımın koduna dokunulmaz. Ürün, yazılımın kendi eklenti yollarıyla iki küçük eklenti ekler. Kaynak: [`spi`](ext:productFile/spi), [`Dockerfile`](ext:productFile/Dockerfile).
2. **Giriş ve e-posta ekranları ürüne aittir.** Ürünün kendi ekranları üç dilde çalışır. Kaynak: [`theme`](ext:productFile/theme).
3. **Uygulama katmanı yetkiye karar verir.** Bu katman üyelikleri tutar. Bu katman işlemlere karar verir. Katman corecore SDK ile kurulur. Ayrıntılar [ürün sayfasındadır](product:idp-pass).
4. **Yönetim paneli satışı yönetir.** Panel teklifleri, faturaları, uygulamaları ve ödemeleri yönetir. Kaynak: [`control`](ext:productFile/control), IP-U01 kararı, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).
5. **SDK uygulamayı bağlar.** SDK, yazılımcının kullandığı hazır bir pakettir. {{SDK_PACKAGE}} paketi uygulamayı hizmete bağlar. Kaynak: [`docs/surum/0.1.0.md`](ext:productFile/docs/surum/0.1.0.md).

## Bir girişin yolu

1. Kişi uygulamanızda giriş düğmesine basar.
2. Tarayıcı `{{LOGIN_HOST}}` adresindeki giriş ekranını açar.
3. Kimlik katmanı parolayı, geçiş anahtarını ya da dış hesabı denetler.
4. Tarayıcı tek kullanımlık bir kodla uygulamanıza döner. PKCE bu kodu korur.
5. Uygulamanız kodu belirteçlerle değiştirir. Uygulamanız belirteçlerin imzasını denetler.
6. Uygulama katmanı, kişinin işlemi yapıp yapamayacağına karar verir.

Bu adımları [OIDC rehberi](resource:connect-oidc) kendi uygulamanız için anlatır.

## Nerede çalışır?

- Canlı giriş sunucusu tek bir kopyadır. Veritabanı aynı makinede çalışır. Kaynak: IP-S01 kararı, [`ip-s01-yuk-ve-kurtarma-hedefi.md`](ext:productFile/docs/kararlar/ip-s01-yuk-ve-kurtarma-hedefi.md).
- Sunucular Almanya'daki veri merkezlerindedir. Almanya, Avrupa Birliği ülkesidir. Ayrıntılar [alt veri işleyenler sayfasındadır](page:subprocessors).

## Öteki bilgi notları

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">{{PRODUCT_NAME}} nedir?</a></li>
<li><a href="resource:facts-features">{{PRODUCT_NAME}} neler yapar?</a></li>
<li><a href="resource:facts-specifications">{{PRODUCT_NAME}} teknik bilgileri</a></li>
<li><a href="resource:facts-security">{{PRODUCT_NAME}} güvenlik bilgileri</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 ve Okta karşılaştırması</a></li>
<li><a href="resource:facts-faq">{{PRODUCT_NAME}} hakkında sorular ve cevaplar</a></li>
<li><a href="resource:facts-releases">{{PRODUCT_NAME}} sürüm notları</a></li>
</ul>
