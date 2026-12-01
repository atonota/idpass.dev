---
title: "B2B SaaS uygulamalarında giriş için kontrol listesi"
summary: "İlk şirket müşteriniz kapıyı çaldığında elinizin altında olsun diye on iki madde: hesaplar, şirket girişi, yetki ve koruma. Her biri kısa, her biri işaretlemeye hazır."
slug: "kontrol-listesi-b2b-saas-girisi"
status: "published"
demo: true
---

## Neden bir kontrol listesi?

Bireysel bir kullanıcı çoğu zaman tek bir şey ister: hızla içeri girmek. Şirket müşterisi ise kapıya bir soru listesiyle gelir. Kendi şirket girişini getirmek, rolleri kendisi dağıtmak ve bir sonraki denetimde kanıtları masaya koymak ister. 42 SaaS ekibiyle konuştuk ve dönüp dolaşıp aynı boşluklara rastladık. Çoğu, ilk büyük sözleşmenin mürekkebi kuruduktan sonra gün yüzüne çıktı. Bu liste o boşlukları bir araya getirir. Siz de onları sözleşmeden önce kapatın.

## Hesaplar ve platformlar

1. **Hesapları yalnızca e-posta adresine bakarak bağlamayın.** Bağlarsanız adresi sizden önce kaydeden bir yabancı, başkasının hesabına el koyabilir. Aynı adres, kimlik kartının yerini tutmaz. Arka planı [E-posta adresi tek başına hesap bağlamaz](resource:email-linking) rehberi anlatır.
2. **Yalnızca doğrulanmış e-posta adresi bildiren platformları kabul edin.** Facebook ve X tam da bu yüzden {{PRODUCT_NAME}} ürününde şimdilik kapalı kalır.
3. **Platform listesini kodda değil, veride tutun.** Yeni bir platform için yeni bir dosya yetmeli. Kodu baştan kurmak gerekmemeli.

## Kuruluşlar ve şirket girişi

4. **Her müşteri kuruluşuna şirket girişini zorunlu kılma hakkı tanıyın.** Böylece hiçbir çalışan kişisel hesabıyla içeri giremez.
5. **Bir alan adının gerçekten o kuruluşa ait olduğunu doğrulayın.** Herkese açık bir e-posta servisinin alan adı, kulağa ne kadar ciddi gelirse gelsin, şirket alan adı sayılmaz.
6. **“Giriş tamam, üyelik bekliyor” durumunu ayrı tutun.** Böylece üyelik kesinleşmeden hiçbir kapı aralanmaz.

## Yetki

7. **Girişi ve yetkiyi birbirinden ayırın.** Giriş, birinin kim olduğunu söyler. O kişinin işlem yapıp yapamayacağı ise bambaşka bir sorudur.
8. **Korunan her isteği sunucuda yeniden denetleyin.** Belirteçteki rol, bir anlık fotoğraftır. Eskimiş bir fotoğrafa güvenmeyin.
9. **Eksik bir kuralın işleme kapı açmasına asla izin vermeyin.** Kural yoksa işlem aradan sızmamalı, olduğu yerde durmalıdır.

## Giriş yöntemleri ve koruma

10. **PKCE kullanın ve dönüş adreslerini birebir eşleştirin.** Yalnızca benzeyen bir adres yetmemelidir.
11. **E-posta bağlantısı isteyen herkese aynı yanıtı verin.** “E-postanızı kontrol edin.” cümlesi, bir hesabın var olup olmadığını ele vermez. Bu cümlenin görevi de tam olarak budur.
12. **Yöneticilerden geçiş anahtarı ya da donanım anahtarı isteyin.** Hesap kurtarmayı ayrı bir inceleme olarak planlayın. Kurtarma yolunu ele geçiren birinin artık parolaya ihtiyacı kalmaz.

## {{PRODUCT_NAME}} nasıl yardım eder?

{{PRODUCT_NAME}} bu maddeleri tek bir ortak girişte toplar. Böylece hiçbir ekip bu dersleri sıfırdan öğrenmek zorunda kalmaz. Açık konuşalım: ürün henüz kullanıma açılmadı. Bazı kurallar yazıldı ve yerel testlerden geçti, bazıları ise planlandı. Her özelliğin hangi aşamada olduğunu [ürün sayfası](product:idp-pass) gösterir. SaaS sağlayıcılarının ürünü nasıl kullanabileceğini [SaaS sağlayıcıları için çözüm](solution:saas-providers) sayfasında okuyabilirsiniz.
