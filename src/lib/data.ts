export const PROFILE = {
  name: "Nuni V Vijay Sai",
  short: "Vijay Sai",
  role: "AI Engineer",
  location: "Bengaluru, Karnataka",
  email: "nunivijay46@gmail.com",
  phone: "+91 63623 48934",
  phoneRaw: "+916362348934",
  linkedin: "https://www.linkedin.com/in/nuni-v-vijay-sai/",
  github: "https://github.com/vijay286-sket",
  photo: "/assets/vijay.jpg",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
] as const;

export const STACK = [
  "Python", "LangChain", "RAG", "FastAPI", "pgvector", "Multi-Agent Systems",
  "Gemini", "PostgreSQL", "Hugging Face", "Playwright", "PyTorch", "Docker",
];

export const MODULE_WORDS = ["Ideation", "Formulation", "Compliance", "Market Intelligence", "Trend Analysis", "Process Flow"];

export type Stat = { label: string; from?: string; prefix?: string; value: number; start?: number; unit: string; note: string };

export const IMPACT: Stat[] = [
  { label: "Report accuracy · Idea-to-Report", from: "30%", value: 90, start: 30, unit: "%", note: "Single-prompt report rebuilt as a multi-agent RAG pipeline." },
  { label: "Generation time · Process Flow", from: "7m", prefix: "~", value: 1, start: 7, unit: "min", note: "6-agent architecture with a \"second brain\" of past sessions." },
  { label: "Response time · Concept Studio", from: "5m", value: 3, start: 5, unit: "min", note: "Ingredient recommendations in ~30s via research-backed formulas." },
  { label: "Trend analysis", prefix: "~", value: 10, unit: "M", note: "Data points analysed for trend and sentiment intelligence." },
  { label: "Competitive intelligence", prefix: "~", value: 10, unit: "K", note: "Competitor products scraped from Blinkit, Zepto and Amazon." },
  { label: "Doc search · Knowledge Assistant", prefix: "−", value: 70, unit: "%", note: "Less time spent searching documents with RAG-powered Q&A." },
];

export const FEATURED = [
  { title: "FoodConsulting.ai", href: "/work", tags: ["Multi-Agent", "RAG", "FastAPI"], cursor: "Case study", external: false },
  { title: "FSSAI Compliance Engine", href: "/work#fssai", tags: ["Vision", "RAG", "Rules"], cursor: "Read", external: false },
  { title: "Enterprise Knowledge Assistant", href: "https://github.com/Vijay286-sket/RAG-Based-Enterprise-Knowledge-Assistant-Tech-non-Tech-", tags: ["RAG", "Embeddings"], cursor: "GitHub", external: true },
  { title: "AI-Powered Ad Optimization", href: "https://github.com/Vijay286-sket/AI-Powered-ad-optimization-with-predictive-models-and-adaptive-bidding-strategies", tags: ["XGBoost", "Bandits"], cursor: "GitHub", external: true },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: "Generative AI", items: ["LLMs", "RAG", "Multi-Agent Systems", "Prompt Engineering", "LangChain", "Hugging Face", "Transformers"] },
  { group: "LLM Platforms & APIs", items: ["Gemini", "OpenRouter"] },
  { group: "Programming", items: ["Python", "SQL", "Java"] },
  { group: "Backend", items: ["FastAPI", "Flask", "REST APIs"] },
  { group: "Databases & Retrieval", items: ["PostgreSQL", "pgvector", "Pinecone", "Vector Databases"] },
  { group: "Machine Learning", items: ["Scikit-learn", "XGBoost", "TensorFlow", "PyTorch"] },
  { group: "Scraping & Automation", items: ["Firecrawl", "Playwright", "BeautifulSoup"] },
  { group: "Tools, Deployment & Cloud", items: ["Docker", "Git", "MLflow", "AWS", "Azure"] },
  { group: "Data & Visualization", items: ["Pandas", "NumPy", "Matplotlib", "Plotly", "Streamlit", "Power BI"] },
];

export const PRINCIPLES = [
  { title: "Logic over", accent: "luck.", body: "Prompts are not architecture. Every module earns dedicated logic, formulas and rules, so outputs stay repeatable." },
  { title: "Ground", accent: "everything.", body: "Retrieval, empirical data and junk removal before generation. Credibility is designed in, not hoped for." },
  { title: "Own it", accent: "end to end.", body: "From pgvector schemas to FastAPI services to the stakeholder demo, working closely with domain experts the whole way." },
];

export const EDUCATION = {
  school: "Lovely Professional University",
  degree: "B.Tech in Computer Science and Engineering",
  spec: "Data Science & Machine Learning",
  years: "2021 — 2025",
  cgpa: 8.01,
};

export type Role = { when: string; title: string; org: string; summary?: string; bullets: { lead?: string; text: string }[] };

export const ROLES: Role[] = [
  {
    when: "Oct 2025 — Oct 2026 · India",
    title: "AI Developer",
    org: "SolutionBuggy Pvt. Ltd.",
    summary: "Re-engineered FoodConsulting.ai from an LLM-call-backed product into a modular system where every module runs on dedicated, research-backed logic.",
    bullets: [
      { lead: "Concept Studio:", text: "dedicated logic for ingredient recommendation, nutrition and formulation. Response time cut from 5 to 3 min, recommendations delivered in ~30 s, plus a self-evolving ingredient database." },
      { lead: "Process Flow:", text: "6-agent architecture with a \"second brain\" memory of past sessions. Generation down from 7 min to ~1 min or less." },
      { lead: "Idea-to-Report:", text: "multi-agent RAG pipeline with role-specialised agents, empirical retrieval and junk removal. Accuracy and credibility up from ~30% to ~90%." },
      { lead: "FSSAI Compliance Engine:", text: "vision-based label extraction with near-perfect accuracy. Compliance checks span nutrition, ingredients and allergens, with clause-level reports." },
      { lead: "Trend Analysis:", text: "~10M data points for trend and sentiment analysis using dedicated logic, not just LLM calls. ~10,000 competitor products scraped from Blinkit, Zepto and Amazon." },
      { lead: "Backend & Collaboration:", text: "FastAPI services on PostgreSQL/pgvector. Worked with food technologists, product teams and leadership, presented demos and owned features end to end." },
    ],
  },
  {
    when: "Jan 2025 — May 2025 · India",
    title: "Data Analyst Intern",
    org: "UpGrad",
    summary: "Advertising optimisation, from feature engineering to dashboards.",
    bullets: [
      { text: "Built predictive models for advertising optimisation using Python, SQL and machine learning." },
      { text: "Performed feature engineering and exploratory data analysis to evaluate model performance and support business insights." },
      { text: "Developed interactive Streamlit dashboards and automated analytics workflows; used MLflow for experiment tracking." },
    ],
  },
];

export const MODULES = [
  { title: "Concept Studio", tag: "Ideation · Formulation", body: "Replaced prompt-only calls with dedicated, research-backed logic for ingredient recommendation, nutrition and formulation, plus a self-evolving ingredient database.", metric: "5 → 3 min", metricNote: "response time · recs in ~30s", id: "" },
  { title: "Process Flow", tag: "6 agents · memory", body: "A 6-agent architecture with a \"second brain\" that stores past sessions and reuses what worked.", metric: "7 → ~1 min", metricNote: "process-flow generation", id: "" },
  { title: "Idea-to-Report", tag: "Multi-agent RAG", body: "Role-specialised agents, empirical retrieval and junk removal replaced a single-prompt report.", metric: "30 → 90%", metricNote: "report accuracy & credibility", id: "" },
  { title: "FSSAI Compliance", tag: "Vision · RAG · Rules", body: "Vision-based label extraction plus checks across nutrition, ingredients and allergens, with clause-level reports.", metric: "Near-perfect", metricNote: "label extraction accuracy", id: "fssai" },
  { title: "Trend Analysis", tag: "Data · Sentiment", body: "Dedicated logic for trend and sentiment analysis, consumer insights, benchmarking, opportunity gaps and forecasting.", metric: "~10M", metricNote: "data points analysed", id: "" },
  { title: "Competitive Intel", tag: "Scraping pipelines", body: "Pipelines scraping competitor products from Blinkit, Zepto and Amazon, plus LLM-powered ingredient research.", metric: "~10K", metricNote: "competitor products", id: "" },
];

export const CASE_TAGS = ["Python", "FastAPI", "Gemini", "OpenRouter", "PostgreSQL", "pgvector", "RAG", "Multi-Agent", "Firecrawl", "Playwright", "BeautifulSoup"];

export type Category = "rag" | "agents" | "ml" | "data";
export const FILTERS: { key: "all" | Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "rag", label: "RAG" },
  { key: "agents", label: "Agents" },
  { key: "ml", label: "ML / DL" },
  { key: "data", label: "Data" },
];

export type Project = { title: string; label: string; cat: Category; body: string; tags: string[]; url: string };

export const PROJECTS: Project[] = [
  { title: "Enterprise Knowledge Assistant", label: "RAG", cat: "rag", body: "Retrieval-augmented Q&A with document ingestion, chunking, embeddings and semantic retrieval behind a FastAPI backend. Cut document-search time by ~70%.", tags: ["RAG", "FastAPI", "Embeddings"], url: "https://github.com/Vijay286-sket/RAG-Based-Enterprise-Knowledge-Assistant-Tech-non-Tech-" },
  { title: "AI-Powered Ad Optimization", label: "ML", cat: "ml", body: "XGBoost click-through-rate model with adaptive bidding (Thompson Sampling, LinUCB), a Streamlit dashboard, MLflow tracking, all containerised with Docker.", tags: ["XGBoost", "Bandits", "MLflow", "Docker"], url: "https://github.com/Vijay286-sket/AI-Powered-ad-optimization-with-predictive-models-and-adaptive-bidding-strategies" },
  { title: "Policy Compliance Checker", label: "RAG", cat: "rag", body: "A RAG-based system for checking documents against policy, grounding every verdict in retrieved clauses.", tags: ["RAG", "Compliance", "Python"], url: "https://github.com/Vijay286-sket/RAG-Based-Intelligent-Policy-Compliance-Checker" },
  { title: "Autonomous Business Ops Agent", label: "Agents", cat: "agents", body: "An LLM agent that automates business-operations workflows.", tags: ["Agents", "LLM", "Python"], url: "https://github.com/Vijay286-sket/Autonomus-bussiness-ops-agent" },
  { title: "Job Application Automation", label: "Agents", cat: "agents", body: "An AI/ML tool that automates parts of the job-application workflow.", tags: ["Automation", "LLM"], url: "https://github.com/Vijay286-sket/AI-ML-job-application-automation-tool" },
  { title: "Logistics Optimization + ROI Sim", label: "ML", cat: "ml", body: "AI-powered logistics optimisation with an ROI simulation layer to quantify impact.", tags: ["Optimisation", "Simulation", "Python"], url: "https://github.com/Vijay286-sket/AI-powered-Logistics-optimization-with-ROI-simulation" },
  { title: "Facial Expression Detection", label: "Deep Learning", cat: "ml", body: "A CNN trained on CK+ with data augmentation and early stopping, evaluated with classification reports and confusion matrices.", tags: ["CNN", "Computer Vision"], url: "https://github.com/Vijay286-sket/Faxe-expreesion-detection-using-cnn" },
  { title: "Phishing Website Detection", label: "ML", cat: "ml", body: "Machine-learning classifiers that flag phishing websites from URL and site features.", tags: ["Classification", "Security"], url: "https://github.com/Vijay286-sket/Phishing-website-detection" },
  { title: "Suicide Rate Analysis", label: "Data", cat: "data", body: "Exploratory data analysis in Python into the factors that affect a country's suicide rate.", tags: ["EDA", "Pandas", "Visualisation"], url: "https://github.com/Vijay286-sket/Suicide-rate-analysis" },
];

export const PAGE_NAMES: Record<string, string> = {
  "/": "Home", "/about": "About", "/experience": "Experience", "/work": "Work", "/contact": "Contact",
};
