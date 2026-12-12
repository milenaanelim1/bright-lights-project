"use strict";

// ==========================================
// 1. Мобильное меню (Шаг 4 из ПР4)
// ==========================================
function initMenu() {
  const button = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  if (!button || !menu) return;

  const closeMenu = () => {
    menu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    button.setAttribute("aria-expanded", "false");
  };

  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  });
}

// ==========================================
// 2. Табы (Шаг 5 из ПР4)
// ==========================================
function initTabs() {
  document.querySelectorAll("[data-tabs]").forEach((tabsBlock) => {
    const tabs = tabsBlock.querySelectorAll("[data-tab]");
    const panels = tabsBlock.querySelectorAll("[data-panel]");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;

        tabs.forEach((item) => {
          const isActive = item === tab;
          item.classList.toggle("is-active", isActive);
          item.setAttribute("aria-selected", String(isActive));
        });

        panels.forEach((panel) => {
          panel.hidden = panel.dataset.panel !== target;
        });
      });
    });
  });
}

// ==========================================
// 3. Аккордеон (Шаг 6 из ПР4)
// ==========================================
function initAccordion() {
  document.querySelectorAll("[data-accordion]").forEach((accordion) => {
    const buttons = accordion.querySelectorAll("[data-accordion-button]");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const item = button.closest(".accordion-item");
        const content = item.querySelector("[data-accordion-content]");
        const isOpen = button.getAttribute("aria-expanded") === "true";

        // Закрываем все остальные
        buttons.forEach((otherButton) => {
          const otherItem = otherButton.closest(".accordion-item");
          otherButton.setAttribute("aria-expanded", "false");
          otherItem.querySelector("[data-accordion-content]").hidden = true;
        });

        // Открываем текущий, если он был закрыт
        if (!isOpen) {
          button.setAttribute("aria-expanded", "true");
          content.hidden = false;
        }
      });
    });
  });
}

// ==========================================
// 4. Слайдер (Горизонтальный скролл для сохранения дизайна)
// ==========================================
function initSlider() {
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const prevButton = slider.parentElement.querySelector("[data-slider-prev]");
    const nextButton = slider.parentElement.querySelector("[data-slider-next]");
    if (!prevButton || !nextButton) return;

    const getScrollAmount = () => {
      const slide = slider.querySelector("[data-slide]");
      // Ширина карточки + отступ gap (20px)
      return slide ? slide.offsetWidth + 20 : 300;
    };

    nextButton.addEventListener("click", () => {
      slider.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });

    prevButton.addEventListener("click", () => {
      slider.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });
  });
}

// ==========================================
// 5. Модальное окно (Шаг 8 из ПР4)
// ==========================================
function initModal() {
  const modal = document.querySelector("[data-modal]");
  const openButtons = document.querySelectorAll("[data-modal-open]");
  const closeButtons = modal ? modal.querySelectorAll("[data-modal-close]") : [];
  if (!modal) return;

  let lastFocusedElement = null;

  openButtons.forEach((button) => {
    button.addEventListener("click", () => {
      lastFocusedElement = button;
      modal.hidden = false;
    });
  });

  const closeModal = () => {
    modal.hidden = true;
    if (lastFocusedElement) lastFocusedElement.focus();
  };

  closeButtons.forEach((btn) => btn.addEventListener("click", closeModal));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

// ==========================================
// 6. Валидация Формы (Шаг 9 из ПР4)
// ==========================================
function initForm() {
  const form = document.querySelector("[data-form]");
  const message = document.querySelector("[data-form-message]");
  if (!form || !message) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const hasAgreement = form.elements.agreement.checked;
    const isEmailValid = email.includes("@") && email.includes(".");

    message.classList.remove("is-error", "is-success");

    if (!name || !email || !hasAgreement) {
      message.textContent = "Заполните поля и подтвердите согласие.";
      message.classList.add("is-error");
      return;
    }

    if (!isEmailValid) {
      message.textContent = "Проверьте формат email.";
      message.classList.add("is-error");
      return;
    }

    message.textContent = `${name}, форма заполнена успешно.`;
    message.classList.add("is-success");
    form.reset();
  });
}

// ==========================================
// 7. Куки-баннер (Шаг 1 из ПР4)
// ==========================================
function initCookie() {
  const banner = document.querySelector("[data-cookie-banner]");
  const acceptBtn = document.querySelector("[data-cookie-accept]");
  
  if (banner && acceptBtn) {
    acceptBtn.addEventListener("click", () => {
      banner.hidden = true;
    });
  }
}

function initDropdown() {
  const toggles = document.querySelectorAll("[data-dropdown-toggle]");
  
  toggles.forEach(toggle => {
    const menu = toggle.nextElementSibling;
    if (!menu) return;

    toggle.addEventListener("click", (e) => {
      e.preventDefault();
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      
      toggle.setAttribute("aria-expanded", String(!isOpen));
      menu.hidden = isOpen;
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-dropdown-toggle]") && !e.target.closest("[data-dropdown-menu]")) {
      toggles.forEach(toggle => {
        toggle.setAttribute("aria-expanded", "false");
        if (toggle.nextElementSibling) {
          toggle.nextElementSibling.hidden = true;
        }
      });
    }
  });
}


// ==========================================
// ЗАПУСК ВСЕХ КОМПОНЕНТОВ (Шаг 10)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  initTabs();
  initAccordion();
  initSlider();
  initModal();
  initForm();
  initCookie();
  initDropdown();
});