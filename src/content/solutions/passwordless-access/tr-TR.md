---
title: "Parolasız giriş"
summary: "Kullanıcılarınız e-postayla gelen ve yalnız bir kez çalışan bir bağlantıyla girer. Sistemin bir adrese ait hesap olup olmadığını hiçbir zaman ele vermemesini hedefliyoruz."
slug: "parolasiz-giris"
status: "published"
demo: true
---

## Parola engele dönüştüğünde

Bir müşteri, üç ayda bir faturasını indirmek için portala uğrar. Parola mı? Çoktan unutuldu. Ardından üç başarısız deneme, kilitlenen bir hesap ve kimsenin sevmediği bir destek talebi gelir.

Parolalar unutulur, başka yerlerde yeniden kullanılır, çalınır. İnsanların arada bir açtığı uygulamalarda en büyük engel çoğu zaman paroladır. Unutulan her parola destek ekibinin önüne yeni bir talep koyar.

Öte yandan parolasız giriş yeni bir açık yaratmamalıdır. Hangi e-posta adresinin hesabı olduğunu ele vermemeli, hesapları kişinin haberi olmadan asla bağlamamalıdır.

## Önerdiğimiz yol

1. **Parola yerine bağlantı kullanın.** Kişi e-posta adresini yazar ve bir giriş bağlantısı alır. Bağlantı yalnız bir kez çalışır.
2. **Herkese aynı yanıtı verin.** Sistem her seferinde “E-postanızı kontrol edin.” der. Böylece kimse bir adresin hesabı olup olmadığını öğrenemez.
3. **Ayrı bir onay isteyin.** Kişi bağlantıyı açtıktan sonra girişi ekranda bir kez daha onaylar. Bağlantıyı açmak tek başına kimseyi içeri almaz.
4. **Hesapları e-postayla bağlamayın.** E-postaya gelen bir bağlantı iki hesabı hiçbir zaman birbirine bağlamaz.
5. **Gerektiğinde korumayı artırın.** [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) modülüyle ikinci adım olarak bir geçiş anahtarı eklersiniz. Geçiş anahtarı, cihazınızda duran ve parolanın yerini alan bir anahtardır.

## Bu çözümün kullandığı özellikler

<div data-embed="capabilities"></div>

## Bugünkü durum ve sonraki adım

Hedef, ne unutulacak bir parolası ne de kötüye kullanılacak yeni bir açığı olan bir giriş yolu. Bağlantı yalnız bir kez çalışır. Ekrandaki ayrı onay testlerden geçti. Herkese aynı yanıt kuralı üzerinde çalışıyoruz. Bu giriş yolu sunucuda açılınca kullanıma girer. Kullanıcılarınızın bugün parolası varsa [Eski giriş sisteminden geçiş](service:migration) hizmeti geçişi planlar. Yeni bir uygulama için [Bağlantı kurulumu](service:onboarding) hizmetiyle başlayın.
