(() => {
  "use strict";

  // Add the company's destination before launch. WhatsApp must include country code
  // and digits only (for example, 27XXXXXXXXX). Email is used when WhatsApp is blank.
  const CONTACT_WHATSAPP = "";
  const CONTACT_EMAIL = "";

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");

  if (menuButton && nav) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      nav.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 800) closeMenu();
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Reveal content as it enters the viewport, while respecting reduced-motion settings.
  const revealTargets = document.querySelectorAll(
    ".intro-grid, .intro-bottom, .section-heading, .solution-card, .feature-image, .feature-copy, .projects-heading, .gallery-item, .gallery-thumb, .process-step, .faq-intro, .faq-item, .contact-content, .quote-form"
  );

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    revealTargets.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }

  // Give a graceful visual fallback if a supplied project image is unavailable.
  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      image.classList.add("image-failed");
      image.removeAttribute("src");
      image.setAttribute("aria-label", "Project photograph unavailable");
    }, { once: true });
  });

  // Project gallery lightbox.
  const galleryButtons = Array.from(document.querySelectorAll("[data-full]"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCount = document.getElementById("lightbox-count");
  const closeButton = document.querySelector(".lightbox-close");
  const previousButton = document.querySelector(".lightbox-prev");
  const nextButton = document.querySelector(".lightbox-next");
  let currentImage = 0;

  const showImage = (index) => {
    if (!galleryButtons.length || !lightbox || !lightboxImage) return;
    currentImage = (index + galleryButtons.length) % galleryButtons.length;
    const selected = galleryButtons[currentImage];
    lightboxImage.src = selected.dataset.full;
    lightboxImage.alt = selected.querySelector("img")?.alt || "AC Solar project photograph";
    if (lightboxCount) {
      lightboxCount.textContent = String(currentImage + 1).padStart(2, "0") + " / " + String(galleryButtons.length).padStart(2, "0");
    }
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    showImage(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    closeButton?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    if (lightboxImage) lightboxImage.removeAttribute("src");
  };

  galleryButtons.forEach((button, index) => {
    button.addEventListener("click", () => openLightbox(index));
  });
  closeButton?.addEventListener("click", closeLightbox);
  previousButton?.addEventListener("click", () => showImage(currentImage - 1));
  nextButton?.addEventListener("click", () => showImage(currentImage + 1));
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox?.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(currentImage - 1);
    if (event.key === "ArrowRight") showImage(currentImage + 1);
  });

  // Build a shareable enquiry. Once AC Solar's WhatsApp number or email is configured,
  // the same form sends visitors directly to that contact channel.
  const form = document.getElementById("quote-form");
  const formNote = document.getElementById("form-note");

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const details = [
      "Hello AC Solar Energy Systems, I'd like to enquire about a solar energy system.",
      "",
      "Name: " + (data.get("name") || ""),
      "Phone: " + (data.get("phone") || ""),
      "Property: " + (data.get("property") || ""),
      "Area: " + (data.get("location") || "Not provided"),
      "Requirements: " + (data.get("requirements") || "Please contact me to discuss.")
    ].join("\n");

    if (CONTACT_WHATSAPP.trim()) {
      const number = CONTACT_WHATSAPP.replace(/\D/g, "");
      window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(details), "_blank", "noopener,noreferrer");
      if (formNote) formNote.textContent = "Your WhatsApp enquiry is ready in a new tab. Review it and press Send.";
      return;
    }

    if (CONTACT_EMAIL.trim()) {
      const subject = encodeURIComponent("Solar energy enquiry — " + (data.get("name") || "Website visitor"));
      window.location.href = "mailto:" + CONTACT_EMAIL.trim() + "?subject=" + subject + "&body=" + encodeURIComponent(details);
      if (formNote) formNote.textContent = "Your email enquiry is ready. Review it and press Send.";
      return;
    }

    try {
      if (navigator.share) {
        await navigator.share({ title: "AC Solar Energy Systems enquiry", text: details });
        if (formNote) formNote.textContent = "Your enquiry has been shared.";
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(details);
        if (formNote) formNote.textContent = "Enquiry copied. Paste it into a message to AC Solar Energy Systems.";
      } else {
        const helper = document.createElement("textarea");
        helper.value = details;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        helper.remove();
        if (formNote) formNote.textContent = "Enquiry copied. Paste it into a message to AC Solar Energy Systems.";
      }
    } catch (error) {
      if (error.name !== "AbortError" && formNote) {
        formNote.textContent = "Your enquiry is ready. Copy the details and share them with AC Solar Energy Systems.";
      }
    }
  });
})();