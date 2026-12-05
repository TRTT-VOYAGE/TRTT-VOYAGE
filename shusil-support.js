(function () {
  "use strict";

  var PROFILE_URL = "https://buymeacoffee.com/Shusil";
  var ROOT_ID = "trtt-shusil-support";

  function mountSupportLink() {
    if (!document.body || document.getElementById(ROOT_ID)) return;

    var card = document.createElement("aside");
    card.id = ROOT_ID;
    card.setAttribute("aria-label", "TRTT Voyage friend and supporter");

    var label = document.createElement("span");
    label.textContent = "Friend & Supporter";

    var link = document.createElement("a");
    link.href = PROFILE_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer nofollow";
    link.textContent = "Shusil · Buy Me a Coffee";

    card.appendChild(label);
    card.appendChild(link);

    card.style.cssText = [
      "display:flex",
      "flex-wrap:wrap",
      "align-items:center",
      "justify-content:center",
      "gap:10px",
      "max-width:760px",
      "margin:24px auto",
      "padding:14px 18px",
      "border:1px solid #B77991",
      "border-radius:14px",
      "background:#11152D",
      "color:#FFFFFF",
      "font:600 14px/1.5 system-ui,sans-serif",
      "text-align:center"
    ].join(";");

    label.style.color = "#E98BAF";
    link.style.color = "#FFD700";
    link.style.textDecoration = "underline";
    link.style.textUnderlineOffset = "3px";

    document.body.appendChild(card);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountSupportLink, { once: true });
  } else {
    mountSupportLink();
  }
})();
