---
title: "SaaS şirketleri"
summary: "İşletmelere yazılım satan SaaS şirketleri için giriş. Her müşteri kuruluşu ayrı durur, uygulama OIDC ile bağlanır ve yetki girişten bağımsız olarak denetlenir."
slug: "saas-sirketleri"
status: "published"
demo: true
---

## Her müşteri kendi kurallarıyla gelir

Yeni ve büyük bir müşteri perşembe günü sözleşmeyi imzalıyor. Cuma sabahı ilk istek geliyor. Kendi şirket girişleri zorunlu olmalı, depo ekibi de satın alma ekibinden farklı roller istiyor. Ekibiniz kendi elleriyle yazdığı giriş sistemine bakıyor ve hafta saymaya başlıyor.

Siz işletmelere bir SaaS uygulaması sunuyorsunuz. SaaS, internet üzerinden kiralanan yazılımdır. Her müşteri kendi kuruluşunu ve kendi rollerini beraberinde getirir. Kimi müşteri kendi şirket girişini kullanmak ister, kimi Google, Apple ya da LinkedIn ile girer.

Birçok ekip bunun için kendi giriş sistemini yazar. Parolaları saklar, rolleri belirteçte tutar ve her rolün güncel kalmasını umar. Sonra müşterinin her yeni isteği haftalara mal olur.

## Önerdiğimiz yol

1. **OIDC ile bağlanın.** Uygulamanız {{PRODUCT_NAME}} ürününe sıradan bir OIDC istemcisi gibi bağlanır. OIDC, uygulamaların bir girişi doğrularken kullandığı açık bir standarttır. Girişi, giriş yöntemlerini ve oturumları kimlik ve erişim yönetimi (IAM) katmanı yönetir.
2. **Kuruluşları birbirinden ayırın.** [{{PRODUCT_NAME}} Organisations](product:organisations) modülüyle her kişinin her kuruluşta ayrı bir üyeliği ve ayrı bir rolü olur.
3. **Yetkiyi ayrıca denetleyin.** Her işlem kendi başına karara bağlanır. Giriş tek başına hiçbir işlemi açmaz.
4. **Şirket girişi sunun.** Kendi kimlik sağlayıcısı olan müşteri, bu sağlayıcıyı kendi kuruluşu için zorunlu kılabilir.
5. **Sabit bir adres kullanın.** Giriş ekranı ürünün kendi adresinde, yani `{{LOGIN_HOST}}` üzerinde çalışır. Adres ayardan gelir.

Bu ayrımın neden bu kadar önemli olduğunu [Giriş yetki değildir](resource:signing-in-not-permission) yazısı anlatır.

## Bir kuruluşta yetki devri

Bir danışman iki müşteri kuruluşunda çalışıyor. İlkinde satın alma taleplerini onaylıyor. İkincisinde yalnızca talepleri okuyor.

Danışman ilk kuruluştaki görevini devrettiğinde onay rolünü yeni sorumluya verin. Danışmandan bu rolü kaldırın. Uygulamanızda iki işlemi sınayın. İlk kuruluşta danışmanın onay isteği reddedilmeli. İkinci kuruluşta okuma yetkisi sürmeli.

## Bu çözümün kullandığı özellikler

<div data-embed="capabilities"></div>

## Sonraki adımınız

Kendi kurallarıyla gelen yeni bir müşteri için yeni bir proje gerekmez. Ayar yapmanız yeterlidir. <!-- demo -->Başlangıç için [Bağlantı kurulumu](service:onboarding) hizmetini öneririz.<!-- /demo --> <!-- demo -->Bugün kendi giriş sisteminiz varsa [Eski giriş sisteminden geçiş](service:migration) hizmeti hesaplarınızın taşınmasını planlar.<!-- /demo --> Teknik ayrıntıları [Uygulamayı OIDC ile bağlayın](resource:connect-oidc) rehberinde bulursunuz.
