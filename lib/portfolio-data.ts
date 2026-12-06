export const education = {
  institution: "Vellore Institute of Technology",
  degree: "B.Tech. Computer Science and Engineering",
  location: "Chennai, Tamil Nadu, India",
  period: "2023–2027",
  cgpa: "8.64 CGPA",
}

export const focusGroups = [
  {
    label: "Programming",
    skills: ["Python", "C++", "SQL"],
  },
  {
    label: "Machine learning",
    skills: ["PyTorch", "Scikit-learn", "XGBoost", "Deep learning"],
  },
  {
    label: "Generative AI",
    skills: ["LangChain", "RAG", "Embeddings", "LangGraph"],
  },
  {
    label: "Backend & systems",
    skills: ["FastAPI", "REST APIs", "Docker", "Linux"],
  },
  {
    label: "Data & databases",
    skills: ["MySQL", "PostgreSQL", "FAISS", "SQLAlchemy"],
  },
]

export const now = {
  current: "Final-year Computer Science student at VIT Chennai.",
  building: "Practical ML and AI-powered software systems.",
  exploring: "Production AI engineering, model evaluation, backend infrastructure, and system design.",
}

export const experience = {
  company: "Samsung R&D Institute India",
  role: "PRISM Research Intern (Remote)",
  period: "September 2025 – January 2026",
  introduction:
    "Owned the Stage-2 Multi-Exposure Fusion module for a lightweight HDR-to-SDR imaging pipeline, from design through implementation and evaluation.",
  contributions: [
    "Generated and encoded five virtual RAW exposures, then implemented adaptive fusion using noise-guided attention.",
    "Built a learnable exposure-selection mechanism combining per-pixel noise estimates with attention weighting to balance noise suppression and shadow-detail recovery.",
    "Evaluated more than ten candidate architectures within a strict 500K-parameter budget, considering latency, memory, and deployment constraints.",
    "Evaluated reconstruction quality with PSNR, SSIM, and LPIPS alongside on-device constraints.",
  ],
  focus: [
    "HDR → SDR",
    "Multi-exposure fusion",
    "Noise-guided attention",
    "PSNR · SSIM · LPIPS",
    "Latency · memory · deployment",
  ],
}

export type ProjectVisual = {
  src: string
  alt: string
  caption: string
  aspectRatio?: number
  fullSizeLabel?: string
}

export type ProjectMetric = {
  value: string
  label: string
  context: string
}

export type Project = {
  number: string
  title: string
  discipline: string
  status: string
  summary: string
  repository: string
  liveDemo?: string
  visuals: ProjectVisual[]
  technologies: string[]
  metrics?: ProjectMetric[]
  highlights: string[]
  limitation: string
  caseStudy: { heading: string; body: string }[]
}

export const projects: Project[] = [
  {
    number: "01",
    title: "RiskStream",
    discipline: "Real-time fraud detection & risk scoring",
    status: "Local implementation · not a live payments service",
    summary:
      "A traditional-ML risk scoring system built around the full local workflow: data validation, point-in-time features, model training, an inference API, streaming infrastructure, and observability.",
    repository: "https://github.com/KkaushikK18/RiskStream",
    visuals: [
      {
        src: "/projects/riskstream-architecture.svg",
        alt: "Architecture illustration showing validated transaction data and point-in-time features feeding model training, followed by a local FastAPI scoring service connected to PostgreSQL, Redis, Redpanda, Prometheus, and Grafana.",
        aspectRatio: 1.6,
        caption: "System map · architecture illustration based on the repository documentation",
        fullSizeLabel: "View full-size diagram",
      },
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "LightGBM",
      "XGBoost",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Redpanda",
      "Docker",
      "MLflow",
      "Prometheus",
      "Grafana",
    ],
    metrics: [
      {
        value: "0.556",
        label: "IEEE-CIS test PR-AUC",
        context: "Offline benchmark · anonymized e-commerce data",
      },
      {
        value: "0.910",
        label: "IEEE-CIS test ROC-AUC",
        context: "Feature version 1.1 · test set used in two version runs",
      },
    ],
    highlights: [
      "Point-in-time feature engineering with shared offline and online calculations and a parity check.",
      "Chronological training/evaluation pipeline with calibration, decision thresholds, and MLflow-tracked experiments.",
      "FastAPI scoring service backed by PostgreSQL, Redis online features, and Redpanda event streaming.",
      "Docker Compose environment with documented Prometheus/Grafana observability.",
    ],
    limitation:
      "PaySim is simulated and its unusually high scores are driven by simulator-specific patterns, not evidence of real-world fraud detection. IEEE-CIS is evaluated offline; the test set was used across two feature-version runs. Retraining, canary/cloud deployment, and load testing remain roadmap work.",
    caseStudy: [
      {
        heading: "Problem",
        body: "Build a reproducible risk-scoring workflow where transaction history, feature calculations, model evaluation, and serving behavior stay aligned over time.",
      },
      {
        heading: "System",
        body: "Validated data and chronological splits feed point-in-time feature generation and model training. A versioned model bundle is served by FastAPI; the local environment adds PostgreSQL, Redis, Redpanda, and Prometheus/Grafana.",
      },
      {
        heading: "Evaluation",
        body: "The repository reports 0.556 test PR-AUC and 0.910 ROC-AUC for an offline IEEE-CIS run. It also documents that the test set was evaluated for two feature versions, which limits how the number should be interpreted.",
      },
      {
        heading: "Limits & next work",
        body: "PaySim results are simulator-specific and are not transferable to real payment fraud. The project is a local engineering environment, not a deployed payment-processing service; retraining, canary rollout, load testing, and cloud infrastructure are listed as future work.",
      },
    ],
  },
  {
    number: "02",
    title: "Enterprise Text-to-SQL Agentic AI Platform",
    discipline: "Schema-aware natural-language-to-SQL",
    status: "Spider-adapted benchmark · 150 queries",
    summary:
      "An agentic platform that translates natural-language questions into SQL using schema-aware retrieval, multi-agent orchestration, query validation, and an analytics interface.",
    repository: "https://github.com/KkaushikK18/Text2SQL-using-LLMs-RAG-and-Vector-DBs",
    visuals: [
      {
        src: "/projects/text2sql-architecture.svg",
        alt: "Architecture illustration showing a four-node LangGraph workflow, four schema-retrieval layers, SQL validation, a 19-table benchmark database, and a React analytics dashboard.",
        aspectRatio: 1.6,
        caption: "System map · architecture illustration based on the repository README",
        fullSizeLabel: "View full-size diagram",
      },
    ],
    technologies: [
      "Python",
      "LangGraph",
      "LangChain",
      "FAISS",
      "FastAPI",
      "React",
      "Docker",
    ],
    metrics: [
      {
        value: "89.4%",
        label: "Execution accuracy",
        context: "150-query Spider-adapted benchmark",
      },
      {
        value: "310 ms",
        label: "Median latency",
        context: "Reported benchmark result",
      },
      {
        value: "−68.4%",
        label: "Token usage",
        context: "Compared with full-context retrieval baseline",
      },
      {
        value: "76.5%",
        label: "Self-correction recovery",
        context: "Initially failing queries recovered in the reported evaluation",
      },
    ],
    highlights: [
      "Four-node LangGraph ReAct workflow over a 19-table schema.",
      "Four retrieval layers: query reformulation, dual FAISS indices, a semantic glossary, and selective schema retrieval.",
      "React analytics dashboard described in the resume, with charts, KPI cards, CSV export, and a benchmark interface.",
      "sqlparse statement and keyword checks reject multiple statements and common destructive keywords.",
    ],
    limitation:
      "These are project-reported results on a 150-query Spider-adapted benchmark, not a universal accuracy guarantee. The SQL checks are prototype guardrails, not a complete security proof; no hosted demo is listed in the repository.",
    caseStudy: [
      {
        heading: "Problem",
        body: "Natural-language questions need to become executable SQL without losing schema context, business definitions, or basic query safety checks.",
      },
      {
        heading: "System",
        body: "A four-node LangGraph ReAct workflow connects planning/retrieval, SQL generation, review/execution, and analysis. Retrieval combines reformulated queries, two FAISS indices, a semantic glossary, and selective schema context.",
      },
      {
        heading: "Evaluation",
        body: "The resume reports 89.4% execution accuracy on 150 Spider-adapted queries, 310 ms median latency, a 68.4% token reduction, and 76.5% recovery of initially failing queries. These describe that benchmark setup only.",
      },
      {
        heading: "Safety & limits",
        body: "The repository's validator uses sqlparse statement splitting and flattened-token keyword checks. This is useful defense-in-depth for the prototype, but should not be presented as a complete SQL security boundary.",
      },
    ],
  },
  {
    number: "03",
    title: "Deep Learning Based Image Forgery Detection",
    discipline: "Computer vision · image manipulation detection",
    status: "Evaluated on CASIA 2.0 + Columbia · ~13K images",
    summary:
      "A dual-stream ResNet-50 image manipulation detection tool that combines RGB content with Error Level Analysis (ELA), with Grad-CAM visualisations for model interpretation.",
    repository: "https://github.com/KkaushikK18/Image-Forgery-Detection",
    visuals: [
      {
        src: "/projects/image-forgery-ela.png",
        alt: "Repository ELA example showing an original image, a recompressed version, and an enhanced ELA difference map.",
        caption: "Repository visual · ELA preprocessing example",
      },
      {
        src: "/projects/image-forgery-gradcam.png",
        alt: "Repository Grad-CAM example showing an input image, its heatmap, and an overlay from the image manipulation detection model.",
        caption: "Repository visual · Grad-CAM example",
      },
    ],
    technologies: [
      "Python",
      "PyTorch",
      "ResNet-50",
      "ELA",
      "Grad-CAM",
      "Streamlit",
    ],
    metrics: [
      {
        value: "84.39%",
        label: "Test accuracy",
        context: "Combined CASIA 2.0 + Columbia evaluation",
      },
      {
        value: "89.26%",
        label: "Forged-image recall",
        context: "Reported held-out test split",
      },
    ],
    highlights: [
      "Six-channel RGB + ELA input with a modified ResNet-50 backbone.",
      "Transfer learning, layer freezing, Mixup, label smoothing, and class-weighted loss.",
      "Grad-CAM overlays provide a visual aid for inspecting model attention.",
    ],
    limitation:
      "This is an image manipulation detection tool, not definitive forensic proof. ELA is less informative for lossless formats such as PNG and TIFF, and the reported results are tied to the combined benchmark datasets.",
    caseStudy: [
      {
        heading: "Approach",
        body: "The input pipeline concatenates RGB and ELA into six channels for a modified ResNet-50. Transfer learning and class-imbalance techniques support training; Grad-CAM provides a post-hoc view of model attention.",
      },
      {
        heading: "Evaluation",
        body: "The repository reports 84.39% test accuracy and 89.26% forged-image recall on a combined CASIA 2.0 and Columbia benchmark of approximately 13K images.",
      },
      {
        heading: "Limits",
        body: "ELA is compression-dependent and weak on lossless image formats. Grad-CAM is an interpretation aid, not proof that an image has been manipulated or that the model's highlighted region is forensically conclusive.",
      },
    ],
  },
  {
    number: "04",
    title: "SentinAI",
    discipline: "Behavioral anomaly detection for cybersecurity",
    status: "Synthetic enterprise telemetry · research prototype",
    summary:
      "A cybersecurity anomaly detection project that compares classical and sequence-aware models on generated enterprise activity, with explainability and an interactive dashboard.",
    repository:
      "https://github.com/KkaushikK18/Sentin-AI-AI-Powered-Behavior-Anamoly-Detection",
    liveDemo: "https://behavior-anamoly-detection.streamlit.app/",
    visuals: [
      {
        src: "/projects/sentinai-overview.png",
        alt: "Screenshot from SentinAI's Global Threat Overview Streamlit dashboard, showing event totals and charts over synthetic telemetry.",
        caption: "Live-project repository screenshot · synthetic telemetry",
      },
    ],
    technologies: [
      "PyTorch",
      "GRU",
      "LSTM",
      "Transformer",
      "Isolation Forest",
      "SHAP",
      "Gemini",
      "Streamlit",
    ],
    highlights: [
      "Behavioral feature engineering and sequence-aware GRU, LSTM, and Transformer comparisons.",
      "Classical Isolation Forest and One-Class SVM baselines.",
      "SHAP-based explanations and Gemini-assisted incident reporting in the dashboard.",
    ],
    limitation:
      "The repository's enterprise telemetry is synthetic. Model results should not be read as validation on real enterprise security traffic.",
    caseStudy: [
      {
        heading: "System",
        body: "Generated activity is transformed into behavioral and rolling-window features, then evaluated with classical anomaly baselines and PyTorch sequence models. The Streamlit dashboard exposes investigation views, SHAP explanations, and Gemini-assisted incident reports.",
      },
      {
        heading: "Limits",
        body: "The events and attack patterns are simulated. This is a research prototype and its reported results do not establish performance on real enterprise telemetry.",
      },
    ],
  },
]

export const recognition = [
  {
    title: "AlgoConnect Hackathon",
    distinction: "1st Place",
  },
  {
    title: "Innovate for Impact Hackathon",
    distinction: "3rd Place",
  },
  {
    title: "Advanced GenAI Training and Certification",
    distinction: "IBM",
  },
]

export const contactLinks = [
  {
    label: "GitHub",
    value: "github.com/KkaushikK18",
    href: "https://github.com/KkaushikK18",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/18kaushik",
    href: "https://www.linkedin.com/in/18kaushik",
  },
]

export const emailAddress = "kaushikk06703@gmail.com"
export const resumePath = "/resume.pdf"
