const menuButton = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const modal = document.querySelector("[data-partner-modal]");
const openModalButtons = document.querySelectorAll("[data-open-partner]");
const closeModalButton = document.querySelector("[data-close-partner]");
const programTabs = document.querySelector("[data-program-tabs]");
const programList = document.querySelector("[data-program-list]");
const countdowns = document.querySelectorAll("[data-countdown]");
const featureAccordions = document.querySelectorAll("[data-accordion]");
const stickyCountdown = document.querySelector(".hero__bottom");
const mobileStickyQuery = window.matchMedia("(max-width: 760px)");
const mobileStickyTrigger = 2300;

const toggleMenu = () => {
  if (!menuButton || !menu) return;
  const isOpen = menu.classList.toggle("site-header__drawer--open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
};

const closeMenu = () => {
  if (!menuButton || !menu) return;
  menu.classList.remove("site-header__drawer--open");
  menuButton.setAttribute("aria-expanded", "false");
};

menuButton?.addEventListener("click", toggleMenu);
menu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

const updateStickyCountdown = () => {
  if (!stickyCountdown) return;
  const isMobile = mobileStickyQuery.matches;
  const isVisible = !isMobile || window.scrollY >= mobileStickyTrigger;
  stickyCountdown.classList.toggle("hero__bottom--visible", isVisible);
};

updateStickyCountdown();
window.addEventListener("scroll", updateStickyCountdown, { passive: true });
window.addEventListener("resize", updateStickyCountdown);
mobileStickyQuery.addEventListener?.("change", updateStickyCountdown);

const openPartnerModal = () => {
  if (!modal) return;
  if (typeof modal.showModal === "function") {
    modal.showModal();
    document.body.classList.add("modal-open");
  }
};

const closePartnerModal = () => {
  if (!modal) return;
  modal.close();
  document.body.classList.remove("modal-open");
};

openModalButtons.forEach((button) => button.addEventListener("click", openPartnerModal));
closeModalButton?.addEventListener("click", closePartnerModal);
modal?.addEventListener("close", () => document.body.classList.remove("modal-open"));
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closePartnerModal();
});

const getInitials = (name) => name
  .trim()
  .split(/\s+/)
  .slice(0, 2)
  .map((part) => part.charAt(0))
  .join("");

const createProgramCard = (item) => {
  const card = document.createElement("article");
  card.className = "program-card";

  const speaker = document.createElement("div");
  speaker.className = "program-card__speaker";

  if (item.speakerImage) {
    const avatar = document.createElement("img");
    avatar.className = "program-card__avatar";
    avatar.src = item.speakerImage;
    avatar.alt = item.speakerName || "";
    speaker.append(avatar);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "program-card__avatar-placeholder";
    placeholder.setAttribute("aria-hidden", "true");
    placeholder.textContent = getInitials(item.speakerName || "C") || "C";
    speaker.append(placeholder);
  }

  const speakerMeta = document.createElement("div");

  if (item.speakerName) {
    const name = document.createElement("div");
    name.className = "program-card__speaker-name";
    name.textContent = item.speakerName;
    speakerMeta.append(name);
  }

  if (item.speakerDescription) {
    const description = document.createElement("div");
    description.className = "program-card__speaker-description";
    description.textContent = item.speakerDescription;
    speakerMeta.append(description);
  }

  speaker.append(speakerMeta);
  card.append(speaker);

  if (item.title) {
    const title = document.createElement("div");
    title.className = "program-card__title";
    title.textContent = item.title;
    card.append(title);
  }

  return card;
};

const renderProgramState = (message) => {
  if (!programList) return;
  programList.replaceChildren();
  const state = document.createElement("div");
  state.className = "program__state";
  state.textContent = message;
  programList.append(state);
};

const renderProgram = (schedule, activeHallId = schedule.halls?.[0]?.id) => {
  if (!programTabs || !programList || !Array.isArray(schedule.halls)) return;
  const activeHall = schedule.halls.find((hall) => hall.id === activeHallId) || schedule.halls[0];

  programTabs.replaceChildren();
  schedule.halls.forEach((hall) => {
    const isActive = hall.id === activeHall.id;
    const tab = document.createElement("button");
    tab.className = "program__tab";
    tab.type = "button";
    tab.id = `program-tab-${hall.id}`;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", "program-panel");
    tab.setAttribute("aria-selected", String(isActive));
    tab.textContent = hall.name;
    tab.addEventListener("click", () => renderProgram(schedule, hall.id));
    programTabs.append(tab);
  });

  programList.replaceChildren();
  programList.setAttribute("aria-labelledby", `program-tab-${activeHall.id}`);

  if (!activeHall.items?.length) {
    renderProgramState("Расписание скоро появится");
    return;
  }

  activeHall.items.forEach((item) => {
    if (item.type === "break") return;
    programList.append(createProgramCard(item));
  });
};

if (programTabs && programList) {
  renderProgramState("Загружаем расписание...");
  fetch("./assets/program-schedule.json")
    .then((response) => {
      if (!response.ok) throw new Error("schedule_request_failed");
      return response.json();
    })
    .then((schedule) => renderProgram(schedule))
    .catch(() => renderProgramState("Расписание скоро появится"));
}

featureAccordions.forEach((accordion) => {
  const trigger = accordion.querySelector(".feature-card__trigger");
  const panel = accordion.querySelector(".feature-card__panel");

  trigger?.addEventListener("click", () => {
    const isOpen = trigger.getAttribute("aria-expanded") === "true";
    const nextOpen = !isOpen;
    accordion.classList.toggle("is-open", nextOpen);
    trigger.setAttribute("aria-expanded", String(nextOpen));
    panel?.setAttribute("aria-hidden", String(isOpen));
  });
});

const pad = (value) => String(value).padStart(2, "0");

const updateCountdown = () => {
  countdowns.forEach((countdown) => {
    const target = new Date(countdown.dataset.countdown).getTime();
    const now = Date.now();
    const diff = Math.max(0, target - now);
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    countdown.querySelector("[data-days]").textContent = pad(days);
    countdown.querySelector("[data-hours]").textContent = pad(hours);
    countdown.querySelector("[data-minutes]").textContent = pad(minutes);
    countdown.querySelector("[data-seconds]").textContent = pad(seconds);
  });
};

updateCountdown();
setInterval(updateCountdown, 1000);
