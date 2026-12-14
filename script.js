(() => {
  "use strict";

  const CONTACT_WHATSAPP = "";
  const CONTACT_EMAIL = "";

  // Rotate five supplied project photographs with a slow, alternating zoom.
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroSlideCurrent = document.getElementById("hero-slide-current");

  if (heroSlides.length > 1) {
    let activeSlide = 0;
    let nextMotion = "out";
    let slideTimer = null;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const showHeroSlide = (nextIndex) => {
      heroSlides[activeSlide].classList.remove("is-active", "is-zoom-in", "is-zoom-out");
      activeSlide = nextIndex;
      heroSlides[activeSlide].classList.add("is-active", "is-zoom-" + nextMotion);

      if (heroSlideCurrent) {
        heroSlideCurrent.textContent = String(activeSlide + 1).padStart(2, "0");
      }

      nextMotion = nextMotion === "in" ? "out" : "in";
    };

    const stopHeroSlideshow = () => {
      if (slideTimer !== null) {
        window.clearInterval(slideTimer);
        slideTimer = null;
      }
    };

    const startHeroSlideshow = () => {
      if (prefersReducedMotion || slideTimer !== null || document.hidden) return;
      slideTimer = window.setInterval(() => {
        showHeroSlide((activeSlide + 1) % heroSlides.length);
      }, 9000);
    };

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopHeroSlideshow();
      else startHeroSlideshow();
    });

    startHeroSlideshow();
  }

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
      if (window.innerWidth > 820) closeMenu();
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const revealTargets = document.querySelectorAll(
    ".intro-grid, .intro-foot, .service-row, .feature-image, .feature-copy, .projects-heading, .gallery-item, .gallery-thumb, .process-step, .priorities-heading, .priority-option, .faq-intro, .faq-item, .contact-side, .quote-form"
  );

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    revealTargets.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }

  // A selected power priority is added to the enquiry form, not used to calculate a system.
  const priorityButtons = Array.from(document.querySelectorAll("[data-priority]"));
  const requirementsField = document.getElementById("requirements");
  const propertyField = document.getElementById("property");
  const priorityFeedback = document.getElementById("priority-feedback");

  priorityButtons.forEach((button) => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      const selected = button.dataset.priority || "";
      priorityButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-selected", active);
        item.setAttribute("aria-pressed", String(active));
      });

      if (requirementsField) requirementsField.value = selected;
      if (propertyField && selected.toLowerCase().includes("business")) {
        propertyField.value = "A business";
      }
      if (priorityFeedback) {
        priorityFeedback.textContent = "Added to your enquiry. Complete the form below to continue.";
      }

      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      image.classList.add("image-failed");
      image.removeAttribute("src");
      image.setAttribute("aria-label", "Project photograph unavailable");
    }, { once: true });
  });

  // Project lightbox with keyboard and button navigation.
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
    lightboxImage.alt = selected.querySelector("img")?.alt || "Acs Solar project photograph";
    if (lightboxCount) {
      lightboxCount.textContent =
        String(currentImage + 1).padStart(2, "0") + " / " +
        String(galleryButtons.length).padStart(2, "0");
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

  galleryButtons.forEach((button, index) => button.addEventListener("click", () => openLightbox(index)));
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

  // Prepare the visitor's enquiry for the company's confirmed contact channel.
  const form = document.getElementById("quote-form");
  const formNote = document.getElementById("form-note");

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const details = [
      "Hello Acs Solar & Energy Systems, I'd like to enquire about a solar energy system.",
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
        await navigator.share({ title: "Acs Solar & Energy Systems enquiry", text: details });
        if (formNote) formNote.textContent = "Your enquiry has been shared.";
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(details);
        if (formNote) formNote.textContent = "Enquiry copied. Paste it into a message to Acs Solar & Energy Systems.";
      } else {
        const helper = document.createElement("textarea");
        helper.value = details;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        helper.remove();
        if (formNote) formNote.textContent = "Enquiry copied. Paste it into a message to Acs Solar & Energy Systems.";
      }
    } catch (error) {
      if (error.name !== "AbortError" && formNote) {
        formNote.textContent = "Your enquiry is ready. Copy the details and share them with Acs Solar & Energy Systems.";
      }
    }
  });
})();