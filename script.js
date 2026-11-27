/**
 * AARAMBH ENTERPRISES - PRODUCTION SCRIPT
 * 100% Vanilla ES6+ JavaScript | Zero External Dependencies
 */

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "919464923966";

  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    const applyFallback = () => {
      const key = img.getAttribute("data-fallback");
      if (fallbackSVGs[key]) {
        img.src = "data:image/svg+xml;utf8," + encodeURIComponent(fallbackSVGs[key]);
      }
    };
    img.addEventListener("error", applyFallback, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      applyFallback();
    }
  });

  /* ========================================================================
     2. MOBILE MENU TOGGLE (Matches website-ui-2)
     ======================================================================== */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDropdown = document.getElementById("mobileDropdown");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  const closeMobileMenu = () => {
    if (!mobileMenuBtn || !mobileDropdown) return;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileDropdown.classList.remove("is-open");
    mobileDropdown.setAttribute("aria-hidden", "true");
  };

  const toggleMobileMenu = () => {
    const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeMobileMenu();
    } else {
      mobileMenuBtn.setAttribute("aria-expanded", "true");
      mobileDropdown.classList.add("is-open");
      mobileDropdown.setAttribute("aria-hidden", "false");
    }
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("click", (e) => {
    if (
      mobileDropdown &&
      mobileDropdown.classList.contains("is-open") &&
      !mobileDropdown.contains(e.target) &&
      e.target !== mobileMenuBtn
    ) {
      closeMobileMenu();
    }
  });

  /* ========================================================================
     3. ACTIVE NAVIGATION LINK HIGHLIGHTING ON SCROLL
     ======================================================================== */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".desktop-nav .nav-link");

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });

 /* ========================================================================
     4. CONTACT FORM SUBMISSION STATE (WEB3FORMS AJAX INTEGRATION)
     ======================================================================== */
  const inquiryForm = document.getElementById("inquiryForm");
  const inquiryFormCard = document.getElementById("inquiryFormCard");
  const inquirySuccessCard = document.getElementById("inquirySuccessCard");
  const submitBtn = document.getElementById("submitBtn");
  const resetFormBtn = document.getElementById("resetFormBtn");
  const formError = document.getElementById("formError");

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const contactInput = document.getElementById("contactInput").value.trim();
      const messageInput = document.getElementById("messageInput").value.trim();

      if (!fullName || !contactInput || !messageInput) {
        formError.textContent = "Please fill in your name, phone/email, and message.";
        formError.hidden = false;
        return;
      }

      formError.hidden = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      try {
        const formData = new FormData(inquiryForm);
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });

        const result = await response.json();

        if (response.ok && result.success) {
          // Step 1: Transition submit button to green "Submitted" state
          submitBtn.classList.add("is-submitted");
          submitBtn.textContent = "✓ Submitted";

          // Step 2: Transition into the "Inquiry Submitted!" confirmation card
          setTimeout(() => {
            inquiryFormCard.hidden = true;
            inquirySuccessCard.hidden = false;
            submitBtn.disabled = false;
          }, 450);
        } else {
          throw new Error(result.message || "Submission failed");
        }
      } catch (error) {
        formError.textContent = "Could not send inquiry. Please check your connection or contact us on WhatsApp.";
        formError.hidden = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit";
      }
    });
  }

  if (resetFormBtn) {
    resetFormBtn.addEventListener("click", () => {
      inquiryForm.reset();
      submitBtn.classList.remove("is-submitted");
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit";
      inquirySuccessCard.hidden = true;
      inquiryFormCard.hidden = false;
    });
  }

  /* ========================================================================
     5. PRODUCT IMAGE LIGHTBOX MODAL
     ======================================================================== */
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxSpecs = document.getElementById("lightboxSpecs");
  const lightboxWaBtn = document.getElementById("lightboxWaBtn");
  const productImgBtns = document.querySelectorAll(".product-img-btn");

  const openLightbox = (btn) => {
    const imgEl = btn.querySelector("img");
    const title = btn.getAttribute("data-title") || "";
    const specs = btn.getAttribute("data-specs") || "";

    lightboxImg.src = imgEl.src;
    lightboxImg.alt = imgEl.alt;
    lightboxTitle.textContent = title;
    lightboxSpecs.textContent = specs;

    const encodedMsg = encodeURIComponent(
      `Hello Aarambh Enterprises, I would like to inquire about ${title} (${specs}).`
    );
    lightboxWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;

    lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightboxModal || lightboxModal.hidden) return;
    lightboxModal.hidden = true;
    document.body.style.overflow = "";
  };

  productImgBtns.forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn));
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeMobileMenu();
    }
  });
});