const extraProjects = [
  {
    title: "Supermarket Sales Dashboard",
    year: "Power BI Project",
    image: "assets/supermarket-dashboard-live.png",
    summary:
      "Built an end-to-end sales analytics project using Python for preparation and Power BI for dashboarding, with KPI cards, revenue trends, regional comparisons, and interactive filters.",
    stack: ["Power BI", "Python", "Dashboarding"],
    links: [
      { label: "GitHub Repo", href: "https://github.com/AppuAkhil96/supermarket-sales-dashboard" }
    ]
  },
  {
    title: "E-commerce Recommendation App",
    year: "Streamlit App",
    image: "assets/recommender-recommendation-real.png",
    summary:
      "Built a Streamlit application for e-commerce transaction analysis, baseline classification, and product recommendation using purchase history and TF-IDF similarity on the UCI Online Retail dataset.",
    stack: ["Python", "Streamlit", "Recommendation Systems"],
    links: [
      { label: "GitHub Repo", href: "https://github.com/AppuAkhil96/ecommerce-recommender-app" }
    ]
  },
  {
    title: "Twitter Sentiment & Topic Analysis",
    year: "MSc Project",
    image: "assets/twitter-sentiment-preview.svg",
    summary:
      "Built an NLP pipeline on 50,000 plus political tweets using TF-IDF, LDA topic modelling, and classifier benchmarking, with Random Forest reaching 98.9 percent accuracy.",
    stack: ["Python", "NLP", "Scikit-learn"]
  }
];

const projectGrid = document.querySelector("#project-grid");

if (projectGrid) {
  extraProjects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card tilt reveal";
    card.style.animationDelay = `${160 + index * 120}ms`;

    const tags = project.stack
      .map((item) => `<span class="project-tag">${item}</span>`)
      .join("");
    const links = (project.links || [])
      .map((link) => `<a href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>`)
      .join("");

    card.innerHTML = `
      <div class="project-media">
        <img src="${project.image}" alt="Preview of ${project.title}">
      </div>
      <div class="project-topline">
        <span class="project-year">${project.year}</span>
      </div>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <div class="hero-actions">${tags}</div>
      ${links ? `<div class="project-links">${links}</div>` : ""}
    `;

    projectGrid.appendChild(card);
  });
}
