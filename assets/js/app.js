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

  // Lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbClose = document.getElementById("lightboxClose");
  document.querySelectorAll(".shot-card img").forEach((img) => {
    img.addEventListener("click", () => {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lb.classList.add("open");
    });
  });
  if (lbClose) lbClose.addEventListener("click", () => lb.classList.remove("open"));
  if (lb) lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });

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
      contactList.innerHTML = `<p class="lead" data-en="Contact details coming soon." data-ar="بيانات التواصل ستتوفر قريباً.">Contact details coming soon.</p>`;
    } else {
      contactList.innerHTML = items.join("");
    }
  }

  applyLang("en");
})();
