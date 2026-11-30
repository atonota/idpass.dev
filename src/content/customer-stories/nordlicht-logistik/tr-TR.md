---
title: "Nordlicht Logistik: üç portal için tek şirket girişi"
summary: "Nordlicht Logistik bir deneme projesinde üç müşteri portalının girişini birleştirdi. Şirketin kendi çalışanları artık yalnız şirket girişiyle giriyor."
slug: "nordlicht-logistik"
status: "published"
demo: true
date: "2026-10-14"
---

## Şirket

Nordlicht Logistik GmbH, Kuzey Almanya ve İskandinavya'daki satıcılar için taşıma ve depo hizmeti verir. Şirkette 1.250 kişi çalışır. Çalışanlar sevkiyat, depo ve müşteri hizmetlerinde görev yapar. Müşteriler, taşıyıcılar ve depo ortakları üç ayrı portal kullanır.

## Sorun

Her portalın kendi hesapları, parolaları ve rolleri vardı. Birçok çalışan kişisel Google hesabıyla giriyordu. Bir kişi şirketten ayrılınca portallara erişimi çoğu zaman sürüyordu. Son denetimde bilgi işlem ekibi bir şeyi kanıtlayamadı. Kimin hangi işlemi onaylayabileceğini gösteremedi.

## İzlenen yol

Nordlicht {{date:2026-08-03}} tarihinde bir deneme ortamında deneme projesi başlattı. [Bağlantı kurulumu](service:onboarding) hizmetinde üç portal {{PRODUCT_NAME}} ürününe bağlandı. Portallar OIDC istemcisi olarak bağlandı. OIDC, uygulamaların girişi doğrulamak için kullandığı açık bir kuraldır. Müşteriler ve ortaklar yine parolayla ya da bildikleri bir hesapla girer.

Nordlicht kendi çalışanları için şirket girişini zorunlu kıldı. Bunun için [{{PRODUCT_NAME}} Organisations](product:organisations) modülünü kullandı. Nordlicht'in giriş sistemi e-postanın doğrulandığını bildirir. Bu yüzden istisna kaydı gerekmedi. Gereken rol deneme projesinde elle verildi. Bu rolü veren kod henüz yazılmadı. En sonda [Ayar ve güvenlik incelemesi](service:security-review) bütün istemcileri ve kuralları inceledi.

## Sonuçlar

Sayılar sekiz hafta süren deneme projesinden gelir.

<div data-embed="stats"></div>

## Projeden bir ses

<div data-embed="testimonials"></div>

Bu kullanım durumunu [Zorunlu şirket girişi](solution:company-enforced-sign-in) çözümünde okuyun.
