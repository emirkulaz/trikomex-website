function setFrench() {
  document.documentElement.lang = "fr";
  document.getElementById("title").innerText = "Meilleures Couleurs , Meilleurs Vêtements";
  document.getElementById("desc").innerText = "Production de bandes de col et rubans textiles";
  document.getElementById("productsTitle").innerText = "Nos Produits";
  document.getElementById("btn-bandes").innerText = "Bandes de col";
  document.getElementById("btn-rubans").innerText = "Rubans textiles";
  document.getElementById("btn-echarpes").innerText = "Écharpes";
  document.getElementById("btn-bonnet").innerText = "Bonnet";
  document.getElementById("aboutTitle").innerText = "À propos";
  document.getElementById("aboutText").innerText =
    "TRIKOMEX est un atelier de fabrication textile basé en Algérie, spécialisé dans la production de tissus étroits. Nous produisons des bandes de col, des rubans textiles, des écharpes et des produits textiles personnalisés de haute qualité avec une livraison rapide.";
  document.getElementById("contactTitle").innerText = "Contact";
}

function setArabic() {
  document.documentElement.lang = "ar";
  document.getElementById("title").innerText = "أفضل الألوان، أفضل الملابس";
  document.getElementById("desc").innerText = "إنتاج أشرطة الياقات والأشرطة النسيجية";
  document.getElementById("productsTitle").innerText = "منتجاتنا";
  document.getElementById("btn-bandes").innerText = "أشرطة الياقات";
  document.getElementById("btn-rubans").innerText = "أشرطة نسيجية";
  document.getElementById("btn-echarpes").innerText = "أوشحة";
  document.getElementById("btn-bonnet").innerText = "قبعة";
  document.getElementById("aboutTitle").innerText = "من نحن";
  document.getElementById("aboutText").innerText =
    "TRIKOMEX هي ورشة تصنيع نسيج في الجزائر، متخصصة في إنتاج الأقمشة الضيقة. نحن ننتج أشرطة الياقات، والأشرطة النسيجية، والأوشحة، والمنتجات النسيجية المخصصة بجودة عالية وتسليم سريع.";
  document.getElementById("contactTitle").innerText = "اتصل بنا";
}

function setTurkish() {
  document.documentElement.lang = "tr";
  document.getElementById("title").innerText = "En İyi Renkler, En İyi Kıyafetler";
  document.getElementById("desc").innerText = "Yaka bantları ve şerit kumaş üretimi";
  document.getElementById("productsTitle").innerText = "Ürünlerimiz";
  document.getElementById("btn-bandes").innerText = "Yaka Bantları";
  document.getElementById("btn-rubans").innerText = "Şerit Kumaşlar";
  document.getElementById("btn-echarpes").innerText = "Atkılar";
  document.getElementById("btn-bonnet").innerText = "Bere";
  document.getElementById("aboutTitle").innerText = "Hakkımızda";
  document.getElementById("aboutText").innerText =
    "TRIKOMEX, Cezayir'de faaliyet gösteren bir tekstil üretim atölyesidir. Yaka bantları, şerit kumaşlar, atkılar ve özel tekstil ürünlerini yüksek kalite ve hızlı teslimat ile üretmektedir.";
  document.getElementById("contactTitle").innerText = "İletişim";
}

function setEnglish() {
  document.documentElement.lang = "en";
  document.getElementById("title").innerText = "Best Colors, Best Clothes";
  document.getElementById("desc").innerText = "Production of collar bands and textile ribbons";
  document.getElementById("productsTitle").innerText = "Our Products";
  document.getElementById("btn-bandes").innerText = "Collar Bands";
  document.getElementById("btn-rubans").innerText = "Textile Ribbons";
  document.getElementById("btn-echarpes").innerText = "Scarves";
  document.getElementById("btn-bonnet").innerText = "Beanie";
  document.getElementById("aboutTitle").innerText = "About Us";
  document.getElementById("aboutText").innerText =
    "TRIKOMEX is a textile manufacturing workshop based in Algeria, specialized in narrow fabric production. We produce collar bands, textile ribbons, scarves and customized textile products with high quality and fast delivery.";
  document.getElementById("contactTitle").innerText = "Contact";
}

document.addEventListener("DOMContentLoaded", function () {
  const productImages = {
    bandes: ["bandes1.png", "bandes2.png", "bandes3.png"],
    rubans: ["rubans1.png", "rubans2.png", "rubans3.png"],
    echarpes: ["echarpes1.png", "echarpes2.png", "echarpes3.png"],
    bonnet: ["bonnet1.png", "bonnet2.png", "bonnet3.png"]
  };

  const buttons = document.querySelectorAll(".product-btn");
  const container = document.getElementById("productImageContainer");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const product = btn.getAttribute("data-name");

      container.innerHTML = "";

      if (!productImages[product]) {
        container.innerHTML = "<p>Photos not found.</p>";
        return;
      }

      productImages[product].forEach(function (imgSrc) {
        const img = document.createElement("img");
        img.src = imgSrc;
        img.alt = product;
        img.style.width = "200px";
        img.style.margin = "10px";
        img.style.borderRadius = "8px";
        container.appendChild(img);
      });
    });
  });
});
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const closeBtn = document.querySelector(".video-modal .close");

document.querySelectorAll(".video-section video").forEach(video => {
  video.addEventListener("click", () => {
    modal.style.display = "flex";
    modalVideo.src = video.querySelector("source").src;
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  modalVideo.pause();
});

