---
title: "Hakkımızda"
nav: "Hakkımızda"
summary: "{{PRODUCT_NAME}} ürününü biz geliştiriyoruz. Bu ürün uygulamalar için ortak bir giriş kapısıdır. Açık çalışırız ve her değişikliği testle denetleriz."
path: "/sirket"
status: "published"
demo: true
---

## Biz kimiz?

Biz kimlik ve erişim üzerine çalışan bir yazılım şirketiyiz. Ürünümüz {{PRODUCT_NAME}} adını taşır. Bu ürün uygulamalara ortak ve güvenli bir giriş sağlar. Ürün Keycloak üzerine kurulur. Keycloak, açık kaynaklı bir giriş sistemidir. Ürün girişi ve yetkiyi birbirinden ayırır.

{{PRODUCT_NAME}} ürününü SaaS şirketleri için yapıyoruz. SaaS, internet üzerinden kiralanan yazılım demektir. Birden çok uygulama işleten şirketler de ürünü kullanabilecek. Bu şirketler parolayı ve giriş kurallarını her uygulamada yeniden yazmak istemez. {{PRODUCT_NAME}} henüz canlıda değildir. Her özelliğin bugünkü durumu [ürün sayfasındadır](product:idp-pass).

## Nasıl çalışırız?

- **Kodumuz açıktır.** Ürünün kendi kodu MIT lisanslıdır. Lisans, kodu kullanma iznidir. Herkes kodu okuyabilir, denetleyebilir ve kullanabilir.
- **Önce testi yazarız.** Test, kodun doğru çalıştığını denetleyen küçük bir programdır. Her yeni özellik önce başarısız olan bir testle başlar. Kodu ondan sonra yazarız.
- **Belgeleri önce Türkçe yazarız.** Gereksinimleri, kararları ve yol haritasını önce Türkçe yazarız. Bu belgeler herkese açık [proje rehberindedir](ext:guideline).
- **Keycloak ve Frappe kodunu değiştirmeyiz.** Frappe, iş uygulamaları yazmak için kullanılan açık kaynaklı bir araçtır. Bu iki yazılımın kodunu kopyalamayız ve değiştirmeyiz. İkisini yalnız kendi sundukları yollarla genişletiriz.

## Ekibimiz

Küçük bir yönetim ekibi ürünü, tekniği ve işletimi yönetir. Dokuz ülkeden 24 kişi {{PRODUCT_NAME}} üzerinde çalışır. Ekibimiz Almanca, İngilizce ve Türkçe konuşarak birlikte çalışır.

<div data-embed="team"></div>

## Ofisler ve bölgeler

Almanya, Birleşik Krallık ve Türkiye'de üç ofisimiz var. Birçok çalışanımız evden de çalışır. Platformun verileri Hetzner sunucularında durur. Sunucu, uygulamayı çalıştıran bilgisayardır.

<div data-embed="offices"></div>

## Sayılarla biz

Aşağıdaki sayılar şirketimizin bugünkü durumunu gösterir.

<div data-embed="stats"></div>

## Önemli adımlar

{{PRODUCT_NAME}} ürününün geliştirmesi {{date:2026-11-23}} günü başladı. O günden beri her önemli adımı yazılı olarak kaydederiz.

<div data-embed="timeline"></div>

## {{PRODUCT_NAME}} ve corecore

corecore, Frappe üzerinde SaaS uygulaması yapmak için açık kaynaklı bir SDK'dır. SDK, yazılımcıların kendi programlarını yaparken kullandığı araç takımıdır. İki ürün bilerek birbirine bağlıdır.

- corecore girişi {{PRODUCT_NAME}} ürününden alır. Giriş sağlayıcısı değiştirilebilir.
- {{PRODUCT_NAME}} ürününün Frappe tarafı corecore SDK ile yapılır.

SDK ile ilgili ayrıntılar [corecore.dev](ext:corecoreDev) sitesindedir. Şirketler için anlatım [corecore.app](ext:corecoreApp) sitesindedir.
