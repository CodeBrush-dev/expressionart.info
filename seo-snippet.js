// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.expressionart.info",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.expressionart.info/","title_tag":"Bols Chantant, Sélénite, Shungite | Expression Art","meta_description":"Boutique en ligne de cristaux, Sélénite, Shungite, bols chantant et pierres polies. Pierre semi-précieuse et gemmes naturelles importées à Montreal Cristaux."},{"page_url":"https://www.expressionart.info/category/all-products","title_tag":"Gemmes Naturelles, Cristaux Métaphysiques | Expression Art","meta_description":"Tous nos produits métaphysiques : gemmes naturelles, pierre semi-précieuse, Sélénite, Shungite et bols chantant. Boutique en ligne basée à Montreal Cristaux."},{"page_url":"https://www.expressionart.info/category/bols-chantant-singing-bowls","title_tag":"Bols Chantant Cristaux Métaphysiques | Expression Art","meta_description":"Sélection de bols chantant en crystal pour pratiques métaphysiques et bien-être. Produits métaphysiques et gemmes naturelles à Montreal Cristaux."},{"page_url":"https://www.expressionart.info/category/métaphysique","title_tag":"Produits Métaphysiques Cristaux | Expression Art","meta_description":"Produits métaphysiques, cristaux métaphysiques et pierre semi-précieuse. Découvrez notre boutique en ligne spécialisée à Montreal Cristaux."},{"page_url":"https://www.expressionart.info/category/pierres-polis","title_tag":"Pierres Polies, Pierre Semi-Précieuse | Expression Art","meta_description":"Pierres polies et pierre semi-précieuse issues de gemmes naturelles. Cristaux métaphysiques pour collection et bien-être. Boutique en ligne Montreal Cristaux."},{"page_url":"https://www.expressionart.info/category/selénite","title_tag":"Sélénite, Gemmes Naturelles | Expression Art","meta_description":"Articles en Sélénite : sphères, bols, lames et décorations. Cristaux métaphysiques et pierre semi-précieuse dans notre boutique en ligne Montreal Cristaux."},{"page_url":"https://www.expressionart.info/category/shungite","title_tag":"Shungite, Pierre Semi-Précieuse | Expression Art","meta_description":"Shungite naturelle : cubes, coeurs, oeufs et cylindres. Gemmes naturelles et cristaux métaphysiques dans notre boutique en ligne à Montreal Cristaux."},{"page_url":"https://www.expressionart.info/category/solde","title_tag":"Solde Gemmes Naturelles, Cristaux | Expression Art","meta_description":"Promotions sur gemmes naturelles, cristaux métaphysiques, bols chantant et Sélénite. Boutique en ligne de pierres semi-précieuses à Montreal Cristaux."},{"page_url":"https://www.expressionart.info/about-2","title_tag":"Cristaux Métaphysiques Montreal Cristaux | Expression Art","meta_description":"Entreprise familiale à Montreal Cristaux spécialisée en gemmes naturelles, Sélénite, Shungite et produits métaphysiques. Boutique en ligne et distribution."}],"keywords":["Bols Chantant","Pierres Polies","Sélénite","Shungite","Cristaux Métaphysiques","Boutique en Ligne","Gemmes Naturelles","Produits Métaphysiques","Pierre Semi-Précieuse","Montreal Cristaux"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": "https://www.expressionart.info/#store",
  "name": "Expression Art",
  "url": "https://www.expressionart.info/",
  "description": "Expression Art est une entreprise familiale canadienne spécialisée dans les pierres semi-précieuses, cristaux, articles en sélénite, shungite, bols chantants ainsi qu'une variété de pierres polies et articles métaphysiques importés du Brésil, de l'Inde, du Maroc et du Pakistan.",
  "image": [
    "https://static.wixstatic.com/media/b94473_f3fe047441584abda3b06bab4bac5d1a~mv2.png/v1/fill/w_134,h_134,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Points.png",
    "https://static.wixstatic.com/media/b94473_f2c8ab886997495684380b354205e5de%7Emv2.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/b94473_f2c8ab886997495684380b354205e5de%7Emv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/b94473_f2c8ab886997495684380b354205e5de%7Emv2.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/b94473_f2c8ab886997495684380b354205e5de%7Emv2.jpg",
  "telephone": "+1-514-524-1140",
  "email": "contact@expressionart.info",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "4609 Iberville, Suite 201",
    "addressLocality": "Montreal",
    "addressRegion": "QC",
    "postalCode": "H2H 2L9",
    "addressCountry": "CA"
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+1-514-524-1140",
      "contactType": "customer service",
      "availableLanguage": [
        "fr",
        "en"
      ]
    },
    {
      "@type": "ContactPoint",
      "telephone": "+1-514-773-2263",
      "contactType": "customer service",
      "availableLanguage": [
        "fr",
        "en"
      ]
    }
  ],
  "sameAs": [],
  "areaServed": {
    "@type": "Country",
    "name": "Canada"
  },
  "department": {
    "@type": "WholesaleStore",
    "name": "Importation Expression Art AC",
    "description": "Importation et vente en gros de sélénite, shungite, pierres et cristaux, bols chantants, ainsi que produits en marbre et onyx pour magasins au Canada.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "4609 Iberville, Suite 201",
      "addressLocality": "Montreal",
      "addressRegion": "QC",
      "postalCode": "H2H 2L9",
      "addressCountry": "CA"
    },
    "url": "https://www.expressionart.info/"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Boutique en ligne Expression Art",
    "url": "https://www.expressionart.info/category/all-products",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Bols Chantant / Singing Bowls",
        "url": "https://www.expressionart.info/category/bols-chantant-singing-bowls"
      },
      {
        "@type": "OfferCatalog",
        "name": "Pierres polies",
        "url": "https://www.expressionart.info/category/pierres-polis"
      },
      {
        "@type": "OfferCatalog",
        "name": "Sélénite",
        "url": "https://www.expressionart.info/category/sel%C3%A9nite"
      },
      {
        "@type": "OfferCatalog",
        "name": "Shungite",
        "url": "https://www.expressionart.info/category/shungite"
      },
      {
        "@type": "OfferCatalog",
        "name": "Solde",
        "url": "https://www.expressionart.info/category/solde"
      }
    ]
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.expressionart.info/search?query={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
