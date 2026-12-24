---
title: "Zorunlu şirket girişi"
summary: "Çalışanlarınız yalnızca şirket girişiyle içeri girer, kişisel hesaplarla asla. Bir istisna ancak ikinci bir kişi onay verdiğinde açılır."
slug: "zorunlu-sirket-girisi"
status: "published"
demo: true
---

## Şirketten ayrıldı, içeride kaldı

Cuma onun son iş günü. Bilgi işlem ekibi şirket hesabını kapatıyor, dizüstü bilgisayar teslim ediliyor, giriş kartı resepsiyona bırakılıyor. Pazartesi sabahı ise yine giriş yapıyor, hem de aylar önce kaydolurken kullandığı kişisel Google hesabıyla. Bilgi işlemin bu hesap üzerinde hiçbir sözü yok.

Çalışanlarının nasıl giriş yaptığını yönetmek isteyen her şirket bu açığı tanır. Bir de daha sessiz bir tehlike var: önceden açılmış hesapların ele geçirilmesi. Biri, sizin e-posta adresinizle sizden önce bir hesap açar. Sistem hesapları yalnızca e-posta adresine bakarak bağlıyorsa, o kişi bir gün sizin hesabınızın içinde oturuyor olur.

## Önerdiğimiz yol

### Şirket girişini zorunlu kılın

Kuruluşunuz, {{PRODUCT_NAME}} ürününde kendi şirket girişini zorunlu kılar. Çalışanlarınız artık kişisel bir sosyal hesapla giremez. Bilgi işlem bir şirket hesabını kapattığında son kapı da kapanmalıdır. Bu kural bir role bağlıdır. Rolü üyelikten veren kod ise henüz yazılmadı.

### Hesapları e-posta adresiyle bağlamayın

{{PRODUCT_NAME}} dış bir hesabı, platformun adıyla ve platformdaki değişmeyen kullanıcı numarasıyla bağlar. E-posta adresiyle asla bağlamaz. Kural dört adımda işler:

1. Platform e-posta adresinin doğrulandığını bildirmezse sistem girişi reddeder.
2. Bu e-posta adresiyle açılmış bir hesap yoksa yeni bir hesap açılır. Kişi adresi kendisi yazamaz.
3. Bu adresle bir hesap zaten varsa kimlik ve erişim yönetimi (IAM) katmanı kişiye sorar. Kişi bağlamayı onaylar.
4. Ardından kişi, var olan hesabın parolasıyla yeniden giriş yapar.

E-postaya gelen bir bağlantı da hesapları bağlamaz. Adresinizi bilmek kimsenin eline bir anahtar vermez.

### İstisnayı yalnızca ikinci bir kişi onaylar

Şirketin kimlik sağlayıcısı, e-posta adresinin doğrulandığını bildirmek zorundadır. Sağlayıcı bunu bildirmiyorsa uygulama katmanında bir istisna kaydı gerekir. Bu kaydı bir kişi ister, başka bir kişi onaylar. Onaydan sonra kayıt mühürlenir, artık ne değiştirilebilir ne de silinebilir. Her değişiklik yeni bir kayıt açar ve geçmiş böylece okunaklı kalır. Kayıttaki alan adı kuruluşa ait olmalıdır. Sosyal platformlar ise hiçbir zaman istisna alamaz.

## Bu çözümün kullandığı özellikler

<div data-embed="capabilities"></div>

## Ayrılan kişi, uygulamalardan da ayrılır

Şirketten ayrılan kişi uygulamalarınızdan da ayrılır. Kurum imzalı bir bildirim gönderir. Sistem o kişinin kurum hesabını kapatır ve açık oturumlarını sonlandırır. Microsoft Entra ID ile kurumsal giriş de hazırdır. Alan adının size ait olduğunu DNS kaydı kanıtlar. DNS, alan adlarının kayıtlarını tutan sistemdir. Kuruluşun e-posta alan adı için ayrı denetim üzerinde çalışıyoruz. Bu denetim bitene kadar istisna kaydı bir kanıt ister. Hesap bağlamanın arka planını [E-posta adresi tek başına hesap bağlamaz](resource:email-linking) yazısında okuyun.
