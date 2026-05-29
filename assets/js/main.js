const tabs = document.querySelectorAll(".category-tab");
const cards = document.querySelectorAll(".course-card");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    cards.forEach((item) => item.classList.remove("is-selected"));
    card.classList.add("is-selected");
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.click();
    }
  });
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;

    tabs.forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");

    cards.forEach((card) => {
      const isVisible = filter === "all" || card.dataset.category === filter;
      card.hidden = !isVisible;
    });
  });
});

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailInput = newsletterForm.querySelector("input");
    const submitButton = newsletterForm.querySelector("button");

    if (!emailInput.value) {
      return;
    }

    submitButton.textContent = "Terkirim";
    submitButton.disabled = true;
    emailInput.value = "";
  });
}
