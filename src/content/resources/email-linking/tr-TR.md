---
title: "E-posta adresi tek başına hesap bağlamaz"
summary: "Aynı e-posta adresi hiçbir şeyi kanıtlamaz. Bu rehber, önceden ele geçirme saldırısının nasıl işlediğini ve {{PRODUCT_NAME}} ürününün bu saldırının yolunu beş kuralla nasıl kestiğini anlatır."
slug: "e-posta-tek-basina-hesap-baglamaz"
status: "published"
---

## Aynı e-posta adresinin sorunu

Birçok sistem, e-posta adresi eşleştiği anda hesapları birbirine bağlar. Bu yol rahat görünür ama tehlikelidir. E-posta adresi bir anahtara değil, bir ev adresine benzer. İletinin nereye gideceğini söyler, kişinin o posta kutusunun sahibi olduğunu kanıtlamaz.

Bu yüzden {{PRODUCT_NAME}}, dış bir hesabı asla e-posta adresi üzerinden bağlamaz. Dış hesap, örneğin kişinin Google'daki hesabıdır. Bağ iki başka bilgiye dayanır: platformun adına ve platformun kişiye verdiği değişmeyen numaraya.

## Önceden ele geçirme

Uzmanlar bu saldırıya “önceden ele geçirme” der. Saldırı sessizce başlar. Yabancı biri, siz daha hesap açmadan sizin e-posta adresinizle bir hesap açar. Bir süre sonra siz hiçbir şeyden kuşkulanmadan, örneğin Google ile giriş yaparsınız. Sistem iki hesabı yalnızca adresler aynı diye bağlarsa yabancı kişi kendini bir anda hesabınızın içinde bulur.

## Beş kural

Kimlik ve erişim yönetimi (IAM) katmanı bu ilkeyi ayrı bir giriş akışında uygular. Orada olup bitenleri beş kural belirler:

1. Platform, e-posta adresinin doğrulandığını bildirmek zorundadır. Bu bildirim yoksa sistem girişi reddeder ve hesap açmaz.
2. Bu e-posta adresiyle açılmış bir hesap yoksa yeni bir hesap açılır. Kişi bu sırada e-posta adresini kendisi yazamaz.
3. Bu e-posta adresiyle açılmış bir hesap zaten varsa kimlik katmanı önce kişiye sorar. Kişi bağlamayı onaylar.
4. Ardından kişi, var olan hesabın parolasıyla yeniden giriş yapar.
5. Aynı e-posta adresi tek başına asla bağ kurmaz. E-postayla gelen bir bağlantı da bağ kurmaz.

## Parolası olmayan kişiler

Parolası olmayan biri bu yoldan hesap bağlayamaz. Önce hesabına bir parola eklemesi gerekir. Bu bir dikkatsizlik değil, bilinçli bir seçimdir. Nedeni 4. kuraldır: bu kural var olan hesabın parolasını ister. Parola yoksa tam da bu kanıt eksik kalır.

## Şirket sağlayıcısı da doğrulamayı bildirmelidir

Şirket giriş sağlayıcısı, bir kuruluşun kendi giriş sistemidir. Aynı yükümlülük onun için de geçerlidir: o da e-posta adresinin doğrulandığını bildirmelidir. Bu bildirimi yapmayan bir sağlayıcı, önceden ele geçirmeye kapıyı aralık bırakır.

Bir denetim komutu şirket sağlayıcılarını tek tek elden geçirir. Komut şu durumlarda hata verir:

- Sağlayıcı e-posta adreslerine denetlemeden güvenir.
- Ne bir e-posta kuralı ne de onaylanmış bir istisna kaydı vardır.
- İstisna kaydının süresi dolmuştur.

Her istisna dört göz ilkesine uyar. Kaydı bir kişi ister, başka bir kişi onaylar. Sosyal platformlar hiçbir zaman istisna alamaz.

Bir kuruluş şirket girişini zorunlu da kılabilir. Ayrıntıları [şirket girişini zorunlu kılma](solution:company-enforced-sign-in) sayfasında bulabilirsiniz.

## Durum

Hesap bağlama kuralı yerel testlerden geçti ama canlı bir sunucuda henüz denenmedi. Şirket sağlayıcılarının denetimi ve istisna kaydı yazıldı ve yerel ortamda test edildi. İki parça hâlâ eksik: şirket alan adının DNS ile denetlenmesi ve üyeliğe göre gerekli rolü veren kod. Facebook ve X kapalı kalır, çünkü bu iki platform e-posta adresinin doğrulanıp doğrulanmadığını bildirmez.

<div data-embed="capabilities"></div>
