document.addEventListener("DOMContentLoaded", () => {
  initSlider();
  initContactFormValidation();
});

const initSlider = () => {
  const slider = document.querySelector(".slider");
  if (!slider) return;

  const slides = slider.querySelector(".slides");
  const images = slider.querySelectorAll(".slides img");
  const prev = slider.querySelector(".prev");
  const next = slider.querySelector(".next");

  if (!slides || images.length === 0 || !prev || !next) return;

  let index = 0;
  let slideWidth = slider.clientWidth;

  const updateSlidePosition = () => {
    slideWidth = slider.clientWidth;
    slides.style.transform = `translateX(${-index * slideWidth}px)`;
  };

  const showSlide = (i) => {
    if (i < 0) index = images.length - 1;
    else if (i >= images.length) index = 0;
    else index = i;

    updateSlidePosition();
  };

  prev.addEventListener("click", () => showSlide(index - 1));
  next.addEventListener("click", () => showSlide(index + 1));

  window.addEventListener("resize", updateSlidePosition);

  updateSlidePosition();
};

const initContactFormValidation = () => {
  const form = document.getElementById("contactform");
  if (!form) return;

  const fields = {
    name: form.querySelector("#name"),
    email: form.querySelector("#email"),
    age: form.querySelector("#age"),
    website: form.querySelector("#company"),
    message: form.querySelector("#message"),
  };

  const clearError = (element) => {
    if (!element) return;
    element.classList.remove("field-error");
    const parent = element.closest("li");
    if (!parent) return;
    const errorEl = parent.querySelector(".error-message");
    if (errorEl) {
      errorEl.remove();
    }
  };

  const showError = (element, message) => {
    if (!element) return;
    element.classList.add("field-error");
    const parent = element.closest("li");
    if (!parent) return;
    let errorEl = parent.querySelector(".error-message");
    if (!errorEl) {
      errorEl = document.createElement("div");
      errorEl.className = "error-message";
      parent.appendChild(errorEl);
    }
    errorEl.textContent = message;
  };

  const inputElements = form.querySelectorAll(".user-data");
  inputElements.forEach((element) => {
    element.addEventListener("focus", () => clearError(element));
  });

  form.addEventListener("submit", (event) => {
    let isValid = true;

    Object.values(fields).forEach((field) => clearError(field));

    const nameValue = fields.name.value.trim();
    const namePattern = /^[A-Za-zА-Яа-яЁёІіЇїЄєҐґ\- ]{2,30}$/u;
    if (!namePattern.test(nameValue)) {
      showError(
        fields.name,
        "Введіть від 2 до 30 символів: літери, пробіл або дефіс."
      );
      isValid = false;
    }

    const emailValue = fields.email.value.trim();
    const emailPattern = /^[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}$/;
    if (!emailPattern.test(emailValue)) {
      showError(fields.email, "Введіть коректну електронну адресу.");
      isValid = false;
    }

    const ageValue = Number(fields.age.value.trim());
    if (!Number.isInteger(ageValue) || ageValue < 18 || ageValue > 130) {
      showError(fields.age, "Вік повинен бути числом від 18 до 130.");
      isValid = false;
    }

    const websiteValue = fields.website.value.trim();
    if (websiteValue.length > 0) {
      try {
        const url = new URL(websiteValue);
        if (!/^https?:$/.test(url.protocol)) {
          throw new Error("Invalid protocol");
        }
      } catch (error) {
        showError(
          fields.website,
          "Введіть коректний URL (наприклад, https://example.com) або залиште поле порожнім."
        );
        isValid = false;
      }
    }

    const messageValue = fields.message.value.trim();
    if (messageValue.length < 10 || messageValue.length > 350) {
      showError(
        fields.message,
        "Повідомлення має містити від 10 до 350 символів."
      );
      isValid = false;
    }

    if (!isValid) {
      event.preventDefault();
    }
  });
};
