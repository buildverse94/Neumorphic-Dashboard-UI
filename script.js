(function () {
  const state = {
    period: "today",
    nav: "home",
    notifications: true,
    secondary: false,
    searchQuery: "",
  };

  const recommendationsMap = {
    home: {
      today:
        "Latest updates in your feed, tailored recommendations, and curated insights based on your activity today.",
      week: "Your weekly digest is ready: top highlights, trending collections, and personalized picks from the past 7 days.",
    },
    library: {
      today:
        "Saved articles, pinned UI kits, and bookmarked media you opened today are organized and ready to resume.",
      week: "You saved 14 new resources this week. Explore your most-referenced folders and recently updated collections.",
    },
    profile: {
      today:
        "Your workspace profile is synced today. Review recent activity preferences and customize your glass dashboard theme.",
      week: "Weekly account summary: engagement is up 18%, with all connected devices and preferences securely backed up.",
    },
  };

  // DOM References
  const htmlEl = document.documentElement;
  const themeBtns = document.querySelectorAll(".theme-btn");
  const btnContinue = document.getElementById("btnContinue");
  const btnCancel = document.getElementById("btnCancel");
  const searchInput = document.getElementById("searchInput");
  const segmentedControl = document.getElementById("segmentedControl");
  const tabToday = document.getElementById("tabToday");
  const tabWeek = document.getElementById("tabWeek");
  const toggleNotifications = document.getElementById("toggleNotifications");
  const toggleSecondary = document.getElementById("toggleSecondary");
  const navTabs = document.querySelectorAll(".nav-tab");
  const divAfterHome = document.getElementById("divAfterHome");
  const divAfterLibrary = document.getElementById("divAfterLibrary");
  const cardBadge = document.getElementById("cardBadge");
  const cardBody = document.getElementById("cardBody");

  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function updateRecommendationsCard(customMessage) {
    cardBody.classList.add("updating");
    setTimeout(() => {
      const navLabel = capitalize(state.nav);
      const periodLabel = capitalize(state.period);
      cardBadge.textContent = `${navLabel} · ${periodLabel}`;

      if (customMessage) {
        cardBody.textContent = customMessage;
      } else if (state.searchQuery.trim().length > 0) {
        const q = state.searchQuery.trim();
        cardBody.textContent = `Showing filtered results for "${q}" in ${navLabel} (${periodLabel}).`;
      } else {
        const baseText = recommendationsMap[state.nav][state.period];
        const notifNote = state.notifications
          ? ""
          : " Notifications are muted.";
        cardBody.textContent = baseText + notifNote;
      }

      cardBody.classList.remove("updating");
    }, 110);
  }

  // Theme Switcher
  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTheme = btn.getAttribute("data-theme-target");
      htmlEl.setAttribute("data-theme", targetTheme);
      themeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Continue & Cancel Buttons
  btnContinue.addEventListener("click", () => {
    updateRecommendationsCard(
      `Confirmed selection for ${capitalize(state.nav)} (${capitalize(
        state.period
      )}). Your preferences are up to date.`
    );
  });

  btnCancel.addEventListener("click", () => {
    searchInput.value = "";
    state.searchQuery = "";
    updateRecommendationsCard();
  });

  // Search Input
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    updateRecommendationsCard();
  });

  // Today / Week Segmented Control
  function setPeriod(period) {
    if (state.period === period) return;
    state.period = period;
    segmentedControl.setAttribute("data-active", period);
    tabToday.setAttribute(
      "aria-selected",
      period === "today" ? "true" : "false"
    );
    tabWeek.setAttribute("aria-selected", period === "week" ? "true" : "false");
    updateRecommendationsCard();
  }

  tabToday.addEventListener("click", () => setPeriod("today"));
  tabWeek.addEventListener("click", () => setPeriod("week"));

  // Toggle Switches
  toggleNotifications.addEventListener("click", () => {
    state.notifications = !state.notifications;
    toggleNotifications.setAttribute(
      "aria-checked",
      String(state.notifications)
    );
    updateRecommendationsCard();
  });

  toggleSecondary.addEventListener("click", () => {
    state.secondary = !state.secondary;
    toggleSecondary.setAttribute("aria-checked", String(state.secondary));
  });

  // Navigation Tabs
  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-nav");
      if (state.nav === target) return;

      state.nav = target;
      navTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      divAfterHome.classList.toggle(
        "active-blue",
        target === "home" || target === "library"
      );
      divAfterLibrary.classList.toggle("active-blue", target === "profile");

      updateRecommendationsCard();
    });
  });
})();
