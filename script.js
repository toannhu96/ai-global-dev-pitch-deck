const slides = Array.from(document.querySelectorAll(".slide"));
const progressBar = document.querySelector(".progress-bar");
const slideCount = document.querySelector(".slide-count");
const prevButton = document.querySelector('[data-action="prev"]');
const nextButton = document.querySelector('[data-action="next"]');

let currentIndex = 0;

function clampSlideIndex(index) {
  return Math.min(Math.max(index, 0), slides.length - 1);
}

function updateHash(index) {
  const nextHash = `slide-${index + 1}`;
  if (window.location.hash.slice(1) !== nextHash) {
    window.history.replaceState(null, "", `#${nextHash}`);
  }
}

function renderSlide(index, shouldUpdateHash = true) {
  currentIndex = clampSlideIndex(index);

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentIndex);
    slide.setAttribute("aria-hidden", slideIndex === currentIndex ? "false" : "true");
  });

  const progress = ((currentIndex + 1) / slides.length) * 100;
  progressBar.style.width = `${progress}%`;
  slideCount.textContent = `${currentIndex + 1} / ${slides.length}`;

  prevButton.disabled = currentIndex === 0;
  nextButton.disabled = currentIndex === slides.length - 1;

  document.title = `${slides[currentIndex].dataset.title} | Nudgen Studio BX-T1 Pitch`;

  if (shouldUpdateHash) {
    updateHash(currentIndex);
  }
}

function slideIndexFromHash() {
  const match = window.location.hash.match(/^#slide-(\d+)$/);
  if (!match) {
    return 0;
  }

  return clampSlideIndex(Number(match[1]) - 1);
}

function nextSlide() {
  renderSlide(currentIndex + 1);
}

function prevSlide() {
  renderSlide(currentIndex - 1);
}

prevButton.addEventListener("click", prevSlide);
nextButton.addEventListener("click", nextSlide);

window.addEventListener("keydown", (event) => {
  const activeTag = document.activeElement?.tagName?.toLowerCase();
  if (activeTag === "input" || activeTag === "textarea" || activeTag === "select") {
    return;
  }

  if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(event.key)) {
    event.preventDefault();
    nextSlide();
    return;
  }

  if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(event.key)) {
    event.preventDefault();
    prevSlide();
    return;
  }

  if (event.key === "Home") {
    event.preventDefault();
    renderSlide(0);
    return;
  }

  if (event.key === "End") {
    event.preventDefault();
    renderSlide(slides.length - 1);
    return;
  }

  if (/^[1-9]$/.test(event.key)) {
    const target = Number(event.key) - 1;
    if (target < slides.length) {
      event.preventDefault();
      renderSlide(target);
    }
  }
});

window.addEventListener("hashchange", () => {
  renderSlide(slideIndexFromHash(), false);
});

renderSlide(slideIndexFromHash(), false);
