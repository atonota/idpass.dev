---
title: "{{PRODUCT_NAME}} hakkında sorular ve cevaplar"
summary: "Bu not {{PRODUCT_NAME}} hakkındaki sık sorulara kısa cevap verir. Her cevabın yanında kaynağı yazar."
slug: "sorular-ve-cevaplar"
status: "published"
---

Bu sayfa sık sorulan sorulara kısa cevap verir. Her cevap aşağıdaki tarihte doğrudur.

Bu bilgileri {{date:2026-12-26}} günü denetledik. Kaynak, herkese açık ürün deposudur: [{{PRODUCT_REPO}}](ext:productRepo). Her bilginin yanında kaynağı yazar.

<details>
<summary>{{PRODUCT_NAME}} nedir?</summary>

{{PRODUCT_NAME}}, uygulamalar için ortak bir giriş hizmetidir. Uygulamalar hizmete OpenID Connect ile bağlanır.

</details>

<details>
<summary>{{PRODUCT_NAME}} hangi standartları destekler?</summary>

Hizmet PKCE ile OpenID Connect kullanır. Geçiş anahtarı, doğrulama uygulaması kodu ve OIDC Back-Channel Logout vardır. Şirket girişi için SAML ve LDAPS vardır. Her standardın kaynağı [teknik bilgiler sayfasında](resource:facts-specifications) yazar.

</details>

<details>
<summary>Uygulamalar SAML ile giriş yapabilir mi?</summary>

Hayır. SAML yalnız şirketin kimlik sağlayıcısına doğru çalışır. Uygulamalar OpenID Connect ile bağlanır.

</details>

<details>
<summary>Kod açık kaynak mı?</summary>

Evet. Ürünün kodu herkese açıktır. Kod MIT lisansıyla yayımlanır. Kaynak: [`LICENSE`](ext:productFile/LICENSE).

</details>

<details>
<summary>{{PRODUCT_NAME}} nerede çalışır?</summary>

Hizmet Almanya’daki veri merkezlerinde çalışır. Hizmet verenlerin adları [alt veri işleyenler sayfasında](page:subprocessors) yazar.

</details>

<details>
<summary>{{PRODUCT_NAME}} ne kadar tutar?</summary>

Her ay ilk 10.000 kullanıcı ücretsizdir. Sonraki her 1.000 kullanıcı 2 ABD dolarıdır. Kendi markanız ayda 19 ABD dolarıdır. Her kurumsal bağlantı ayda 49 ABD dolarıdır. Fiyatlara KDV dahil değildir. Kaynak: IP-U01 kararı, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).

</details>

<details>
<summary>Bugün internetten ödeme yapabilir miyim?</summary>

Henüz yapamazsınız. Canlı ödeme ayrı bir onaydan sonra açılır. Kaynak: IP-U01 kararı, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).

</details>

<details>
<summary>{{PRODUCT_NAME}} ürününün güvenlik sertifikası var mı?</summary>

Hayır. Sertifika, dış denetim raporu ve dış sızma testi yoktur. Kaynak: IP-E11 kararı, [`ip-e11-kurumsal-hizmet-taahhudu.md`](ext:productFile/docs/kararlar/ip-e11-kurumsal-hizmet-taahhudu.md).

</details>

<details>
<summary>Güvenlik açığını nasıl bildiririm?</summary>

[Güven merkezindeki](page:trust#report) gizli formu kullanın. Güvenlik açığını herkese açık kayıt olarak yazmayın.

</details>

<details>
<summary>Güncel sürüm hangisi?</summary>

Güncel sürüm 0.1.0’dır. Bu sürüm 25 Aralık 2026 Cuma günü yayımlandı. Değişiklikler [sürüm notlarında](resource:facts-releases) yazar.

</details>

## Öteki bilgi notları

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">{{PRODUCT_NAME}} nedir?</a></li>
<li><a href="resource:facts-features">{{PRODUCT_NAME}} neler yapar?</a></li>
<li><a href="resource:facts-specifications">{{PRODUCT_NAME}} teknik bilgileri</a></li>
<li><a href="resource:facts-architecture">{{PRODUCT_NAME}} hangi parçalardan oluşur?</a></li>
<li><a href="resource:facts-security">{{PRODUCT_NAME}} güvenlik bilgileri</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 ve Okta karşılaştırması</a></li>
<li><a href="resource:facts-releases">{{PRODUCT_NAME}} sürüm notları</a></li>
</ul>
