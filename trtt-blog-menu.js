(function () {
  "use strict";

  var script = document.currentScript;
  var configUrl = script && script.src
    ? new URL("blog-control.json", script.src).href
    : "https://cocvghuj-trtt-news-bot.vercel.app/blog-control.json";

  function safeUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      var url = new URL(value, window.location.origin);
      if (url.protocol !== "https:" && url.hostname !== "localhost") return null;
      if (url.username || url.password) return null;
      return url.href;
    } catch (error) {
      return null;
    }
  }

  function createMenuItem(item) {
    if (!item || typeof item.label !== "string" || !item.label.trim()) {
      throw new Error("Menu item has no valid label.");
    }
    var href = safeUrl(item.href);
    if (!href) throw new Error("Menu item has an unsafe destination.");

    var listItem = document.createElement("li");
    var link = document.createElement("a");
    link.href = href;
    link.setAttribute("href", href);
    link.textContent = item.label.trim();
    if (typeof item.id === "string" && item.id.trim()) {
      link.setAttribute("data-menu-id", item.id.trim());
    }
    listItem.appendChild(link);
    return listItem;
  }

  function renderMenu(config) {
    if (!config || !Array.isArray(config.menu) || !config.menu.length) return;
    var navs = document.querySelectorAll("#main-menu-nav");
    if (!navs || !navs.length) return;

    // Validate and build every item before changing the existing Blogger menu.
    var preparedItems = config.menu.map(createMenuItem);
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
      .then(renderMenu)
      .catch(function () {
        // Fail closed: preserve the Blogger-provided menu on invalid config or network failure.
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadMenu, { once: true });
  } else {
    loadMenu();
  }
}());
