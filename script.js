// Software development & machine learning portfolio curated from https://github.com/NadaHaimn
const PROJECTS = [
  // ── Featured Engineering Projects (Top 6) ──────────────────────────────────
  {
    name: "Eshara — Arabic Sign Language Recognition",
    repo: "Eshara",
    url: "https://github.com/NadaHaimn/Eshara",
    demo: "https://huggingface.co/spaces/NadaHaimn/eshara-arsl",
    category: "Computer Vision",
    language: "Python / PyTorch",
    featured: true,
    description:
      "Graduation project: bidirectional Arabic Sign Language system with MediaPipe pose and hand keypoint extraction, sequence classification (99.55% top-1 accuracy on 112 KArSL-502 signs), and a 3D signing avatar pipeline.",
    tags: ["Python", "MediaPipe", "PyTorch", "OpenCV"]
  },
  {
    name: "Construction PPE Detection (YOLO11 & TFLite)",
    repo: "construction-ppe-detection",
    url: "https://github.com/NadaHaimn/construction-ppe-detection",
    demo: "https://construction-ppe-detection-6kow8snmwrxgx2lwdexjnd.streamlit.app/",
    category: "Computer Vision",
    language: "Python / YOLO11",
    featured: true,
    description:
      "Fine-tuned YOLO11n object detector for 11 construction safety and compliance classes with a standalone TFLite video inference CLI (OpenCV + NMS) and interactive Streamlit viewer.",
    tags: ["YOLO11", "TFLite", "OpenCV", "Python"]
  },
  {
    name: "Brain Tumor MRI Classification",
    repo: "Brain-tumor-classification",
    url: "https://github.com/NadaHaimn/Brain-tumor-classification",
    demo: "https://brain-tumor-classification-n6sw9gzc2qzhipwlvuw2vt.streamlit.app/",
    category: "Computer Vision",
    language: "Python / Keras",
    featured: true,
    description:
      "Four-class CNN medical imaging pipeline with reproducible CLI training, OpenCV preprocessing, evaluation artifacts across 394 MRI scans, and a Streamlit prediction interface.",
    tags: ["TensorFlow", "CNN", "OpenCV", "Medical Imaging"]
  },
  {
    name: "GA Visualizer — 10-Algorithm Suite",
    repo: "Genetic_Algorithm",
    url: "https://github.com/NadaHaimn/Genetic_Algorithm",
    demo: "https://geneticalgorithm-xk2iv2cvvcv7uhkubwga4h.streamlit.app/",
    category: "Machine Learning",
    language: "Python",
    featured: true,
    description:
      "Interactive animated visualization suite implementing 10 evolutionary and optimization algorithms (TSP, VRP, N-Queens, Knapsack, Nurse Scheduling, Feature Selection, and PSO).",
    tags: ["Algorithms", "Optimization", "Python", "Matplotlib"]
  },
  {
    name: "Movie Recommendation API & Web App",
    repo: "Movie-recommendation-system",
    url: "https://github.com/NadaHaimn/Movie-recommendation-system",
    demo: "https://movie-recommendation-system-cmqvvjku3p3fqfscvmwgaa.streamlit.app/",
    category: "Backend & Tools",
    language: "Python / FastAPI",
    featured: true,
    description:
      "Modular FastAPI backend and Streamlit web app using TF-IDF similarity, TMDb REST integration, Docker containerization, and automated AWS deployment via GitHub Actions CI/CD.",
    tags: ["FastAPI", "Docker", "AWS", "CI/CD"]
  },
  {
    name: "ECG Heartbeat & Airline Delay Classification",
    repo: "ecg-heartbeat-classification",
    url: "https://github.com/NadaHaimn/ecg-heartbeat-classification",
    demo: "https://ecg-heartbeat-classification-8cz2nkpywhjafwhpzn96ow.streamlit.app/",
    category: "Machine Learning",
    language: "Python / Keras",
    featured: true,
    description:
      "MIT-BIH 5-class ECG heartbeat arrhythmia classifier with SMOTE balancing and a Streamlit waveform explorer alongside a TensorFlow/Keras Airline Delay multi-class DNN.",
    tags: ["Scikit-learn", "SMOTE", "Keras", "Healthcare ML"]
  },

  // ── Additional Software, ML & CS Projects ──────────────────────────────────
  {
    name: "Arabic Sign-to-Text (ArSL)",
    repo: "sign-to-text",
    url: "https://github.com/NadaHaimn/sign-to-text",
    demo: "https://huggingface.co/spaces/NadaHaimn/arabic-sign-to-text",
    category: "Computer Vision",
    language: "Python / Keras",
    featured: false,
    description:
      "Containerized FastAPI and Gradio video-to-text inference service combining OpenCV frame sampling, MediaPipe landmarks, and a TensorFlow/Keras sequence classifier.",
    tags: ["FastAPI", "Docker", "MediaPipe", "Keras"]
  },
  {
    name: "Tarjman — Video Dubbing & Lip-Sync Pipeline",
    repo: "Tarjman",
    url: "https://github.com/NadaHaimn/Tarjman",
    demo: null,
    category: "Computer Vision",
    language: "Python",
    featured: false,
    description:
      "Automated video dubbing pipeline across 15+ languages combining Whisper speech transcription, Pyannote diarization, Coqui XTTS voice synthesis, MTCNN face detection, and Wav2Lip.",
    tags: ["Wav2Lip", "MTCNN", "OpenCV", "Python"]
  },
  {
    name: "Telco Customer Churn Prediction",
    repo: "churn-prediction",
    url: "https://github.com/NadaHaimn/churn-prediction",
    demo: "https://churn-prediction-pfwxf75twhyujfnaeopbqh.streamlit.app/",
    category: "Machine Learning",
    language: "Python / Notebook",
    featured: false,
    description:
      "Leakage-free tabular ML pipeline comparing Decision Tree, XGBoost, and tuned Random Forest (81.2% accuracy) on Telco customer data, packaged with Joblib and Streamlit.",
    tags: ["Random Forest", "XGBoost", "Scikit-learn", "Joblib"]
  },
  {
    name: "Diabetes Prediction App",
    repo: "Diabetes-prediction",
    url: "https://github.com/NadaHaimn/Diabetes-prediction",
    demo: "https://diabetes-prediction-ij2qs6ngm98slppvqgxc2j.streamlit.app/",
    category: "Machine Learning",
    language: "Python / Notebook",
    featured: false,
    description:
      "End-to-end diabetes risk classification using Logistic Regression with anomaly handling, outlier removal, exploratory data analysis, and a Streamlit interface.",
    tags: ["Logistic Regression", "Scikit-learn", "Pandas", "EDA"]
  },
  {
    name: "Wuzzuf Job Listings Scraper",
    repo: "Wuzzuf-web-scraping",
    url: "https://github.com/NadaHaimn/Wuzzuf-web-scraping",
    demo: "https://wuzzuf-web-scraping-vankoe2pqnsywrcqh8ypt9.streamlit.app/",
    category: "Web Scraping & CS",
    language: "Python",
    featured: false,
    description:
      "Automated Python web scraper with pagination handling for collecting, filtering, and exporting Wuzzuf job listings into structured CSV datasets.",
    tags: ["Web Scraping", "BeautifulSoup", "Python", "CSV"]
  },
  {
    name: "YallaKora Match Scraper",
    repo: "yallakora-match-scraper",
    url: "https://github.com/NadaHaimn/yallakora-match-scraper",
    demo: "https://yallakora-match-scraper-yd3s3lid4e2zqz3yqpg5mr.streamlit.app/",
    category: "Web Scraping & CS",
    language: "Python",
    featured: false,
    description:
      "Date-based Python web scraper collecting football match details (teams, scores, times, championships) from YallaKora with Arabic-ready CSV export.",
    tags: ["Web Scraping", "BeautifulSoup", "Python", "CSV"]
  },
  {
    name: "FastAPI Social Media REST API",
    repo: "Fastapi-social-media-app",
    url: "https://github.com/NadaHaimn/Fastapi-social-media-app",
    demo: null,
    category: "Backend & Tools",
    language: "Python",
    featured: false,
    description:
      "RESTful social media backend design with FastAPI supporting user accounts, authentication, post CRUD operations, and voting.",
    tags: ["FastAPI", "REST API", "PostgreSQL", "Backend"]
  },
  {
    name: "Text-to-Avatar",
    repo: "text-to-avatar",
    url: "https://github.com/NadaHaimn/text-to-avatar",
    demo: null,
    category: "Computer Vision",
    language: "JavaScript",
    featured: false,
    description:
      "Web-based WebGL/CWASA interface converting SiGML gloss sequences into visual 3D signing avatar animations.",
    tags: ["JavaScript", "WebGL", "Accessibility"]
  },
  {
    name: "Image Filter Desktop App",
    repo: "Image-filter-app",
    url: "https://github.com/NadaHaimn/Image-filter-app",
    demo: null,
    category: "Computer Vision",
    language: "Python",
    featured: false,
    description:
      "Python and Tkinter desktop image editor implementing custom spatial filters, edge detectors (Sobel, Prewitt), morphological operations, and histogram matching from scratch.",
    tags: ["Image Processing", "OpenCV", "NumPy", "Tkinter"]
  },
  {
    name: "Heart Disease Classification",
    repo: "Heart_disease_classification",
    url: "https://github.com/NadaHaimn/Heart_disease_classification",
    demo: null,
    category: "Machine Learning",
    language: "Python",
    featured: false,
    description:
      "Supervised machine learning pipeline for predicting heart disease risk from clinical tabular features.",
    tags: ["Classification", "Healthcare ML", "Scikit-learn"]
  },
  {
    name: "Inkjet Print Fault Troubleshooter",
    repo: "injekt_troubleshooter_app",
    url: "https://github.com/NadaHaimn/injekt_troubleshooter_app",
    demo: null,
    category: "Computer Vision",
    language: "Python",
    featured: false,
    description:
      "Image classification system using Transfer Learning to detect inkjet printing defects from scanned output sheets and map fault categories to fixes.",
    tags: ["Transfer Learning", "Computer Vision", "Diagnostics"]
  },
  {
    name: "ArSL AST-GCN",
    repo: "Arsl-ASTGCN",
    url: "https://github.com/NadaHaimn/Arsl-ASTGCN",
    demo: null,
    category: "Computer Vision",
    language: "Python",
    featured: false,
    description:
      "Arabic Sign Language recognition research notes using Attention-based Spatial-Temporal Graph Convolutional Networks (AST-GCN).",
    tags: ["Deep Learning", "GCN", "Sign Language", "Computer Vision"]
  },
  {
    name: "Neural Network From Scratch",
    repo: "NN-From-scratch",
    url: "https://github.com/NadaHaimn/NN-From-scratch",
    demo: null,
    category: "Machine Learning",
    language: "Jupyter Notebook",
    featured: false,
    description:
      "Pure Python and NumPy implementation of forward propagation, backpropagation, and gradient updates without deep learning frameworks.",
    tags: ["Deep Learning", "NumPy", "From Scratch"]
  },
  {
    name: "Linear Regression From Scratch",
    repo: "From-scratch-LinearR",
    url: "https://github.com/NadaHaimn/From-scratch-LinearR",
    demo: null,
    category: "Machine Learning",
    language: "Jupyter Notebook",
    featured: false,
    description:
      "Clean implementation of linear regression using Python and gradient descent from first principles.",
    tags: ["Machine Learning", "Gradient Descent", "Python"]
  },
  {
    name: "LeetCode Problem Solving",
    repo: "LeetCode-Problem-Solving",
    url: "https://github.com/NadaHaimn/LeetCode-Problem-Solving",
    demo: null,
    category: "Web Scraping & CS",
    language: "Python",
    featured: false,
    description:
      "Curated solutions to LeetCode data structures and algorithms problems in Python 3 for software engineering practice.",
    tags: ["DSA", "Algorithms", "Python"]
  },
  {
    name: "Village Scenery OpenGL",
    repo: "Village-scenary-openGL",
    url: "https://github.com/NadaHaimn/Village-scenary-openGL",
    demo: null,
    category: "Web Scraping & CS",
    language: "C++",
    featured: false,
    description:
      "Interactive C++ OpenGL computer graphics scene demonstrating 2D/3D rendering pipelines, transformations, and Phong/Gouraud shading.",
    tags: ["C++", "OpenGL", "Computer Graphics"]
  },
  {
    name: "Parallel Computation",
    repo: "Parallel-Computation",
    url: "https://github.com/NadaHaimn/Parallel-Computation",
    demo: null,
    category: "Web Scraping & CS",
    language: "Java",
    featured: false,
    description:
      "Multithreading and parallel computation algorithms implemented in Java.",
    tags: ["Java", "Concurrency", "Parallelism"]
  },
  {
    name: "XO Game (OOP)",
    repo: "XO-Game",
    url: "https://github.com/NadaHaimn/XO-Game",
    demo: null,
    category: "Web Scraping & CS",
    language: "Python",
    featured: false,
    description:
      "Classic Tic-Tac-Toe (XO) game implemented with Object-Oriented Programming principles in Python.",
    tags: ["Python", "OOP", "Desktop"]
  }
];

const CATEGORIES = [
  "All",
  "Computer Vision",
  "Machine Learning",
  "Backend & Tools",
  "Web Scraping & CS"
];

let activeCategory = "All";
let searchQuery = "";

const featuredGrid = document.getElementById("featured-grid");
const projectsGrid = document.getElementById("projects-grid");
const filterPills = document.getElementById("filter-pills");
const searchInput = document.getElementById("project-search");
const emptyState = document.getElementById("empty-state");
const statTotal = document.getElementById("stat-total");

function renderFeatured() {
  const featured = PROJECTS.filter((p) => p.featured);
  featuredGrid.innerHTML = featured
    .map(
      (p) => `
      <article class="featured-card">
        <span class="live-badge">${p.category}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="tag-list">
          ${p.tags.map((t) => `<span>${t}</span>`).join("")}
        </div>
        <div class="card-actions">
          <a href="${p.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">View Source Code ↗</a>
          ${
            p.demo
              ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Preview ↗</a>`
              : ""
          }
        </div>
      </article>
    `
    )
    .join("");
}

function renderFilters() {
  filterPills.innerHTML = CATEGORIES.map(
    (cat) => `
      <button
        class="pill ${cat === activeCategory ? "active" : ""}"
        data-category="${cat}"
        role="tab"
        aria-selected="${cat === activeCategory}"
      >
        ${cat}
      </button>
    `
  ).join("");

  filterPills.querySelectorAll(".pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      renderFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const haystack = `${p.name} ${p.repo} ${p.description} ${p.language} ${p.tags.join(" ")}`.toLowerCase();
    const matchesSearch = !q || haystack.includes(q);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    projectsGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  projectsGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card">
        <div class="card-top">
          <span class="cat-badge">${p.category}</span>
          <span class="lang-label">${p.language}</span>
        </div>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="tag-list">
          ${p.tags.map((t) => `<span>${t}</span>`).join("")}
        </div>
        <div class="card-actions">
          <a href="${p.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">GitHub ↗</a>
          ${
            p.demo
              ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Preview ↗</a>`
              : ""
          }
        </div>
      </article>
    `
    )
    .join("");
}

// Theme toggle
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const savedTheme = localStorage.getItem("theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);
themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
});

// Subtle cycling role subtitle
const roles = [
  "Python & FastAPI Backends",
  "Computer Vision & Deep Learning",
  "Applied Machine Learning",
  "Data Pipelines & Algorithms"
];
const typedRole = document.getElementById("typed-role");
let roleIdx = 0;
setInterval(() => {
  roleIdx = (roleIdx + 1) % roles.length;
  typedRole.textContent = roles[roleIdx];
}, 2800);

// Search listener
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProjects();
});

// Init
statTotal.textContent = PROJECTS.length;
const statFeatured = document.getElementById("stat-featured");
if (statFeatured) {
  statFeatured.textContent = PROJECTS.filter((p) => p.featured).length;
}
document.getElementById("year").textContent = new Date().getFullYear();
renderFeatured();
renderFilters();
renderProjects();
