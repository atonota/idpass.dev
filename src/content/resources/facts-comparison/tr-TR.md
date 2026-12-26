---
title: "{{PRODUCT_NAME}}, Auth0 ve Okta karşılaştırması"
summary: "Bu not {{PRODUCT_NAME}} ürününü Auth0 ve Okta ile karşılaştırır. Not, {{PRODUCT_NAME}} ürününün eksiklerini de açıkça yazar."
slug: "auth0-okta-karsilastirma"
status: "published"
---

Auth0 ve Okta, uzun süredir çalışan barındırılan kimlik hizmetleridir. Bu tablo iki hizmetin belgelerini {{PRODUCT_NAME}} koduyla karşılaştırır.

Tabloyu {{date:2026-12-26}} günü denetledik. Auth0 ve Okta hücreleri resmî belgelere bağlanır. {{PRODUCT_NAME}} hücrelerinin kaynağı ürün deposudur: [{{PRODUCT_REPO}}](ext:productRepo). Ayrıntılar [teknik bilgiler sayfasındadır](resource:facts-specifications). Hizmetlerin planları ve işlevleri değişebilir. Karar vermeden önce belgelerine bakın.

| İşlev | {{PRODUCT_NAME}} | Auth0 | Okta |
| --- | --- | --- | --- |
| PKCE ile OIDC | Var | Var ([belge](ext:auth0Docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce)) | Var ([belge](ext:oktaDeveloper/guides/implement-grant-type/authcodepkce/main/)) |
| Uygulamaların SAML ile girişi | Yok | Var ([belge](ext:auth0Docs/authenticate/single-sign-on/outbound-single-sign-on/configure-auth0-saml-identity-provider)) | Var ([belge](ext:oktaHelp/en-us/content/topics/apps/apps_app_integration_wizard_saml.htm)) |
| SCIM ile kullanıcı aktarımı | Yok | Yalnız gelen yönde. Plan, kurumsal bağlantıları içermelidir ([belge](ext:auth0Docs/authenticate/protocols/scim)) | Var. Uygulamalara doğru gönderir ([belge](ext:oktaDeveloper/concepts/scim/)) |
| Geçiş anahtarı | Var | Var ([belge](ext:auth0Docs/authenticate/database-connections/passkeys)) | Var ([belge](ext:oktaHelp/oie/en-us/content/topics/identity-engine/authenticators/configure-passkeys.htm)) |
| Doğrulama uygulaması (TOTP) | Var | Var ([belge](ext:auth0Docs/secure/multi-factor-authentication/multi-factor-authentication-factors/configure-otp-notifications-for-mfa)) | Var ([belge](ext:oktaHelp/oie/en-us/content/topics/identity-engine/authenticators/google-authenticator.htm)) |
| Cihaz kodu akışı | Yok | Var ([belge](ext:auth0Docs/get-started/authentication-and-authorization-flow/device-authorization-flow)) | Var ([belge](ext:oktaDeveloper/guides/device-authorization-grant/main/)) |
| DPoP | Yok | Var ([belge](ext:auth0Docs/secure/sender-constraining/demonstrating-proof-of-possession-dpop)) | Var ([belge](ext:oktaDeveloper/guides/dpop/nonoktaresourceserver/main/)) |
| Yenileme belirtecinin döndürülmesi | Kodda bulunmadı | Var ([belge](ext:auth0Docs/secure/tokens/refresh-tokens/refresh-token-rotation)) | Var ([belge](ext:oktaDeveloper/guides/refresh-tokens/main/)) |
| OIDC Back-Channel Logout | Var | Var. Yalnız Enterprise planında ([belge](ext:auth0Docs/authenticate/login/logout/back-channel-logout)) | Belgede yok. Belgede ön kanaldan ortak çıkış anlatılır ([belge](ext:oktaDeveloper/guides/single-logout/openidconnect/main/)) |
| Açık kaynak kod | Var. MIT lisansı | Yok. Barındırılan hizmettir ([belge](ext:auth0Docs/deploy-monitor/deployment-options)) | Yok. Barındırılan hizmettir ([belge](ext:oktaHelp/oie/en-us/content/topics/reference/ref-prod-by-cell.htm)) |
| Veri bölgesi | Almanya veri merkezleri (AB) | Avustralya, Kanada, AB, Japonya, Birleşik Krallık ya da ABD ([belge](ext:auth0Docs/get-started/auth0-overview/create-tenants)) | ABD, AB, Avustralya, Japonya, Kanada ya da Hindistan ([belge](ext:oktaHelp/oie/en-us/content/topics/reference/ref-prod-by-cell.htm)) |

## {{PRODUCT_NAME}} bugün nerede geride?

- Uygulamalar SAML ile giriş yapamaz. İki hizmette de bu yol vardır.
- SCIM ile kullanıcı aktarımı yoktur. Cihaz kodu akışı ve DPoP da yoktur.
- Yenileme belirtecinin döndürülmesi kodda ayarlı değildir.
- Canlı giriş sunucusu tek bir kopyadır. Kaynak: IP-S01 kararı, [`ip-s01-yuk-ve-kurtarma-hedefi.md`](ext:productFile/docs/kararlar/ip-s01-yuk-ve-kurtarma-hedefi.md).
- Sertifika, dış denetim raporu ve dış sızma testi yoktur. Kaynak: IP-E11 kararı, [`ip-e11-kurumsal-hizmet-taahhudu.md`](ext:productFile/docs/kararlar/ip-e11-kurumsal-hizmet-taahhudu.md).
- Canlı ödeme henüz açık değildir. Kaynak: IP-U01 kararı, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).
- SMS yalnız deneme göndericisiyle gider. Kaynak: [`README.md`](ext:productFile/README.md#L860).
- E-postayla gelen giriş bağlantısı sunucuda çalışmaz. 0.1.0 sunucu kalıbı gereken eklentiyi kurmaz. Kaynak: [`Dockerfile`](ext:productFile/Dockerfile).

## {{PRODUCT_NAME}} nerede farklı?

- Ürünün kodu MIT lisansıyla açıktır. Herkes kodu okuyabilir ve denetleyebilir. Kaynak: [`LICENSE`](ext:productFile/LICENSE).
- OIDC Back-Channel Logout ürünün parçasıdır. Bu işlev için üst plan gerekmez. Kaynak: [`tests/id-13.test.mjs`](ext:productFile/tests/id-13.test.mjs).
- Fiyat listesi herkese açıktır. Her ay ilk 10.000 kullanıcı ücretsizdir. Kaynak: IP-U01 kararı, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).

## Öteki bilgi notları

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">{{PRODUCT_NAME}} nedir?</a></li>
<li><a href="resource:facts-features">{{PRODUCT_NAME}} neler yapar?</a></li>
<li><a href="resource:facts-specifications">{{PRODUCT_NAME}} teknik bilgileri</a></li>
<li><a href="resource:facts-architecture">{{PRODUCT_NAME}} hangi parçalardan oluşur?</a></li>
<li><a href="resource:facts-security">{{PRODUCT_NAME}} güvenlik bilgileri</a></li>
<li><a href="resource:facts-faq">{{PRODUCT_NAME}} hakkında sorular ve cevaplar</a></li>
<li><a href="resource:facts-releases">{{PRODUCT_NAME}} sürüm notları</a></li>
</ul>
