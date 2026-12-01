(function () {
  const html = document.documentElement;
  const langBtn = document.getElementById("langToggle");
  let currentLang = "en";

  function applyLang(lang) {
    currentLang = lang;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
      el.textContent = el.getAttribute(`data-${lang}`);
    });
    if (langBtn) {
      langBtn.textContent = lang === "en" ? "العربية" : "English";
    }
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLang(currentLang === "en" ? "ar" : "en");
    });
  }

  // Gallery category filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const shotCards = document.querySelectorAll(".shot-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.getAttribute("data-filter");
      shotCards.forEach((card) => {
        if (cat === "all" || card.getAttribute("data-cat") === cat) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Lightbox with keyboard accessibility
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbClose = document.getElementById("lightboxClose");

  function openLightbox(img) {
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lb.classList.add("open");
    if (lbClose) lbClose.focus();
  }
  function closeLightbox() {
    lb.classList.remove("open");
  }

  document.querySelectorAll(".shot-card").forEach((card) => {
    const img = card.querySelector("img");
    if (!img) return;
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", img.alt || "View screenshot");
    card.addEventListener("click", () => openLightbox(img));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(img);
      }
    });
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lb && lb.classList.contains("open")) {
      closeLightbox();
    }
  });

  // Configurable contact links (only rendered if configured in config.js)
  const cfg = window.FITBNR_CONFIG || {};
  const contactList = document.getElementById("contactLinks");
  if (contactList) {
    const items = [];
    const email = (cfg.contactEmail || "").trim();
    const linkedin = (cfg.linkedinUrl || "").trim();
    const portfolio = (cfg.portfolioUrl || "").trim();
    const whatsapp = (cfg.whatsappNumber || "").replace(/[^0-9]/g, "");

    if (email) {
      items.push(`<a class="btn btn-primary" href="mailto:${email}" data-en="Email: ${email}" data-ar="البريد الإلكتروني: ${email}">Email: ${email}</a>`);
    }
    if (linkedin) {
      items.push(`<a class="btn btn-secondary" href="${linkedin}" target="_blank" rel="noopener noreferrer" data-en="LinkedIn" data-ar="LinkedIn">LinkedIn</a>`);
    }
    if (portfolio) {
      items.push(`<a class="btn btn-secondary" href="${portfolio}" target="_blank" rel="noopener noreferrer" data-en="Portfolio" data-ar="المعرض الشخصي">Portfolio</a>`);
    }
    if (whatsapp) {
      items.push(`<a class="btn btn-secondary" href="https://wa.me/${whatsapp}" target="_blank" rel="noopener noreferrer" data-en="WhatsApp" data-ar="واتساب">WhatsApp</a>`);
    }
    if (items.length === 0) {
      contactList.innerHTML = `<p class="lead" data-en="Contact details coming soon. Interested buyers may open an inquiry via the GitHub repository or check back once direct contact channels are published." data-ar="بيانات التواصل ستتوفر قريباً. يمكن للمشترين المهتمين فتح استفسار عبر مستودع GitHub أو العودة فور نشر قنوات التواصل المباشر.">Contact details coming soon. Interested buyers may open an inquiry via the GitHub repository or check back once direct contact channels are published.</p>`;
    } else {
      contactList.innerHTML = items.join("");
    }
  }

  applyLang("en");
})();
