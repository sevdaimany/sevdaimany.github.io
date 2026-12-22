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
    "hero.intro":
      "With a background in computer engineering and an Erasmus Mundus master's in AI and computer vision, I enjoy turning complex problems into practical solutions. My experience spans data platforms, machine-learning pipelines, research, and industry.",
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
    "experience.work": "Experience",
    "experience.ign.role": "R&D Engineer, Data & ML Pipelines",
    "experience.ign.date": "Feb 2026 – Aug 2026",
    "experience.ign.organization":
      "French National Institute of Geographic and Forest Information (IGN) · Paris, France",
    "experience.ign.pipeline":
      "Designed reproducible data and ML pipelines for panoramic-image change detection using Python, PyTorch, SLURM, and MLflow.",
    "experience.ign.result":
      "Contributed to generating 500,000 synthetic images and improving validation IoU from 20% to 75%.",
    "experience.hermes.role": "Data & ML Engineer (Work-study)",
    "experience.hermes.date": "Jul 2022 – Jan 2023",
    "experience.hermes.pipeline":
      "Built Python, SQL, PySpark, and Airflow ETL pipelines to structure financial data in PostgreSQL.",
    "experience.hermes.dashboards":
      "Created Apache Superset dashboards to make trading indicators easier to explore.",
    "experience.metodata.role": "Data Engineer (Work-study)",
    "experience.metodata.date": "Jan 2022 – Jul 2022",
    "experience.metodata.pipeline":
      "Built Airflow-orchestrated Python and PySpark pipelines to clean and structure Twitter data for NLP analysis.",
    "experience.skills": "Skills",
    "skill.platforms": "Data Platforms",
    "skill.engineering": "Data Engineering",
    "skill.programming": "Programming & SQL",
    "skill.quality": "Data Quality",
    "skill.quality.tools":
      "dbt tests, CDC, SCD, deduplication, validation, idempotence",
    "skill.cloud": "Cloud",
    "skill.cloud.tools": "GCP (BigQuery, Cloud Storage), AWS fundamentals",
    "skill.devops": "DevOps & Infrastructure",
    "skill.ai": "AI & Machine Learning",
    "experience.education": "Education",
    "education.masters.degree":
      "MSc in AI for Image Processing and Computer Vision",
    "education.masters.school":
      "University of Bordeaux · Erasmus Mundus IPCV",
    "education.masters.award":
      "Full Erasmus Mundus scholarship (approximately €50,000)",
    "education.bachelors.degree": "BSc in Computer Engineering",
    "education.bachelors.achievement":
      "Ranked 241st out of 160,000 in the national university entrance examination.",
    "beyond.heading": "Beyond Work",
    "beyond.description": "A few things I enjoy outside of work.",
    "beyond.community.heading": "Community & Projects",
    "beyond.community.type": "Erasmus+ Project",
    "beyond.hack-the-bias.title": "Hack the Bias",
    "beyond.hack-the-bias.description":
      "Participant in the Erasmus+ project Hack the Bias.",
    "hobby.photo.placeholder": "Photo coming soon",
    "hobby.caption.placeholder": "Caption to come.",
    "hobby.painting.title": "Painting",
    "hobby.painting.placeholder": "Painting photo placeholder",
    "hobby.cycling.title": "Cycling",
    "hobby.cycling.placeholder": "Cycling photo placeholder",
    "hobby.books.title": "Books",
    "hobby.books.placeholder": "Books photo placeholder",
    "hobby.cats.title": "Cats",
    "hobby.cats.placeholder": "Cats photo placeholder",
    "contact.heading": "Contact",
    "contact.email": "Email",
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
    "hero.intro":
      "Formée en génie informatique et diplômée d’un master Erasmus Mundus en IA et vision par ordinateur, j’aime transformer des problèmes complexes en solutions concrètes. Mon expérience couvre les plateformes de données, les pipelines d’apprentissage automatique, la recherche et l’entreprise.",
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
    "experience.work": "Expérience",
    "experience.ign.role":
      "Ingénieure R&D, pipelines de données et d’apprentissage automatique",
    "experience.ign.date": "févr. 2026 – août 2026",
    "experience.ign.organization":
      "Institut national de l’information géographique et forestière (IGN) · Paris, France",
    "experience.ign.pipeline":
      "Conception de pipelines de données et de ML reproductibles pour détecter les changements dans des images panoramiques, avec Python, PyTorch, SLURM et MLflow.",
    "experience.ign.result":
      "Contribution à la génération de 500 000 images synthétiques et à la progression de l’IoU de validation de 20 % à 75 %.",
    "experience.hermes.role":
      "Ingénieure en données et en apprentissage automatique (alternance)",
    "experience.hermes.date": "juil. 2022 – janv. 2023",
    "experience.hermes.pipeline":
      "Développement de pipelines ETL en Python, SQL, PySpark et Airflow pour structurer des données financières dans PostgreSQL.",
    "experience.hermes.dashboards":
      "Création de tableaux de bord Apache Superset pour faciliter l’exploration des indicateurs de trading.",
    "experience.metodata.role": "Ingénieure en données (alternance)",
    "experience.metodata.date": "janv. 2022 – juil. 2022",
    "experience.metodata.pipeline":
      "Création de pipelines Python et PySpark orchestrés par Airflow pour nettoyer et structurer des données Twitter en vue d’analyses NLP.",
    "experience.skills": "Compétences",
    "skill.platforms": "Plateformes de données",
    "skill.engineering": "Ingénierie des données",
    "skill.programming": "Programmation et SQL",
    "skill.quality": "Qualité des données",
    "skill.quality.tools":
      "Tests dbt, CDC, SCD, déduplication, validation, idempotence",
    "skill.cloud": "Cloud",
    "skill.cloud.tools":
      "GCP (BigQuery, Cloud Storage), notions de base sur AWS",
    "skill.devops": "DevOps et infrastructure",
    "skill.ai": "IA et apprentissage automatique",
    "experience.education": "Formation",
    "education.masters.degree":
      "Master en IA pour le traitement d’images et la vision par ordinateur",
    "education.masters.school":
      "Université de Bordeaux · Erasmus Mundus IPCV",
    "education.masters.award":
      "Bourse complète Erasmus Mundus (environ 50 000 €)",
    "education.bachelors.degree": "Licence en génie informatique",
    "education.bachelors.achievement":
      "Classée 241e sur 160 000 au concours national d’entrée à l’université.",
    "beyond.heading": "En dehors du travail",
    "beyond.description": "Quelques activités que j’aime en dehors du travail.",
    "beyond.community.heading": "Engagement et projets",
    "beyond.community.type": "Projet Erasmus+",
    "beyond.hack-the-bias.title": "Hack the Bias",
    "beyond.hack-the-bias.description":
      "Participation au projet Erasmus+ Hack the Bias.",
    "hobby.photo.placeholder": "Photo à venir",
    "hobby.caption.placeholder": "Légende à venir.",
    "hobby.painting.title": "Peinture",
    "hobby.painting.placeholder": "Emplacement de la photo de peinture",
    "hobby.cycling.title": "Cyclisme",
    "hobby.cycling.placeholder": "Emplacement de la photo de cyclisme",
    "hobby.books.title": "Livres",
    "hobby.books.placeholder": "Emplacement de la photo des livres",
    "hobby.cats.title": "Chats",
    "hobby.cats.placeholder": "Emplacement de la photo des chats",
    "contact.heading": "Contact",
    "contact.email": "E-mail",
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
