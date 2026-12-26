---
title: "{{PRODUCT_NAME}} teknik bilgileri"
summary: "Bu not {{PRODUCT_NAME}} ürününün desteklediği standartları sayar. Not, eksik standartları da kaynaklarıyla yazar."
slug: "teknik-bilgiler"
status: "published"
---

Bu tablo standartları ve koddaki durumlarını gösterir. “Yok” yazan standart bugün kodda bulunmaz.

Bu bilgileri {{date:2026-12-26}} günü denetledik. Kaynak, herkese açık ürün deposudur: [{{PRODUCT_REPO}}](ext:productRepo). Her bilginin yanında kaynağı yazar.

| Standart ya da konu | {{PRODUCT_NAME}} içindeki durum | Kaynak |
| --- | --- | --- |
| OpenID Connect (OIDC) | Var. Yetki kodu akışı kullanılır. | [`README.md`](ext:productFile/README.md#L13) |
| PKCE (RFC 7636) | Zorunlu. Yöntem S256 olur. | [`tests/id-06.test.mjs`](ext:productFile/tests/id-06.test.mjs) |
| Örtük akış ve parola izni | Kapalı. | [`tests/headless.test.mjs`](ext:productFile/tests/headless.test.mjs) |
| İmza anahtarının değişmesi | Belirteç denetimi yeni imza anahtarını izler. | [`tests/id-197.test.mjs`](ext:productFile/tests/id-197.test.mjs) |
| Yenileme belirtecinin döndürülmesi | Kodda bulunmadı. | - |
| OIDC Back-Channel Logout 1.0 | Var. | [`tests/id-13.test.mjs`](ext:productFile/tests/id-13.test.mjs) |
| Geçiş anahtarı (WebAuthn) | Var. Kişinin cihazda doğrulanması zorunludur. | [`tests/id-62.test.mjs`](ext:productFile/tests/id-62.test.mjs) |
| Doğrulama uygulaması kodu (TOTP, RFC 6238) | 6 hane, 30 saniye. | [`tests/id-09.test.mjs`](ext:productFile/tests/id-09.test.mjs) |
| SAML 2.0 | Yalnız şirketin kimlik sağlayıcısına doğru çalışır. Uygulamalar SAML ile giriş yapamaz. | [`tests/id-111.test.mjs`](ext:productFile/tests/id-111.test.mjs) |
| TLS üzerinden LDAP (LDAPS) | Yalnız okuyan dizin bağlantısı. Başlangıçta kapalıdır. | [`tests/id-110.test.mjs`](ext:productFile/tests/id-110.test.mjs) |
| SCIM ile kullanıcı aktarımı | Yok. | - |
| Güvenlik olayı belirteci (RFC 8417, RFC 8935) | Var. Bir kimliği kapatmak için kullanılır. | [`tests/id-23.test.mjs`](ext:productFile/tests/id-23.test.mjs) |
| Masaüstü uygulamalar (RFC 8252) | Var. Giriş sistemin tarayıcısıyla yapılır. | [`tests/id-99.test.mjs`](ext:productFile/tests/id-99.test.mjs) |
| Cihaz kodu akışı (RFC 8628) | Yok. | - |
| DPoP (RFC 9449) | Yok. | - |
| Giriş ekranının dilleri | Türkçe, İngilizce ve Arapça. Arapça sağdan sola yazılır. | [`README.md`](ext:productFile/README.md#L576) |
| Giriş adresi | `{{LOGIN_HOST}}` | [`sdk/bootstrap.mjs`](ext:productFile/sdk/bootstrap.mjs) |
| Lisans | MIT | [`LICENSE`](ext:productFile/LICENSE) |

Bu standartların kişiye ne sağladığını [işlevler sayfası](resource:facts-features) anlatır.

## Öteki bilgi notları

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">{{PRODUCT_NAME}} nedir?</a></li>
<li><a href="resource:facts-features">{{PRODUCT_NAME}} neler yapar?</a></li>
<li><a href="resource:facts-architecture">{{PRODUCT_NAME}} hangi parçalardan oluşur?</a></li>
<li><a href="resource:facts-security">{{PRODUCT_NAME}} güvenlik bilgileri</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 ve Okta karşılaştırması</a></li>
<li><a href="resource:facts-faq">{{PRODUCT_NAME}} hakkında sorular ve cevaplar</a></li>
<li><a href="resource:facts-releases">{{PRODUCT_NAME}} sürüm notları</a></li>
</ul>
