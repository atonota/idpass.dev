---
title: "Ayar ve güvenlik incelemesi"
summary: "{{PRODUCT_NAME}} ayarlarınızı ürünün kendi kurallarına göre ve bilinen saldırılara karşı sınarız. Elinize her önlemi aciliyetine göre sıralayan bir rapor geçer."
slug: "guvenlik-incelemesi"
status: "published"
demo: true
---

Bir giriş sistemindeki açıkların çoğu kodda değil, tek bir ayarda saklanır: fazla cömert bir dönüş adresi, e-posta adreslerini doğrulamayan bir şirket kimlik sağlayıcısı, hiçbir denetimden geçmeyen bir işlem. Gündelik koşuşturmada bunlar kimsenin gözüne çarpmaz. Biz tam oraya bakarız.

## Paketin içinde neler var?

- İstemcilerinizin incelenmesi: PKCE, harfi harfine tanımlı dönüş adresleri ve güvenli oturum çerezleri. İstemci, uygulamanızın giriş sistemine kayıtlı hâlidir.
- Şirket kimlik sağlayıcılarınızın incelenmesi: e-posta adreslerini doğruluyorlar mı? İstisna kayıtları onaylı ve hâlâ geçerli mi?
- İşlem kurallarınızın incelenmesi: her işlemin en az bir zorunlu denetimi var mı?
- Bulguları, riskleri ve somut önlemleri bir arada sunan bir rapor.

## İş nasıl yürür?

1. Ayarlarınız için bize yalnız okuma izni verirsiniz.
2. İstemcileri, kimlik sağlayıcıları ve kuralları sabit bir kontrol listesiyle inceleriz. Şirket kimlik sağlayıcıları için ürünün yerleşik denetiminden de yararlanırız.
3. Tipik saldırıları canlandırırız. Örneğin başkasının e-posta adresiyle önceden açılmış bir hesabı deneriz.
4. Bulguları ortak bir toplantıda sizinle tek tek konuşuruz.
5. Raporu alırsınız. Düzeltmeleri yaptıktan sonra kısa bir ek inceleme gelir.

## Süre ve fiyat

İnceleme beş iş günü sürer. Sabit fiyat 6.500 avrodur ve KDV bu fiyata dâhil değildir. 60 gün içinde yapılacak bir ek inceleme fiyata dâhildir.

Bu incelemeyi her canlıya geçişten önce ve her büyük değişiklikten sonra öneririz. Uzmanlarımız ISO/IEC 27001 (Demo) kurallarına göre çalışır.

## Sık sorulan sorular

<details>
<summary>Ayarlarımızda bir şey değiştirir misiniz?</summary>

Hayır. Yalnız okuma izniyle çalışırız. Her değişikliği ekibiniz kendi eliyle yapar.

</details>

<details>
<summary>Güvensiz bir şirket kimlik sağlayıcısını kapatır mısınız?</summary>

Hayır. İnceleme onu açık bir öneriyle işaretler. Kapatıp kapatmamaya ekibiniz karar verir.

</details>

<details>
<summary>İnceleme sızma testinin yerini tutar mı?</summary>

Hayır. Sızma testi, bir saldırganın yapabileceklerini gerçek koşullarda deneyen ayrı bir testtir. Bu inceleme ise yalnız {{PRODUCT_NAME}} ayarlarınıza odaklanır. Uygulamanız için ayrıca bir sızma testi öneririz.

</details>
