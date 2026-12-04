(function () {
  "use strict";

  var script = document.currentScript;
  var configUrl = script && script.src
    ? new URL("blog-control.json", script.src).href
    : "https://cocvghuj-trtt-news-bot.vercel.app/blog-control.json";

  function hideLegacyLeftMenu() {
    var candidates = document.querySelectorAll("nav, [id*='menu' i], [class*='menu' i], [id*='nav' i], [class*='nav' i]");
    candidates.forEach(function (el) {
      if (!el || el.id === MENU_ID || el.closest("#" + MENU_ID)) return;
      var label = ((el.id || "") + " " + (typeof el.className === "string" ? el.className : "")).toLowerCase();
      if (!/(menu|nav)/.test(label) && el.tagName !== "NAV") return;
      var rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.width <= 380 && rect.height >= 70 &&
          rect.left <= 180 && el.querySelectorAll("a").length >= 2) {
        el.style.setProperty("display", "none", "important");
        el.style.setProperty("visibility", "hidden", "important");
      }
    });
  }

  function safeUrl(value) {
    if (typeof value !== "string" || !value.trim() || value.indexOf("\\") !== -1) return null;
    try {
      // Local menu paths must be root-relative, never protocol-relative.
      if (value.charAt(0) === "/" && value.charAt(1) !== "/") {
        var local = new URL(value, window.location.origin);
        return local.origin === window.location.origin ? local.href : null;
      }
      var external = new URL(value);
      // Allow only the known TRTT website origins and the existing tools host.
      // Reject arbitrary hosts, credentials, non-HTTPS schemes and protocol-relative URLs.
      var approvedOrigins = [
        "https://cocvghuj-trtt-news-bot.vercel.app",
        "https://trttvoyage.com",
        "https://www.trttvoyage.com"
      ];
      if (external.protocol !== "https:" ||
          approvedOrigins.indexOf(external.origin) === -1 ||
          external.username || external.password) return null;
      return external.href;
    } catch (error) {
      return null;
    }
  }

  function createMenuItem(item) {
    if (!item || typeof item !== "object") return null;
    var url = safeUrl(item.href || item.url);
    var label = typeof item.label === "string" ? item.label.trim() : "";
    if (!url || !label) return null;

    var li = document.createElement("li");
    var anchor = document.createElement("a");
    anchor.href = new URL(url, window.location.origin).href;
    anchor.textContent = label;
    anchor.setAttribute("rel", "noopener noreferrer");
    li.appendChild(anchor);
    return li;
  }

  function installMenu(config) {
    config = config && typeof config === "object" ? config : {};
    var links = Array.isArray(config.menu)
      ? config.menu
      : (Array.isArray(config.links) ? config.links : [
          { label: "Home", href: "/" },
          { label: "Latest News", href: "/search/label/TRTT%20News" },
          { label: "Europe Travel", href: "/search/label/Europe%20Travel" },
          { label: "Travel Tools", href: "https://cocvghuj-trtt-news-bot.vercel.app/super-app.html" },
          { label: "About", href: "/p/about-us.html" }
        ]);
    var navs = document.querySelectorAll("#main-menu-nav");
    if (!navs || !navs.length) return;

    // Prepare all safe links before mutating either menu. If every entry is
    // invalid, leave Blogger's existing navigation untouched.
    var preparedItems = links.map(createMenuItem).filter(Boolean);
    if (!preparedItems.length) return;

    Array.prototype.forEach.call(navs, function (nav) {
      while (nav.firstChild) nav.removeChild(nav.firstChild);
      preparedItems.forEach(function (item) {
        nav.appendChild(item.cloneNode(true));
      });
    });
  }

  function loadMenu() {
    fetch(configUrl, {
      method: "GET",
      mode: "cors",
      credentials: "omit",
      cache: "no-store"
    })
      .then(function (response) {
        if (!response.ok) throw new Error("Menu configuration request failed.");
        return response.json();
      })
      .then(installMenu)
      .catch(function () {
        // Fail closed: keep the Blogger-provided navigation intact.
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadMenu, { once: true });
  } else {
    loadMenu();
  }
}());
