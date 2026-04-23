const extraProjects = [
  {
    title: "Twitter Sentiment & Topic Analysis",
    year: "MSc Project",
    image: "assets/twitter-sentiment-preview.svg",
    summary:
      "Built an NLP pipeline on 50,000 plus political tweets using TF-IDF, LDA topic modelling, and classifier benchmarking, with Random Forest reaching 98.9 percent accuracy.",
    stack: ["Python", "NLP", "Scikit-learn"]
  },
  {
    title: "E-commerce Recommendation App",
    year: "Streamlit App",
    image: "assets/recommendation-preview.svg",
    summary:
      "Designed a hybrid recommendation engine combining collaborative filtering with TF-IDF content-based logic in a Streamlit app for non-technical users.",
    stack: ["Python", "Streamlit", "Recommendation Systems"]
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
    `;

    projectGrid.appendChild(card);
  });
}
