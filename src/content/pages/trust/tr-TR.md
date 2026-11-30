---
title: "Güven merkezi"
nav: "Güven merkezi"
summary: "{{PRODUCT_NAME}} ürününde güvenliği, veri korumayı ve işletimi nasıl ele aldığımızı anlatır. Güvenlik açığını da buradan bildirirsiniz."
path: "/guven-merkezi"
status: "published"
demo: true
---

Güven, herkesin denetleyebildiği kurallarla kurulur. Bu sayfa {{PRODUCT_NAME}} ürününü hangi ilkelerle yaptığımızı anlatır. {{PRODUCT_NAME}} henüz canlıda değildir. Bu yüzden aşağıdaki kurallar ürünün gereksinimleridir. Gereksinim, ürünün karşılaması gereken koşuldur. Bu kurallar çalışan bir hizmeti anlatmaz.

## Bilgi güvenliği yaklaşımımız

Güvenlik kuralları [rehberdeki ürün sayfasından](ext:guidelineProduct) gelir. Her özelliğin bugünkü durumunu [ürün sayfası](product:idp-pass) gösterir.

- **E-posta bağlantısı hesabı ele vermez.** Sistem herkese aynı yanıtı verir. Bu yanıt “E-postanızı kontrol edin.” cümlesidir. Böylece kimse bir hesabın olup olmadığını öğrenemez.
- **Yöneticiler güçlü giriş kullanır.** Yönetici geçiş anahtarı ya da donanım anahtarı kullanır. Geçiş anahtarı, parolanın yerine geçen dijital bir anahtardır. Hassas bir işlemden önce sistem kimliği yeniden doğrular.
- **Hesap kurtarma ayrı bir incelemedir.** E-posta erişimi tek başına hesabı kurtarmaz. Yüz kontrolü de tek başına yetmez.
- **Kayıtlı cihaz kimlik kanıtı değildir.** Bir cihazı unutursanız o cihazdaki oturumlar kapanır.
- **Hesap değiştirmek kimlikleri birleştirmez.** Açık bir sekme eski hesabın yetkisiyle işlem yapamaz.
- **Destek çalışanı zorunlu koşulları atlayamaz.** Bir koşul eksikse destek de “hazır” sonucu veremez.

Bunlara teknik kurallar da eklenir. Oturum çerezi, girişinizi hatırlayan küçük bir kayıttır. Sayfadaki programlar bu çerezi okuyamaz. Çerez yalnız şifreli bağlantıda gönderilir. Giriş akışı PKCE kullanır. PKCE, giriş kodunun yolda çalınmasını önleyen bir korumadır. Dönüş adresi izin verilen adresle tam olarak eşleşmelidir.

<h2 id="report">Güvenlik açığı bildirin</h2>

Bir güvenlik açığı mı buldunuz? Açığı lütfen gizli yoldan bildirin. Açığı herkese açık bir konu olarak yazmayın. Böylece açığı başkaları öğrenmeden kapatabiliriz.

<div data-embed="security-report"></div>

## Veri koruma

Platformun verileri Hetzner sunucularında durur. Ham belge ve yüz verisi karar kaydına kopyalanmaz. Karar kaydı, doğrulamanın sonucunu tutan kayıttır. Dış doğrulama sağlayıcısının verileri ayrı durur. Bu verilerin bölgesi sağlayıcı seçilince belli olur.

Müşterilerimiz adına veriyi nasıl işlediğimizi [veri işleme sözleşmesi](page:data_processing) özetler. Bu işe katılan hizmet sağlayıcılar [alt veri işleyenler](page:subprocessors) listesindedir.

## İşletim ve destek

Değişiklikler dört ortamdan geçer. Bu ortamlar alpha, beta, rc ve canlı ortamdır. Ürün açılınca şu hedefler geçerli olacak:

| Hedef | İşletme | Kurumsal |
|---|---|---|
| Aylık çalışma oranı | %99,9 | %99,95 |
| Planlı bakım duyurusu | 7 gün önce | 14 gün önce |
| Kesintiden sonra açılma süresi | 4 saat | 1 saat |
| En çok veri kaybı | 1 saatlik veri | 15 dakikalık veri |

İşletimle ilgili sorularınız için [destek sayfasına](page:support) bakın.

## Sertifikalar ve denetimler

Güvenlik yönetimimizi bağımsız kuruluşlar düzenli olarak denetler.

- **ISO/IEC 27001 (Demo).** Bu belge bilgi güvenliği yönetimini kapsar.
- **ISO/IEC 27701 (Demo).** Bu belge kişisel veri yönetimini kapsar.
- **Sızma testi (Demo).** Dış bir uzman sistemi yılda bir kez saldırgan gözüyle dener.

Müşteriler denetim raporlarını isteyebilir. Raporlar gizlilik sözleşmesi imzalandıktan sonra verilir.

<h2 id="licences">Lisanslar</h2>

| Parça | Lisans |
|---|---|
| {{PRODUCT_NAME}} ürününün kendi kodu | MIT |
| Keycloak | Apache-2.0 |
| Başka projelerden çatallanan kod | O projenin lisansı |
| Outfit ve JetBrains Mono yazı tipleri | SIL Open Font License 1.1 |

Keycloak'ın kodu kopyalanmaz ve değiştirilmez. Ürün, Keycloak'ın eklenti yollarını kullanır. Çatal, bir projenin ayrı yolda geliştirilen kopyasıdır. Çatal her zaman kendi lisansını korur. Örneğin bir olay eklentisi Apache-2.0 lisanslı bir çataldır. Bu site Outfit ve JetBrains Mono yazı tiplerini kullanır.
