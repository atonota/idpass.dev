# IP-B55 kanıtı: site ile canlı servisin karşılaştırması

Bu belge IP-B55 görevinin kanıtıdır. Görev, sitedeki kapsamın canlı servisle aynı olmasını ister.

Ölçüm 25 Aralık 2026 Cuma günü yapıldı. Ölçümü bir ajan yaptı. Son onay ürün sahibindedir.

## Neyi ölçtük?

Canlı servis `https://pass.idpass.dev/realms/platform` adresindeki Keycloak'tır. Keycloak açık kaynak bir giriş sunucusudur.

Canlı sürüm `idpass-pass:10eef6d-eposta-dil` imajıdır. Bu bilgi metaops deposunun `sunucu/idpass-pass/README.md` dosyasındadır. Temel imaj Keycloak 26.8.2 sürümüdür.

Ölçümde şu komutlar kullanıldı:

```bash
dig +short pass.idpass.dev A
dig +short api.idpass.dev A
curl -sS https://pass.idpass.dev/realms/platform/.well-known/openid-configuration
echo | openssl s_client -connect pass.idpass.dev:443 -servername pass.idpass.dev | openssl x509 -noout -dates
```

Giriş sayfası `account-console` istemcisiyle açıldı. Sayfadaki bağlantılar okundu.

## Ölçüm sonuçları

1. `pass.idpass.dev` adresinin DNS kaydı var. Kayıt `195.201.105.107` adresini gösterir.
2. Sertifikayı Let's Encrypt verdi. Sertifika 24 Mart 2027 Çarşamba gününe kadar geçerlidir.
3. OIDC keşif belgesi 200 yanıtı verir. OIDC açık bir giriş standardıdır. Belgedeki yayıncı adresi `https://pass.idpass.dev/realms/platform` olur.
4. Sunucu PKCE için `S256` yöntemini destekler. PKCE, giriş kodunun çalınmasını önleyen bir yöntemdir.
5. Giriş sayfasında kayıt bağlantısı var. Parola sıfırlama bağlantısı da var. Sayfa Türkçe açılır.
6. Giriş sayfasında dış hesap düğmesi yok. Örneğin Google ile giriş düğmesi görünmez.
7. `api.idpass.dev` adresinin DNS kaydı yok.
8. `pass.alpha`, `pass.beta` ve `pass.rc` ortam adreslerinin DNS kaydı yok.

## Karşılaştırma tablosu

Tablodaki "Sayfa" sütunu sitedeki yeri gösterir. "Sonuç" sütunu ifadenin doğru olup olmadığını söyler.

| Sitedeki ifade | Sayfa | Kanıt | Sonuç | Bu PR'daki iş |
| --- | --- | --- | --- | --- |
| Giriş ekranı `pass.idpass.dev` adresinde çalışır. | Ürün sayfası, marka haberi, geliştirme durumu | Ölçüm 1, 2 ve 3 | Doğru | Değişmedi. |
| "DNS kaydı ve canlı adres denemesi yapılmadı." | Geliştirme durumu, "Planlandı" grubu | Ölçüm 1, 2 ve 3 | Yanlış | Satır "Hazır" grubuna taşındı. |
| Kayıt, giriş ve parola sıfırlama açıktır. | Ürün sayfası, geliştirme durumu | Ölçüm 5 | Doğru | Değişmedi. |
| API `api.idpass.dev` adresinde çalışır. | Ürün sayfası, marka haberi | Ölçüm 7 | Yanlış | "Adres ayrıldı, henüz açılmadı" yazıldı. |
| Google, Apple ve LinkedIn kodda hazır, hesaplar açılınca çalışır. | Ürün sayfası | Ölçüm 6 | Doğru | Değişmedi. Site bu yolları canlı göstermiyor. |
| Facebook ve X için "Ek denetim yazılmadı." | Geliştirme durumu | idpass ana dalındaki `providers/facebook.mjs` ve `providers/twitter.mjs` | Yanlış | Satır "Son aşamada" grubuna taşındı. |
| Şirket alan adının DNS denetimi için "Bu kod yazılmadı." | Geliştirme durumu | idpass ana dalındaki `cloud/domains.mjs` | Yanlış | Satır "Son aşamada" grubuna taşındı. |
| Hesap kurtarma için "Bu akışlar yapılmadı." | Geliştirme durumu | idpass ana dalındaki `examples/recovery/page.mjs` ve ürün sayfası | Yanlış | Satır "Son aşamada" grubuna taşındı. |
| OIDC rehberi `https://pass.idpass.dev/realms/platform` adresini kullanır. | OIDC rehberi | Ölçüm 3 | Doğru | Değişmedi. |
| Teknik sorular depoda konu olarak açılır. | Destek sayfası | `atonota/idpass` deposu herkese açık. Konu açma açık. | Doğru | Değişmedi. |
| Güvenlik açığı gizli kanalla bildirilir. | Destek sayfası | Depoda özel güvenlik bildirimi açık. | Doğru | Değişmedi. |
| Destek planları, saatler ve yanıt süreleri | Destek sayfası | Kaynak kayıtta "demo" diye işaretli. Onay kaydı yok. | Onay bekliyor | Değişmedi. Ürün sahibi IP-B38 ve IP-E11 kararlarıyla onaylar. |
| Alt veri işleyen listesi | Alt veri işleyenler sayfası | Kaynak kayıtta "demo" diye işaretli. Listedeki e-posta, destek ve yedek şirketleri uydurmadır. Canlıda e-postayı Resend gönderir. | Yanlış | Düzeltildi. Uydurma şirketler çıktı. Liste artık Resend, Cloudflare ve GitHub Pages adlarını taşır. Sunucu şirketinin adı yazılmadı, çünkü sitenin yasak ad denetimi bu adı engeller. |
| Herkese aynı yanıt ve ekranda ayrı onay | Geliştirme durumu | Canlıda denenmedi. | Doğrulanmadı | Değişmedi. |
| Ortam adresleri | Geliştirme durumu, G-158 | Ölçüm 8 | Doğru | G-158 "Son aşamada" kalır. |

## Açık kalanlar

- Sitede desteklenen sürüm numarası yazmıyor. IP-B31 sürümü yayımlanınca bu numara siteye eklenmeli.
- Destek planlarını ve yanıt sürelerini ürün sahibi onaylamalı. Onaya kadar bu bilgiler örnek sayılır.
- Alt veri işleyen listesi düzeltildi. Ürün sahibi Resend ve Cloudflare ile veri işleme sözleşmesinin durumunu denetlemeli. Bu iki şirket ABD şirketidir.
- Sayfadaki 30 günlük duyuru süresi ve sözleşme cümlesi hâlâ örnektir. Ürün sahibi bu iki cümleyi onaylamalı.
- Veri işleme sayfası ihlali 24 saat içinde bildirmeyi söz veriyordu. Resend ve Cloudflare kesin süre vermez. Sayfa artık ihlali "gecikmeden" bildirmeyi söz verir. Ayrıntı IP-B38 kararındadır.
- Bu PR'ı birleştirmeden önce ürün sahibi tabloyu onaylamalı.

## Yeniden bozulmayı önleyen test

`tests/live-claims.spec.ts` testi üç şeyi denetler:

1. Giriş adresi satırı "Hazır" grubundadır.
2. Ana dalda kodu olan satırlar "Planlandı" grubunda değildir.
3. Hiçbir sayfa API adresinin çalıştığını söylemez.

Test eski içerikte üç denemede de düştü. Yeni içerikte üç denemede de geçti.
