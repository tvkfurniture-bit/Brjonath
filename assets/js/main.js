(function () {
  "use strict";

  const CFG = window.BUSINESS_CONFIG;
  if (!CFG) return;

  const state = {
    lang: localStorage.getItem("bhojon_lang") || CFG.defaultLanguage || "bn",
    theme: localStorage.getItem("bhojon_theme") || "dark",
    activeFilter: "all"
  };

  const icons = {
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
    spark: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3l1.9 5.8L20 10.7l-5.1 3.7L16.8 20 12 16.5 7.2 20l1.9-5.6L4 10.7l6.1-1.9L12 3z"/></svg>`,
    chevron: `<svg class="faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`
  };

  function getNested(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function t() {
    return CFG.i18n[state.lang] || CFG.i18n.bn;
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("bhojon_theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#0B0D11" : "#FAF7F2");
  }

  function applySettings() {
    // Optional Logo URL
    if (CFG.settings.logoUrl) {
      const wrap = document.getElementById("brand-logo-wrap");
      if (wrap) {
        wrap.innerHTML = `<img src="${escapeHtml(CFG.settings.logoUrl)}" alt="${escapeHtml(CFG.identity.name)} logo" width="34" height="34">`;
      }
    }

    // Optional Google Search Console verification
    if (CFG.settings.searchConsoleVerification) {
      const gsc = document.getElementById("gsc-meta");
      if (gsc) gsc.setAttribute("content", CFG.settings.searchConsoleVerification);
    }

    // Optional Google Analytics 4 (only loaded when a real ID is supplied)
    if (CFG.settings.googleAnalyticsId && !document.getElementById("ga4-script")) {
      const id = encodeURIComponent(CFG.settings.googleAnalyticsId.trim());
      const s = document.createElement("script");
      s.id = "ga4-script";
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", CFG.settings.googleAnalyticsId.trim(), { anonymize_ip: true });
    }

    // Optional Email button in form
    const emailBtn = document.getElementById("mailto-submit-btn");
    if (emailBtn) {
      emailBtn.hidden = !CFG.settings.emailAddress;
    }

    // Feature-flag optional sections
    document.querySelectorAll("[data-section]").forEach((el) => {
      const key = el.getAttribute("data-section");
      const enabled = key === "testimonials"
        ? Boolean(CFG.sections.testimonials && Array.isArray(CFG.testimonials) && CFG.testimonials.length > 0)
        : Boolean(CFG.sections[key]);
      el.hidden = !enabled;
    });

    document.querySelectorAll("[data-section-nav]").forEach((el) => {
      const key = el.getAttribute("data-section-nav");
      const enabled = Boolean(CFG.sections[key]);
      if (el.parentElement && el.parentElement.tagName === "LI") {
        el.parentElement.hidden = !enabled;
      } else {
        el.hidden = !enabled;
      }
    });
  }

  async function syncFromGoogleSheet() {
    const url = CFG.googleSheets && CFG.googleSheets.webAppUrl ? CFG.googleSheets.webAppUrl.trim() : "";
    if (!url || !CFG.googleSheets.syncLiveContent) return;

    try {
      const res = await fetch(url, { method: "GET" });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.ok) return;

      // Apply live Settings tab overrides
      if (data.settings) {
        if (data.settings.emailAddress) CFG.settings.emailAddress = data.settings.emailAddress;
        if (data.settings.businessHours) CFG.settings.businessHours = data.settings.businessHours;
        if (data.settings.googleMapsUrl) CFG.settings.googleMapsUrl = data.settings.googleMapsUrl;
        if (data.settings.phone) CFG.contact.phone = data.settings.phone;
        if (data.settings.whatsapp) CFG.contact.whatsapp = data.settings.whatsapp;
        applySettings();
      }

      // Apply live Menu tab items if active rows exist
      if (Array.isArray(data.menu) && data.menu.length > 0) {
        CFG.i18n.bn.offerings.items = data.menu.map((m) => ({
          category: m.category,
          title: m.title_bn,
          desc: m.desc_bn,
          bullets: m.price_label ? [m.price_label] : []
        }));
        CFG.i18n.en.offerings.items = data.menu.map((m) => ({
          category: m.category,
          title: m.title_en,
          desc: m.desc_en,
          bullets: m.price_label ? [m.price_label] : []
        }));
      }

      renderTranslations();
    } catch (_err) {
      // Fail silently and keep business-config.js fallback intact
    }
  }

  function renderTranslations() {
    const dict = t();
    document.documentElement.lang = state.lang === "bn" ? "bn" : "en";

    const langLabel = document.getElementById("lang-toggle-label");
    if (langLabel) langLabel.textContent = state.lang === "bn" ? "EN" : "বাংলা";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getNested(dict, el.getAttribute("data-i18n"));
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    renderHeroTrust(dict);
    renderTrustStrip(dict);
    renderAboutPillars(dict);
    renderProblems(dict);
    renderOfferings(dict);
    renderWhyUs(dict);
    renderProcess(dict);
    renderShowcase(dict);
    renderPricing(dict);
    renderSegments(dict);
    renderTestimonials();
    renderBlog(dict);
    renderFaq(dict);
    renderContactDetails(dict);
    renderCategorySelect(dict);
    renderFooter(dict);
  }

  function renderHeroTrust(dict) {
    const container = document.getElementById("hero-trust-row");
    if (!container) return;
    container.innerHTML = dict.hero.trustItems
      .map((item) => `<span class="hero-trust-item">${icons.check}<span>${escapeHtml(item)}</span></span>`)
      .join("");
  }

  function renderTrustStrip(dict) {
    const container = document.getElementById("trust-strip-grid");
    if (!container) return;
    container.innerHTML = dict.trustStrip
      .map((item) => `
        <div class="trust-card">
          <span class="trust-icon">${icons.spark}</span>
          <div>
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.desc)}</span>
          </div>
        </div>
      `)
      .join("");
  }

  function renderAboutPillars(dict) {
    const container = document.getElementById("about-pillars");
    if (!container) return;
    container.innerHTML = dict.about.pillars
      .map((p) => `
        <div class="pillar-item">
          <strong>${escapeHtml(p.title)}</strong>
          <span>${escapeHtml(p.desc)}</span>
        </div>
      `)
      .join("");
  }

  function renderProblems(dict) {
    const container = document.getElementById("problems-grid");
    if (!container) return;
    container.innerHTML = dict.problems.items
      .map((item) => `
        <article class="feature-card">
          <span class="problem-label">${state.lang === "bn" ? "সমস্যা" : "Challenge"}</span>
          <h3>${escapeHtml(item.problem)}</h3>
          <div class="solution-box">
            <strong>${state.lang === "bn" ? "ভোজনের সমাধান: " : "Our Solution: "}</strong>
            ${escapeHtml(item.solution)}
          </div>
        </article>
      `)
      .join("");
  }

  function renderOfferings(dict) {
    const filterContainer = document.getElementById("offering-filters");
    const grid = document.getElementById("offerings-grid");
    if (!filterContainer || !grid) return;

    filterContainer.innerHTML = dict.offerings.filters
      .map((f) => `
        <button type="button" class="filter-btn" role="tab" aria-selected="${state.activeFilter === f.id}" data-filter="${escapeHtml(f.id)}">
          ${escapeHtml(f.label)}
        </button>
      `)
      .join("");

    const filtered = state.activeFilter === "all"
      ? dict.offerings.items
      : dict.offerings.items.filter((i) => i.category === state.activeFilter);

    grid.innerHTML = filtered
      .map((item) => `
        <article class="feature-card">
          <span class="card-icon">${icons.spark}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
          <ul class="card-bullets">
            ${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
          <div class="card-footer-cta">
            <a href="#contact" class="btn btn-outline btn-sm prefill-enquiry" data-item="${escapeHtml(item.title)}">
              ${escapeHtml(dict.cta.enquire)}
            </a>
          </div>
        </article>
      `)
      .join("");
  }

  function renderWhyUs(dict) {
    const container = document.getElementById("why-us-grid");
    if (!container) return;
    container.innerHTML = dict.whyUs.items
      .map((item) => `
        <article class="feature-card">
          <span class="card-icon">${icons.check}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </article>
      `)
      .join("");
  }

  function renderProcess(dict) {
    const container = document.getElementById("process-grid");
    if (!container) return;
    container.innerHTML = dict.process.steps
      .map((step, idx) => `
        <article class="step-card">
          <span class="step-num">0${idx + 1}</span>
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.desc)}</p>
        </article>
      `)
      .join("");
  }

  function renderShowcase(dict) {
    const container = document.getElementById("showcase-grid");
    if (!container || !CFG.sections.portfolio) return;
    container.innerHTML = dict.showcase.items
      .map((item) => `
        <article class="feature-card">
          <span class="badge-pill">${escapeHtml(item.badge)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
          <div class="card-footer-cta">
            <a href="#contact" class="btn btn-outline btn-sm prefill-enquiry" data-item="${escapeHtml(item.title)}">${escapeHtml(dict.cta.enquire)}</a>
          </div>
        </article>
      `)
      .join("");
  }

  function renderPricing(dict) {
    const container = document.getElementById("pricing-grid");
    if (!container || !CFG.sections.pricing) return;
    container.innerHTML = dict.pricing.tiers
      .map((tier) => `
        <article class="feature-card pricing-card ${tier.featured ? "featured" : ""}">
          <span class="badge-pill">${escapeHtml(tier.badge)}</span>
          <h3>${escapeHtml(tier.title)}</h3>
          <div class="price-tag">${escapeHtml(tier.priceLabel)}</div>
          <p>${escapeHtml(tier.desc)}</p>
          <ul class="card-bullets">
            ${tier.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
          </ul>
          <div class="card-footer-cta">
            <a href="#contact" class="btn ${tier.featured ? "btn-primary" : "btn-outline"} btn-block prefill-enquiry" data-item="${escapeHtml(tier.title)}">
              ${escapeHtml(dict.cta.enquire)}
            </a>
          </div>
        </article>
      `)
      .join("");
  }

  function renderSegments(dict) {
    const container = document.getElementById("segments-grid");
    if (!container) return;
    container.innerHTML = dict.segments.items
      .map((seg) => `
        <article class="feature-card">
          <h3>${escapeHtml(seg.title)}</h3>
          <p>${escapeHtml(seg.desc)}</p>
        </article>
      `)
      .join("");
  }

  function renderTestimonials() {
    const section = document.getElementById("testimonials");
    const container = document.getElementById("testimonials-grid");
    if (!section || !container) return;
    if (!CFG.sections.testimonials || !CFG.testimonials.length) {
      section.hidden = true;
      return;
    }
    section.hidden = false;
    container.innerHTML = CFG.testimonials
      .map((item) => `
        <article class="feature-card">
          <p>"${escapeHtml(item.quote)}"</p>
          <strong>${escapeHtml(item.name)}</strong>
          <small>${escapeHtml(item.role || "")}</small>
        </article>
      `)
      .join("");
  }

  function renderBlog(dict) {
    const container = document.getElementById("blog-grid");
    if (!container || !CFG.sections.blog) return;
    container.innerHTML = dict.blog.posts
      .map((post) => `
        <article class="feature-card">
          <span class="badge-pill">${escapeHtml(post.tag)}</span>
          <h3>${escapeHtml(post.title)}</h3>
          <p>${escapeHtml(post.desc)}</p>
        </article>
      `)
      .join("");
  }

  function renderFaq(dict) {
    const container = document.getElementById("faq-list");
    if (!container || !CFG.sections.faq) return;
    container.innerHTML = dict.faq.items
      .map((item, idx) => `
        <div class="faq-item">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}" aria-controls="faq-panel-${idx}" id="faq-btn-${idx}">
            <span>${escapeHtml(item.q)}</span>
            ${icons.chevron}
          </button>
          <div class="faq-panel" id="faq-panel-${idx}" role="region" aria-labelledby="faq-btn-${idx}" ${idx === 0 ? "" : "hidden"}>
            <p>${escapeHtml(item.a)}</p>
          </div>
        </div>
      `)
      .join("");
  }

  function renderContactDetails(dict) {
    const list = document.getElementById("contact-details-list");
    if (!list) return;

    const rows = [
      {
        label: dict.contact.labels.phone,
        html: `<a href="tel:${escapeHtml(CFG.contact.phone)}">${escapeHtml(CFG.contact.phone)}</a>`
      },
      {
        label: dict.contact.labels.whatsapp,
        html: `<a href="https://wa.me/${escapeHtml(CFG.contact.whatsapp)}" target="_blank" rel="noopener noreferrer">+${escapeHtml(CFG.contact.whatsapp)}</a>`
      },
      {
        label: dict.contact.labels.address,
        html: `<span>${escapeHtml(CFG.identity.locationShort)}</span>`
      },
      {
        label: dict.contact.labels.areas,
        html: `<span>${escapeHtml(CFG.identity.serviceAreas.join(", "))}</span>`
      }
    ];

    if (CFG.settings.emailAddress) {
      rows.push({
        label: dict.contact.labels.email,
        html: `<a href="mailto:${escapeHtml(CFG.settings.emailAddress)}">${escapeHtml(CFG.settings.emailAddress)}</a>`
      });
    }
    if (CFG.settings.businessHours) {
      rows.push({
        label: dict.contact.labels.hours,
        html: `<span>${escapeHtml(CFG.settings.businessHours)}</span>`
      });
    }
    if (CFG.settings.googleMapsUrl) {
      rows.push({
        label: dict.contact.labels.maps,
        html: `<a href="${escapeHtml(CFG.settings.googleMapsUrl)}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>`
      });
    }

    list.innerHTML = rows
      .map((r) => `
        <li class="contact-detail-item">
          <div>
            <strong>${escapeHtml(r.label)}</strong>
            ${r.html}
          </div>
        </li>
      `)
      .join("");
  }

  function renderCategorySelect(dict) {
    const select = document.getElementById("order-category");
    if (!select) return;
    const prev = select.value;
    const options = [
      `<option value="">${escapeHtml(dict.form.selectDefault)}</option>`,
      ...dict.offerings.items.map((o) => `<option value="${escapeHtml(o.title)}">${escapeHtml(o.title)}</option>`)
    ];
    select.innerHTML = options.join("");
    if (prev) select.value = prev;
  }

  function renderFooter(dict) {
    const contactUl = document.getElementById("footer-contact-list");
    if (contactUl) {
      const items = [
        `<li>${escapeHtml(CFG.identity.locationShort)}</li>`,
        `<li><a href="tel:${escapeHtml(CFG.contact.phone)}">${escapeHtml(CFG.contact.phone)}</a></li>`,
        `<li><a href="https://wa.me/${escapeHtml(CFG.contact.whatsapp)}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>`
      ];
      if (CFG.settings.emailAddress) {
        items.push(`<li><a href="mailto:${escapeHtml(CFG.settings.emailAddress)}">${escapeHtml(CFG.settings.emailAddress)}</a></li>`);
      }
      if (CFG.settings.googleMapsUrl) {
        items.push(`<li><a href="${escapeHtml(CFG.settings.googleMapsUrl)}" target="_blank" rel="noopener noreferrer">Google Maps</a></li>`);
      }
      contactUl.innerHTML = items.join("");
    }

    const socialWrap = document.getElementById("footer-social-links");
    if (socialWrap) {
      const links = Object.entries(CFG.settings.socialLinks || {})
        .filter(([, url]) => Boolean(url && url.trim()))
        .map(([name, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="chip">${escapeHtml(name)}</a>`);
      socialWrap.innerHTML = links.join("");
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function validateForm() {
    const dict = t();
    const nameEl = document.getElementById("customer-name");
    const phoneEl = document.getElementById("customer-phone");
    const catEl = document.getElementById("order-category");
    const notesEl = document.getElementById("order-notes");

    const errName = document.getElementById("error-name");
    const errPhone = document.getElementById("error-phone");
    const errCat = document.getElementById("error-category");
    const errNotes = document.getElementById("error-notes");

    let valid = true;
    errName.textContent = "";
    errPhone.textContent = "";
    errCat.textContent = "";
    errNotes.textContent = "";

    const nameVal = nameEl.value.trim();
    const phoneVal = phoneEl.value.replace(/[\s\-()]/g, "");
    const catVal = catEl.value.trim();
    const notesVal = notesEl.value.trim();

    if (nameVal.length < 2) {
      errName.textContent = dict.form.errors.name;
      valid = false;
    }
    if (!/^\+?\d{10,13}$/.test(phoneVal)) {
      errPhone.textContent = dict.form.errors.phone;
      valid = false;
    }
    if (!catVal) {
      errCat.textContent = dict.form.errors.category;
      valid = false;
    }
    if (notesVal.length < 4) {
      errNotes.textContent = dict.form.errors.notes;
      valid = false;
    }

    return valid ? { nameVal, phoneVal, catVal, notesVal } : null;
  }

  function setupInteractions() {
    // Scroll Header & Back-to-top
    const header = document.getElementById("site-header");
    const backBtn = document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (backBtn) backBtn.hidden = y < 420;
    }, { passive: true });

    if (backBtn) {
      backBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Active Navigation Highlight
    const navLinks = document.querySelectorAll(".desktop-nav .nav-link");
    const sections = document.querySelectorAll("main section[id]");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px" });
      sections.forEach((sec) => observer.observe(sec));
    }

    // Theme & Language Toggles
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    const langToggle = document.getElementById("lang-toggle");
    if (langToggle) {
      langToggle.addEventListener("click", () => {
        state.lang = state.lang === "bn" ? "en" : "bn";
        localStorage.setItem("bhojon_lang", state.lang);
        renderTranslations();
      });
    }

    // Mobile Drawer
    const drawer = document.getElementById("mobile-drawer");
    const openBtn = document.getElementById("mobile-menu-open");
    const closeBtn = document.getElementById("mobile-menu-close");
    const backdrop = document.getElementById("mobile-drawer-backdrop");

    function setDrawer(open) {
      if (!drawer || !openBtn) return;
      drawer.hidden = !open;
      openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      if (open && closeBtn) closeBtn.focus();
      if (!open) openBtn.focus();
    }

    if (openBtn) openBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));
    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });

    // Delegated Clicks (Filter, FAQ, Prefill Enquiry)
    document.addEventListener("click", (e) => {
      const filterBtn = e.target.closest(".filter-btn");
      if (filterBtn) {
        state.activeFilter = filterBtn.getAttribute("data-filter") || "all";
        renderOfferings(t());
        return;
      }

      const faqBtn = e.target.closest(".faq-trigger");
      if (faqBtn) {
        const expanded = faqBtn.getAttribute("aria-expanded") === "true";
        const panel = document.getElementById(faqBtn.getAttribute("aria-controls"));
        faqBtn.setAttribute("aria-expanded", String(!expanded));
        if (panel) panel.hidden = expanded;
        return;
      }

      const prefill = e.target.closest(".prefill-enquiry");
      if (prefill) {
        const item = prefill.getAttribute("data-item");
        const select = document.getElementById("order-category");
        const notes = document.getElementById("order-notes");
        if (select && item) {
          const match = Array.from(select.options).find((o) => o.value === item);
          if (match) {
            select.value = item;
          } else if (notes && !notes.value.includes(item)) {
            notes.value = `${item} — `;
          }
        }
      }
    });

    // Legal Modals
    const modal = document.getElementById("legal-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalBody = document.getElementById("modal-body");
    const modalClose = document.getElementById("modal-close");
    const modalBackdrop = document.getElementById("modal-backdrop");

    function closeModal() {
      if (modal) modal.hidden = true;
    }

    document.querySelectorAll("[data-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-modal");
        const dict = t();
        if (!modal || !modalTitle || !modalBody) return;
        if (type === "privacy") {
          modalTitle.textContent = dict.legalDrafts.privacyTitle;
          modalBody.innerHTML = dict.legalDrafts.privacyBody;
        } else {
          modalTitle.textContent = dict.legalDrafts.termsTitle;
          modalBody.innerHTML = dict.legalDrafts.termsBody;
        }
        modal.hidden = false;
        if (modalClose) modalClose.focus();
      });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (modal && !modal.hidden) closeModal();
        if (drawer && !drawer.hidden) setDrawer(false);
      }
    });

    // Enquiry Form -> WhatsApp / Mailto
    const form = document.getElementById("enquiry-form");
    const statusEl = document.getElementById("form-status");
    const mailBtn = document.getElementById("mailto-submit-btn");

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const data = validateForm();
        if (!data) return;

        const submitBtn = document.getElementById("form-submit-btn");
        const waFollowup = document.getElementById("post-submit-wa");
        const hpInput = document.getElementById("customer-website");
        const sheetUrl = CFG.googleSheets && CFG.googleSheets.webAppUrl ? CFG.googleSheets.webAppUrl.trim() : "";

        const msg = [
          `Hello ${CFG.identity.name},`,
          `Name: ${data.nameVal}`,
          `Phone: ${data.phoneVal}`,
          `Category: ${data.catVal}`,
          `Details: ${data.notesVal}`
        ].join("\n");
        const waUrl = `https://wa.me/${CFG.contact.whatsapp}?text=${encodeURIComponent(msg)}`;

        // If Google Apps Script URL is not configured yet, open WhatsApp directly
        if (!sheetUrl) {
          if (statusEl) {
            statusEl.classList.remove("error");
            statusEl.textContent = t().form.successWhatsapp;
          }
          window.open(waUrl, "_blank", "noopener,noreferrer");
          return;
        }

        // Submit to Google Sheet via Apps Script Web App
        if (submitBtn) submitBtn.disabled = true;
        if (statusEl) {
          statusEl.classList.remove("error");
          statusEl.textContent = state.lang === "bn" ? "আপনার এনকোয়ারি পাঠানো হচ্ছে..." : "Sending your enquiry...";
        }

        try {
          // Use text/plain to avoid CORS preflight failures on Google Apps Script
          const response = await fetch(sheetUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              name: data.nameVal,
              phone: data.phoneVal,
              category: data.catVal,
              notes: data.notesVal,
              lang: state.lang,
              website: hpInput ? hpInput.value : ""
            })
          });

          const result = await response.json();
          if (!result || !result.ok) {
            throw new Error(result && result.error ? result.error : "Submission failed");
          }

          if (statusEl) {
            statusEl.classList.remove("error");
            statusEl.textContent = state.lang === "bn"
              ? "ধন্যবাদ! আপনার অর্ডার এনকোয়ারি সফলভাবে নথিভুক্ত হয়েছে। দ্রুত উত্তরের জন্য নিচে WhatsApp-এও মেসেজ করতে পারেন।"
              : "Thank you! Your enquiry has been saved. You can also message us on WhatsApp below for a faster reply.";
          }
          if (waFollowup) {
            waFollowup.href = waUrl;
            waFollowup.hidden = false;
          }
          form.reset();
        } catch (_err) {
          if (statusEl) {
            statusEl.classList.add("error");
            statusEl.textContent = state.lang === "bn"
              ? "দুঃখিত, ফর্ম সেভ করতে সমস্যা হয়েছে। অনুগ্রহ করে নিচের WhatsApp বাটনে ক্লিক করে সরাসরি অর্ডার পাঠান।"
              : "Could not save right now. Please click the WhatsApp button below to send your enquiry directly.";
          }
          if (waFollowup) {
            waFollowup.href = waUrl;
            waFollowup.hidden = false;
          }
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }

  // Boot
 applyTheme(state.theme);
  applySettings();
  renderTranslations();
  setupInteractions();
  syncFromGoogleSheet();
})();
