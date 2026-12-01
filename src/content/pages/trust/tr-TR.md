---
title: "Güven merkezi"
nav: "Güven merkezi"
summary: "{{PRODUCT_NAME}} ürününde güvenliğe, veri korumaya ve işletime nasıl yaklaştığımızı açıkça ve denetlenebilir biçimde anlatıyoruz. Bir güvenlik açığını da buradan bildirebilirsiniz."
path: "/guven-merkezi"
status: "published"
demo: true
---

Güven, iddia edilerek kazanılmaz. Herkesin denetleyebildiği kurallardan filizlenir. Bu sayfa, {{PRODUCT_NAME}} ürününü hangi ilkelerle kurduğumuzu ve işleteceğimizi açıkça ortaya koyar. {{PRODUCT_NAME}} henüz kullanıma açılmadı. Bu yüzden aşağıdaki kurallar çalışan bir hizmetin tarifi değil, ürünün gereksinimleridir. Gereksinim, ürünün karşılaması gereken koşuldur.

## Bilgi güvenliği yaklaşımımız

Güvenlik kuralları, yönerge belgelerindeki ürün çözümlemesinden gelir. Bu belgeleri istek üzerine paylaşırız. Her özelliğin bugün hangi aşamada olduğunu [ürün sayfası](product:idp-pass) gösterir.

- **E-posta bağlantısı hesabı ele vermez.** Bağlantı isteyen herkes her seferinde aynı cümleyi okur: “E-postanızı kontrol edin.” Böylece kimse o adresin ardında bir hesap olup olmadığını öğrenemez.
- **Yöneticiler güçlü bir yöntemle giriş yapar.** Bunun için bir geçiş anahtarı ya da donanım anahtarı kullanırlar. Geçiş anahtarı, parolanın yerini alan dijital bir anahtardır. Hassas işlemlerden önce kimliklerini yeniden doğrularlar.
- **Hesap kurtarma ayrı bir incelemedir.** E-posta kutusuna erişim tek başına hiçbir hesabı kurtarmaz. Yüz eşleştirmesi de tek başına yetmez.
- **Kayıtlı bir cihaz kimlik kanıtı değildir.** Bir cihazı unutan kişi, o cihazdaki bütün oturumları da kapatmış olur.
- **Hesap değiştirmek kimlikleri birleştirmez.** Açık kalan bir sekme, önceki hesabın yetkileriyle çalışmayı sürdüremez.
- **Destek ekibi zorunlu bir koşulu atlayamaz.** Bir koşul eksikse istek ne kadar acil görünürse görünsün, destek de “hazır” sonucunu veremez.

Bütün bunların altında teknik kurallardan örülmüş sağlam bir zemin yatar. Oturum çerezi, girişinizi hatırlayan küçük bir kayıttır. Sayfadaki betikler bu çereze erişemez ve çerez yalnızca şifreli bağlantılardan yolculuk eder. Giriş akışı PKCE kullanır. PKCE, giriş kodunu yolda yakalanmaya karşı korur. Dönüş adresi de izin verilen bir adrese yalnızca benzememeli, onunla birebir eşleşmelidir.

<h2 id="report">Güvenlik açığı bildirin</h2>

Bir zayıf nokta mı fark ettiniz? Lütfen onu herkese açık bir konu olarak değil, gizli yoldan bildirin. Böylece açığı başkaları duymadan kapatabiliriz. Bildirim gönderen herkese teşekkür borçluyuz.

<div data-embed="security-report"></div>

## Veri koruma

Platformun verileri Almanya'daki veri merkezlerinde (AB) durur. Kimlik belgelerinden ve yüz görüntülerinden gelen ham veriler karar kaydına asla girmez. Karar kaydı, doğrulamanın sonucunu tutan kayıttır. Dış doğrulama sağlayıcısı kendi verilerini ayrı tutar. Verilerin hangi bölgede saklanacağı, sağlayıcı seçildiğinde belli olacak.

Müşterilerimiz adına veriyi nasıl işlediğimizi [veri işleme sözleşmesi](page:data_processing) özetler. Bu işe katkıda bulunan hizmet sağlayıcıları [alt veri işleyenler](page:subprocessors) listesinde tek tek bulabilirsiniz.

## İşletim ve destek

Her değişiklik dört ortamdan basamak basamak geçer: alpha, beta, rc ve en sonunda canlı ortam. Ürün kullanıma açıldığında işletim için şu hedefler geçerli olacak:

| Hedef | İşletme | Kurumsal |
|---|---|---|
| Aylık çalışma oranı | %99,9 | %99,95 |
| Planlı bakım duyurusu | 7 gün önce | 14 gün önce |
| Kesintiden sonra yeniden açılma süresi | 4 saat | 1 saat |
| En fazla veri kaybı | 1 saatlik veri | 15 dakikalık veri |

İşletimle ilgili sorularınızı [destek ekibimiz](page:support) yanıtlar.

## Sertifikalar ve denetimler

Ürün kullanıma açıldığında bağımsız kuruluşların güvenlik yönetimimizi düzenli olarak denetlemesini hedefliyoruz.

- **ISO/IEC 27001 (Demo).** Bilgi güvenliği yönetim sistemi.
- **ISO/IEC 27701 (Demo).** Kişisel verilerin korunmasına yönelik yönetim sistemi.
- **Sızma testi (Demo).** Dış bir uzman, sistemi yılda bir kez saldırgan gözüyle sınar.

Denetimler başladığında müşterilerimiz denetim raporlarını isteyebilecek. Raporları gizlilik sözleşmesi imzalandıktan sonra paylaşırız.

<h2 id="licences">Lisanslar</h2>

| Parça | Lisans |
|---|---|
| {{PRODUCT_NAME}} ürününün kendi kodu | MIT |
| Temel aldığımız açık kaynak parçalar | Her parçanın kendi lisansı |
| Başka projelerden çatallanan kod | O projenin lisansı |
| Outfit ve JetBrains Mono yazı tipleri | SIL Open Font License 1.1 |

Temel aldığımız parçaların kodunu ne kopyalarız ne de değiştiririz. Parçaların tam listesini istek üzerine paylaşırız. {{PRODUCT_NAME}}, kimlik ve erişim yönetimi (IAM) katmanının eklenti noktalarına bağlanır. Çatal, başka bir projenin kendi yolunda gelişen bağımsız bir kopyasıdır ve her zaman kendi lisansını korur. Bu site Outfit ve JetBrains Mono yazı tiplerini kullanır.
