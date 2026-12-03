const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const siteHeader = document.querySelector(".site-header");
const whatsappFloat = document.querySelector(".whatsapp-float");
let inquiryIsVisible = false;

const updateHeaderElevation = () => {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
  whatsappFloat.classList.toggle("is-hidden", window.scrollY < 300 || inquiryIsVisible);
};

updateHeaderElevation();
window.addEventListener("scroll", updateHeaderElevation, { passive: true });

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const introSplash = document.querySelector("#intro-splash");
const splashSkip = document.querySelector(".splash-skip");

const inertTargets = [
  document.querySelector(".skip-link"),
  siteHeader,
  document.querySelector("main"),
  document.querySelector(".site-footer"),
  whatsappFloat,
];
let splashIsClosing = false;

introSplash.hidden = false;
document.body.classList.add("splash-open");
inertTargets.forEach((element) => {
  element.inert = true;
});
splashSkip.focus();

const closeSplash = () => {
  if (splashIsClosing) {
    return;
  }

  splashIsClosing = true;
  const shouldRestoreFocus = introSplash.contains(document.activeElement);
  introSplash.classList.add("is-leaving");
  window.setTimeout(() => {
    introSplash.hidden = true;
    document.body.classList.remove("splash-open");
    inertTargets.forEach((element) => {
      element.inert = false;
    });

    if (shouldRestoreFocus) {
      document.querySelector(".brand").focus({ preventScroll: true });
    }
  }, reduceMotion ? 0 : 650);
};

splashSkip.addEventListener("click", closeSplash);
introSplash.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    splashSkip.focus();
  } else if (event.key === "Tab") {
    event.preventDefault();
    splashSkip.focus();
  }
});

if (!reduceMotion && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll(
    ".trust-item, .intro-grid, .intro-stats, .section-heading, .program-card, .care-visual, .care-content, .quote-inner, .contact-copy, .inquiry-card",
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });

  revealTargets.forEach((element) => {
    element.classList.add("reveal-on-scroll");
    revealObserver.observe(element);
  });

  const inquiryObserver = new IntersectionObserver(([entry]) => {
    inquiryIsVisible = entry.isIntersecting;
    updateHeaderElevation();
  }, { threshold: 0.12 });
  inquiryObserver.observe(document.querySelector(".inquiry-card"));
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Buka menu" : "Tutup menu");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
    primaryNav.classList.remove("is-open");
  }
});

document.querySelectorAll("[data-program]").forEach((link) => {
  link.addEventListener("click", () => {
    const programChoice = document.querySelector("#program-choice");
    const matchingOption = Array.from(programChoice.options).find(
      (option) => option.value === link.dataset.program || option.textContent === link.dataset.program,
    );

    if (matchingOption) {
      programChoice.value = matchingOption.value || matchingOption.textContent;
    }
  });
});

const programFilters = document.querySelector(".program-filters");
const programCards = Array.from(document.querySelectorAll(".program-card[data-category]"));
const programResult = document.querySelector(".program-result");

programFilters.addEventListener("click", (event) => {
  const selectedFilter = event.target.closest("[data-program-filter]");
  if (!selectedFilter) {
    return;
  }

  const category = selectedFilter.dataset.programFilter;
  let visiblePrograms = 0;
  programFilters.querySelectorAll("[data-program-filter]").forEach((filterButton) => {
    const isActive = filterButton === selectedFilter;
    filterButton.classList.toggle("is-active", isActive);
    filterButton.setAttribute("aria-pressed", String(isActive));
  });

  programCards.forEach((card) => {
    const isVisible = category === "all" || card.dataset.category === category;
    card.hidden = !isVisible;
    visiblePrograms += Number(isVisible);
  });

  const categoryName = category === "hajj" ? "haji khusus" : "umrah";
  programResult.textContent = category === "all"
    ? `Menampilkan ${visiblePrograms} program`
    : `Menampilkan ${visiblePrograms} program ${categoryName}`;
});

const checklistItems = Array.from(document.querySelectorAll("[data-checklist-item]"));
const checklistProgress = document.querySelector(".checklist-progress");
const checklistCount = document.querySelector(".checklist-count");

const updateChecklistProgress = () => {
  const checkedItems = checklistItems.filter((item) => item.checked).length;
  checklistProgress.setAttribute("aria-valuemax", String(checklistItems.length));
  checklistProgress.setAttribute("aria-valuenow", String(checkedItems));
  checklistProgress.firstElementChild.style.width = `${(checkedItems / checklistItems.length) * 100}%`;
  checklistCount.textContent = `${checkedItems} dari ${checklistItems.length}${checkedItems === checklistItems.length ? " selesai" : ""}`;
};

checklistItems.forEach((item) => {
  item.addEventListener("change", updateChecklistProgress);
});
updateChecklistProgress();

document.querySelector("#inquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const name = formData.get("name").trim();
  const program = formData.get("program");
  const message = formData.get("message").trim();
  const text = [
    "Assalamu’alaikum Cahaya Multazam, saya ingin bertanya mengenai program perjalanan.",
    "",
    `Nama: ${name}`,
    `Program yang diminati: ${program}`,
    message ? `Pertanyaan: ${message}` : "",
  ].filter(Boolean).join("\n");
  const whatsappUrl = `https://wa.me/6285280749680?text=${encodeURIComponent(text)}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
