---
title: "Nordlicht Logistik: üç portal, tek şirket girişi"
summary: "Üç portal, üç ayrı parola düzeni ve hâlâ erişimi süren eski çalışanlar. Nordlicht Logistik pilot projede girişi tek çatı altında topladı. Kendi çalışanları artık yalnız şirket girişini kullanıyor."
slug: "nordlicht-logistik"
status: "published"
demo: true
date: "2026-10-14"
---

## Şirket

Nordlicht Logistik GmbH, Kuzey Almanya ve İskandinavya'daki perakendeciler için taşıma ve depolama işlerini yürütür. 1.250 çalışanı sevkiyatta, depoda ve müşteri hizmetlerinde görev yapar. Müşteriler, taşıyıcılar ve depo ortakları şirkete üç ayrı portal üzerinden ulaşır.

## Sorun

Yıllar içinde her portal küçük bir adaya dönüşmüştü: kendi hesapları, kendi parolaları, kendi rolleri. Birçok çalışan kişisel Google hesabıyla giriş yapıyordu. Biri şirketten ayrıldığında portallara erişimi çoğu zaman olduğu gibi kalıyordu. Son denetimde ise kimsenin yanıtlayamadığı o soru geldi: Hangi işlemi kim onaylayabiliyordu? Bilgi işlem ekibi bunu kanıtlayamadı.

## İzlenen yol

Nordlicht {{date:2026-08-03}} tarihinde bir test ortamında pilot proje başlattı. [Bağlantı kurulumu](service:onboarding) sırasında üç portal, OIDC istemcisi olarak {{PRODUCT_NAME}} ürününe bağlandı. Müşteriler ve ortaklar için pek bir şey değişmedi: onlar yine parolayla ya da zaten tanıdıkları bir hesapla giriş yapıyor.

Kendi çalışanları içinse Nordlicht net bir çizgi çekti. Şirket, [{{PRODUCT_NAME}} Organisations](product:organisations) ile şirket girişini zorunlu kılıyor. Nordlicht'in şirket kimlik sağlayıcısı doğrulanmış e-posta adreslerini bildirdiği için istisna kaydına gerek kalmadı. Yine de bir boşluk kaldı: gereken rolü ekip pilot projede elle verdi, çünkü bu işi yapacak kod henüz yazılmadı. Son olarak [Ayar ve güvenlik incelemesi](service:security-review) bütün istemcileri ve kuralları elden geçirdi.

## Sonuçlar

Rakamlar pilot projenin sekiz haftasından geliyor.

<div data-embed="stats"></div>

## Projeden bir ses

<div data-embed="testimonials"></div>

Bu kullanım durumunu [Zorunlu şirket girişi](solution:company-enforced-sign-in) çözümünde daha ayrıntılı okuyabilirsiniz.
