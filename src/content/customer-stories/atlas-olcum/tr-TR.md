---
title: "Atlas Ölçüm: her ödemeden önce taze bir anahtar"
summary: "Atlas Ölçüm'de sabah yapılan bir giriş, öğleden sonra para çıkışını onaylamaya yetiyordu. Pilot projede her ödeme taze bir ikinci adım istiyor, denetim kanıtları da dokuz gün yerine iki buçuk günde hazır."
slug: "atlas-olcum"
status: "published"
demo: true
date: "2026-11-19"
---

## Şirket

İstanbul merkezli Atlas Ölçüm A.Ş., küçük ve orta boy işletmelerin kredi riskini ölçer ve faturalarını finanse eder. Şirketin 180 çalışanı yaklaşık 4.000 kurumsal müşteriye hizmet verir. Finans ekibinin masasından her gün milyonlarca avroluk ödeme geçer ve her biri bir onay bekler.

## Sorun

Bir onay şimdiye kadar sekiz saate kadar eski olabilen bir girişe yaslanıyordu. Sabah sekizde giriş yapan biri, sistem bir kez bile yeniden sormadan öğleden sonra dörtte bir ödemeyi onaylayabiliyordu. Öğle arasında açık bırakılmış bir dizüstü bilgisayar bunun için yeterdi.

Denetçi, her hassas işlemden önce taze bir doğrulama yapıldığını belgeleriyle görmek istiyordu. Bu kanıtları toplamak ekibe her seferinde dokuz iş gününe mal oluyordu.

## İzlenen yol

Pilot proje başlamadan önce [Ayar ve güvenlik incelemesi](service:security-review) planlanan kuralları mercek altına aldı. Proje {{date:2026-09-15}} tarihinde, yalnız test verileriyle çalışan bir test ortamında başladı.

Atlas Ölçüm, bir hatanın gerçekten pahalıya patlayacağı dört işlem belirledi: ödemeyi onaylamak, banka bilgilerini değiştirmek, limiti yükseltmek ve müşteri verilerini dışa aktarmak. [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) bu işlemlerin her birinden önce ikinci adımı yeniden ister. Finans ekibi bunun için donanım anahtarları kullanır. Ardından işlem kararı üç şeye bakar: üyelik, rol ve kanıt. Pilot projede bir kanıt beş dakika geçerlidir, süre dolunca sistem yeniden sorar. Test ortamının bakımını [İşletim ve izleme](service:managed-operations) hizmeti üstlenir.

Sırada yeni kurumsal müşterilerin kimliğini [{{PRODUCT_NAME}} Verify](product:verify) ile doğrulamak var. Ama önce şirketin bir doğrulama sağlayıcısı seçmesi gerekiyor.

## Sonuçlar

Rakamlar pilot projenin dokuz haftasından geliyor.

<div data-embed="stats"></div>

## Projeden bir ses

<div data-embed="testimonials"></div>

Bu yaklaşımı [Finans hizmetleri](solution:financial-services) çözümünde daha ayrıntılı okuyabilirsiniz.
