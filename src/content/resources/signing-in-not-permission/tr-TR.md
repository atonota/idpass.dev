---
title: "Giriş yetki değildir"
summary: "Bir kişinin kim olduğu ile neyi yapabileceği iki ayrı sorudur. Bu rehber, {{PRODUCT_NAME}} ürününde bu soruları kimin yanıtladığını ve girişin neden tek başına hiçbir kapıyı açmadığını gösterir."
slug: "giris-yetki-degildir"
status: "published"
---

## İki ayrı soru

Her uygulama iki soruyu yanıtlamak zorundadır. Birincisi: Bu kişi kim? İkincisi: Bu kişi bu işlemi şimdi yapabilir mi? Birçok sistem iki soruyu aynı torbaya atar. O zaman giriş, kısa sürede her kapıyı açan bir ana anahtara dönüşür.

{{PRODUCT_NAME}} soruları birbirinden ayrı tutar. Birinci soruyu kimlik katmanı, ikinciyi ürünün uygulama katmanı yanıtlar. Kimlik katmanı, kimlik ve erişim yönetimini (IAM) üstlenen açık kaynaklı bir giriş sunucusudur. Uygulama katmanı ise yetkilerin ve verilerin durduğu yerdir.

## İş bölümü

| İş | Kim yürütür? |
| --- | --- |
| Giriş, giriş yöntemleri ve oturumlar | Kimlik katmanı |
| Google gibi platformlarla giriş | Kimlik katmanı |
| Üyelik ve rol | Uygulama katmanı |
| İşlem kararı | Uygulama katmanı |
| Denemelerin ve kararların kaydı | Uygulama katmanı |

## Gündelik hayattan örnekler

- Kişi giriş yapmıştır ama kuruluşun üyesi değildir. O kuruluşta sipariş veremez.
- Bir misafir açık bir formu gönderebilir. Deneme sürecini başlatmak ise doğrulanmış bir hesap ister.
- Şirket girişi tamamlanmıştır ama üyelik bilgisi henüz gelmemiştir. Uygulama katmanı bu ara durumu “hizmet sonucu bekleniyor” diye kaydeder.
- Sınırlı bir hak yalnızca bir kez harcanır. Son lisans yeri, iki ayrı istekle iki kez verilemez.
- Bir işlem sürerken kural değişebilir. O zaman eski bir “hazır” sonucu geçerliliğini yitirir.

## Her işlemde üç soru

Uygulama katmanı her işlemde aynı üç soruyu sırayla sorar:

1. Bu kontrol bu işleme uygulanıyor mu?
2. Uygulanıyorsa kontrol zorunlu mu?
3. Güncel kanıt ne diyor?

Bu sorulardan dört kesin kural doğar. Bilinmeyen bir zorunlu koşul hiçbir işlemi açmaz. Her işlem en az bir zorunlu kontrol ister. Kontrolü olmayan bir işlem reddedilir. Bitiş zamanı olmayan bir kanıt geçerli sayılmaz.

## Kanıtı sunucu toplar

Sunucu yalnızca kendi bildiğine güvenir. Kanıtları kendi kayıtlarından toplar. Tarayıcıdan gelen rolleri ve kanıtları asla okumaz. Belirteçteki eski bir role yaslanmak yerine korunan her isteği yeniden denetler. Belirteç, uygulamanın girişten sonra aldığı kısa bir kanıttır.

## Durum

İşlem kararı uygulama katmanına bağlandı. Bu iş için orada iki uç nokta bulunur. Uç nokta, programların çağırdığı bir adrestir. Birinci uç nokta, bir işleme şimdi izin verilip verilmediğini söyler. İkincisi ücretli bir plan açar. İki uç nokta da yerel testlerden geçti ama canlı bir sunucuda henüz denenmedi.

<div data-embed="capabilities"></div>
