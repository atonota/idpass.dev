---
title: "Brightwell Analytics: SaaS platformunda parolasız giriş"
summary: "Brightwell Analytics bir deneme projesinde e-posta bağlantısıyla girişi başlattı. Parola için gelen destek istekleri yarıdan fazla azaldı."
slug: "brightwell-analytics"
status: "published"
demo: true
date: "2026-11-05"
---

## Şirket

Brightwell Analytics Ltd. bir İngiliz şirketidir. Şirket satış raporları için bir SaaS platformu yapar. SaaS, internet üzerinden kiralanan yazılımdır. Platformu 340 bağımsız satıcı kullanır. Bu satıcılarda yaklaşık 18.000 kişi platforma girer. Çoğu kişi ayda yalnız iki ya da üç kez girer. Bu girişler genellikle ay sonundadır.

## Sorun

Seyrek giren kişi parolasını unutur. Brightwell şirketine gelen destek isteklerinin dörtte birine yakını parolayla ilgiliydi. Şirketin kendi giriş sistemi parolaları da saklıyordu. Ekip bu parolaları korumak ve bakımını yapmak zorundaydı. Brightwell hangi e-posta adresinin hesabı olduğunu da belli etmek istemiyordu.

## İzlenen yol

Brightwell {{date:2026-09-01}} tarihinde bir deneme ortamında deneme projesi başlattı. [Eski giriş sisteminden geçiş](service:migration) hizmeti deneme grubundaki 9.200 hesabı iki grupta taşıdı. Bu hesapların hiçbiri yalnız e-postayla bağlanmadı. Google hesabı olan kişiler hesap bağlamayı kendileri onayladı.

Sonra Brightwell e-posta bağlantısıyla girişi başlattı. Bağlantı yalnız bir kez çalışır. Satıcıların yöneticileri için ikinci adım da eklendi. Bu adımda geçiş anahtarı kullanılır. Geçiş anahtarı, cihazınızda duran ve parolanın yerini alan bir anahtardır. Bu adımı [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) modülü sağladı. Herkese aynı yanıt ve ekrandaki ayrı onay henüz denenmedi. Brightwell bu ikisini canlıya geçiş için şart olarak yazdı.

## Sonuçlar

Sayılar dokuz hafta süren deneme projesinden gelir.

<div data-embed="stats"></div>

## Projeden bir ses

<div data-embed="testimonials"></div>

Bu kullanım durumunu [Parolasız giriş](solution:passwordless-access) çözümünde okuyun.
