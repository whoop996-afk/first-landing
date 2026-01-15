document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  const leadForm = document.getElementById("lead-form");
  const ctaForm = document.getElementById("cta-form");
  const header = document.querySelector(".header");
  const navToggle = document.querySelector(".header__toggle");

  function handleFormSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const submitButton = form.querySelector("button[type='submit']");

    if (submitButton) {
      const originalText = submitButton.textContent;
      submitButton.disabled = true;
      submitButton.textContent = "Отправлено!";

      setTimeout(() => {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
      }, 2000);
    }

    form.reset();
  }

  if (leadForm) {
    leadForm.addEventListener("submit", handleFormSubmit);
  }

  if (ctaForm) {
    ctaForm.addEventListener("submit", handleFormSubmit);
  }

  if (header && navToggle) {
    navToggle.addEventListener("click", () => {
      header.classList.toggle("header--open");
    });
  }
});

