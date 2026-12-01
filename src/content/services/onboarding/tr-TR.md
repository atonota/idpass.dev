---
title: "Bağlantı kurulumu"
summary: "İlk uygulamanız girişini {{PRODUCT_NAME}} ürününden alır. OIDC istemcisini kurar, önemli her akışı dener ve ekibinize canlıya geçiş için bir kontrol listesi teslim ederiz."
slug: "baglanti-kurulumu"
status: "published"
demo: true
---

İlk bağlantı, ardından gelecek bütün bağlantıların tonunu belirler. Bu ilk adım temiz atılırsa sonraki her uygulama rutine dönüşür. Bu paketle ilk uygulamanızı adım adım hedefe taşırız. Sonunda ekibiniz yolun devamını tek başına yürümeyi bilir.

## Paketin içinde neler var?

- İlk uygulamanız için kurulmuş bir OIDC istemcisi. OIDC, uygulamaların bir girişi doğrulamak için kullandığı açık standarttır. İstemci PKCE kullanır ve dönüş adresi harfi harfine tanımlıdır. PKCE, giriş kodunun yolda çalınmasını önleyen bir korumadır.
- Dilediğiniz giriş yöntemleri: parola, e-posta bağlantısı ya da Google, Apple ve LinkedIn.
- Uygulamanızdaki işlemler için ilk kurallar. Çünkü giriş yetki değildir: giriş yapmış olmak, her şeyi yapabilmek anlamına gelmez.
- Canlıya geçiş için bir kontrol listesi ve işin ekibinize düzenli biçimde devri.

## İş nasıl yürür?

1. **Başlangıç.** Bir çalıştayda uygulamalarınızı, rollerinizi ve giriş yöntemlerinizi netleştiririz.
2. **Kurulum.** İstemciyi oluşturur, test ortamınızı bağlarız.
3. **Kurallar.** Hangi işlemin hangi denetimi gerektirdiğini birlikte yazarız.
4. **Deneme.** Tipik akışları baştan sona deneriz. Yanlış hesaba giden bir davet gibi zorlu durumları da atlamayız.
5. **Devir.** Ekibiniz kontrol listesini ve deneme kaydını alır. Üstüne bir de eğitim veririz.

## Süre ve fiyat

Paket genellikle on iş günü sürer. Tek bir uygulama için sabit fiyat 4.900 avro, sonraki her uygulama için 1.900 avro olur. KDV fiyatlara dâhil değildir.

{{PRODUCT_NAME}} henüz canlıda değil. O güne kadar paketi bir test ortamında pilot proje olarak yürütürüz. Temel bilgileri [Uygulamayı OIDC ile bağlayın](resource:connect-oidc) rehberinde bulabilirsiniz.

## Sık sorulan sorular

<details>
<summary>Neleri hazırlamamız gerekir?</summary>

Üç şey yeterli: uygulamanızın bir test ortamı, teknik konularda bize yol gösterecek bir kişi ve rollerinizin listesi.

</details>

<details>
<summary>Paket kimlik katmanının kodunu değiştirir mi?</summary>

Hayır. Kimlik ve erişim yönetimi (IAM) katmanının koduna dokunulmaz. Yalnız ayarlarla ve katmanın bu iş için sunduğu genişletme noktalarıyla çalışırız.

</details>

<details>
<summary>Facebook ya da X bağlayabilir miyiz?</summary>

Henüz bağlayamazsınız. İki platform da bir e-posta adresinin doğrulanıp doğrulanmadığını bildirmez. Bu yüzden ek bir denetim bu boşluğu kapatana kadar ikisi de kapalı kalır.

</details>
