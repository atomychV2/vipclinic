(function () {
  var root = document.querySelector(".services");
  var pool = document.querySelector(".services-pool");
  if (!root || !pool) return;

  var buttons = Array.prototype.slice.call(
    document.querySelectorAll(".services__btn")
  );
  var cards = new Map();
  pool.querySelectorAll(".service-card").forEach(function (card) {
    cards.set(card.dataset.serviceId, card);
  });

  var layoutQuery = window.matchMedia("(max-width: 1500px)");
  var activeIndex = "0";
  var revealTimer = null;

  function layoutName() {
    return layoutQuery.matches ? "mobile" : "desktop";
  }

  function resetCard(card) {
    card.classList.remove("item--big", "direct", "hiden");
    card.style.backgroundImage = "";
  }

  function parkAll() {
    cards.forEach(function (card) {
      resetCard(card);
      pool.appendChild(card);
    });
  }

  function mount(slot) {
    var card = cards.get(slot.dataset.serviceId);
    if (!card || card.parentElement === slot) return;

    resetCard(card);
    if (slot.dataset.variant === "big") {
      card.classList.add("item--big");
      if (slot.dataset.direct === "1") card.classList.add("direct");
      if (slot.dataset.bg) {
        card.style.backgroundImage = 'url("' + slot.dataset.bg + '")';
      }
    }
    slot.appendChild(card);
  }

  function visibleSection(index) {
    return root.querySelector(
      '.services__list-inner[data-layout="' +
        layoutName() +
        '"][data-index="' +
        index +
        '"]'
    );
  }

  function animationItems(section) {
    if (revealTimer) clearInterval(revealTimer);

    var items = section.querySelectorAll(".item");
    items.forEach(function (item) {
      item.classList.add("hiden");
    });

    var index = 0;
    revealTimer = setInterval(function () {
      if (index >= items.length) {
        clearInterval(revealTimer);
        revealTimer = null;
        return;
      }
      items[index].classList.remove("hiden");
      index += 1;
    }, 80);
  }

  function selectTab(index, animate) {
    activeIndex = String(index);

    buttons.forEach(function (button) {
      button.classList.toggle("selected", button.dataset.index === activeIndex);
    });

    root.querySelectorAll(".services__list-inner").forEach(function (section) {
      section.classList.toggle("show", section.dataset.index === activeIndex);
    });

    parkAll();

    var section = visibleSection(activeIndex);
    if (!section) return;

    section.querySelectorAll(".slot").forEach(mount);
    if (animate) animationItems(section);
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      if (button.dataset.index === activeIndex) return;
      selectTab(button.dataset.index, true);
    });
  });

  if (layoutQuery.addEventListener) {
    layoutQuery.addEventListener("change", function () {
      selectTab(activeIndex, false);
    });
  } else if (layoutQuery.addListener) {
    layoutQuery.addListener(function () {
      selectTab(activeIndex, false);
    });
  }

  selectTab(activeIndex, false);
})();
