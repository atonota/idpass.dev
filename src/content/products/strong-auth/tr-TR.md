---
title: "{{PRODUCT_NAME}} Strong Auth"
summary: "İkinci adım, geçiş anahtarı ve yöneticiler için donanım anahtarı. Yanında parolasız giriş ve kendi incelemesiyle yürüyecek bir hesap kurtarma."
slug: "strong-auth"
status: "published"
demo: true
---

## {{PRODUCT_NAME}} Strong Auth nedir?

{{PRODUCT_NAME}} Strong Auth, girişi ikinci adım, geçiş anahtarları ve yöneticiler için donanım anahtarlarıyla güçlendiren modüldür. Buna parolasız giriş ve kendi incelemesiyle yürüyen hesap kurtarma eklenir.

## Gereken yerde daha güçlü koruma

Bir parola kolayca el değiştirir. Sahte bir e-postayla avlanır, eski bir veri sızıntısından çıkıp başka bir yerde yeniden kullanılır, klavyenin altındaki bir kâğıda not edilir. Yalnızca parolayı bilen biri yine de dışarıda kalmalıdır.

{{PRODUCT_NAME}} Strong Auth bu yüzden girişe ikinci bir adım ekler. Kişi girişini bir geçiş anahtarıyla ya da telefondaki bir kodla onaylar. Geçiş anahtarı, cihazınızda güvenle duran ve parolanın yerini alan dijital bir anahtardır.

Yöneticiler için kurallar daha sıkıdır. Onlar geçiş anahtarı ya da donanım anahtarı kullanır. Donanım anahtarı, bilgisayara takılan küçük bir güvenlik aracıdır. Sistem, hassas bir işlemden hemen önce, yani tam da önemli olan anda, ikinci adımı yeniden ister.

<div data-embed="capabilities"></div>

## Parola yazmadan giriş

Parolayla uğraşmak istemeyen kişiye e-postayla bir giriş bağlantısı gelir. Bağlantı yalnız bir kez çalışır. Herkese aynı yanıtın verilmesi de planlandı: “E-postanızı kontrol edin.” Böylece sistem, bir adrese ait hesap olup olmadığını hiç belli etmeyecek. Ayrıntıları [Parolasız giriş](solution:passwordless-access) çözümünde okuyun.

## Hesap kurtarma ve cihazlar

Hesap kurtarma ayrı bir inceleme olacak. E-posta kutusuna erişmek tek başına bir hesabı geri getirmeyecek, yüz kontrolü de tek başına yetmeyecek. Bir hesabı geri almak isteyen kişi, tek bir kanıttan fazlasını göstermek zorunda kalacak.

Kayıtlı bir cihaz kimlik kanıtı değildir. Bir cihazı unuttuğunuzda o cihazdaki bütün oturumlar kapanacak. Çıkış yaparken kapsamı siz seçeceksiniz: bu oturum, başka bir oturum ya da bütün cihazlar. Bu akışlar henüz yapılmadı.

## Fiyatlar

Strong Auth modülü bir {{PRODUCT_NAME}} planının üzerine eklenir. İkinci adım ve geçiş anahtarı İşletme planında zaten bulunur. Modül bunlara donanım anahtarı, hesap kurtarma ve cihaz yönetimi ekler. Bütün fiyatlar aylık, avro cinsinden ve KDV hariçtir.

<div data-embed="pricing"></div>

## Sık sorulan sorular

<details>
<summary>Strong Auth modülünü bugün kullanabilir miyim?</summary>

İkinci adım giriş akışında yer alır. Doğrulama uygulaması, geçiş anahtarı ve kurtarma kodları hazırdır. Cihazı unutma ve tüm cihazlardan çıkış da hazırdır. Ücretli satış henüz başlamadı.

</details>

<details>
<summary>Hangi ikinci adımlar var?</summary>

Geçiş anahtarı ya da telefondaki bir kod. Yöneticiler geçiş anahtarı ya da donanım anahtarı kullanır.

</details>

<details>
<summary>Telefonumu kaybedersem ne olur?</summary>

O zaman ayrı bir kurtarma incelemesi başlayacak. E-posta kutunuza erişmeniz tek başına yetmeyecek. Bu inceleme henüz yapılmadı.

</details>

<details>
<summary>E-posta bağlantısı güvenli mi?</summary>

Bağlantı yalnız bir kez çalışır. Bağlantıyı açtıktan sonra ekranda ayrıca onay vermeniz de planlandı. Üstelik bir bağlantı iki hesabı hiçbir zaman birbirine bağlamaz.

</details>

<details>
<summary>Giriş akışı nasıl korunur?</summary>

Akış PKCE kullanır. PKCE, giriş kodunun yolda ele geçirilmesini önleyen bir korumadır. Oturum çerezi betiklere kapalıdır ve yalnız şifreli bağlantı üzerinden taşınır. Dönüş adresi, izin verilen adresle harfi harfine eşleşmelidir.

</details>
