---
title: "Parolasız giriş"
summary: "Kullanıcılarınız e-postayla gelen tek kullanımlık bir bağlantıyla girer. Sistem bir hesabın olup olmadığını belli etmez."
slug: "parolasiz-giris"
status: "published"
demo: true
---

## Kimin için ve hangi sorun?

Parolalar unutulur. Parolalar birçok yerde tekrar kullanılır ve çalınır. İnsanların arada bir kullandığı uygulamalarda en büyük engel çoğu zaman paroladır. Unutulan her parola destek ekibine yeni bir istek getirir.

Parolasız giriş yeni bir açık da yaratmamalıdır. Hangi e-posta adresinin hesabı olduğunu belli etmemelidir. Hesapları kişinin haberi olmadan bağlamamalıdır.

## Önerdiğimiz yol

1. **Parola yerine bağlantı kullanın.** Kişi e-posta adresini yazar. Kişiye bir giriş bağlantısı gelir. Bağlantı yalnız bir kez çalışır.
2. **Herkese aynı yanıtı verin.** Sistem her zaman “E-postanızı kontrol edin.” der. Böylece kimse bir adresin hesabı olup olmadığını öğrenemez.
3. **Ayrı onay isteyin.** Kişi bağlantıyı açar. Sonra girişi ekranda bir kez daha onaylar. Bağlantıyı yalnız açmak kimseyi içeri almaz.
4. **E-postayla hesap bağlamayın.** E-postaya gelen bağlantı iki hesabı hiçbir zaman bağlamaz.
5. **Gerekirse korumayı artırın.** [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) modülüyle ikinci adım olarak geçiş anahtarı eklersiniz. Geçiş anahtarı, cihazınızda duran ve parolanın yerini alan bir anahtardır.

## Bu çözümün kullandığı özellikler

<div data-embed="capabilities"></div>

## Bugünkü durum ve sonraki adım

Bağlantı bugün de yalnız bir kez çalışır. Herkese aynı yanıt ve ekrandaki ayrı onay henüz denenmedi. Kullanıcılarınızın bugün parolası varsa [Eski giriş sisteminden geçiş](service:migration) hizmeti geçişi planlar. Yeni bir uygulama için [Bağlantı kurulumu](service:onboarding) hizmetiyle başlayın.
