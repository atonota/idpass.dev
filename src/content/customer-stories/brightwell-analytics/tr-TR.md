---
title: "Brightwell Analytics: unutulan parolanın yerine bir bağlantı"
summary: "Yalnız ay sonunda giriş yapan biri parolasını çoktan unutmuştur. Brightwell Analytics pilot projede e-posta bağlantısına geçti ve desteğe gelen parola istekleri yarıdan fazla azaldı."
slug: "brightwell-analytics"
status: "published"
demo: true
date: "2026-11-05"
---

## Şirket

Leeds merkezli Brightwell Analytics Ltd., satış raporları için bir SaaS platformu geliştirir. Platformla 340 bağımsız perakendeci, toplamda yaklaşık 18.000 kişi çalışır. Çoğu ayda yalnız iki üç kez uğrar, o da genellikle ay sonu kapıya dayandığında.

## Sorun

Bu kadar seyrek giriş yapan biri her seferinde aynı boş parola alanının karşısında kalır. Brightwell'e gelen destek isteklerinin dörtte birine yakını parolalarla ilgiliydi. Perde arkasında bir yük daha vardı: parolaları şirketin kendi giriş sistemi saklıyordu. Ekip hem parolaları korumak hem de sistemin bakımını yapmak zorundaydı. Bir koşul ise en baştan konmuştu: Brightwell, hangi e-posta adreslerine ait bir hesap bulunduğunu dışarıya sızdırmak istemiyordu.

## İzlenen yol

Brightwell {{date:2026-09-01}} tarihinde bir test ortamında pilot proje başlattı. Önce [Eski giriş sisteminden geçiş](service:migration) hizmeti pilot gruptaki 9.200 hesabı iki dalgada taşıdı. Bunların hiçbiri yalnız e-posta adresine bakılarak bağlanmadı: Google hesabı olanlar hesap bağlamayı kendileri onayladı.

Ardından dönüm noktası geldi: e-posta bağlantısı. Perakendeciler artık parola aramak yerine bir iletiyi açıp içindeki bağlantıya tıklıyor. Bağlantı yalnız bir kez geçerlidir. Perakendecilerin yöneticileri için [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) ikinci adım olarak bir geçiş anahtarı ekledi.

İki parça hâlâ eksik. Biri, bir hesabın var olup olmadığını ele vermeyen ve herkese aynı biçimde verilen yanıt. Öteki, bağlantı açıldıktan sonra ekranda istenen ayrı onay. İkisi de henüz denenmedi. Brightwell bu ikisini, sistemi canlıya almanın koşulu olarak kayda geçirdi.

## Sonuçlar

Rakamlar pilot projenin dokuz haftasından geliyor.

<div data-embed="stats"></div>

## Projeden bir ses

<div data-embed="testimonials"></div>

Bu kullanım durumunu [Parolasız giriş](solution:passwordless-access) çözümünde daha ayrıntılı okuyabilirsiniz.
