/*
  ПРОЕКТЫ. Чтобы добавить новый, скопируйте любой блок { ... } и поменяйте тексты.
  category — одна из CATEGORIES ниже.
  kind     — "done" (внедрено), "live" (работает / в работе) или "idea" (разбор решения).
  art      — рисунок на карточке: "flow", "server", "phone", "hotel", "cart", "chat", "steps", "class".
  image    — можно указать свой скриншот, например "img/fmcg.jpg" (тогда рисунок не нужен).
*/
var CATEGORIES = [
  "Операции и аналитика",
  "Локальные модели",
  "Клиенты и продажи",
  "Торговля и маркетплейсы",
  "Telegram и веб",
  "Обучение и консалтинг"
];

var PROJECTS = [
  {
    name: "Система управления FMCG-компанией",
    short: "ИИ-платформа для связи отделов",
    category: "Операции и аналитика",
    summary: "Логистика, продажи, финансы и маркетинг получают данные друг от друга автоматически. Путь от заказа завода до решения в продажах сократился с недели–месяца до 60 минут.",
    status: "Внедрено · крупная компания, название не раскрываю",
    kind: "done",
    art: "flow"
  },
  {
    name: "Собственная локальная LLM-модель",
    short: "Свой ИИ-сервер вместо подписок",
    category: "Локальные модели",
    summary: "Домашний сервер с локальной моделью, доступный с любого устройства. Знает мои данные, сам отделяет секретное от открытого и работает, даже когда облачные сервисы недоступны. 0 ₸ в месяц на запросы.",
    status: "Работает · личная инфраструктура",
    kind: "live",
    art: "server"
  },
  {
    name: "Страничка и Telegram Mini App эксперта",
    short: "Витрина и запись на мастер-классы",
    category: "Telegram и веб",
    summary: "Лёгкая страница под телефон, которая открывается и в браузере, и внутри Telegram как mini app. Бесплатный хостинг, перенос на свой домен без переделки.",
    status: "В работе · вы на ней сейчас",
    kind: "live",
    art: "phone"
  },
  {
    name: "Бесплатные мастер-классы по ИИ",
    short: "Локальные модели вместо агентов",
    category: "Обучение и консалтинг",
    summary: "Разбираем, как перейти от десятков платных ИИ-агентов к одной своей модели, сколько это стоит и с чего начать. Участники уходят со своим планом.",
    status: "Проходят регулярно · по воскресеньям",
    kind: "live",
    art: "class"
  },
  {
    name: "Отель без простоя номеров",
    short: "Автоматизация бронирования",
    category: "Операции и аналитика",
    summary: "Учёт гостей и бронирований в одной системе, чтобы освободившийся номер заселялся в течение часа, без ручной работы администратора.",
    status: "Разбор решения · не клиентский проект",
    kind: "idea",
    art: "hotel"
  },
  {
    name: "Запуск магазина на Kaspi и маркетплейсах",
    short: "Анализ спроса до вложений",
    category: "Торговля и маркетплейсы",
    summary: "Данные маркетплейса по API, открытая статистика и сигналы из соцсетей показывают, какой товар завозить. Плюс учёт остатков, экономика и запасной канал продаж через свой mini app.",
    status: "Разбор решения · не клиентский проект",
    kind: "idea",
    art: "cart"
  },
  {
    name: "Обработка обращений клиентов",
    short: "Ответы живым языком",
    category: "Клиенты и продажи",
    summary: "Одна настроенная система вместо десяти операторов на тысячу входящих. Отвечает так, что клиент не отличит от человека, и не теряет заявки.",
    status: "Разбор решения · не клиентский проект",
    kind: "idea",
    art: "chat"
  },
  {
    name: "Дорожная карта ИИ для малого бизнеса",
    short: "С чего начинать внедрение",
    category: "Обучение и консалтинг",
    summary: "Порядок, который я рекомендую: финансы и учёт, затем продажи, аналитика рынка, удержание клиентов, закуп и логистика, и в конце стратегия.",
    status: "Разбор решения · методика",
    kind: "idea",
    art: "steps"
  }
];

(function () {
  var ART = {
    flow:   '<circle cx="40" cy="40" r="14"/><circle cx="160" cy="40" r="14"/><circle cx="40" cy="110" r="14"/><circle cx="160" cy="110" r="14"/><rect x="78" y="55" width="44" height="40" rx="10" class="f"/><path d="M54 44 L78 66 M146 44 L122 66 M54 106 L78 86 M146 106 L122 86"/>',
    server: '<rect x="60" y="22" width="80" height="30" rx="6"/><rect x="60" y="60" width="80" height="30" rx="6"/><rect x="60" y="98" width="80" height="30" rx="6" class="f"/><circle cx="74" cy="37" r="4" class="f"/><circle cx="74" cy="75" r="4" class="f"/><path d="M92 37 H128 M92 75 H128"/>',
    phone:  '<rect x="72" y="14" width="56" height="122" rx="12"/><rect x="82" y="32" width="36" height="22" rx="4" class="f"/><path d="M82 66 H118 M82 78 H110 M82 90 H114"/><rect x="82" y="104" width="36" height="14" rx="7" class="f"/>',
    class:  '<rect x="34" y="22" width="132" height="76" rx="8"/><path d="M56 48 H120 M56 64 H144 M56 80 H100"/><circle cx="70" cy="122" r="9" class="f"/><circle cx="100" cy="122" r="9" class="f"/><circle cx="130" cy="122" r="9" class="f"/>',
    hotel:  '<rect x="56" y="26" width="88" height="106" rx="6"/><rect x="70" y="42" width="16" height="16" rx="3"/><rect x="92" y="42" width="16" height="16" rx="3" class="f"/><rect x="114" y="42" width="16" height="16" rx="3"/><rect x="70" y="68" width="16" height="16" rx="3" class="f"/><rect x="92" y="68" width="16" height="16" rx="3"/><rect x="114" y="68" width="16" height="16" rx="3"/><rect x="90" y="102" width="20" height="30" rx="3"/>',
    cart:   '<path d="M40 34 H58 L72 100 H148 L160 52 H64"/><circle cx="80" cy="120" r="8" class="f"/><circle cx="138" cy="120" r="8" class="f"/><path d="M96 82 L110 66 L124 76 L142 58"/>',
    chat:   '<rect x="30" y="26" width="96" height="50" rx="14"/><path d="M48 46 H108 M48 58 H90"/><rect x="74" y="86" width="96" height="44" rx="14" class="f"/>',
    steps:  '<rect x="36" y="104" width="30" height="26" rx="4" class="f"/><rect x="70" y="84" width="30" height="46" rx="4"/><rect x="104" y="60" width="30" height="70" rx="4"/><rect x="138" y="30" width="30" height="100" rx="4"/>'
  };
  var KIND = { done: "Внедрено", live: "Работает", idea: "Разбор" };

  var grid = document.getElementById("grid");
  var chipsEl = document.getElementById("chips");
  var q = document.getElementById("q");
  var countEl = document.getElementById("count");
  var emptyEl = document.getElementById("empty");
  var active = "Все проекты";

  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function plural(n) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return "проект";
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "проекта";
    return "проектов";
  }

  // карточки
  PROJECTS.forEach(function (p, i) {
    var li = document.createElement("li");
    li.className = "card k-" + p.kind;
    var thumb = p.image
      ? '<img src="' + esc(p.image) + '" alt="" loading="lazy">'
      : '<svg viewBox="0 0 200 150" aria-hidden="true">' + (ART[p.art] || ART.flow) + '</svg>';
    li.innerHTML =
      '<div class="thumb t' + (i % 4) + '">' + thumb + '</div>' +
      '<div class="body">' +
        '<div class="meta"><span class="cat">' + esc(p.category) + '</span><span class="kind">' + KIND[p.kind] + '</span></div>' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<p class="short">' + esc(p.short) + '</p>' +
        '<p class="sum">' + esc(p.summary) + '</p>' +
        '<p class="status">' + esc(p.status) + '</p>' +
      '</div>';
    li._p = p;
    li._text = (p.name + " " + p.short + " " + p.summary + " " + p.category + " " + p.status).toLowerCase();
    grid.appendChild(li);
  });

  // категории: только те, где есть проекты
  ["Все проекты"].concat(CATEGORIES.filter(function (c) {
    return PROJECTS.some(function (p) { return p.category === c; });
  })).forEach(function (c) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = c;
    b.setAttribute("aria-pressed", c === active);
    b.onclick = function () {
      active = c;
      chipsEl.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      apply();
    };
    chipsEl.appendChild(b);
  });

  function apply() {
    var term = q.value.trim().toLowerCase();
    var n = 0;
    grid.querySelectorAll(".card").forEach(function (li) {
      var ok = (active === "Все проекты" || li._p.category === active) && (!term || li._text.indexOf(term) !== -1);
      li.hidden = !ok;
      if (ok) n++;
    });
    countEl.textContent = n + " " + plural(n);
    emptyEl.hidden = n > 0;
  }
  q.addEventListener("input", apply);
  document.getElementById("hero-count").textContent = PROJECTS.length + " " + plural(PROJECTS.length);
  apply();
})();
