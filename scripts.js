const menuButton = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const modal = document.querySelector("[data-partner-modal]");
const openModalButtons = document.querySelectorAll("[data-open-partner]");
const closeModalButton = document.querySelector("[data-close-partner]");
const partnerForm = document.querySelector("[data-partner-form]");
const phoneInput = document.querySelector("[data-phone-mask]");
const programTabs = document.querySelector("[data-program-tabs]");
const programList = document.querySelector("[data-program-list]");
const countdowns = document.querySelectorAll("[data-countdown]");
const featureAccordions = document.querySelectorAll("[data-accordion]");
const eventVideoLinks = document.querySelectorAll("[data-event-video]");
const stickyCountdown = document.querySelector(".hero__bottom");
const mobileStickyQuery = window.matchMedia("(max-width: 760px)");
const mobileStickyTrigger = 2300;
const modalVisibleClass = "partner-modal--visible";
const modalTransitionMs = 220;
let modalCloseTimer;

const toggleMenu = () => {
  if (!menuButton || !menu) return;
  const isOpen = menu.classList.toggle("site-header__drawer--open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
};

const closeMenu = () => {
  if (!menuButton || !menu) return;
  menu.classList.remove("site-header__drawer--open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Открыть меню");
};

menuButton?.addEventListener("click", toggleMenu);
menu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
eventVideoLinks.forEach((link) => link.addEventListener("click", closeMenu));

if (window.Fancybox) {
  Fancybox.bind('[data-fancybox="event-video"]', {
    Carousel: {
      Html: {
        preload: false,
      },
    },
    Toolbar: {
      display: {
        left: [],
        middle: [],
        right: ["close"],
      },
    },
  });
}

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
    window.clearTimeout(modalCloseTimer);
    closeMenu();
    modal.showModal();
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => modal.classList.add(modalVisibleClass));
    partnerForm?.querySelector(".field__input")?.focus({ preventScroll: true });
  }
};

const closePartnerModal = () => {
  if (!modal?.open) return;
  window.clearTimeout(modalCloseTimer);
  modal.classList.remove(modalVisibleClass);
  modalCloseTimer = window.setTimeout(() => {
    if (modal.open) modal.close();
    document.body.classList.remove("modal-open");
  }, modalTransitionMs);
};

openModalButtons.forEach((button) => button.addEventListener("click", openPartnerModal));
closeModalButton?.addEventListener("click", closePartnerModal);
modal?.addEventListener("close", () => {
  window.clearTimeout(modalCloseTimer);
  modal.classList.remove(modalVisibleClass);
  document.body.classList.remove("modal-open");
});
modal?.addEventListener("cancel", (event) => {
  event.preventDefault();
  closePartnerModal();
});
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closePartnerModal();
});

const InputmaskConstructor = window.Inputmask || window.default;

if (phoneInput && typeof InputmaskConstructor === "function") {
  InputmaskConstructor({
    mask: "+7 (999) 999-9999",
    clearIncomplete: false,
    showMaskOnHover: false,
    onBeforeMask: (value) => {
      const digits = value.replace(/\D/g, "");
      if (digits.startsWith("8") || digits.startsWith("7")) return digits.slice(1);
      return digits;
    },
    onBeforePaste: (value) => {
      const digits = value.replace(/\D/g, "");
      if (digits.startsWith("8") || digits.startsWith("7")) return digits.slice(1);
      return digits;
    },
  }).mask(phoneInput);
  phoneInput.dataset.maskReady = "true";
}

const setFieldError = (input, message = "") => {
  const field = input.closest(".field");
  const error = field?.querySelector(".field__error");
  field?.classList.toggle("field--invalid", Boolean(message));
  input.setAttribute("aria-invalid", String(Boolean(message)));
  if (error) error.textContent = message;
};

const validatePartnerInput = (input) => {
  const value = input.value.trim();

  if (input.required && !value) {
    setFieldError(input, "Обязательное поле");
    return false;
  }

  if (input.matches("[data-phone-mask]")) {
    const phoneDigits = input.inputmask?.unmaskedvalue() || value.replace(/\D/g, "");
    if (input.required && !phoneDigits) {
      setFieldError(input, "Обязательное поле");
      return false;
    }

    if (input.inputmask ? !input.inputmask.isComplete() : phoneDigits.length !== 11) {
      setFieldError(input, "Введите телефон полностью");
      return false;
    }
  }

  setFieldError(input);
  return true;
};

const validatePartnerForm = () => {
  if (!partnerForm) return true;
  const inputs = [...partnerForm.querySelectorAll(".field__input")];
  let firstInvalid = null;
  inputs.forEach((input) => {
    const isValid = validatePartnerInput(input);
    if (!isValid && !firstInvalid) firstInvalid = input;
  });
  firstInvalid?.focus({ preventScroll: true });
  return !firstInvalid;
};

phoneInput?.addEventListener("input", () => {
  if (phoneInput.closest(".field")?.classList.contains("field--invalid")) {
    validatePartnerInput(phoneInput);
  }
});

phoneInput?.addEventListener("blur", () => {
  validatePartnerInput(phoneInput);
});

partnerForm?.querySelectorAll(".field__input").forEach((input) => {
  input.addEventListener("input", () => {
    if (!input.matches("[data-phone-mask]") && input.closest(".field")?.classList.contains("field--invalid")) {
      validatePartnerInput(input);
    }
  });
});

partnerForm?.addEventListener("submit", (event) => {
  if (!validatePartnerForm()) {
    event.preventDefault();
    event.stopPropagation();
  }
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
