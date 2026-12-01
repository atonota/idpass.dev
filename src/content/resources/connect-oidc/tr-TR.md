---
title: "Uygulamanızı OIDC ile bağlayın"
summary: "Uygulamanız {{PRODUCT_NAME}} ürününe OIDC ile nasıl bağlanır? Akışın adımları, iki adres, bir ayar örneği ve bugünkü durumun açık bir dökümü bu rehberde."
slug: "uygulamayi-oidc-ile-baglayin"
status: "published"
---

## OIDC nedir?

OIDC (OpenID Connect), uygulamaların bir girişi doğrulamak için kullandığı açık standarttır. Özünde bir iş bölümüdür. Uygulamanız parola saklamaz. Girişi ayrı bir hizmete, burada {{PRODUCT_NAME}} ürününe bırakır ve sonunda yalnızca sonucu teslim alır.

Akış adım adım şöyle ilerler:

1. Uygulamanız kişiyi giriş ekranına gönderir.
2. Kişi orada kim olduğunu kanıtlar, örneğin parolasıyla ya da Google hesabıyla.
3. Giriş ekranı kişiyi tek kullanımlık bir kodla uygulamanıza geri gönderir.
4. Uygulamanızın sunucusu bu kodu imzalı bir belirteçle takas eder. Belirteç, kişinin kim olduğunu söyleyen kısa bir kayıttır. İmza bir mühür gibi çalışır ve belirteci kimsenin değiştirmediğini gösterir.

Bu yolu iki kural bekler:

- **PKCE kodu korur.** PKCE, çalınan bir giriş koduna karşı alınmış bir önlemdir. Kodu ele geçiren kişi onu tek başına kullanamaz.
- **Dönüş adresi birebir eşleşmelidir.** Giriş ekranı kişiyi yalnızca izin verilmiş bir adrese geri gönderir. Sadece benzeyen bir adres yetmez.

## Bir girişin yolu

Çizim, Google ile yapılan bir girişi uygulamanızdaki düğmeden uygulama katmanındaki karara kadar izler. Öteki platformlar da aynı yoldan geçer.

<div data-embed="flow"></div>

## İki adres

{{PRODUCT_NAME}} iki adresle çalışır ve her adresin tek bir görevi vardır:

- `{{LOGIN_HOST}}` giriş ekranıdır. Uygulamanız kişiyi bu adrese gönderir.
- `{{API_HOST}}` API adresidir. API, yazılımların birbiriyle konuştuğu arayüzdür. Bu kapının henüz herkese açık bir yolu yoktur.

İki adres de ayardan gelir, hiçbiri koda gömülmez. Böylece her ortam kendi adreslerini taşır. Ortam, ürünün ayrı bir kurulumudur.

<div data-embed="environments"></div>

## Örnek: adresi ayardan okuyun

Uygulamanız sağlayıcının adresini bir ortam değişkeninden okur. Bu adrese “issuer” denir. Uygulama keşif adresini bu adresten türetir. Keşif belgesi, sağlayıcının içindekiler sayfası gibidir ve öteki bütün adresleri sıralar.

```js
const issuer = process.env.OIDC_ISSUER
if (!issuer) throw new Error('OIDC_ISSUER is not set')

const discoveryUrl = `${issuer.replace(/\/+$/, '')}/.well-known/openid-configuration`
const provider = await fetch(discoveryUrl).then((response) => response.json())
```

Ortam değişkeni şöyle görünür:

```sh
OIDC_ISSUER=https://{{LOGIN_HOST}}/t/{{TENANT}}
```

Bu adres henüz çalışmaz, çünkü DNS kayıtları ve canlı adresler daha ortada yok. Yoldaki `{{TENANT}}` kısmı kiracının adıdır. Kiracı, kimlik ve erişim yönetimi (IAM) katmanında bir araya getirilmiş kullanıcılar ve ayarlar kümesidir.

## Neler hazır, neler eksik?

Şu parçalar yazıldı ve yerel testlerden geçti:

- Giriş platformlarının listesi veri dosyalarından gelir.
- Hesap bağlama kuralı yerinde: e-posta adresi tek başına hesap bağlamaz.
- İşlem kararını uygulama katmanı verir.
- E-posta bağlantısı yalnızca bir kez geçerlidir.
- Giriş akışında ikinci bir adım vardır.

Şu işler ise hâlâ açık:

- DNS kayıtları ve canlı adresler.
- Google gibi platformlarda gerçek hesaplar.
- API'de herkese açık uç noktalar.
- Dış uygulamaların kendilerini istemci olarak kaydettirebileceği, yazıya dökülmüş bir yol. İstemci, girişi kullanan uygulamadır.
- Kendi tasarımımızla hazırlanacak giriş ekranları.

Bu parçaların hiçbiri şimdiye kadar canlı bir sunucuda denenmedi.

## Kod depoları ve çalışma biçimi

Kod bugün platformun arka uç deposunda, bir klasörde duruyor. Bu kodu istek üzerine gösteririz. Ürünün kendi deposu [{{PRODUCT_REPO}}](ext:productRepo) açıldı ama içi henüz boş. corecore ise [{{CORECORE_REPO}}](ext:corecoreRepo) deposunda.

Çalışma biçimi sabit bir sırayı izler. Her yeni özellik önce bir testle başlar, kod ancak ondan sonra yazılır. Ürünün kendi kodu MIT lisansı altındadır.

Her gereksinimin durumunu [geliştirme durumu](resource:development-status) raporunda bulabilirsiniz.
