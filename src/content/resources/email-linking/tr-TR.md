---
title: "E-posta adresi tek başına hesap bağlamaz"
summary: "Aynı e-posta adresi kanıt değildir. Bu rehber önceden ele geçirme saldırısını anlatır. Rehber {{PRODUCT_NAME}} ürününün beş koruma kuralını da anlatır."
slug: "e-posta-tek-basina-hesap-baglamaz"
status: "published"
---

## Aynı e-posta adresinin sorunu

Birçok sistem e-posta adresi aynıysa hesapları bağlar. Bu yol kolay görünür. Ama bu yol tehlikelidir. E-posta adresi yalnız iletinin nereye gideceğini söyler. Adres, kişinin o posta kutusuna sahip olduğunu kanıtlamaz.

Bu yüzden {{PRODUCT_NAME}} dış hesabı e-posta adresiyle bağlamaz. Dış hesap, kişinin Google gibi bir platformdaki hesabıdır. Bağı iki bilgi kurar. Birinci bilgi platformun adıdır. İkinci bilgi platformun kişiye verdiği değişmeyen numaradır.

## Önceden ele geçirme

Bu saldırının adı önceden ele geçirmedir. Yabancı biri sizden önce davranır. Bu kişi sizin e-posta adresinizle hesap açar. Sonra siz örneğin Google ile giriş yaparsınız. Sistem iki hesabı yalnız aynı adres yüzünden bağlayabilir. O zaman yabancı kişi hesabınıza girer.

## Beş kural

Keycloak bu kuralı ayrı bir giriş akışıyla uygular:

1. Platform e-postanın doğrulandığını bildirmelidir. Platform bildirmezse sistem girişi reddeder. Sistem hesap da açmaz.
2. Aynı e-postalı hesap yoksa sistem yeni hesap açar. Kişi e-posta adresini kendisi yazamaz.
3. Aynı e-postalı hesap varsa Keycloak kişiye sorar. Kişi bağlamayı onaylar.
4. Sonra kişi var olan hesabın parolasıyla yeniden giriş yapar.
5. E-posta eşleşmesi tek başına bağ kurmaz. E-postaya gelen bağlantı da bağ kurmaz.

## Parolası olmayan kişiler

Parolası olmayan kişi bu yolla hesap bağlayamaz. Bu kişi önce hesabına parola ekler. Bu kısıtlama bilinçlidir. Kısıtlamanın nedeni 4. adımdır. Bu adım var olan hesabın parolasını ister.

## Şirket sağlayıcısı da bildirmelidir

Şirket giriş sağlayıcısı, kuruluşun kendi giriş sistemidir. Bu sağlayıcı da e-postanın doğrulandığını bildirmelidir. Bildirmeyen sağlayıcı önceden ele geçirmeye açıktır.

Bir denetim komutu her şirket sağlayıcısını denetler. Komut şu durumlarda hata verir:

- Sağlayıcı e-postaya denetimsiz güvenir.
- Sağlayıcıda e-posta kuralı yoktur. Onaylı istisna kaydı da yoktur.
- İstisna kaydının süresi geçmiştir.

İstisna kaydını bir kişi ister. Başka bir kişi kaydı onaylar. Sosyal platform istisna alamaz.

Kuruluş şirket girişini zorunlu da kılabilir. Ayrıntıları [şirket girişini zorunlu kılma](solution:company-enforced-sign-in) sayfasında okuyun.

## Durum

Hesap bağlama kuralı yerel testten geçti. Kural canlı sunucuda denenmedi. Şirket sağlayıcısının denetimi ve istisna kaydı yazıldı. İkisi de yerel testten geçti. İki iş henüz eksiktir. Birinci iş şirket alan adının DNS ile denetlenmesidir. İkinci iş rolü veren üyelik kodudur. Facebook ve X kapalı kalır. Bu iki platform e-postanın doğrulandığını bildirmez.

<div data-embed="capabilities"></div>
