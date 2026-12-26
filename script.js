// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Agenda filter tabs
const tabButtons = document.querySelectorAll(".tab-btn");
const agendaItems = document.querySelectorAll(".agenda-item");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    tabButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    agendaItems.forEach((item) => {
      const shouldShow = filter === "all" || item.dataset.period === filter;
      item.hidden = !shouldShow;
    });
  });
});

// FAQ accordion
const accordionTriggers = document.querySelectorAll(".accordion-trigger");

accordionTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const isExpanded = trigger.getAttribute("aria-expanded") === "true";
    const panel = trigger.nextElementSibling;

    trigger.setAttribute("aria-expanded", String(!isExpanded));
    if (panel) {
      panel.hidden = isExpanded;
    }
  });
});

// Registration form validation & confirmation
const form = document.querySelector("#registration-form");
const confirmationBox = document.querySelector("#confirmation-box");
const confirmationSummary = document.querySelector("#confirmation-summary");
const resetFormBtn = document.querySelector("#reset-form-btn");

const nameInput = document.querySelector("#full-name");
const emailInput = document.querySelector("#email");
const levelSelect = document.querySelector("#level");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const levelError = document.querySelector("#level-error");

function setError(input, errorEl, message) {
  input.classList.toggle("is-invalid", Boolean(message));
  errorEl.textContent = message;
}

function validateForm() {
  let valid = true;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const level = levelSelect.value;

  if (name.length < 2) {
    setError(nameInput, nameError, "Please enter your full name.");
    valid = false;
  } else {
    setError(nameInput, nameError, "");
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setError(emailInput, emailError, "Please enter a valid email address.");
    valid = false;
  } else {
    setError(emailInput, emailError, "");
  }

  if (!level) {
    setError(levelSelect, levelError, "Please select your experience level.");
    valid = false;
  } else {
    setError(levelSelect, levelError, "");
  }

  return valid;
}

if (form && confirmationBox && confirmationSummary && resetFormBtn) {
  [nameInput, emailInput, levelSelect].forEach((field) => {
    field.addEventListener("input", () => {
      if (field.classList.contains("is-invalid")) {
        validateForm();
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const level = levelSelect.value;

    confirmationSummary.textContent =
      `Thanks, ${name}! We recorded a demo seat request for ${email} (${level}). ` +
      `See you on Saturday, Jan 24, 2027 at Innovation Hall, Room 204.`;

    form.hidden = true;
    confirmationBox.hidden = false;
  });

  resetFormBtn.addEventListener("click", () => {
    form.reset();
    setError(nameInput, nameError, "");
    setError(emailInput, emailError, "");
    setError(levelSelect, levelError, "");
    confirmationBox.hidden = true;
    form.hidden = false;
    nameInput.focus();
  });
}
