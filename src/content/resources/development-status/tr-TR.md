---
title: "{{PRODUCT_NAME}} geliştirme durumu"
summary: "Neyin hazır olduğunu, neyin geliştirildiğini ve neyin planlandığını gösterir. Sıra yalnız bağımlılığa göredir. Rapor tarih ve süre yazmaz."
slug: "gelistirme-durumu"
status: "published"
---

## {{PRODUCT_NAME}} bugün nerede?

{{PRODUCT_NAME}} henüz canlıda değildir. Hiçbir özellik canlı sunucuda denenmedi. Bu rapor her gereksinim için durumu gösterir. Neyin hazır olduğunu, neyin sürdüğünü ve neyin eksik kaldığını gösterir.

Bu rapor tarih ve süre yazmaz. Sıra yalnız bağımlılıktan çıkar.

## Sıra neye bağlı?

Ürün platformun P7 fazındadır. Faz, projenin bir aşamasıdır. P7, P1 ve P2 bitince açılır. P1 platformun Keycloak girişini kurar. {{PRODUCT_NAME}} bu girişe dayanır. P2 tahsilatı kurar. Ürün ücretli olduğu için P2 fazına bağlıdır. Ürünün Frappe tarafı corecore SDK ile tamamlanır. SDK, geliştiricilerin kendi yazılımlarını kurmak için kullandığı bir araç takımıdır.

Ürünün geliştirilmesi başladı. Ürün yine de P7 fazında kalır.

## Hazır, geliştiriliyor, planlandı

Bir özelliğin kodu ve testi varsa özellik “Hazır” olur. Bu testler yalnız yerel ortamda geçti. Bazı özelliklerin kodu yazıldı ve yerel testten geçti. Ama bu özelliklerde kalan bir iş vardır. Bu özellikler “Geliştiriliyor” durumundadır. Ürünün bugün sunmadığı özellikler “Planlandı” durumundadır.

<div data-embed="roadmap"></div>

## G-157 ile G-167 arası gereksinimler

Ürünün gereksinimleri G-157 ile G-167 arasındadır. Gereksinim, ürünün karşılaması gereken bir kuraldır. Yalnız G-157 hazırdır. Öteki gereksinimler geliştiriliyor.

<div data-embed="requirements"></div>

Her gereksinimin tam metni [yönerge sitesindedir](ext:guidelineRequirements). Fazların sırası [yol haritasındadır](ext:guidelineRoadmap).
