(function () {
  var L = window.LINKS || {};
  if (!L.masterclass) L.masterclass = L.telegramDm || L.telegram || "";

  // Подставляем ссылки, а пустые прячем
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var key = a.getAttribute("data-link");
    var url = (L[key] || "").trim();
    if (!url) {
      var li = a.closest("li");
      (li || a).hidden = true;
      return;
    }
    if (key === "email" && url.indexOf("mailto:") !== 0) url = "mailto:" + url;
    a.href = url;
    if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
  });

  var empty = document.getElementById("links-empty");
  if (empty) empty.hidden = document.querySelectorAll(".links li:not([hidden])").length > 0;

  var d = document.getElementById("mc-date");
  if (d && L.masterclass) d.textContent = "Ближайший мастер-класс: " + (window.MASTERCLASS_DATE || "");

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Режим Telegram Mini App: цвета темы Telegram и ссылки через Telegram
  var tg = window.Telegram && window.Telegram.WebApp;
  if (tg && tg.initData) {
    document.documentElement.classList.add("tg");
    tg.ready();
    tg.expand();
    var p = tg.themeParams || {};
    var root = document.documentElement.style;
    if (p.bg_color) root.setProperty("--bg", p.bg_color);
    if (p.text_color) { root.setProperty("--ink", p.text_color); root.setProperty("--ink-strong", p.text_color); }
    if (p.hint_color) root.setProperty("--muted", p.hint_color);
    if (p.button_color) root.setProperty("--accent", p.button_color);
    if (p.button_text_color) root.setProperty("--on-accent", p.button_text_color);
    if (p.secondary_bg_color) root.setProperty("--card", p.secondary_bg_color);

    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href^='http']");
      if (!a) return;
      e.preventDefault();
      if (/^https:\/\/t\.me\//.test(a.href)) tg.openTelegramLink(a.href);
      else tg.openLink(a.href);
    });
  }
})();
