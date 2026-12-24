---
title: "Geliştirici ekipleri"
summary: "Uygulamanızın diline uygun hazır bir örnekle başlarsınız. Giriş, oturum ve çıkış tek bir yerden yönetilir."
slug: "gelistirici-ekipleri"
status: "published"
---

## Her uygulama girişi baştan yazmasın

Yeni bir uygulama başlıyor. Ekip ilk haftayı giriş ekranına, parola sıfırlamaya ve oturum süresine harcıyor. İkinci uygulamada aynı iş yeniden başlıyor. Her kopya kendi açığını taşıyor.

{{PRODUCT_NAME}} bu işi tek bir yere toplar. Uygulamanız sıradan bir OIDC istemcisi olarak bağlanır. OIDC, uygulamaların bir girişi doğrularken kullandığı açık bir standarttır.

## Önerdiğimiz yol

1. **Hazır örnekle başlayın.** React, Vue, Next.js, Django, Flask, FastAPI ve Laravel için örnek var. Symfony, Go, Java, .NET, Rust, TypeScript ve Tauri için de örnek var.
2. **Dönüş adresini ayardan okuyun.** Dönüş adresi tam eşleşmelidir. Kullanıcı girdisinden gelen adres kabul edilmez.
3. **Kodu PKCE ile alın.** PKCE, giriş kodunun yolda çalınmasını önleyen bir yöntemdir.
4. **Her işlemden önce yetkiyi sorun.** Giriş tek başına hiçbir işlemi açmaz.
5. **Kesintiye hazırlıklı olun.** Bir giriş sağlayıcısı yanıt vermezse yalnız o sağlayıcı durur. Öteki sağlayıcılar çalışmaya devam eder.

## Bu çözümün kullandığı özellikler

<div data-embed="capabilities"></div>

## Sonraki adımınız

Adım adım bağlantı için [Uygulamayı OIDC ile bağlayın](resource:connect-oidc) rehberini okuyun. Mobil örnekler üzerinde çalışıyoruz. Capacitor, React Native, Flutter, Kotlin ve Swift sırada. İlk bağlantıyı birlikte kurmak isterseniz [Bağlantı kurulumu](service:onboarding) hizmetiyle başlayın.
