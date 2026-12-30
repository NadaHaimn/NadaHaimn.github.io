// Portfolio data curated from https://github.com/NadaHaimn
// Ordered with flagship AI, Computer Vision, and GenAI projects first.
const PROJECTS = [
  // ── Flagship Featured Live Demos (Top 6 Outstanding) ───────────────────────
  {
    name: "Eshara — Arabic Sign Language AI",
    repo: "Eshara",
    url: "https://github.com/NadaHaimn/Eshara",
    demo: "https://huggingface.co/spaces/NadaHaimn/eshara-arsl",
    category: "Computer Vision",
    language: "Python / Gradio",
    featured: true,
    description:
      "Graduation project: bidirectional Arabic Sign Language (ArSL) system with MediaPipe pose/hand keypoint extraction, mT5-LoRA gloss-to-Arabic translation, and a live Gradio HF Space.",
    tags: ["Sign Language", "MediaPipe", "mT5-LoRA", "Hugging Face"]
  },
  {
    name: "Arabic Sign-to-Text (ArSL)",
    repo: "sign-to-text",
    url: "https://github.com/NadaHaimn/sign-to-text",
    demo: "https://huggingface.co/spaces/NadaHaimn/arabic-sign-to-text",
    category: "Computer Vision",
    language: "Python / Keras",
    featured: true,
    description:
      "Arabic Sign Language video-to-text deep learning pipeline combining OpenCV frame extraction, MediaPipe landmarks, and TensorFlow/Keras, deployed live on Hugging Face Spaces.",
    tags: ["Computer Vision", "MediaPipe", "Keras", "Hugging Face"]
  },
  {
    name: "Educational RAG PDF Chatbot",
    repo: "RAG-application",
    url: "https://github.com/NadaHaimn/RAG-application",
    demo: "https://rag-application-9ujtjsgcefqjawi5rwyemm.streamlit.app/",
    category: "GenAI & NLP",
    language: "Python",
    featured: true,
    description:
      "Retrieval-Augmented Generation (RAG) PDF chatbot for educational platforms grounded strictly in uploaded study materials using Gemini 2.5 Flash, LangChain, and Chroma.",
    tags: ["RAG", "Gemini", "LangChain", "Chroma", "Streamlit"]
  },
  {
    name: "IEEE Beni Suef AI Chatbot",
    repo: "IEEE-AI-Chatbot",
    url: "https://github.com/NadaHaimn/IEEE-AI-Chatbot",
    demo: "https://huggingface.co/spaces/yousefkoriem/ieee-ai-chatbot",
    category: "GenAI & NLP",
    language: "Python",
    featured: true,
    description:
      "Production RAG chatbot answering questions about the IEEE Beni Suef Student Branch using multi-source document indexing and live web crawling on Hugging Face Spaces.",
    tags: ["RAG", "Chatbot", "NLP", "Hugging Face"]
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
      "Deep learning CNN medical imaging pipeline for classifying brain tumors from MRI scans with automated preprocessing, deployed as an interactive Streamlit web app.",
    tags: ["Deep Learning", "Medical AI", "CNN", "Streamlit"]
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
      "Interactive animated visualization suite for 10 Genetic Algorithm & evolutionary optimization problems (TSP, VRP, N-Queens, Knapsack, Feature Selection, PSO) on web and desktop.",
    tags: ["Genetic Algorithms", "Optimization", "Streamlit", "Matplotlib"]
  },

  // ── Other Standout AI, CV & GenAI Projects ─────────────────────────────────
  {
    name: "Construction PPE Detection (YOLO11)",
    repo: "construction-ppe-detection",
    url: "https://github.com/NadaHaimn/construction-ppe-detection",
    demo: null,
    category: "Computer Vision",
    language: "Python / YOLO11",
    featured: false,
    description:
      "Fine-tuned YOLO11n model detecting 11 construction PPE & safety violation classes with TFLite edge video decoding (OpenCV + NMS) and a Streamlit web interface.",
    tags: ["YOLO11", "TFLite", "OpenCV", "Computer Vision"]
  },
  {
    name: "Tarjman — AI Video Dubbing & Lip-Sync",
    repo: "Tarjman",
    url: "https://github.com/NadaHaimn/Tarjman",
    demo: null,
    category: "Computer Vision",
    language: "Python",
    featured: false,
    description:
      "DEPI Capstone: automated video dubbing across 15+ languages combining Whisper ASR, Pyannote diarization, Coqui XTTS voice cloning, MTCNN face detection, and Wav2Lip.",
    tags: ["Wav2Lip", "MTCNN", "Whisper", "Gradio"]
  },
  {
    name: "CrewAI Product Search Agent",
    repo: "crewai-product-search-agent",
    url: "https://github.com/NadaHaimn/crewai-product-search-agent",
    demo: null,
    category: "GenAI & NLP",
    language: "Python",
    featured: false,
    description:
      "Multi-agent e-commerce product search workflow powered by CrewAI, Gemini 2.5 Flash, Tavily Search, and a Streamlit web UI.",
    tags: ["CrewAI", "Agents", "Gemini", "Tavily"]
  },
  {
    name: "Intelligent Movie Recommendation System",
    repo: "Movie-recommendation-system",
    url: "https://github.com/NadaHaimn/Movie-recommendation-system",
    demo: "https://movie-recommendation-system-cmqvvjku3p3fqfscvmwgaa.streamlit.app/",
    category: "GenAI & NLP",
    language: "Python / Notebook",
    featured: false,
    description:
      "Content-based recommendation engine using TF-IDF vectorization, cosine similarity, and TMDb API posters/trailers, deployed as a live Streamlit app.",
    tags: ["NLP", "TF-IDF", "Cosine Similarity", "Streamlit"]
  },
  {
    name: "LLM Prompt Template Validator",
    repo: "LLM-prompt-template-validator",
    url: "https://github.com/NadaHaimn/LLM-prompt-template-validator",
    demo: "https://llm-prompt-template-validator-4cgm56tledcixd64t2cejw.streamlit.app/",
    category: "GenAI & NLP",
    language: "Python",
    featured: false,
    description:
      "Lightweight Python lexer/parser that validates generative LLM prompt templates and placeholder syntax, with matching Streamlit web and Tkinter desktop GUIs.",
    tags: ["LLMs", "Prompt Engineering", "Streamlit", "Tkinter"]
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
      "Arabic Sign Language recognition research implementation leveraging Attention-based Spatial-Temporal Graph Convolutional Networks (AST-GCN).",
    tags: ["Deep Learning", "GCN", "Sign Language", "Computer Vision"]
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
      "AI-powered system using Transfer Learning to detect and diagnose inkjet printing faults from output images and suggest root causes and fixes.",
    tags: ["Transfer Learning", "Computer Vision", "Diagnostics"]
  },
  {
    name: "ECG Heartbeat & Airline Delay DL",
    repo: "ecg-heartbeat-classification",
    url: "https://github.com/NadaHaimn/ecg-heartbeat-classification",
    demo: null,
    category: "Machine Learning",
    language: "Python / Keras",
    featured: false,
    description:
      "MIT-BIH ECG heartbeat arrhythmia classifier with a Streamlit waveform explorer alongside a Keras Airline Delay multi-class DNN.",
    tags: ["Healthcare ML", "ECG", "Keras", "Streamlit"]
  },
  {
    name: "Designing LLM Apps Exercises",
    repo: "Designing-llm-apps-exercises",
    url: "https://github.com/NadaHaimn/Designing-llm-apps-exercises",
    demo: null,
    category: "GenAI & NLP",
    language: "Jupyter Notebook",
    featured: false,
    description:
      "Hands-on implementations covering prompt engineering, RAG, tool calling, AI agents, and evaluation inspired by Designing Large Language Model Applications.",
    tags: ["LLMs", "Agents", "RAG", "Evaluation"]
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
      "Customer churn classifier comparing Decision Tree, XGBoost, and Random Forest (81.2% accuracy) on Telco customer data, deployed as an interactive Streamlit app.",
    tags: ["Random Forest", "XGBoost", "Scikit-learn", "Streamlit"]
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
      "End-to-end diabetes risk prediction using Logistic Regression with anomaly handling, outlier removal, EDA visualizations, and a live Streamlit web app.",
    tags: ["Logistic Regression", "Scikit-learn", "Streamlit", "Healthcare ML"]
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
      "RESTful social media backend built with FastAPI supporting user accounts, authentication, post CRUD operations, and voting.",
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
      "Web-based text-to-avatar interface for translating text into visual sign language avatar animations.",
    tags: ["JavaScript", "Avatar", "Accessibility"]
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
      "Python desktop application for real-time image loading, custom filtering, and geometric transformations built from first principles.",
    tags: ["Image Processing", "Python", "Desktop App"]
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
      "Supervised machine learning pipeline for predicting heart disease risk from clinical features.",
    tags: ["Classification", "Healthcare ML", "Scikit-learn"]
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
      "Pure Python & NumPy implementation of neural network forward propagation, backpropagation, and gradient updates without deep learning frameworks.",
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
      "Clean implementation of linear regression using Python and gradient descent from scratch.",
    tags: ["Machine Learning", "Gradient Descent", "Python"]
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
      "Automated Python web scraper and interactive Streamlit app for scraping, filtering, visualizing, and exporting Wuzzuf job listings to CSV.",
    tags: ["Web Scraping", "Python", "Streamlit", "Data Collection"]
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
      "Python web scraper and Streamlit app collecting football match details (teams, scores, times, championships) by date from YallaKora with Arabic-ready CSV export.",
    tags: ["Web Scraping", "Python", "Streamlit", "CSV"]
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
      "Curated solutions to LeetCode data structures and algorithms problems in Python3 for AI and software engineering.",
    tags: ["DSA", "Algorithms", "Python3"]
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
      "Interactive C++ OpenGL computer graphics scene demonstrating core rendering, lighting, and geometric modeling concepts.",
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
      "Classic Tic-Tac-Toe (XO) game implemented with clean Object-Oriented Programming principles in Python.",
    tags: ["Python", "OOP", "Game"]
  }
];

const CATEGORIES = [
  "All",
  "Live Demos",
  "Computer Vision",
  "GenAI & NLP",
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
    .map((p) => {
      const badgeLabel = p.demo && p.demo.includes("huggingface.co")
        ? "● Live HF Space"
        : "● Live Streamlit Demo";
      return `
      <article class="featured-card">
        <span class="live-badge">${badgeLabel}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="tag-list">
          ${p.tags.map((t) => `<span>${t}</span>`).join("")}
        </div>
        <div class="card-actions">
          <a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Launch Live Demo ↗</a>
          <a href="${p.url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">View Code</a>
        </div>
      </article>
    `;
    })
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
    const matchesCategory =
      activeCategory === "All"
        ? true
        : activeCategory === "Live Demos"
        ? Boolean(p.demo)
        : p.category === activeCategory;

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
          ${
            p.demo
              ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Live Demo ↗</a>`
              : ""
          }
          <a href="${p.url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">GitHub ↗</a>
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
  "Computer Vision & Deep Learning",
  "NLP & Generative AI (RAG & LLMs)",
  "End-to-End Machine Learning",
  "Arabic Sign Language AI"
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
const statDemos = document.getElementById("stat-demos");
if (statDemos) {
  statDemos.textContent = PROJECTS.filter((p) => p.demo).length;
}
document.getElementById("year").textContent = new Date().getFullYear();
renderFeatured();
renderFilters();
renderProjects();
