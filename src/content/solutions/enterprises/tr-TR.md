---
title: "Kurumsal şirketler"
summary: "Çalışanlar şirket hesabıyla girer. Ayrılan kişinin erişimi kapanır. Kayıtlar kurumun kendi sistemine gider."
slug: "kurumsal-sirketler"
status: "published"
---

## Bilgi işlem her kapıyı tek tek kapatmasın

Bir şirkette yüzlerce uygulama vardır. Her biri kendi kullanıcı listesini tutar. Bir çalışan ayrılınca bilgi işlem her listeyi ayrı ayrı temizler. Denetçi de kimin neye ne zaman eriştiğini sorar.

{{PRODUCT_NAME}} bu işi kurumun kendi kurallarına bağlar. Kişi kurum hesabıyla girer. Kurum hesabı kapanınca uygulamalardaki erişim de kapanır.

## Önerdiğimiz yol

1. **Kurum girişini bağlayın.** Şirketiniz Microsoft Entra ID kullanıyorsa yalnız kendi kiracınıza izin verirsiniz. Kiracı, Microsoft içinde şirketinize ait alandır.
2. **Rolü gruptan verin.** Çalışan bir gruba eklenince o grubun rolünü alır. Gruptan çıkınca rolü de gider.
3. **Ayrılan kişiyi kapatın.** Kurum imzalı bir bildirim gönderir. Sistem o kişinin kurum hesabını kapatır ve açık oturumlarını sonlandırır.
4. **Kayıtları kendi sisteminize alın.** Giriş olayları kurumun kayıt sistemine iletilir. Saklama süresini her kurum kendisi belirler.
5. **Gerekirse ayrı sunucu isteyin.** Kurumunuzun giriş trafiği yalnız size ayrılan sunucuya gider.

## Ekip sorumlusu değiştiğinde

Depo sorumlusu satın alma ekibine geçiyor. Devir sırasında eski sorumluyu depo yöneticileri grubundan çıkarın. Yeni sorumluyu gruba ekleyin. Ardından iki hesabın yetkilerini kontrol edin. Yeni sorumlu depo taleplerini onaylayabiliyor mu? Eski sorumlunun onay yetkisi kalktı mı?

## Bu çözümün kullandığı özellikler

<div data-embed="capabilities"></div>

## Sonraki adımınız

Sözleşme biterse kurumunuzun verisi size teslim edilir. Yönetici yetkisi süreli verilir ve süre bitince kendiliğinden düşer. <!-- demo -->Bugün kendi giriş sisteminiz varsa [Eski giriş sisteminden geçiş](service:migration) hizmeti taşımayı planlar.<!-- /demo --> <!-- demo -->Günlük işletim için [İşletim ve izleme](service:managed-operations) hizmetine bakın.<!-- /demo -->
