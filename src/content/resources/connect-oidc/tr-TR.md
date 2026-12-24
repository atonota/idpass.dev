---
title: "Uygulamanızı OIDC ile bağlayın"
summary: "Kayıtlı bir deneme uygulamasını {{PRODUCT_NAME}} ile bağlayın. Girişi sınayın. Çıkıştan sonra uygulamanın eski oturumu reddettiğini doğrulayın."
slug: "uygulamayi-oidc-ile-baglayin"
status: "published"
---

## Deneme için ne gerekiyor?

OpenID Connect (OIDC), uygulamanızın kimlik doğrulama sonucunu bir giriş hizmetinden almasını sağlar. Kullanıcı parolasını uygulamanıza vermez.

Bu deneme için ödeme kartı gerekmez. **Önceden kayıtlı bir deneme uygulaması ve deneme hesabı gerekir.** OIDC bu uygulamaya “istemci” der. Müşterinin kendi başına uygulama ekleyebildiğini henüz doğrulamadık.

Başlamadan önce şu bilgileri hazırlayın.

- Uygulamanın kayıtlı kimliği (`client_id`).
- Girişten sonra uygulamanıza dönüş adresi (`redirect_uri`).
- Çıkıştan sonra dönüş kullanıyorsanız kayıtlı çıkış adresi (`post_logout_redirect_uri`).

Uygulama adreslerinin tamamı kayıttaki değerlerle birebir eşleşmelidir. Kayıt bilgileri eksikse yalnızca sağlayıcı belgesini kontrol edebilirsiniz.

## Sağlayıcıyı kontrol edin

Giriş hizmetinin adresini uygulamanızın OIDC ayarına yazın. Bu adres sağlayıcının kimliğidir (`issuer`).

```sh
OIDC_ISSUER=https://{{LOGIN_HOST}}/realms/{{TENANT}}
```

Sağlayıcı belgesi şu adreste yayımlanıyor.

```text
https://{{LOGIN_HOST}}/realms/{{TENANT}}/.well-known/openid-configuration
```

Belgedeki `issuer` değeri ayarınızdaki adresle aynı olmalıdır. OIDC kitaplığınız giriş ve çıkış adreslerini bu belgeden okuyabilir. Belgenin açılması, uygulamanızın kayıtlı olduğunu göstermez.

<div data-embed="environments"></div>

## Girişi deneyin

1. OIDC kitaplığınızda yetkilendirme kodu akışını seçin.
2. Kodu koruyan PKCE yönteminde `S256` seçin.
3. `openid` kapsamını ve kayıtlı dönüş adresini kullanın.
4. Uygulamanızdan girişi başlatın.
5. Giriş ekranında deneme hesabınızla oturum açın.
6. Dönüşte doğru deneme hesabının göründüğünü doğrulayın.
7. Yalnızca oturumla açılan bir sayfayı ziyaret edin.

Kitaplık dönüşte isteği ve kimlik belgesini doğrulamalıdır. Doğrulama başarısız olursa uygulamanız oturum açmamalıdır.

## Giriş sırasında ne olur?

Aşağıdaki çizim Google ile girişi örnek alır. Deneme hesabınızda etkin olan yöntemi kullanın.

<div data-embed="flow"></div>

## Çıkışı ve erişim reddini sınayın

1. Uygulamanızda çıkışı başlatın.
2. Uygulamanızın kendi oturumunu kapattığını doğrulayın.
3. OIDC kitaplığıyla sağlayıcıdaki oturumu da sonlandırın.
4. Yeni giriş yapmadan korumalı sayfayı yeniden yükleyin.

Uygulama tekrar giriş istemeli veya erişimi reddetmelidir. Eski oturumla özel veriler görünmemelidir. Tarayıcıdaki geri düğmesi tek başına bu sonucu kanıtlamaz.

## Bugün neyi doğrulayabilirsiniz?

Sağlayıcı belgesi canlı sunucuda açılıyor. Ürün kodu ve testler [{{PRODUCT_REPO}}](ext:productRepo) deposunda yer alıyor. Bu rehber, yeni bir müşterinin kayıttan çıkışa kadar bütün adımları tamamladığını doğrulamıyor.

Deneme sonucunu kaydederken sürümü, denediğiniz adımı ve gördüğünüz sonucu yazın. Parola, giriş kodu, oturum çerezi veya kimlik belgesi paylaşmayın.
