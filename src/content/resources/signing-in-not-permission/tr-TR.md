---
title: "Giriş yetki değildir"
summary: "Kişinin kim olduğu ve neyi yapabileceği iki ayrı sorudur. Bu rehber {{PRODUCT_NAME}} ürününün iki soruyu nasıl yanıtladığını anlatır."
slug: "giris-yetki-degildir"
status: "published"
---

## İki ayrı soru

Her uygulama iki soruyu yanıtlar. Birinci soru şudur: Bu kişi kim? İkinci soru şudur: Bu kişi bu işlemi şimdi yapabilir mi? Birçok sistem bu iki soruyu karıştırır. O zaman giriş yapan kişi her şeyi yapabilir sanılır.

{{PRODUCT_NAME}} iki soruyu birbirinden ayırır. Keycloak birinci soruyu yanıtlar. Ürünün Frappe tarafı ikinci soruyu yanıtlar. Keycloak açık kaynaklı bir giriş sunucusudur. Frappe, platformun uygulama çatısıdır.

## İş bölümü

| İş | Kim yürütür? |
| --- | --- |
| Giriş, giriş yöntemleri ve oturum | Keycloak |
| Google gibi platformlarla giriş | Keycloak |
| Üyelik ve rol | Frappe |
| İşlem kararı | Frappe |
| Deneme ve karar kaydı | Frappe |

## Günlük örnekler

- Kişi giriş yapmıştır ama kuruluş üyeliği yoktur. Bu kişi o kuruluşta sipariş veremez.
- Misafir açık bir formu gönderebilir. Deneme başlatmak ise doğrulanmış hesap ister.
- Şirket girişi tamamdır ama üyelik bilgisi henüz gelmemiştir. Frappe bu durumu “hizmet sonucu bekleniyor” diye tutar.
- Sınırlı bir hak yalnız bir kez kullanılır. Örneğin son lisans yeri iki farklı istekle iki kez verilemez.
- Kural işlem sırasında değişebilir. O zaman eski “hazır” sonucu geçersiz olur.

## Her işlemde üç soru

Frappe her işlemde üç soru sorar:

1. Bu kontrol bu işleme uygulanıyor mu?
2. Kontrol uygulanıyorsa şart mı?
3. Güncel kanıt ne diyor?

Bilinmeyen zorunlu koşul işlemi açmaz. Her işlem en az bir zorunlu kontrol ister. Kontrolü olmayan işlem reddedilir. Bitiş zamanı olmayan kanıt geçerli sayılmaz.

## Kanıtı sunucu toplar

Sunucu kanıtı kendi kayıtlarından toplar. Sunucu tarayıcıdan gelen rolleri ve kanıtları okumaz. Sunucu her korunan isteği yeniden denetler. Sunucu belirteçteki eski bir role güvenmez. Belirteç, girişten sonra uygulamaya verilen kısa bir kanıttır.

## Durum

İşlem kararı Frappe tarafına bağlandı. Frappe'de bu iş için iki uç vardır. Uç, programların çağırdığı bir adrestir. Birinci uç, bir işlemin şimdi yapılıp yapılamayacağını söyler. İkinci uç ücretli plan açar. İki uç da yerel testten geçti. Uçlar canlı sunucuda denenmedi.

<div data-embed="capabilities"></div>
