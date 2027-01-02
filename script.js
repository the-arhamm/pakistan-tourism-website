// Visit Pakistan
// Plain JavaScript. No libraries.
// Jobs: dark mode, mobile menu, destination search, season, region
// and best month filters, card sorting, surprise place picker,
// back to top button, form checks.

(function () {
  "use strict";

  // Dark mode. The choice is remembered for the next visit.
  var themeButton = document.getElementById("themeButton");

  function setTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    themeButton.textContent = isDark ? "Light mode" : "Dark mode";
    try {
      localStorage.setItem("visit-pakistan-theme", isDark ? "dark" : "light");
    } catch (e) {
      // Storage can be blocked in some browsers. The toggle still works.
    }
  }

  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem("visit-pakistan-theme");
  } catch (e) {
    savedTheme = null;
  }
  setTheme(savedTheme === "dark");

  themeButton.addEventListener("click", function () {
    setTheme(!document.body.classList.contains("dark"));
  });

  // Mobile menu.
  var menuButton = document.getElementById("menuButton");
  var mainNav = document.getElementById("mainNav");

  menuButton.addEventListener("click", function () {
    var isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Close the menu after tapping a link, so the section is visible.
  var navLinks = mainNav.querySelectorAll("a");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  // Destination search, season, region and best month filters, and sorting.
  // All of them apply together: cards are reordered first, then the
  // filters hide the ones that do not match.
  // Search matches the place name and the region.
  // Season buttons match the data-seasons list on each card.
  // Region buttons match the data-region value on each card.
  // The month select matches the data-months list on each card.
  var searchInput = document.getElementById("searchInput");
  var seasonButtons = document.querySelectorAll(".season-button");
  var regionButtons = document.querySelectorAll(".region-button");
  var cardsContainer = document.getElementById("cards");
  var cards = document.querySelectorAll("#cards .card");
  var sortSelect = document.getElementById("sortSelect");
  var monthSelect = document.getElementById("monthSelect");
  var bestThisMonthButton = document.getElementById("bestThisMonthButton");
  var resultCount = document.getElementById("resultCount");
  var noResults = document.getElementById("noResults");
  var clearFiltersButton = document.getElementById("clearFilters");
  var activeSeason = "all";
  var activeRegion = "all";
  var activeSort = "default";
  var activeMonth = "all";

  // Remember the order the cards start in, so Default can restore it.
  var defaultOrder = [];
  cards.forEach(function (card) {
    defaultOrder.push(card);
  });

  function cardText(card, selector) {
    var el = card.querySelector(selector);
    return el ? el.textContent.trim().toLowerCase() : "";
  }

  function sortCards() {
    var ordered = defaultOrder.slice();
    if (activeSort === "name-asc" || activeSort === "name-desc") {
      ordered.sort(function (a, b) {
        var result = cardText(a, "h3").localeCompare(cardText(b, "h3"));
        return activeSort === "name-desc" ? -result : result;
      });
    } else if (activeSort === "region-asc") {
      ordered.sort(function (a, b) {
        var byRegion = cardText(a, ".card-region")
          .localeCompare(cardText(b, ".card-region"));
        if (byRegion !== 0) {
          return byRegion;
        }
        return cardText(a, "h3").localeCompare(cardText(b, "h3"));
      });
    }
    ordered.forEach(function (card) {
      cardsContainer.appendChild(card);
    });
  }
  var favoritesOnly = false;
  var favoritesToggle = document.getElementById("favoritesToggle");
  var copyFavoritesButton = document.getElementById("copyFavoritesButton");
  var copyFavoritesStatus = document.getElementById("copyFavoritesStatus");
  var favoriteButtons = document.querySelectorAll(".favorite-button");
  var favorites = [];
  try {
    favorites = JSON.parse(localStorage.getItem("visit-pakistan-favorites") || "[]");
    if (!Array.isArray(favorites)) { favorites = []; }
  } catch (e) { favorites = []; }

  function saveFavorites() {
    try { localStorage.setItem("visit-pakistan-favorites", JSON.stringify(favorites)); } catch (e) {}
  }
  function paintFavorites() {
    favoriteButtons.forEach(function (button) {
      var isFav = favorites.indexOf(button.getAttribute("data-favorite")) !== -1;
      button.classList.toggle("active", isFav);
      button.setAttribute("aria-pressed", isFav ? "true" : "false");
      button.innerHTML = isFav ? "&#9829;" : "&#9825;";
    });
    if (favoritesToggle) {
      favoritesToggle.classList.toggle("active", favoritesOnly);
      favoritesToggle.setAttribute("aria-pressed", favoritesOnly ? "true" : "false");
      favoritesToggle.innerHTML = (favoritesOnly ? "&#9829;" : "&#9825;") +
        " Favorites only (" + favorites.length + ")";
    }
    if (copyFavoritesButton) {
      copyFavoritesButton.disabled = favorites.length === 0;
    }
  }
  favoriteButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var name = button.getAttribute("data-favorite");
      var i = favorites.indexOf(name);
      if (i === -1) { favorites.push(name); } else { favorites.splice(i, 1); }
      saveFavorites(); paintFavorites(); filterCards();
    });
  });
  if (favoritesToggle) {
    favoritesToggle.addEventListener("click", function () {
      favoritesOnly = !favoritesOnly; paintFavorites(); filterCards();
    });
  }

  // Copy the favorite places as a plain list, name and region,
  // ready to paste into a message or a trip note.
  if (copyFavoritesButton) {
    copyFavoritesButton.addEventListener("click", function () {
      var lines = [];
      cards.forEach(function (card) {
        if (favorites.indexOf(card.getAttribute("data-name")) !== -1) {
          var title = card.querySelector("h3");
          var region = card.querySelector(".card-region");
          lines.push("- " + (title ? title.textContent.trim() : "") +
            (region ? " (" + region.textContent.trim() + ")" : ""));
        }
      });
      if (lines.length === 0) { return; }
      var text = "My favorite places in Pakistan:\n" + lines.join("\n");
      function done(ok) {
        if (copyFavoritesStatus) {
          copyFavoritesStatus.textContent = ok
            ? "Favorites list copied."
            : "Copy failed. Your browser blocked it.";
        }
        copyFavoritesButton.textContent = ok ? "Copied" : "Copy favorites list";
        window.setTimeout(function () {
          copyFavoritesButton.textContent = "Copy favorites list";
        }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { done(true); },
          function () { done(false); }
        );
      } else {
        var area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        var copied = false;
        try { copied = document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(area);
        done(copied);
      }
    });
  }

  function filterCards() {
    sortCards();
    var query = searchInput.value.trim().toLowerCase();
    var shown = 0;

    cards.forEach(function (card) {
      var name = card.getAttribute("data-name") || "";
      var region = card.getAttribute("data-region") || "";
      var seasons = (card.getAttribute("data-seasons") || "").split(" ");
      var matchesSearch = query === "" ||
        name.indexOf(query) !== -1 ||
        region.indexOf(query) !== -1;
      var matchesSeason = activeSeason === "all" ||
        seasons.indexOf(activeSeason) !== -1;
      var matchesRegion = activeRegion === "all" ||
        region === activeRegion;
      var months = (card.getAttribute("data-months") || "").split(" ");
      var matchesMonth = activeMonth === "all" ||
        months.indexOf(activeMonth) !== -1;
      var matchesFavorite = !favoritesOnly || favorites.indexOf(name) !== -1;
      var matches = matchesSearch && matchesSeason && matchesRegion &&
        matchesMonth && matchesFavorite;

      card.hidden = !matches;
      card.classList.remove("highlight");
      if (matches) {
        shown += 1;
      }
    });

    resultCount.textContent = shown === cards.length
      ? "Showing all " + shown + " places"
      : "Showing " + shown + " of " + cards.length + " places";
    noResults.hidden = shown !== 0;
    if (clearFiltersButton) {
      clearFiltersButton.hidden =
        query === "" && activeSeason === "all" && activeRegion === "all" &&
        activeMonth === "all" && !favoritesOnly && activeSort === "default";
    }
  }

  searchInput.addEventListener("input", filterCards);

  if (monthSelect) {
    monthSelect.addEventListener("change", function () {
      activeMonth = monthSelect.value || "all";
      filterCards();
    });
  }

  // Best this month: set the best time filter to the current month
  // in one click. It works with the other filters, and Clear filters
  // resets it back to Any month.
  if (bestThisMonthButton) {
    bestThisMonthButton.addEventListener("click", function () {
      activeMonth = String(new Date().getMonth() + 1);
      if (monthSelect) {
        monthSelect.value = activeMonth;
      }
      filterCards();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      activeSort = sortSelect.value || "default";
      filterCards();
    });
  }

  seasonButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeSeason = button.getAttribute("data-season") || "all";
      seasonButtons.forEach(function (other) {
        var isActive = other === button;
        other.classList.toggle("active", isActive);
        other.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      filterCards();
    });
  });

  regionButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeRegion = button.getAttribute("data-region") || "all";
      regionButtons.forEach(function (other) {
        var isActive = other === button;
        other.classList.toggle("active", isActive);
        other.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      filterCards();
    });
  });

  if (clearFiltersButton) {
    clearFiltersButton.addEventListener("click", function () {
      searchInput.value = "";
      activeSeason = "all";
      activeRegion = "all";
      activeSort = "default";
      activeMonth = "all";
      if (monthSelect) {
        monthSelect.value = "all";
      }
      if (sortSelect) {
        sortSelect.value = "default";
      }
      favoritesOnly = false;
      paintFavorites();
      seasonButtons.forEach(function (button) {
        var isActive = button.getAttribute("data-season") === "all";
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      regionButtons.forEach(function (button) {
        var isActive = button.getAttribute("data-region") === "all";
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      filterCards();
      searchInput.focus();
    });
  }

  // Surprise me: pick a random place from the cards currently shown,
  // so it respects the search and filters already applied.
  var surpriseButton = document.getElementById("surpriseButton");
  var surpriseStatus = document.getElementById("surpriseStatus");
  var surpriseTimer = null;

  if (surpriseButton) {
    surpriseButton.addEventListener("click", function () {
      var visible = [];
      cards.forEach(function (card) {
        card.classList.remove("highlight");
        if (!card.hidden) {
          visible.push(card);
        }
      });

      if (visible.length === 0) {
        if (surpriseStatus) {
          surpriseStatus.textContent = "No place to pick. Clear the filters first.";
        }
        return;
      }

      var pick = visible[Math.floor(Math.random() * visible.length)];
      pick.classList.add("highlight");
      pick.scrollIntoView({ behavior: "smooth", block: "center" });

      if (surpriseStatus) {
        var heading = pick.querySelector("h3");
        surpriseStatus.textContent = "Surprise pick: " +
          (heading ? heading.textContent.trim() : "one of the places shown") + ".";
      }

      if (surpriseTimer) {
        clearTimeout(surpriseTimer);
      }
      surpriseTimer = setTimeout(function () {
        pick.classList.remove("highlight");
      }, 3000);
    });
  }

  paintFavorites();
  filterCards();


  // Trip budget estimator. Rough per person per day cost in PKR,
  // set by destination type in the select options.
  var budgetDestination = document.getElementById("budgetDestination");
  var budgetDays = document.getElementById("budgetDays");
  var budgetPeople = document.getElementById("budgetPeople");
  var budgetTotal = document.getElementById("budgetTotal");
  var budgetDetail = document.getElementById("budgetDetail");

  function formatPKR(amount) {
    return "PKR " + amount.toLocaleString("en-PK");
  }

  function wholeNumber(input, min, max) {
    var value = Math.floor(Number(input.value));
    if (!isFinite(value) || value < min) {
      return min;
    }
    return Math.min(value, max);
  }

  function updateBudget() {
    if (!budgetDestination || !budgetDays || !budgetPeople || !budgetTotal || !budgetDetail) {
      return;
    }
    var option = budgetDestination.options[budgetDestination.selectedIndex];
    var perDay = Number(option.getAttribute("data-cost")) || 0;
    var type = option.getAttribute("data-type") || "destination";
    var days = wholeNumber(budgetDays, 1, 30);
    var people = wholeNumber(budgetPeople, 1, 20);
    var total = perDay * days * people;

    budgetTotal.textContent = formatPKR(total);
    budgetDetail.textContent = option.value + " is a " + type + ". About " +
      formatPKR(perDay) + " per person per day, for " + days +
      (days === 1 ? " day" : " days") + " and " + people +
      (people === 1 ? " person." : " people.");
  }

  if (budgetDestination && budgetDays && budgetPeople) {
    budgetDestination.addEventListener("change", updateBudget);
    budgetDays.addEventListener("input", updateBudget);
    budgetPeople.addEventListener("input", updateBudget);
    updateBudget();
  }

  // Back to top button. It appears after scrolling down a little.
  var backToTop = document.getElementById("backToTop");

  function toggleBackToTop() {
    var shouldShow = window.scrollY > 400;
    backToTop.hidden = false;
    backToTop.classList.toggle("show", shouldShow);
  }

  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  toggleBackToTop();

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });


  // Packing checklist, ticks saved in the browser.
  var packingChecks = Array.prototype.slice.call(
    document.querySelectorAll(".packing-check"));
  var packingProgress = document.getElementById("packingProgress");
  var packingReset = document.getElementById("packingReset");

  if (packingChecks.length && packingProgress && packingReset) {
    var packed = [];
    try {
      packed = JSON.parse(localStorage.getItem("visit-pakistan-packing") || "[]");
      if (!Array.isArray(packed)) { packed = []; }
    } catch (e) { packed = []; }

    function paintPacking() {
      var done = 0;
      packingChecks.forEach(function (check) {
        check.checked = packed.indexOf(check.value) !== -1;
        if (check.checked) { done += 1; }
      });
      packingProgress.textContent = done === packingChecks.length
        ? "All " + packingChecks.length + " things packed. You are ready to go."
        : done + " of " + packingChecks.length + " things packed.";
      packingReset.disabled = done === 0;
    }

    packingChecks.forEach(function (check) {
      check.addEventListener("change", function () {
        packed = packingChecks.filter(function (other) {
          return other.checked;
        }).map(function (other) { return other.value; });
        try {
          localStorage.setItem("visit-pakistan-packing", JSON.stringify(packed));
        } catch (e) {}
        paintPacking();
      });
    });

    packingReset.addEventListener("click", function () {
      packed = [];
      try { localStorage.removeItem("visit-pakistan-packing"); } catch (e) {}
      paintPacking();
    });

    paintPacking();
  }

  // Contact form checks.
  var form = document.getElementById("contactForm");
  var success = document.getElementById("formSuccess");

  var fields = [
    {
      input: document.getElementById("nameInput"),
      error: document.getElementById("nameError"),
      check: function (value) {
        return value.trim().length >= 2 ? "" : "Please write your name.";
      }
    },
    {
      input: document.getElementById("emailInput"),
      error: document.getElementById("emailError"),
      check: function (value) {
        var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(value.trim()) ? "" : "Please write a valid email address.";
      }
    },
    {
      input: document.getElementById("placeInput"),
      error: document.getElementById("placeError"),
      check: function (value) {
        return value !== "" ? "" : "Please choose a place.";
      }
    },
    {
      input: document.getElementById("messageInput"),
      error: document.getElementById("messageError"),
      check: function (value) {
        return value.trim().length >= 10
          ? ""
          : "Please write a short message, at least 10 characters.";
      }
    }
  ];

  function checkField(field) {
    var message = field.check(field.input.value);
    field.error.textContent = message;
    field.input.classList.toggle("invalid", message !== "");
    return message === "";
  }

  // Clear the error as soon as the person starts fixing the field.
  fields.forEach(function (field) {
    field.input.addEventListener("input", function () {
      if (field.error.textContent !== "") {
        checkField(field);
      }
    });
    field.input.addEventListener("change", function () {
      if (field.error.textContent !== "") {
        checkField(field);
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    success.hidden = true;

    var allValid = true;
    var firstInvalid = null;

    fields.forEach(function (field) {
      if (!checkField(field)) {
        allValid = false;
        if (!firstInvalid) {
          firstInvalid = field.input;
        }
      }
    });

    if (!allValid) {
      firstInvalid.focus();
      return;
    }

    var name = document.getElementById("nameInput").value.trim();
    var place = document.getElementById("placeInput").value;

    success.textContent = "Thank you, " + name + ". Your message about " +
      place + " has been noted. We will reply to your email soon.";
    success.hidden = false;
    form.reset();
  });
})();
