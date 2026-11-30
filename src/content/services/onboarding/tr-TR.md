---
title: "Bağlantı kurulumu"
summary: "İlk uygulamanız {{PRODUCT_NAME}} ile giriş yapar. Biz bağlantıyı kurarız ve akışı deneriz. Ekibinize bir kontrol listesi veririz."
slug: "baglanti-kurulumu"
status: "published"
demo: true
---

## Ne alırsınız?

- İlk uygulamanız için kurulmuş bir OIDC istemcisi alırsınız. OIDC, uygulamaların girişi doğrulamak için kullandığı açık bir kuraldır. İstemci PKCE kullanır. PKCE, giriş kodunun çalınmasına karşı bir korumadır.
- Seçtiğiniz giriş yöntemleri açılır. Parola, e-posta bağlantısı ya da Google, Apple ve LinkedIn seçebilirsiniz.
- Uygulamanızdaki işlemler için ilk kuralları yazarız. Böylece giriş yapan kişi her işlemi yapamaz.
- Canlıya geçiş için bir kontrol listesi alırsınız. Ekibiniz işi düzenli biçimde bizden devralır.

## İş nasıl yürür?

1. **Başlangıç.** Bir toplantıda uygulamalarınızı, rollerinizi ve giriş yöntemlerinizi konuşuruz.
2. **Kurulum.** İstemciyi açarız. Deneme ortamınızı bağlarız.
3. **Kurallar.** Hangi işlemin hangi denetimi istediğini sizinle birlikte yazarız.
4. **Deneme.** Sık görülen durumları deneriz. Örneğin yanlış hesaba giden bir daveti deneriz.
5. **Devir.** Ekibiniz kontrol listesini ve deneme raporunu alır. Ekibinize bir eğitim de veririz.

## Süre ve fiyat

İş genellikle on iş günü sürer. Bir uygulamanın sabit fiyatı 4.900 EUR olur. Sonraki her uygulama 1.900 EUR tutar. KDV fiyata dahil değildir.

{{PRODUCT_NAME}} henüz canlıda değildir. Bu yüzden işi şimdilik bir deneme ortamında yaparız. Temel bilgileri [Uygulamayı OIDC ile bağlayın](resource:connect-oidc) rehberinde okuyun.

## Sık sorulan sorular

<details>
<summary>Neyi hazırlamamız gerekir?</summary>

Uygulamanızın bir deneme ortamı gerekir. Teknik bir sorumlu kişi de gerekir. Rollerinizin listesini de hazırlayın.

</details>

<details>
<summary>Bu iş Keycloak kodunu değiştirir mi?</summary>

Hayır. Keycloak'ın kodu değişmez. Biz yalnız ayarlarla ve Keycloak'ın eklenti yollarıyla çalışırız.

</details>

<details>
<summary>Facebook ya da X ile giriş açabilir miyiz?</summary>

Henüz açamazsınız. Bu iki platform e-postanın doğrulandığını bildirmez. Ek denetim bitene kadar ikisi de kapalı kalır.

</details>
