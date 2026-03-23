(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  var navLinks = document.querySelectorAll(".nav__list a");

  function setNavOpen(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!expanded);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNavOpen(false);
    });
  }

  // Work page filters (Education / Healthcare / Community / Environment)
  var filtersEl = document.querySelector(".work-projects__filters");
  if (filtersEl) {
    var filterButtons = filtersEl.querySelectorAll("button[data-filter]");
    var projectCards = document.querySelectorAll(".project-card[data-category]");

    function applyFilter(filterValue) {
      filterButtons.forEach(function (btn) {
        var active = btn.getAttribute("data-filter") === filterValue;
        btn.classList.toggle("is-active", active);
      });

      projectCards.forEach(function (card) {
        var category = card.getAttribute("data-category");
        var shouldShow = filterValue === "all" || category === filterValue;
        card.hidden = !shouldShow;
      });
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filterValue = btn.getAttribute("data-filter") || "all";
        applyFilter(filterValue);
      });
    });

    // Ensure correct initial state.
    applyFilter("all");
  }

  // Work page "Learn More" modal
  var modal = document.getElementById("projectModal");
  if (modal) {
    var closeBtn = modal.querySelector(".project-modal__close");
    var backdrop = modal.querySelector(".project-modal__backdrop");
    var imgEl = modal.querySelector(".project-modal__img");
    var mediaEl = modal.querySelector(".project-modal__media");
    var statusEl = modal.querySelector("[data-modal-status]");
    var categoryEl = modal.querySelector("[data-modal-category]");
    var titleEl = modal.querySelector("[data-modal-title]");
    var locationEl = modal.querySelector("[data-modal-location]");
    var beneficiariesEl = modal.querySelector("[data-modal-beneficiaries]");
    var startedEl = modal.querySelector("[data-modal-started]");
    var descEl = modal.querySelector("[data-modal-description]");
    var impactEl = modal.querySelector("[data-modal-impact]");
    var activitiesEl = modal.querySelector("[data-modal-activities]");

    function openModalFromCard(card) {
      if (!card) return;

      var title = "";
      var desc = "";
      var status = "";
      var category = "";
      var metaSpans = card.querySelectorAll(".project-card__meta span");

      var titleNode = card.querySelector("h3");
      if (titleNode) title = titleNode.textContent.trim();

      var descNode = card.querySelector(".project-card__body > p");
      if (descNode) desc = descNode.textContent.trim();

      var statusNode = card.querySelector(".project-card__tag");
      if (statusNode) status = statusNode.textContent.trim();

      var catNode = card.querySelector(".project-card__sub");
      if (catNode) category = catNode.textContent.trim();

      var location = metaSpans[0] ? metaSpans[0].textContent.trim() : "";
      var beneficiaries = metaSpans[1] ? metaSpans[1].textContent.trim() : "";
      var started = metaSpans[2] ? metaSpans[2].textContent.trim() : "";

      // Image: if card uses an <img class="project-card__image">, show it.
      // Otherwise keep placeholder (for cards that only have icon box).
      var imgCard = card.querySelector(".project-card__image");
      if (
        imgCard &&
        imgCard.tagName &&
        imgCard.tagName.toLowerCase() === "img" &&
        imgCard.getAttribute("src")
      ) {
        imgEl.src = imgCard.getAttribute("src");
        imgEl.alt = imgCard.getAttribute("alt") || title;
        mediaEl.classList.remove("is-empty");
      } else {
        imgEl.removeAttribute("src");
        imgEl.alt = "";
        mediaEl.classList.add("is-empty");
      }

      titleEl.textContent = title;
      descEl.textContent = desc;
      statusEl.textContent = status ? status.toLowerCase() : "";
      categoryEl.textContent = category;
      locationEl.textContent = location;
      beneficiariesEl.textContent = beneficiaries;
      startedEl.textContent = started;

      // Impact & activities: provide concise defaults derived from description.
      // (You can replace these with real data later if you add more fields.)
      impactEl.textContent =
        "Impact achieved through this initiative includes measurable improvements in the community.";
      while (activitiesEl.firstChild) activitiesEl.removeChild(activitiesEl.firstChild);

      var defaultActivities = [
        "Assess community needs and tailor program delivery.",
        "Implement core activities and provide ongoing support.",
        "Track progress and ensure sustainability."
      ];

      defaultActivities.forEach(function (a) {
        var li = document.createElement("li");
        li.textContent = a;
        activitiesEl.appendChild(li);
      });

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    closeBtn &&
      closeBtn.addEventListener("click", function () {
        closeModal();
      });
    backdrop &&
      backdrop.addEventListener("click", function () {
        closeModal();
      });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });

    var moreLinks = document.querySelectorAll(".project-card__link");
    moreLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        var card = link.closest(".project-card");
        openModalFromCard(card);
      });
    });
  }
})();
