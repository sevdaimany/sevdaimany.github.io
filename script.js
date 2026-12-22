const filterButtons = document.querySelectorAll("[data-project-filter]");
const projectCards = document.querySelectorAll("[data-project-card]");
const projectCount = document.querySelector("[data-project-count]");
const languageToggle = document.querySelector("[data-language-toggle]");

const translations = {
  en: {
    "meta.description": "The portfolio of Sevda Imany, Data and AI Engineer.",
    "page.title": "Sevda Imany | Data & AI Engineer",
    "skip-link": "Skip to content",
    "nav.label": "Main navigation",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.experience": "Skills & Experience",
    "nav.beyond": "Beyond Work",
    "nav.contact": "Contact",
    "language.toggle": "Français",
    "language.toggle-label": "Switch language to French",
    "hero.role": "Data & AI Engineer",
    "projects.heading": "Selected Projects",
    "projects.filters.label": "Filter projects",
    "projects.filter.all": "All",
    "category.data": "Data Engineering",
    "category.ai": "AI & Computer Vision",
    "project.link": "View on GitHub",
    "project.healthcare.title": "Healthcare Data Quality Platform",
    "project.healthcare.description":
      "A Snowflake healthcare analytics pipeline with GCS ingestion, a Snowpark quality gate, dbt models, and Terraform infrastructure.",
    "project.flights.title": "Flight Bookings Data Platform",
    "project.flights.description":
      "A Databricks and PySpark pipeline using Delta Lake, dbt, medallion architecture, incremental ingestion, and CDC.",
    "project.etl.title": "Spark / Airflow Medallion ETL",
    "project.etl.description":
      "An e-commerce pipeline using Airflow, PySpark, and PostgreSQL, with Bronze, Silver, and Gold layers.",
    "project.warehouse.title": "PostgreSQL Data Warehouse",
    "project.warehouse.description":
      "A PostgreSQL warehouse with medallion layers, data integration and cleansing, and dimensional modeling.",
    "project.viewdelta.title": "LoRA Fine-Tuning of ViewDelta",
    "project.viewdelta.description":
      "Fine-tunes ViewDelta for text-conditioned scene-change detection in panoramic street-view imagery.",
    "project.streetview.title": "StreetView Synthetic Change Generator",
    "project.streetview.description":
      "Creates synthetic before-and-after street-view training pairs with geometric augmentation and diffusion-based edits.",
    "project.retrieval.title": "Interpretable Cross-Modal Retrieval",
    "project.retrieval.description":
      "Uses CLIP for image-text retrieval and attribution methods to help explain the results.",
    "experience.heading": "Skills & Experience",
    "beyond.heading": "Beyond Work",
    "beyond.description": "Painting, cycling, books, and cats.",
    "contact.heading": "Contact",
  },
  fr: {
    "meta.description":
      "Le portfolio de Sevda Imany, spécialiste des données et de l’intelligence artificielle.",
    "page.title": "Sevda Imany | Ingénierie des données et de l’IA",
    "skip-link": "Aller au contenu",
    "nav.label": "Navigation principale",
    "nav.about": "À propos",
    "nav.projects": "Projets",
    "nav.experience": "Compétences et expérience",
    "nav.beyond": "En dehors du travail",
    "nav.contact": "Contact",
    "language.toggle": "English",
    "language.toggle-label": "Passer en anglais",
    "hero.role": "Ingénierie des données et de l’IA",
    "projects.heading": "Projets sélectionnés",
    "projects.filters.label": "Filtrer les projets",
    "projects.filter.all": "Tous",
    "category.data": "Ingénierie des données",
    "category.ai": "IA et vision par ordinateur",
    "project.link": "Voir sur GitHub",
    "project.healthcare.title": "Plateforme de qualité des données de santé",
    "project.healthcare.description":
      "Pipeline d’analyse de données de santé sur Snowflake, avec ingestion depuis GCS, contrôles de qualité Snowpark, modèles dbt et infrastructure Terraform.",
    "project.flights.title": "Plateforme de données sur les réservations de vols",
    "project.flights.description":
      "Pipeline Databricks et PySpark utilisant Delta Lake, dbt, une architecture médaillon, l’ingestion incrémentale et la capture des changements de données (CDC).",
    "project.etl.title": "ETL médaillon avec Spark et Airflow",
    "project.etl.description":
      "Pipeline e-commerce avec Airflow, PySpark et PostgreSQL, organisé en couches Bronze, Silver et Gold.",
    "project.warehouse.title": "Entrepôt de données PostgreSQL",
    "project.warehouse.description":
      "Entrepôt PostgreSQL organisé en couches médaillon, avec intégration et nettoyage des données et modélisation dimensionnelle.",
    "project.viewdelta.title": "Ajustement fin de ViewDelta par LoRA",
    "project.viewdelta.description":
      "Ajuste ViewDelta avec LoRA pour détecter les changements de scène guidés par du texte dans des images panoramiques de rues.",
    "project.streetview.title": "Générateur de changements synthétiques StreetView",
    "project.streetview.description":
      "Génère des paires synthétiques avant/après d’images de rues grâce à l’augmentation géométrique et aux modifications par diffusion.",
    "project.retrieval.title": "Recherche multimodale interprétable avec CLIP",
    "project.retrieval.description":
      "Utilise CLIP pour rechercher entre images et textes, et des méthodes d’attribution pour aider à expliquer les résultats.",
    "experience.heading": "Compétences et expérience",
    "beyond.heading": "En dehors du travail",
    "beyond.description": "Peinture, cyclisme, lecture et chats.",
    "contact.heading": "Contact",
  },
};

const projectCountMessages = {
  en: (visible, total) => `Showing ${visible} of ${total} projects.`,
  fr: (visible, total) =>
    `${visible} projet${visible > 1 ? "s" : ""} affiché${visible > 1 ? "s" : ""} sur ${total}.`,
};

let currentLanguage = document.documentElement.lang;

function updateProjectCount() {
  const visibleCount = [...projectCards].filter((card) => !card.hidden).length;
  projectCount.textContent = projectCountMessages[currentLanguage](
    visibleCount,
    projectCards.length,
  );
}

function setLanguage(language) {
  currentLanguage = language;
  const copy = translations[language];

  document.documentElement.lang = language;
  document.title = copy["page.title"];

  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = copy[element.dataset.i18n];
  }

  for (const element of document.querySelectorAll("[data-i18n-aria-label]")) {
    element.setAttribute(
      "aria-label",
      copy[element.dataset.i18nAriaLabel],
    );
  }

  for (const element of document.querySelectorAll("[data-i18n-content]")) {
    element.setAttribute(
      "content",
      copy[element.dataset.i18nContent],
    );
  }

  languageToggle.textContent = copy["language.toggle"];
  languageToggle.setAttribute(
    "aria-label",
    copy["language.toggle-label"],
  );
  updateProjectCount();
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.projectFilter;

    for (const card of projectCards) {
      const isVisible =
        selectedFilter === "all" || card.dataset.category === selectedFilter;
      card.hidden = !isVisible;
    }

    for (const filterButton of filterButtons) {
      filterButton.setAttribute(
        "aria-pressed",
        String(filterButton === button),
      );
    }

    updateProjectCount();
  });
}

languageToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "fr" : "en");
});

setLanguage(currentLanguage);
