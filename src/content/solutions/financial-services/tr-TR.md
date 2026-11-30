---
title: "Finans hizmetleri"
summary: "Hassas işlemlerden önce ek doğrulama sunar. Her onaydan önce ikinci adım istenir. Her işleme ayrı karar verilir. Yeni müşteriler için kimlik doğrulama sonra eklenecek."
slug: "finans-hizmetleri"
status: "published"
demo: true
---

## Kimin için ve hangi sorun?

Bankalar, ödeme şirketleri ve finansman şirketleri para hareket ettiren işlemler yapar. Ödeme, yeni banka bilgisi ya da daha yüksek sınır bu işlemlere örnektir. Bu işlemler sabah yapılan bir girişe dayanmamalıdır. Denetçiler de kanıt ister. Hangi işlemi kimin ve ne zaman onayladığını görmek isterler.

Sabah yapılan tek bir giriş bunun için yetmez. Asıl önemli anda yeniden doğrulama gerekir.

## Önerdiğimiz yol

1. **Hassas işlemleri belirleyin.** Hangi işlemin ek doğrulama istediğine siz karar verirsiniz.
2. **İkinci adımı isteyin.** Sistem hassas bir işlemden önce ikinci adımı yeniden ister. Yöneticiler geçiş anahtarı ya da donanım anahtarı kullanır. Geçiş anahtarı, cihazınızda duran ve parolanın yerini alan bir anahtardır. Bunu [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) modülü sağlar.
3. **Her işleme ayrı karar verin.** Karar üyeliği, rolü ve güncel kanıtı denetler. Bitiş zamanı olmayan kanıt geçerli sayılmaz.
4. **Gerekirse kimliği doğrulayın.** Yeni müşteriler için [{{PRODUCT_NAME}} Verify](product:verify) modülü sonra eklenecek. O zaman dış bir sağlayıcı kimlik belgesini ve yüzü inceleyecek.
5. **Hesap kurtarmayı güvenceye alın.** Kaybolan cihaz için ayrı bir inceleme başlar. E-posta erişimi tek başına yetmez.

## Bu çözümün kullandığı özellikler

<div data-embed="capabilities"></div>

## Sonraki adımınız

Kimlik doğrulama ve hesap kurtarma henüz planlama aşamasındadır. Bu yüzden ikinci adımla ve işlem kararıyla başlamanızı öneririz. [Ayar ve güvenlik incelemesi](service:security-review) canlıya geçmeden önce kurallarınızı inceler. Sonra [İşletim ve izleme](service:managed-operations) hizmeti günlük denetimi üstlenir.
