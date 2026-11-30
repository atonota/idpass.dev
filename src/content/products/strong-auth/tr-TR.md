---
title: "{{PRODUCT_NAME}} Strong Auth"
summary: "Bu modül ikinci adım, geçiş anahtarı ve yöneticiler için donanım anahtarı sunar. Parolasız giriş ve güvenli hesap kurtarma da sunar."
slug: "strong-auth"
status: "published"
demo: true
---

## Gereken yerde daha çok koruma

Parola tek başına bir hesabı iyi korumaz. {{PRODUCT_NAME}} Strong Auth girişe ikinci bir adım ekler. Kişi girişi geçiş anahtarıyla ya da telefondaki kodla onaylar. Geçiş anahtarı, cihazınızda güvenle duran ve parolanın yerini alan bir anahtardır.

Yöneticiler geçiş anahtarı ya da donanım anahtarı kullanır. Donanım anahtarı, bilgisayara takılan küçük bir güvenlik aracıdır. Sistem hassas bir işlemden önce ikinci adımı yeniden ister.

<div data-embed="capabilities"></div>

## Parola yazmadan giriş

Parola istemeyen kişiye e-postayla bir giriş bağlantısı gelir. Bağlantı yalnız bir kez çalışır. Sistemin herkese aynı yanıtı vermesi de planlandı. Bu yanıt “E-postanızı kontrol edin.” cümlesidir. Böylece hesabın olup olmadığı anlaşılmaz. Ayrıntıları [Parolasız giriş](solution:passwordless-access) çözümünde okuyun.

## Hesap kurtarma ve cihazlar

Hesap kurtarma ayrı bir inceleme olacak. E-posta erişimi tek başına hesabı kurtarmaz. Yüz kontrolü de tek başına yetmez.

Kayıtlı cihaz kimlik kanıtı değildir. Bir cihazı unutursanız o cihazın bütün oturumları kapanır. Çıkış yaparken kapsamı siz seçersiniz. Bu oturumu, başka bir oturumu ya da bütün cihazları seçebilirsiniz. Bu akışlar henüz yapılmadı.

## Fiyatlar

Strong Auth modülü bir {{PRODUCT_NAME}} planına eklenir. İkinci adım ve geçiş anahtarı İşletme planında zaten vardır. Modül bunlara donanım anahtarı, hesap kurtarma ve cihaz yönetimi ekler. Fiyatlar aylıktır ve avro cinsindendir. KDV fiyata dahil değildir.

<div data-embed="pricing"></div>

## Sık sorulan sorular

<details>
<summary>Strong Auth modülünü bugün kullanabilir miyim?</summary>

Henüz kullanamazsınız. {{PRODUCT_NAME}} henüz canlıda değildir. Giriş akışında ikinci adım zaten vardır. Hesap kurtarma, cihaz yönetimi ve çıkış kapsamı henüz yapılmadı.

</details>

<details>
<summary>Hangi ikinci adımlar var?</summary>

Geçiş anahtarı ya da telefondaki kod kullanılır. Yöneticiler geçiş anahtarı ya da donanım anahtarı kullanır.

</details>

<details>
<summary>Telefonumu kaybedersem ne olur?</summary>

O zaman ayrı bir kurtarma incelemesi başlar. E-posta erişiminiz tek başına yetmez. Bu inceleme henüz yapılmadı.

</details>

<details>
<summary>E-posta bağlantısı güvenli mi?</summary>

Bağlantı yalnız bir kez çalışır. Bağlantıyı açınca ekranda ayrıca onay vermeniz de planlandı. Bağlantı iki hesabı hiçbir zaman birbirine bağlamaz.

</details>

<details>
<summary>Giriş akışı nasıl korunur?</summary>

Giriş akışı PKCE kullanır. PKCE, giriş kodunun yolda çalınmasına karşı bir korumadır. Oturum çerezi betiklere kapalıdır. Çerez yalnız şifreli bağlantıda gider. Dönüş adresi izinli adresle tam eşleşmelidir.

</details>
