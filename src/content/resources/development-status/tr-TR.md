---
title: "{{PRODUCT_NAME}} geliştirme durumu"
summary: "Neyin hazır olduğunu, neyin üzerinde çalışıldığını ve neyin yalnızca planlandığını gösteren rapor. Sırayı tarihler ya da süreler değil, yalnızca bağımlılıklar belirler."
slug: "gelistirme-durumu"
status: "published"
---

## {{PRODUCT_NAME}} bugün nerede?

{{PRODUCT_NAME}} henüz kullanıma açılmadı ve hiçbir özellik şimdiye kadar canlı bir sunucuda denenmedi. Bu rapor bu yüzden bir envanter sayımıdır. Her gereksinim için neyin hazır olduğunu, neyin üzerinde çalışıldığını ve neyin hâlâ eksik kaldığını tek tek gösterir.

Burada tarih ya da süre aramayın, onları bilerek yazmadık. Sırayı yalnızca bağımlılıklar belirler.

## Sıra neye bağlı?

Ürün, platformun P7 fazında yer alır. Faz, projenin bir aşamasıdır. P7 ancak P1 ve P2 tamamlandığında açılır. P1 temeli atar ve platformun Keycloak girişini kurar. {{PRODUCT_NAME}} bu girişin üzerinde yükselir. P2 tahsilatı getirir, çünkü ürün ücretlidir. Ürünün Frappe tarafı corecore SDK ile tamamlanacak. SDK, geliştiricilerin kendi yazılımlarını kurarken kullandığı bir araç takımıdır.

Geliştirme çoktan başladı. Erken başlangıç ürünün yerini yine de değiştirmez ve ürün P7 fazında kalır.

## Hazır, geliştiriliyor, planlandı

Üç durum var ve her birinin açık bir koşulu bulunur. Bir özelliğin kodu ve testi varsa ve test yerel ortamda geçtiyse özellik “Hazır” sayılır. Kod yazılmış ve yerel ortamda test edilmiş ama bir iş hâlâ açıksa özellik “Geliştiriliyor” durumundadır. Ürün bir özelliği bugün sunmuyorsa o özellik “Planlandı” olarak görünür.

<div data-embed="roadmap"></div>

## G-157 ile G-167 arasındaki gereksinimler

Ürünün gereksinimleri G-157 ile G-167 arasındaki kimlikleri taşır. Gereksinim, ürünün karşılaması gereken bir kuraldır. Bunlardan yalnızca G-157 hazırdır. Öteki bütün gereksinimler geliştiriliyor.

<div data-embed="requirements"></div>

Her gereksinimin tam metnini [yönerge sitesinde](ext:guidelineRequirements) bulabilirsiniz. Fazların birbirinin üzerine nasıl kurulduğunu ve birbirine nasıl bağlandığını [yol haritası](ext:guidelineRoadmap) gösterir.
