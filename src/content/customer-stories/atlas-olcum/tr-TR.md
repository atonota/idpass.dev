---
title: "Atlas Ölçüm: hassas onaylardan önce ek doğrulama"
summary: "Atlas Ölçüm deneme projesinde her ödemeden önce yeni bir ikinci adım istiyor. Denetçiler için kanıtlar artık dokuz gün yerine iki buçuk günde hazır."
slug: "atlas-olcum"
status: "published"
demo: true
date: "2026-11-19"
---

## Şirket

Atlas Ölçüm A.Ş. İstanbul'da çalışan bir finans şirketidir. Şirket küçük ve orta boy işletmelerin kredi riskini ölçer. Bu işletmelerin faturalarını da finanse eder. Şirketin 180 çalışanı yaklaşık 4.000 işletmeye hizmet verir. Finans ekibi her gün milyonlarca avroluk ödemeyi onaylar.

## Sorun

Bir ödeme şimdiye kadar sekiz saate kadar eski bir girişe dayanıyordu. Sabah giriş yapan kişi öğleden sonra yeniden doğrulama olmadan onay verebiliyordu. Denetçi bir kanıt istedi. Her hassas işlemden önce yeni bir doğrulama yapıldığını görmek istedi. Ekip bu kanıtları her seferinde dokuz iş gününde hazırlıyordu.

## İzlenen yol

Projeden önce [Ayar ve güvenlik incelemesi](service:security-review) planlanan kuralları inceledi. Deneme projesi {{date:2026-09-15}} tarihinde bir deneme ortamında başladı. Projede yalnız deneme verileri kullanıldı.

Atlas Ölçüm dört hassas işlem belirledi:

- ödeme onayı,
- banka bilgisi değişikliği,
- sınır artırma,
- müşteri verisini dışa aktarma.

[{{PRODUCT_NAME}} Strong Auth](product:strong-auth) bu işlemlerin her birinden önce ikinci adımı yeniden ister. Finans ekibi bunun için donanım anahtarı kullanır. Donanım anahtarı, bilgisayara takılan küçük bir güvenlik aracıdır. İşlem kararı üyeliği, rolü ve kanıtı denetler. Deneme projesinde bir kanıt beş dakika geçerlidir. [İşletim ve izleme](service:managed-operations) hizmeti deneme ortamını izler.

Atlas Ölçüm sonraki adımda yeni müşteriler için kimlik doğrulama planlıyor. Bunun için [{{PRODUCT_NAME}} Verify](product:verify) modülünü kullanacak. Önce bir doğrulama sağlayıcısı seçilmelidir.

## Sonuçlar

Sayılar dokuz hafta süren deneme projesinden gelir.

<div data-embed="stats"></div>

## Projeden bir ses

<div data-embed="testimonials"></div>

Bu yolu [Finans hizmetleri](solution:financial-services) çözümünde okuyun.
