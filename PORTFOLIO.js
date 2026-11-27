document.addEventListener("DOMContentLoaded", () => {
  const navButtons = document.querySelectorAll(".nav-link");
  const targetTriggers = document.querySelectorAll("[data-target]");
  const sections = document.querySelectorAll(".page-section");

  function navigateTo(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (!targetSection) return;

    sections.forEach((sec) => sec.classList.remove("active"));
    targetSection.classList.add("active");

    navButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === sectionId);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  targetTriggers.forEach((el) => {
    el.addEventListener("click", () => {
      const target = el.getAttribute("data-target");
      if (target) {
        navigateTo(target);
      }
    });
  });

  
  // Gallery Image Upload per Card on Hobbies Page
  const galleryFileInputs = document.querySelectorAll(".gallery-file-input");

  galleryFileInputs.forEach((input) => {
    input.addEventListener("change", (event) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const wrap = input.closest(".gallery-card-wrap");
      const card = wrap?.querySelector(".gallery-card");
      const img = card?.querySelector(".gallery-img");
      const placeholder = card?.querySelector(".scenery-placeholder");

      if (!img || !placeholder) return;

      const reader = new FileReader();
      reader.onload = (e) => {
        img.src = e.target.result;
        img.classList.remove("hidden");
        placeholder.classList.add("hidden");
      };
      reader.readAsDataURL(file);
    });
  });

  // Lightbox Modal for Gallery Cards
  const lightbox = document.getElementById("lightboxModal");
  const lightboxStage = document.getElementById("lightboxStage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightbox = document.getElementById("closeLightbox");
  const backdrop = lightbox?.querySelector(".lightbox-backdrop");

  function openGalleryLightbox(card) {
    if (!lightbox || !lightboxStage || !lightboxCaption) return;

    const customImg = card.querySelector(".gallery-img");
    const svgPlaceholder = card.querySelector(".scenery-placeholder");
    const caption = card.getAttribute("data-caption") || "Creative Arts Showcase";

    lightboxStage.innerHTML = "";

    if (customImg && !customImg.classList.contains("hidden") && customImg.src) {
      const cloneImg = document.createElement("img");
      cloneImg.src = customImg.src;
      cloneImg.alt = caption;
      lightboxStage.appendChild(cloneImg);
    } else if (svgPlaceholder) {
      lightboxStage.appendChild(svgPlaceholder.cloneNode(true));
    }

    lightboxCaption.textContent = caption;
    lightbox.classList.remove("hidden");
  }

  function hideLightbox() {
    if (!lightbox || !lightboxStage) return;
    lightbox.classList.add("hidden");
    lightboxStage.innerHTML = "";
  }

  document.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("label")) return;
      openGalleryLightbox(card);
    });
  });

  closeLightbox?.addEventListener("click", hideLightbox);
  backdrop?.addEventListener("click", hideLightbox);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox && !lightbox.classList.contains("hidden")) {
      hideLightbox();
    }
  });
});