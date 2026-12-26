---
title: "Güven merkezi"
nav: "Güven merkezi"
summary: "{{PRODUCT_NAME}} ürününde güvenliğe, veri korumaya ve işletime nasıl yaklaştığımızı açıkça ve denetlenebilir biçimde anlatıyoruz. Bir güvenlik açığını da buradan bildirebilirsiniz."
path: "/guven-merkezi"
status: "published"
demo: true
---

Güven, iddia edilerek kazanılmaz. Herkesin denetleyebildiği kurallardan filizlenir. Bu sayfa, {{PRODUCT_NAME}} ürününü hangi ilkelerle kurduğumuzu ve işlettiğimizi açıkça ortaya koyar.

## Bilgi güvenliği yaklaşımımız

Güvenlik kuralları, yönerge belgelerindeki ürün çözümlemesinden gelir. Bu belgeleri istek üzerine paylaşırız. [Ürün sayfası](product:idp-pass) her özelliği anlatır.

- **E-posta bağlantısı hesabı ele vermez.** Bağlantı isteyen herkes her seferinde aynı cümleyi okur: “E-postanızı kontrol edin.” Böylece kimse o adresin ardında bir hesap olup olmadığını öğrenemez.
- **Yöneticiler güçlü bir yöntemle giriş yapar.** Bunun için bir geçiş anahtarı ya da donanım anahtarı kullanırlar. Geçiş anahtarı, parolanın yerini alan dijital bir anahtardır. Hassas işlemlerden önce kimliklerini yeniden doğrularlar.
- **Kayıtlı bir cihaz kimlik kanıtı değildir.** Bir cihazı unutan kişi, o cihazdaki bütün oturumları da kapatmış olur.
- **Hesap değiştirmek kimlikleri birleştirmez.** Açık kalan bir sekme, önceki hesabın yetkileriyle çalışmayı sürdüremez.
- **Destek ekibi zorunlu bir koşulu atlayamaz.** Bir koşul eksikse istek ne kadar acil görünürse görünsün, destek de “hazır” sonucunu veremez.

Bütün bunların altında teknik kurallardan örülmüş sağlam bir zemin yatar. Oturum çerezi, girişinizi hatırlayan küçük bir kayıttır. Sayfadaki betikler bu çereze erişemez ve çerez yalnızca şifreli bağlantılardan yolculuk eder. Giriş akışı PKCE kullanır. PKCE, giriş kodunu yolda yakalanmaya karşı korur. Dönüş adresi de izin verilen bir adrese yalnızca benzememeli, onunla birebir eşleşmelidir.

<h2 id="report">Güvenlik açığı bildirin</h2>

Bir zayıf nokta mı fark ettiniz? Lütfen onu herkese açık bir konu olarak değil, gizli yoldan bildirin. Böylece açığı başkaları duymadan kapatabiliriz. Bildirim gönderen herkese teşekkür borçluyuz.

<div data-embed="security-report"></div>

## Veri koruma

Platformun verileri Almanya'daki veri merkezlerinde (AB) durur.

Veri işlemeye katkıda bulunan hizmet sağlayıcıları [alt veri işleyenler](page:subprocessors) listesinde tek tek bulabilirsiniz. <!-- demo -->Müşterilerimiz adına veriyi nasıl işlediğimizi [veri işleme sözleşmesi](page:data_processing) özetler.<!-- /demo -->

## İşletim ve destek

Her değişiklik önce ayrı bir deneme ortamında denenir. Sonra canlı ortama geçer. İşletim için şu hedefler geçerlidir:

| Hedef | Değer |
|---|---|
| Aylık çalışma oranı, bugünkü söz | En az %99,5 |
| Aylık çalışma oranı, gelecek hedef | %99,99 |
| Planlı bakım duyurusu | 7 gün önce |
| Kesintiden sonra yeniden açılma süresi | En çok 4 saat |
| En fazla veri kaybı | En çok 24 saatlik veri |

Bu hedefler deneme ortamındaki yük ve kurtarma ölçümüne dayanır.

Bugünkü sözümüz en az %99,5 çalışma oranıdır. %99,99 bir hedeftir, henüz söz değildir. Giriş hizmetini Almanya'daki iki ayrı veri merkezine taşıyoruz. Yeni kurulum 3 ay boyunca her ay %99,99'u tutarsa hedef söz olur.

İşletimle ilgili sorularınızı [destek ekibimiz](page:support) yanıtlar.

<h2 id="licences">Lisanslar</h2>

| Parça | Lisans |
|---|---|
| {{PRODUCT_NAME}} ürününün kendi kodu | MIT |
| Temel aldığımız açık kaynak parçalar | Her parçanın kendi lisansı |
| Başka projelerden çatallanan kod | O projenin lisansı |
| Outfit ve JetBrains Mono yazı tipleri | SIL Open Font License 1.1 |

Temel aldığımız parçaların kodunu ne kopyalarız ne de değiştiririz. Parçaların tam listesini istek üzerine paylaşırız. {{PRODUCT_NAME}}, kimlik ve erişim yönetimi (IAM) katmanının eklenti noktalarına bağlanır. Çatal, başka bir projenin kendi yolunda gelişen bağımsız bir kopyasıdır ve her zaman kendi lisansını korur. Bu site Outfit ve JetBrains Mono yazı tiplerini kullanır.
