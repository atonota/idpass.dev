---
title: "SaaS şirketleri"
summary: "İşletmelere yazılım satan SaaS şirketleri için giriş çözümü. Her müşteri kuruluşu ayrı durur. Uygulama OIDC ile bağlanır. Yetki girişten ayrı denetlenir."
slug: "saas-sirketleri"
status: "published"
demo: true
---

## Kimin için ve hangi sorun?

Siz işletmelere bir SaaS uygulaması sunuyorsunuz. SaaS, internet üzerinden kiralanan yazılımdır. Her müşterinizin kendi kuruluşu ve kendi rolleri vardır. Bazı müşteriler kendi şirket girişini kullanmak ister. Bazıları Google, Apple ya da LinkedIn ile girer.

Birçok ekip bunun için kendi giriş sistemini yazar. Bu ekipler parolaları saklar. Rolleri giriş belgesinde tutar. Her rolün güncel kalacağını umar. Sonra müşterinin her yeni isteği haftalar alır.

## Önerdiğimiz yol

1. **OIDC ile bağlanın.** Uygulamanız {{PRODUCT_NAME}} ürününe sıradan bir OIDC istemcisi olarak bağlanır. OIDC, uygulamaların girişi doğrulamak için kullandığı açık bir kuraldır. Keycloak girişi, giriş yöntemlerini ve oturumları yönetir.
2. **Kuruluşları ayrı tutun.** [{{PRODUCT_NAME}} Organisations](product:organisations) modülüyle her kişinin her kuruluşta ayrı üyeliği olur. Kişinin her kuruluşta ayrı rolü de olur.
3. **Yetkiyi ayrı denetleyin.** Her işleme ayrı karar verilir. Giriş tek başına hiçbir işlemi açmaz.
4. **Şirket girişi sunun.** Kendi giriş sistemi olan müşteri bu sistemi kendi kuruluşu için zorunlu kılabilir.
5. **Sabit bir adres kullanın.** Giriş ekranı ürünün kendi adresinde çalışacak. Bu adres `{{LOGIN_HOST}}` olacak. Adres ayardan gelir.

Bu ayrımın neden önemli olduğunu [Giriş yetki değildir](resource:signing-in-not-permission) yazısında okuyun.

## Bu çözümün kullandığı özellikler

<div data-embed="capabilities"></div>

## Sonraki adımınız

Başlangıç için [Bağlantı kurulumu](service:onboarding) hizmetini öneririz. Bugün kendi giriş sisteminiz varsa [Eski giriş sisteminden geçiş](service:migration) hizmeti hesaplarınızın taşınmasını planlar. Teknik ayrıntılar [Uygulamayı OIDC ile bağlayın](resource:connect-oidc) rehberindedir.
