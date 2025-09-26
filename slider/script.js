document.addEventListener("DOMContentLoaded", () => {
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

  let autoplayId = setInterval(() => showSlide(index + 1), 3000);

  slider.addEventListener("mouseenter", () => {
    if (autoplayId) {
      clearInterval(autoplayId);
      autoplayId = null;
    }
  });

  slider.addEventListener("mouseleave", () => {
    if (!autoplayId) {
      autoplayId = setInterval(() => showSlide(index + 1), 3000);
    }
  });
});
