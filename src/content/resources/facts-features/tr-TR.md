---
title: "{{PRODUCT_NAME}} neler yapar?"
summary: "Bu not {{PRODUCT_NAME}} ürününün bugünkü işlevlerini sayar. Her işlevin yanında kaynak dosyası yazar."
slug: "neler-yapar"
status: "published"
---

Bu liste, ürün kodunun bugün yaptığı işleri sayar. Standartların listesi [teknik bilgiler sayfasındadır](resource:facts-specifications).

Bu bilgileri {{date:2026-12-26}} günü denetledik. Kaynak, herkese açık ürün deposudur: [{{PRODUCT_REPO}}](ext:productRepo). Her bilginin yanında kaynağı yazar.

## Giriş

- **Parolayla giriş, kayıt ve parola sıfırlama vardır.** Kaynak: [`README.md`](ext:productFile/README.md#L282).
- **Geçiş anahtarı vardır.** Geçiş anahtarı, parolanın yerine cihazdaki bir anahtarı kullanır. Kaybolan anahtarı yeni bir girişten sonra silebilirsiniz. Kaynak: [`README.md`](ext:productFile/README.md#L1164), [`tests/id-p298.test.mjs`](ext:productFile/tests/id-p298.test.mjs).
- **Var olan hesaplarla giriş yapılır.** Sunucu ayarında Google, Apple ve Microsoft açıktır. Facebook, LinkedIn ve X sonradan açılabilir. Kaynak: [`README.md`](ext:productFile/README.md#L702), [`tests/id-104.test.mjs`](ext:productFile/tests/id-104.test.mjs), [`providers/facebook.mjs`](ext:productFile/providers/facebook.mjs).
- **SAML ile şirket girişi vardır.** Şirketin kendi kimlik sağlayıcısı çalışanlarını içeri alır. Kaynak: [`tests/id-111.test.mjs`](ext:productFile/tests/id-111.test.mjs).
- **Şirket dizini bağlanabilir.** Bağlantı LDAPS kullanır ve yalnız okur. Bağlantı başlangıçta kapalıdır. Kaynak: [`tests/id-110.test.mjs`](ext:productFile/tests/id-110.test.mjs).

## İkinci adım

- **Doğrulama uygulaması vardır.** Uygulama her 30 saniyede 6 haneli yeni bir kod gösterir. Yöneticiler bu adımı kullanmak zorundadır. Bir kuruluş da bu adımı isteyebilir. Kaynak: [`README.md`](ext:productFile/README.md#L934), [`tests/id-09.test.mjs`](ext:productFile/tests/id-09.test.mjs).
- **Kurtarma kodları vardır.** Telefon kaybolursa bu kodlar hesabı açar. Kaynak: [`README.md`](ext:productFile/README.md#L1027).
- **Hassas işlemden önce yeni giriş istenebilir.** Uygulama önce yakın zamanda yapılmış bir giriş ister. Kaynak: [`README.md`](ext:productFile/README.md#L395).
- **Telefon numarası doğrulanır.** 6 haneli kod 5 dakika geçerlidir. SMS bugün yalnız deneme göndericisiyle gider. Kaynak: [`README.md`](ext:productFile/README.md#L860), [`tests/id-83.test.mjs`](ext:productFile/tests/id-83.test.mjs).

## Oturumlar

- **Hatalı girişler yavaşlatılır.** 5 yanlış paroladan sonra hesap 5 dakika bekler. Bekleme en çok 15 dakikaya çıkar. Hesap hiçbir zaman kalıcı olarak kapanmaz. Kaynak: [`README.md`](ext:productFile/README.md#L319), [`tests/id-11.test.mjs`](ext:productFile/tests/id-11.test.mjs).
- **Cihazlar ve oturumlar görünür.** Kişi oturumlarını görür. Kişi başka bir cihazdaki oturumu kapatabilir. Kişi bir cihazı unutturabilir. Kaynak: [`README.md`](ext:productFile/README.md#L291).
- **Çıkış her yere ulaşır.** Çıkış, bağlı her uygulamaya ve her tarayıcı sekmesine ulaşır. Kaynak: [`README.md`](ext:productFile/README.md#L679), [`tests/id-13.test.mjs`](ext:productFile/tests/id-13.test.mjs).

## Kuruluşlar

- **Kuruluşların doğrulanmış alan adları vardır.** E-posta alan adı, şirket girişini önerebilir. Öneri girişi kendiliğinden başlatmaz. Kaynak: [`README.md`](ext:productFile/README.md#L88), [`tests/id-p230.test.mjs`](ext:productFile/tests/id-p230.test.mjs).
- **Şirket bir kimliği kapatabilir.** Şirket bunun için imzalı bir ileti gönderir. Kaynak: [`README.md`](ext:productFile/README.md#L146), [`tests/id-23.test.mjs`](ext:productFile/tests/id-23.test.mjs).

## Yazılımcılar için

- **{{SDK_PACKAGE}} 0.1.0 paketi vardır.** Paketi sürüm dosyasından kurarsınız. Kaynak: [`docs/surum/0.1.0.md`](ext:productFile/docs/surum/0.1.0.md).
- **Birçok dil için örnek vardır.** Kaynak: [`sdk`](ext:productFile/sdk).
- **Masaüstü uygulamada giriş yapılır.** Masaüstü uygulama girişi sistemin tarayıcısıyla yapar. Canlı sunucuda bu yol için deneme kaydı yoktur. Kaynak: [`README.md`](ext:productFile/README.md#L585).

## Öteki bilgi notları

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">{{PRODUCT_NAME}} nedir?</a></li>
<li><a href="resource:facts-specifications">{{PRODUCT_NAME}} teknik bilgileri</a></li>
<li><a href="resource:facts-architecture">{{PRODUCT_NAME}} hangi parçalardan oluşur?</a></li>
<li><a href="resource:facts-security">{{PRODUCT_NAME}} güvenlik bilgileri</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 ve Okta karşılaştırması</a></li>
<li><a href="resource:facts-faq">{{PRODUCT_NAME}} hakkında sorular ve cevaplar</a></li>
<li><a href="resource:facts-releases">{{PRODUCT_NAME}} sürüm notları</a></li>
</ul>
