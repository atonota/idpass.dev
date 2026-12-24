---
title: "Finans hizmetleri"
summary: "Paranın hareket ettiği yerde ek bir denetim. Her onaydan önce ikinci adım, her işleme ayrı bir karar ve ileride yeni müşteriler için kimlik doğrulama."
slug: "finans-hizmetleri"
status: "published"
demo: true
---

## Sabahki giriş yetmez

Saat yedi buçuk. Bir çalışan giriş yapıyor, iş listesini açıyor ve kahvesini almaya gidiyor. Öğleden sonra iki buçukta bir ödemeyi onaylıyor. Arada yedi saat, bir öğle arası ve bir süre başıboş kalmış bir ekran var. Onay ise hâlâ sabahki o tek girişe dayanıyor.

Bankalar, ödeme kuruluşları ve finansman şirketleri para hareket ettiren işlemlerle çalışır. Bir ödeme, yeni bir banka bilgisi ya da daha yüksek bir sınır, saatler önce yapılmış bir girişten fazlasını hak eder. Denetçiler de kanıt ister. Hangi işlemi kimin, ne zaman onayladığını görmek isterler. Gereken şey, tam da önemli olan anda yapılan taze bir doğrulamadır.

## Önerdiğimiz yol

1. **Hassas işlemleri belirleyin.** Hangi işlemin ek doğrulama gerektirdiğine siz karar verirsiniz.
2. **İkinci adımı isteyin.** Hassas bir işlemden önce sistem ikinci adımı yeniden ister. Yöneticiler geçiş anahtarı ya da donanım anahtarı kullanır. Geçiş anahtarı, cihazınızda duran ve parolanın yerini alan bir anahtardır. Bunu [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) modülü sağlar.
3. **Her işleme ayrı karar verin.** Karar üyeliğe, role ve güncel kanıta bakar. Bitiş zamanı olmayan kanıt geçerli sayılmaz.
4. **Gerektiğinde kimliği doğrulayın.** Yeni müşteriler için [{{PRODUCT_NAME}} Verify](product:verify) modülü ileride eklenecek. O zaman dış bir sağlayıcı kimlik belgesini ve yüzü inceleyecek.
5. **Hesap kurtarmayı sağlama alın.** Kaybolan bir cihaz ayrı bir incelemeyi başlatacak. E-posta kutusuna erişmek tek başına yetmeyecek.

## Bu çözümün kullandığı özellikler

<div data-embed="capabilities"></div>

## Sonraki adımınız

Varılacak yer belli: Her onay sabahki girişe değil, taze bir doğrulamaya dayanmalı. İkinci adım, kurtarma kodları ve işlem kararı bugün hazır. Bu yüzden bu üçüyle başlamanızı öneririz. Belge ve yüzle kimlik doğrulama yol haritamızda. [Ayar ve güvenlik incelemesi](service:security-review) canlıya geçmeden önce kurallarınızı gözden geçirir. Ardından [İşletim ve izleme](service:managed-operations) hizmeti günlük denetimleri üstlenir.
