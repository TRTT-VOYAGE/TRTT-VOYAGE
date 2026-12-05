(function () {
  "use strict";

  var script = document.currentScript;
  var configUrl = script && script.src
    ? new URL("blog-control.json", script.src).href
    : "https://cocvghuj-trtt-news-bot.vercel.app/blog-control.json";

  function safeUrl(value) {
    if (typeof value !== "string") return null;
    var trimmed = value.trim();
    if (trimmed.charAt(0) === "/" && trimmed.charAt(1) !== "/") {
      return new URL(trimmed, window.location.origin).href;
    }
    try {
      var parsed = new URL(trimmed);
      return parsed.protocol === "https:" ? parsed.href : null;
    } catch (error) {
      return null;
    }
  }

  function createMenuItem(item) {
    if (!item || typeof item !== "object") {
      throw new Error("Menu item must be an object.");
    }
    var label = typeof item.label === "string" ? item.label.trim() : "";
    var href = safeUrl(item.href || item.url);
    if (!label || !href) {
      throw new Error("Menu item has an invalid label or URL.");
    }
  }

    var listItem = document.createElement("li");
    var anchor = document.createElement("a");
    anchor.href = href;
    anchor.textContent = (item.icon ? item.icon + " " : "") + label;
    anchor.setAttribute("href", href);
    if (new URL(href).origin !== window.location.origin) {
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
    }
    listItem.appendChild(anchor);
    return listItem;
  }

  function renderMenu(config) {
    if (!config || typeof config !== "object") {
      throw new Error("Menu configuration is invalid.");
    }
    var items = Array.isArray(config.menu)
      ? config.menu
      : (Array.isArray(config.links) ? config.links : []);
    if (!items.length) {
      throw new Error("Menu configuration contains no links.");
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

    // Validate and prepare every link before changing any existing navigation.
    var preparedItems = items.map(createMenuItem);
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
        // Fail closed: preserve the Blogger-provided navigation on any error.
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadMenu, { once: true });
  } else {
    loadMenu();
  }
}());
