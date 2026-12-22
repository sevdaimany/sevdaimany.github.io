const filterButtons = document.querySelectorAll("[data-project-filter]");
const projectCards = document.querySelectorAll("[data-project-card]");
const projectCount = document.querySelector("[data-project-count]");

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.projectFilter;
    let visibleCount = 0;

    for (const card of projectCards) {
      const isVisible =
        selectedFilter === "all" || card.dataset.category === selectedFilter;
      card.hidden = !isVisible;
      visibleCount += Number(isVisible);
    }

    for (const filterButton of filterButtons) {
      filterButton.setAttribute(
        "aria-pressed",
        String(filterButton === button),
      );
    }

    projectCount.textContent = `Showing ${visibleCount} of ${projectCards.length} projects.`;
  });
}
