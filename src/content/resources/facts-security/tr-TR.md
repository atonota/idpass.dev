---
title: "{{PRODUCT_NAME}} güvenlik bilgileri"
summary: "Bu not {{PRODUCT_NAME}} ürününün güvenlik kurallarını ve hizmet hedeflerini sayar. Sertifika ve dış sızma testi yoktur."
slug: "guvenlik-bilgileri"
status: "published"
---

Bu sayfa koddaki güvenlik kurallarını ve kayıtlı kararları sayar. Sayfa eksikleri de söyler.

Bu bilgileri {{date:2026-12-26}} günü denetledik. Kaynak, herkese açık ürün deposudur: [{{PRODUCT_REPO}}](ext:productRepo). Her bilginin yanında kaynağı yazar.

## Giriş

- **PKCE zorunludur.** PKCE, dönüş kodunun çalınmasını önler. Örtük akış ve parola izni kapalıdır. Kaynak: [`tests/id-06.test.mjs`](ext:productFile/tests/id-06.test.mjs), [`tests/headless.test.mjs`](ext:productFile/tests/headless.test.mjs).
- **Dönüş adresi tam olarak eşleşmelidir.** Uygulama bu adresi kendi ayarından okur. Uygulama adresi kullanıcıdan almaz. Kaynak: [`README.md`](ext:productFile/README.md#L13).
- **Hatalı girişler yavaşlatılır.** 5 yanlış paroladan sonra hesap 5 dakika bekler. Bekleme en çok 15 dakika sürer. Kaynak: [`tests/id-11.test.mjs`](ext:productFile/tests/id-11.test.mjs).
- **Yöneticiler ikinci adımı kullanır.** Yönetici parolayı ve doğrulama uygulamasının kodunu girer. Kaynak: [`README.md`](ext:productFile/README.md#L934).
- **Yönetim ekranı yalnız izinli ağlara açılır.** Bu ayar yoksa ekrana yalnız sunucunun kendisi ulaşır. Kaynak: [`Dockerfile`](ext:productFile/Dockerfile).

## Oturumlar

- **Sunucu paketlerinin oturum çerezleri korumalıdır.** Çerezler Secure, HttpOnly ve SameSite=Lax ayarını taşır. Kaynak: [`sdk/go/login.go`](ext:productFile/sdk/go/login.go#L102).
- **Tarayıcı istemcisi parola saklamaz.** Parola ekran durumuna hiç yazılmaz. Kaynak: [`README.md`](ext:productFile/README.md#L1).

## Yedek ve geri yükleme

- **Şifreli yedek geri yüklenebilir.** Geri yükleme aracı AES-256-GCM ile mühürlenmiş yedeği kabul eder. Kaynak: [`README.md`](ext:productFile/README.md#L1275).
- **Canlı sunucunun günlük yedeğini barındırma paneli alır.** Bu bilgi ürün sahibinden gelir. Ekip bu yedeği henüz görmedi. Kaynak: IP-S01 kararı, [`ip-s01-yuk-ve-kurtarma-hedefi.md`](ext:productFile/docs/kararlar/ip-s01-yuk-ve-kurtarma-hedefi.md).

## Hizmet hedefleri

IP-S01 kararı bu hedefleri koyar. Karar {{date:2026-12-25}} günü alındı. Kaynak: [`ip-s01-yuk-ve-kurtarma-hedefi.md`](ext:productFile/docs/kararlar/ip-s01-yuk-ve-kurtarma-hedefi.md).

| Hedef | Değer | Ölçüm |
| --- | --- | --- |
| Aylık çalışma oranı | En az %99,5 | Henüz ölçülmedi |
| Kurtarma süresi | En çok 4 saat | Denemede veritabanı 3,1 saniyede geri yüklendi |
| Veri kaybı | En çok 24 saat | Henüz ölçülmedi |

## Olaylar ve bildirimler

- **Olay provası yapıldı.** Prova {{date:2026-12-25}} günü deneme ortamında yapıldı. Kaynak: IP-B63 kararı, [`ip-b63-olay-mudahalesi-provasi.md`](ext:productFile/docs/kararlar/ip-b63-olay-mudahalesi-provasi.md).
- **Güvenlik açığını gizli formla bildirin.** Form [güven merkezindedir](page:trust#report).

## Neler yok?

- **Sertifika ve dış denetim raporu yoktur.** Kaynak: IP-E11 kararı, [`ip-e11-kurumsal-hizmet-taahhudu.md`](ext:productFile/docs/kararlar/ip-e11-kurumsal-hizmet-taahhudu.md).
- **Dış sızma testi yapılmadı.** Sızma testi, saldırı benzeri bir güvenlik denemesidir. Kaynak: IP-E11 kararı, [`ip-e11-kurumsal-hizmet-taahhudu.md`](ext:productFile/docs/kararlar/ip-e11-kurumsal-hizmet-taahhudu.md).

## Öteki bilgi notları

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">{{PRODUCT_NAME}} nedir?</a></li>
<li><a href="resource:facts-features">{{PRODUCT_NAME}} neler yapar?</a></li>
<li><a href="resource:facts-specifications">{{PRODUCT_NAME}} teknik bilgileri</a></li>
<li><a href="resource:facts-architecture">{{PRODUCT_NAME}} hangi parçalardan oluşur?</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 ve Okta karşılaştırması</a></li>
<li><a href="resource:facts-faq">{{PRODUCT_NAME}} hakkında sorular ve cevaplar</a></li>
<li><a href="resource:facts-releases">{{PRODUCT_NAME}} sürüm notları</a></li>
</ul>
