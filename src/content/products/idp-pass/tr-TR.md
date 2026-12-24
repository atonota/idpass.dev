---
title: "{{PRODUCT_NAME}}"
summary: "Uygulamalarınızın hepsine tek kapıdan giriş. Kimlik ve erişim yönetimi (IAM) katmanı üzerine kurulan {{PRODUCT_NAME}} ürünü, kimin içeri girdiğine ve o kişinin sonra neler yapabileceğine ayrı ayrı karar verir."
slug: "idp-pass"
status: "published"
demo: true
---

## {{PRODUCT_NAME}} nedir?

{{PRODUCT_NAME}}, uygulamalar için kimlik ve erişim yönetimi (IAM) katmanı üzerine kurulan ve hizmet olarak işletilen ortak bir giriş ürünüdür. Kimlik katmanı kişinin kim olduğunu doğrular, uygulama katmanı ise o kişinin belli bir işlemi yapıp yapamayacağına karar verir. Ürün henüz kullanıma açılmadı.

## {{PRODUCT_NAME}} hangi sorunu çözer?

Müşteri portalının kendine ait bir parola alanı var. Bayi portalında ikincisi, yönetim panelinde üçüncüsü duruyor. Her uygulama kendi parolalarını saklıyor, kendi kurallarını işletiyor, kendi kör noktalarını büyütüyor. Küçük bir zorunluluk gibi başlayan iş, her yeni uygulamayla biraz daha kabarıyor: daha çok emek, daha geniş bir saldırı yüzeyi ve kimsenin tam olarak gözetemediği daha çok kapı.

{{PRODUCT_NAME}} bu dağınıklığın yerine ortak bir giriş koyar. Kişi bir kez giriş yapar, ardından birçok uygulamada işine devam eder. Ürünü SaaS olarak biz işletiriz. Başka şirketler de ürünü ücret karşılığında kendi uygulamalarında kullanabilecek.

İşin püf noktası net bir ayrımdır. Kimlik katmanı kişinin kim olduğunu belirler. Ürünün uygulama katmanı ise o kişinin belli bir işlemi yapıp yapamayacağına karar verir. Başarılı bir giriş hiçbir kapıyı kendiliğinden açmaz. Her işlem kendi yanıtını ayrıca alır.

<div data-embed="capabilities"></div>

## Bağlantı ve uyumluluk

- **OIDC.** Uygulamanız {{PRODUCT_NAME}} ürününe sıradan bir OIDC istemcisi gibi bağlanır. OIDC, uygulamaların bir girişi doğrularken kullandığı açık bir standarttır.
- **Kimlik katmanı.** Girişi, giriş yöntemlerini ve oturumları bu katman yönetir. Katmanın koduna dokunulmaz.
- **Uygulama katmanı.** Üyelikleri bu katman yönetir, işlemler hakkındaki kararı da o verir. Bu katman corecore SDK ile tamamlanacak.
- **corecore.** corecore, girişini varsayılan olarak {{PRODUCT_NAME}} ürününden alır. Sağlayıcı yine de değiştirilebilir. Ayrıntıları [corecore.dev](ext:corecoreDev) sitesinde bulursunuz.
- **Adresler.** Giriş ekranı `{{LOGIN_HOST}}` adresinde çalışır. API `{{API_HOST}}` adresinde çalışacak. İki adres de ayardan gelir.

Bağlantının adım adım nasıl kurulduğunu [Uygulamayı OIDC ile bağlayın](resource:connect-oidc) rehberi gösterir.

## Fiyatlar

Fiyatlar henüz kesinleşmedi. Tutarlar ABD doları cinsindedir. Fiyatlara KDV dahil değildir. Satış henüz başlamadı.

<div data-embed="pricing"></div>

<div data-embed="testimonials"></div>

## Sık sorulan sorular

<details>
<summary>{{PRODUCT_NAME}} ürününü bugün kullanabilir miyim?</summary>

Giriş sunucusu `{{LOGIN_HOST}}` adresinde çalışır. Kayıt, giriş ve parola sıfırlama açıktır. Ücretli satış henüz başlamadı. Her özelliğin yanında bugünkü durumu yazar.

</details>

<details>
<summary>Hangi hesaplarla giriş yapabilirim?</summary>

İlk sırada Google, Apple ve LinkedIn var. Facebook ve X, ek bir denetim yazılana kadar kapalı kalır. Nedeni basit: Bu iki platform, e-posta adresinin doğrulanıp doğrulanmadığını bildirmez.

</details>

<details>
<summary>Giriş yapan herkes her işi yapabilir mi?</summary>

Hayır. Giriş yetki değildir. Örneğin bir kuruluşta üyeliği olmayan kişi, girişi ne kadar başarılı olursa olsun orada sipariş veremez.

</details>

<details>
<summary>Biri benim e-postamla hesap açabilir mi?</summary>

Hayır. E-posta adresi tek başına hiçbir hesabı bağlamaz. Hesap bağlamak için hem sizin onayınız hem de var olan hesabınızın parolası gerekir.

</details>

<details>
<summary>Verilerimiz nerede durur?</summary>

Platformun verileri Almanya'daki veri merkezlerinde (AB) saklanır. Dış doğrulama sağlayıcısının verileri bunlardan ayrı tutulur. Bu verilerin hangi bölgede duracağı, sağlayıcı seçildiğinde belli olacak.

</details>

<details>
<summary>Kod açık kaynak mı?</summary>

Evet. Ürünün kendi kodu MIT lisanslıdır. Ürünün dayandığı açık kaynak parçalar kendi lisanslarını taşır. Parçaların tam listesini istek üzerine paylaşırız.

</details>

<details>
<summary>{{PRODUCT_NAME}} ile corecore arasında nasıl bir bağ var?</summary>

Bağ iki yönlüdür. corecore girişini {{PRODUCT_NAME}} ürününden alır. {{PRODUCT_NAME}} ürününün uygulama katmanı da corecore SDK ile yazılır. İki ürünü birbirine bilerek, isteyerek bağladık.

</details>

<details>
<summary>Ücretsiz sınırı aşarsam hemen ücret öder miyim?</summary>

Hayır. İlk kez sınırı aştığınızda 30 gün boyunca aşım ücreti ödemeyeceksiniz. Bu sürenin sonunda ücretli kullanım için onayınızı isteyeceğiz.

</details>
