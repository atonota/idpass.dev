---
title: "Uygulamayı OIDC ile bağlayın"
summary: "Uygulamanız {{PRODUCT_NAME}} ürününe OIDC ile bağlanır. Bu rehber akışı, iki adresi ve bugünkü durumu yalın sözlerle anlatır."
slug: "uygulamayi-oidc-ile-baglayin"
status: "published"
---

## OIDC nedir?

OIDC, uygulamaların girişi doğrulamak için kullandığı açık bir kuraldır. Adı OpenID Connect sözlerinden gelir. Uygulamanız bu kuralla parola saklamaz. Uygulamanız girişi ayrı bir hizmete bırakır. Bu hizmet {{PRODUCT_NAME}} ürünüdür.

Akış dört adımda ilerler:

1. Uygulamanız kişiyi giriş ekranına gönderir.
2. Kişi giriş ekranında kim olduğunu kanıtlar. Örneğin parolasını yazar ya da Google hesabını kullanır.
3. Giriş ekranı kişiyi uygulamanıza geri gönderir. Kişi tek kullanımlık bir kodla döner.
4. Uygulamanızın sunucusu bu kodu imzalı bir belirteçle değiştirir. Belirteç, kişinin kim olduğunu söyleyen kısa bir kayıttır. İmza, belirtecin değiştirilmediğini gösterir.

İki kural bu yolu korur:

- **PKCE kodu korur.** PKCE, giriş kodunun çalınmasına karşı bir korumadır. Kodu çalan kişi kodu tek başına kullanamaz.
- **Dönüş adresi tam eşleşir.** Giriş ekranı kişiyi yalnız izinli adrese geri gönderir. Benzer bir adres yetmez.

## Bir girişin yolu

Aşağıdaki çizim Google ile girişi örnek alır. Öteki platformlar da aynı yolu izler.

<div data-embed="flow"></div>

## İki adres

{{PRODUCT_NAME}} iki adres kullanır:

- `{{LOGIN_HOST}}` giriş ekranıdır. Uygulamanız kişiyi bu adrese gönderir.
- `{{API_HOST}}` program kapısıdır. Program kapısı, programlar için ayrılan adrestir. Bu kapının henüz herkese açık yolu yoktur.

İki adres de ayardan gelir. Adresler koda yazılmaz. Her ortamın kendi adresi vardır. Ortam, ürünün ayrı bir kurulumudur.

<div data-embed="environments"></div>

Yönerge sitesindeki bazı adres örnekleri eski olabilir. Doğru adresi her zaman ayar belirler.

## Örnek: adresi ayardan okuyun

Uygulamanız sağlayıcının adresini bir ortam değişkeninden okur. Bu adrese “issuer” denir. Uygulama bu adresle keşif adresini kurar. Keşif belgesi sağlayıcının öteki adreslerini listeler.

```js
const issuer = process.env.OIDC_ISSUER
if (!issuer) throw new Error('OIDC_ISSUER is not set')

const discoveryUrl = `${issuer.replace(/\/+$/, '')}/.well-known/openid-configuration`
const provider = await fetch(discoveryUrl).then((response) => response.json())
```

Ortam değişkeni şöyle görünür:

```sh
OIDC_ISSUER=https://{{LOGIN_HOST}}/realms/{{REALM}}
```

Bu adres henüz çalışmaz. DNS kayıtları ve canlı adresler henüz yoktur. Yoldaki `{{REALM}}` realm adıdır. Realm, Keycloak'taki kullanıcı ve ayar kümesidir.

## Neler var, neler açık?

Şu parçalar yazıldı ve yerel testten geçti:

- Giriş platformlarının listesi veri dosyalarından gelir.
- Hesap bağlama kuralı çalışır. E-posta adresi tek başına hesap bağlamaz.
- İşlem kararını Frappe tarafı verir.
- E-posta bağlantısı tek kullanımlıktır.
- Giriş akışında ikinci adım vardır.

Şu işler henüz açıktır:

- DNS kayıtları ve canlı adresler henüz yoktur.
- Google gibi platformlarda gerçek hesaplar açılmadı.
- Program kapısında herkese açık yol yoktur.
- Dış uygulamalar için yazılı bir istemci kayıt yolu yoktur. İstemci, girişi kullanan uygulamadır.
- Keycloakify ile giriş ekranları yapılmadı.

Bu parçaların hiçbiri canlı sunucuda denenmedi.

## Kod depoları ve çalışma biçimi

Kod bugün [{{CURRENT_REPO}}](ext:currentRepo) deposunun `identity` klasöründedir. Ürünün kendi deposu da vardır. Bu depo [{{PRODUCT_REPO}}](ext:productRepo) adresindedir. Depo henüz boştur. corecore kodu [{{CORECORE_REPO}}](ext:corecoreRepo) deposundadır.

Her yeni özellik bir testle başlar. Kod testten sonra yazılır. Ürünün kendi kodu MIT lisanslıdır.

Her gereksinimin durumunu [geliştirme durumu](resource:development-status) raporunda okuyun.
