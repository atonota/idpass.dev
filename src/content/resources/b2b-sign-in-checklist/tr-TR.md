---
title: "Kontrol listesi: B2B SaaS uygulamalarında giriş"
summary: "Şirket müşterileri uygulamanıza girmeden önce bu 12 maddeyi denetleyin."
slug: "kontrol-listesi-b2b-saas-girisi"
status: "published"
demo: true
---

## Neden bir kontrol listesi?

B2B, bir şirketin başka şirketlere sattığı hizmettir. SaaS, internet üzerinden kullanılan yazılım hizmetidir. Şirket müşterileri bireysel müşterilerden farklı sorular sorar. Kendi şirket girişlerini kullanmak isterler. Rolleri kendileri yönetmek isterler. Denetimde kanıt göstermek de isterler. 42 SaaS ekibiyle konuştuk. Aynı eksikleri tekrar tekrar gördük. Bu liste o eksikleri toplar.

## Hesaplar ve platformlar

1. **Hesapları yalnız e-posta adresiyle bağlamayın.** E-posta eşleşmesiyle bağ kurarsanız yabancı biri hesabı ele geçirebilir. Ayrıntılar [E-posta adresi tek başına hesap bağlamaz](resource:email-linking) rehberindedir.
2. **Yalnız doğrulanmış e-posta bildiren platformları kabul edin.** Bu yüzden {{PRODUCT_NAME}} Facebook ve X girişini şimdilik kapalı tutar.
3. **Platform listesini kodda değil, veride tutun.** Yeni platform için yalnız yeni bir dosya yetmelidir.

## Kuruluşlar ve şirket girişi

4. **Her müşteri kuruluşa şirket girişini zorunlu kılma hakkı verin.** O zaman çalışanlar kişisel hesapla giremez.
5. **Alan adının gerçekten kuruluşa ait olduğunu denetleyin.** Herkese açık e-posta servisleri şirket alan adı sayılmaz.
6. **“Giriş tamam, üyelik bekliyor” durumunu ayrı tutun.** Böylece üyelik kesinleşmeden erişim açılmaz.

## Yetki

7. **Girişi ve yetkiyi birbirinden ayırın.** Giriş tek başına hiçbir işleme izin vermez.
8. **Her korunan isteği sunucuda yeniden denetleyin.** Belirteçteki eski bir role güvenmeyin.
9. **Eksik kuralın işlem açmasına izin vermeyin.** Boş kural işlemi durdurmalıdır.

## Giriş yöntemleri ve koruma

10. **PKCE kullanın ve dönüş adresini tam eşleştirin.** Benzer bir adres yetmemelidir.
11. **E-posta bağlantısı isteyen herkese aynı yanıtı verin.** “E-postanızı kontrol edin.” yanıtı hesabın olup olmadığını göstermez.
12. **Yöneticiler için geçiş anahtarı ya da donanım anahtarı isteyin.** Hesap kurtarmayı ayrı bir inceleme olarak planlayın.

## {{PRODUCT_NAME}} nasıl yardım eder?

{{PRODUCT_NAME}} bu maddeleri ortak bir giriş kapısında toplar. Ürün henüz canlıda değildir. Bazı kurallar yazıldı ve yerel testten geçti. Bazı kurallar ise planlandı. Her özelliğin durumu [ürün sayfasındadır](product:idp-pass). SaaS şirketleri için kullanım örnekleri [SaaS sağlayıcıları için çözüm](solution:saas-providers) sayfasındadır.
