export const PROFILE = {
  name: 'Nivedita M K',
  title: 'Full Stack Developer | AI Engineer',
  roles: [
    'Full Stack Developer',
    'AI & Multi-Agent Engineer',
    'RAG Systems Builder',
    'MCA Candidate @ VIT',
  ],
  location: 'Thiruvallur, India',
  email: 'niveditamk04@gmail.com',
  whatsappUrl:
    'https://wa.me/919629117780?text=Hi%20Nivedita,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!',
  githubUsername: 'niveditamk',
  githubUrl: 'https://github.com/niveditamk',
  linkedinUrl: 'https://linkedin.com/in/nivedita-m-k-b600bb248',
  linkedinHandle: 'linkedin.com/in/nivedita-m-k-b600bb248',
  instagramUrl: 'https://instagram.com/__nivi_diaries__',
  portfolioUrl: 'https://niveditamk.netlify.app',
  resumePdfPath: '/assets/nivedita_resume.pdf',
  resumeFileName: 'Nivedita_MK_Resume.pdf',
  avatarPath: '/assets/avatar.jpg',
  intro:
    'MCA candidate at VIT University and BCA graduate (8.80 CGPA, SRM University) building full-stack web platforms and multi-agent AI applications with Java Spring Boot, Angular, Node.js, Python, RAG, and Microsoft Azure.',
};

export const ABOUT_INFO = {
  mcaSummary:
    'Currently pursuing a Master of Computer Applications (MCA) at VIT University (July 2025 – Present), focusing on advanced computing, scalable software engineering, and applied AI systems.',
  bcaSummary:
    'Completed a Bachelor of Computer Applications (BCA) at SRM University (Aug 2022 – May 2025) with an 8.80 CGPA, establishing strong fundamentals in data structures, algorithms, databases, and computer networks.',
  objective:
    'Seeking entry-level Full Stack Developer and AI Engineer opportunities to contribute to reliable backend architectures, responsive web applications, and production-ready intelligent systems while continuously learning.',
  highlights: [
    'Full-stack web development across Java Spring Boot, Angular, Node.js, Express, and Python FastAPI',
    'AI engineering with Retrieval-Augmented Generation (RAG), LangChain, LangGraph, FAISS, and Gemini API',
    'Database design and persistence with MySQL, PostgreSQL, and SQLite',
    'Cloud foundations with Microsoft Azure certification and containerized workflows using Docker',
    'Academic leadership: Led hospitality teams for university events; fluent in English, Tamil, and Telugu',
  ],
};

// Verified skills strictly backed by existing projects or resume
export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    accent: 'purple',
    skills: [
      { name: 'Java', note: 'Spring Boot, Servlets, JSP, Backend APIs' },
      { name: 'Python', note: 'FastAPI, LangGraph, LangChain, AI Pipelines' },
      { name: 'JavaScript', note: 'ES6+, Frontend UI, Node.js & Express' },
      { name: 'TypeScript', note: 'Angular 18 & Typed Application Config' },
      { name: 'C', note: 'Core Systems & Algorithmic Foundations' },
      { name: 'C++', note: 'Data Structures & Object-Oriented Design' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'cyan',
    skills: [
      { name: 'HTML5', note: 'Semantic Structure & Accessible Markup' },
      { name: 'CSS3', note: 'Responsive Grid, Flexbox & Glassmorphism UI' },
      { name: 'JavaScript', note: 'Interactive Web Flows & Async API Calls' },
      { name: 'React', note: 'Component Architecture & Storefront UI' },
      { name: 'Angular', note: 'Angular 18 Standalone Components & Guards' },
      { name: 'Bootstrap & Streamlit', note: 'Rapid Interfaces & AI Dashboards' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    accent: 'violet',
    skills: [
      { name: 'Node.js', note: 'Microservices & OTP Authentication Service' },
      { name: 'Express', note: 'REST APIs, Session & Storefront Backend' },
      { name: 'Java', note: 'Enterprise Backend Services & JDBC' },
      { name: 'Spring Boot', note: 'Spring Boot 3.3, JPA, BCrypt & JWT Auth' },
      { name: 'FastAPI', note: 'Async Python APIs & AI Service Endpoints' },
      { name: 'REST APIs', note: 'Role-Based Access & HTTP Range Streaming' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    accent: 'cyan',
    skills: [
      { name: 'MySQL', note: 'Relational Schemas, Migrations & Queries' },
      { name: 'SQLite', note: 'Lightweight Local Persistence & App Storage' },
      { name: 'PostgreSQL', note: 'SQLAlchemy Persistence in SecureHeal-AI' },
      { name: 'FAISS & ChromaDB', note: 'Vector Indexing & Semantic Similarity Search' },
    ],
  },
  {
    id: 'ai',
    title: 'AI / Machine Learning',
    accent: 'purple',
    skills: [
      { name: 'LangChain', note: 'Document Loaders, Splitters & Retrieval Chains' },
      { name: 'Gemini API', note: 'Embeddings & Generative QA Integration' },
      { name: 'FAISS', note: 'Dense Vector Retrieval for RAG Applications' },
      { name: 'RAG', note: 'Source-Grounded Document & News Retrieval' },
      { name: 'Agentic AI', note: '6-Agent LangGraph Self-Healing Orchestration' },
      { name: 'Python AI Tools', note: 'OpenAI Whisper/GPT, Scikit-Learn & Streamlit' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Platforms',
    accent: 'violet',
    skills: [
      { name: 'Git', note: 'Version Control & Branching Workflows' },
      { name: 'GitHub', note: 'Source Hosting & Collaborative Repositories' },
      { name: 'VS Code', note: 'Primary Development & Debugging IDE' },
      { name: 'Microsoft Azure', note: 'Cloud Computing & Azure Certification' },
      { name: 'Docker', note: 'Containerized Multi-Service Deployments' },
      { name: 'Apache Tomcat & Maven', note: 'Java WAR Builds & Servlet Hosting' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'secureheal',
    title: 'SecureHeal-AI',
    subtitle: 'AI-Based Self-Healing Software Engineering',
    category: 'AI & Agentic Systems',
    status: 'Completed',
    image: null,
    coverLabel: 'Multi-Agent AppSec',
    githubUrl: 'https://github.com/niveditamk/SecureHeal-AI',
    liveUrl: null,
    summary:
      'Attack-context-aware multi-agent framework for causal root-cause analysis, security-constrained automated program repair, and human-verified self-healing of cloud-native applications and APIs.',
    problem:
      'Modern cloud-native APIs face complex vulnerability classes (such as injection, SSRF, path traversal, and broken authorization) where traditional static alerts lack runtime attack context and automated patches risk breaking functional tests.',
    solution:
      'Orchestrates 6 specialized LangGraph agents combining static analysis (Semgrep, Tree-sitter), runtime telemetry (OpenTelemetry, OWASP ZAP), and ChromaDB retrieval to diagnose root causes, generate constrained patches, verify with Pytest/JUnit, and enforce a Streamlit Human Approval Gate.',
    technologies: [
      'Python',
      'LangGraph',
      'LangChain',
      'FastAPI',
      'Java Spring Boot',
      'ChromaDB',
      'PostgreSQL',
      'Streamlit',
      'Docker',
    ],
    features: [
      '6-agent LangGraph pipeline: Threat Detection, Root Cause, Context Intelligence, Repair Generation, Patch Verification, and Recovery/Governance',
      'Targets CWE-89, CWE-79, CWE-862, CWE-918, CWE-22, CWE-78, CWE-502, and CWE-798 across Python FastAPI and Java Spring Boot target services',
      'Automated test validation using Pytest and JUnit prior to patch approval',
      'Streamlit Human Approval Gate backed by PostgreSQL and Docker Compose',
    ],
    architecture: [
      { step: '1. Ingestion', label: 'Semgrep + OWASP ZAP + OpenTelemetry', detail: 'Captures vulnerability findings & attack traces' },
      { step: '2. Diagnosis', label: 'LangGraph Root-Cause Agents + ChromaDB', detail: 'Maps causal path across AST via Tree-sitter' },
      { step: '3. Repair & Verify', label: 'LLM Patch Generator + Pytest / JUnit', detail: 'Applies security-constrained patch & runs tests' },
      { step: '4. Governance', label: 'Streamlit Human Approval Gate + PostgreSQL', detail: 'Reviews diff before recovery deployment' },
    ],
  },
  {
    id: 'equilens',
    title: 'EquiLens / EQUITY-NEWS Research Tool',
    subtitle: 'AI Financial & Academic Research Assistant (RAG)',
    category: 'AI & Agentic Systems',
    status: 'Completed',
    image: '/assets/project_rag.jpg',
    coverLabel: 'LangChain + FAISS RAG',
    githubUrl: 'https://github.com/niveditamk/mainproject',
    liveUrl: null,
    summary:
      'Retrieval-Augmented Generation (RAG) research assistant built with Streamlit, LangChain, FAISS vector indexing, and Google Gemini to query ingested news URLs and academic documents with source citations.',
    problem:
      'Financial analysts and academic researchers spend excessive time manually scanning long news articles and research papers to extract verifiable answers.',
    solution:
      'Implemented an end-to-end RAG workflow in Python (`mainproject/main.py` and accompanying FAISS/retrieval notebooks) that loads URLs via UnstructuredURLLoader, splits text recursively, builds local FAISS vector indexes with Google Generative AI embeddings, and answers queries with citations.',
    technologies: [
      'Python',
      'LangChain',
      'Gemini API',
      'FAISS',
      'Streamlit',
      'Unstructured',
      'RAG',
    ],
    features: [
      'Multi-URL article ingestion and recursive text chunking',
      'Dense vector embedding and similarity indexing using FAISS',
      'Source-grounded question answering using RetrievalQAWithSourcesChain and Google Gemini',
      'Note: `EquityLens-main` inside the repo is a placeholder file; the working Streamlit RAG implementation is in `mainproject-main/main.py`',
    ],
    architecture: [
      { step: '1. Load & Split', label: 'UnstructuredURLLoader + Text Splitter', detail: 'Extracts and chunks news & document text' },
      { step: '2. Embed & Index', label: 'GoogleGenerativeAIEmbeddings + FAISS', detail: 'Persists dense vector index locally' },
      { step: '3. Retrieve & Answer', label: 'ChatGoogleGenerativeAI + RetrievalQA', detail: 'Generates grounded answers with sources' },
    ],
    hasInteractiveRagDemo: true,
  },
  {
    id: 'athlete-portal',
    title: 'Athlete Performance Portal',
    subtitle: 'Full-Stack Assessment, Video Streaming & Ranking Platform',
    category: 'Full Stack',
    status: 'Completed',
    image: null,
    coverLabel: 'Full-Stack Sports Platform',
    githubUrl: 'https://github.com/niveditamk/Athlete-Performance-Portal',
    liveUrl: null,
    summary:
      'Multi-service athlete evaluation platform combining an Angular 18 frontend, Java Spring Boot 3.3.5 backend, Node.js OTP microservice, and MySQL 8 database with HTTP Range video streaming.',
    problem:
      'Coordinating athlete video trials, secure verification, multi-level district/center hierarchies, and transparent scoring workflows requires tight security and efficient media delivery.',
    solution:
      'Architected a decoupled system with Angular 18 standalone components and role guards, Spring Boot REST APIs with JWT token revocation, a dedicated Node.js/Express HMAC-SHA256 OTP email microservice, and MySQL persistence.',
    technologies: [
      'Java 17',
      'Spring Boot 3.3.5',
      'Angular 18',
      'TypeScript',
      'Node.js',
      'Express',
      'MySQL 8',
      'JWT',
    ],
    features: [
      'Dual email verification (6-digit salted HMAC-SHA256 OTP + verification link) via Node.js/Nodemailer',
      'JWT authentication with database-backed logout revocation (`revoked_tokens` + `token_version`)',
      'District → Assessment Center → Participant hierarchy and live Admin Dashboard',
      '4-category trial video upload with progress tracking and HTTP Range streaming playback',
    ],
    architecture: [
      { step: '1. Frontend', label: 'Angular 18 + JWT Interceptor', detail: 'Role guards, upload progress & HTML5 Range player' },
      { step: '2. Auth & OTP', label: 'Node.js Express OTP Microservice', detail: 'Sends salted HMAC-SHA256 OTP via SMTP' },
      { step: '3. Core API', label: 'Java Spring Boot 3.3.5', detail: 'JWT revocation, scoring, rankings & video streaming' },
      { step: '4. Database', label: 'MySQL 8', detail: 'Relational schema for centers, athletes & scores' },
    ],
  },
  {
    id: 'vit-bus-tracker',
    title: 'VIT Bus Tracker (VITBusTracker)',
    subtitle: 'Campus Bus Tracking System — Live Map Portal',
    category: 'Full Stack',
    status: 'Completed',
    image: '/assets/project_bus.jpg',
    coverLabel: 'Campus Live Map Portal',
    githubUrl: 'https://github.com/niveditamk/VITBusTracker',
    liveUrl: null,
    summary:
      'Java Maven WAR web application running on Apache Tomcat with JSP views, role-based authentication, and campus bus stop geolocation tracking backed by MySQL and SQLite.',
    problem:
      'Students and commuters need a centralized campus portal to inspect bus stops, coordinates, and route status with role-based management.',
    solution:
      'Built a Java 17 Servlet and JSP application packaged via Apache Maven with Gson JSON serialization and a dual-compatible MySQL (`vitbus`) / SQLite schema storing authenticated user roles and stop coordinates (`lat`, `lon`).',
    technologies: [
      'Java 17',
      'JSP & Servlets',
      'Apache Tomcat',
      'Maven',
      'MySQL',
      'SQLite',
      'JavaScript',
      'HTML/CSS',
    ],
    features: [
      'Live campus bus stop map portal with latitude/longitude stop storage',
      'Role-based access control backed by the `users` table',
      'JSON data exchange via Gson and Maven WAR deployment scripts (`run.ps1`, `run.bat`)',
    ],
    architecture: [
      { step: '1. Presentation', label: 'JSP Views + HTML/CSS/JS', detail: 'Interactive campus map portal UI' },
      { step: '2. Web Tier', label: 'Java Servlets on Apache Tomcat', detail: 'Handles auth, role checks & Gson JSON APIs' },
      { step: '3. Persistence', label: 'MySQL / SQLite (`schema.sql`)', detail: 'Stores user roles and stop lat/lon coordinates' },
    ],
  },
  {
    id: 'aurelis-ecommerce',
    title: 'AURELIS — Maison E-Commerce Platform',
    subtitle: 'Full-Stack Storefront with Express API & ML Service',
    category: 'Full Stack',
    status: 'Completed',
    image: null,
    coverLabel: 'Full-Stack Storefront',
    githubUrl: 'https://github.com/niveditamk/ecommerce',
    liveUrl: null,
    summary:
      'Luxury e-commerce web application built with React and Vite, paired with a Node.js/Express REST backend, SQLite database, customer authentication, and a Python ML microservice.',
    problem:
      'Delivering a seamless shopping journey across browsing, cart state, GST tax calculation, checkout, order history, and returns requires synchronized client-server state.',
    solution:
      'Implemented a workspace monorepo (`client/`, `server/`, `ml-service/`) featuring 25 storefront routes, scrypt-hashed customer auth, file-backed SQLite persistence, and a read-only Python scikit-learn ML service.',
    technologies: [
      'React',
      'Vite',
      'JavaScript',
      'Node.js',
      'Express',
      'SQLite',
      'Python',
      'Scikit-Learn',
    ],
    features: [
      '25 client routes with server-backed cart, promotions, 18% GST checkout, orders, and returns',
      'Scrypt-hashed customer authentication and session persistence',
      'Isolated Python ML service reading SQLite safely in read-only mode',
    ],
    architecture: [
      { step: '1. Storefront', label: 'React + React Router + GSAP', detail: '25 routes & glassmorphism storefront UI' },
      { step: '2. API Server', label: 'Node.js + Express + SQLite', detail: 'Cart, checkout, promotions & scrypt auth' },
      { step: '3. ML Service', label: 'Python + NumPy + Scikit-Learn', detail: 'Read-only SQLite analytics & recommendations' },
    ],
  },
  {
    id: 'video-learning-assistant',
    title: 'AI-Powered Video Learning Assistant',
    subtitle: 'Course Content Summarizer & Interactive AI Tutor',
    category: 'AI & Agentic Systems',
    status: 'Completed',
    image: null,
    coverLabel: 'AI Video Intelligence',
    githubUrl: 'https://github.com/niveditamk/ai-video-learning-assistant',
    liveUrl: null,
    summary:
      'Python platform converting video, audio, YouTube links, and documents into synchronized timestamped captions, structured explanations, topic chapters, an AI tutor, and quizzes.',
    problem:
      'Long lecture recordings and educational videos are difficult to navigate, summarize, and revise interactively.',
    solution:
      'Built a modular Python pipeline powered by OpenAI Whisper ASR and GPT-4o-mini, exposed via both a FastAPI REST server and Streamlit UI with SQLite persistence and 22 unit tests.',
    technologies: [
      'Python',
      'FastAPI',
      'Streamlit',
      'OpenAI API',
      'SQLite',
      'Pytest',
      'Docker',
    ],
    features: [
      'Transcription and synchronized timestamped captions from video, audio, YouTube URLs, and docs',
      'Automatic topic chapters, visual concept cards, and 4-option grounded quizzes',
      'Interactive AI tutor assistant and Markdown/TXT/JSON/CSV exports',
    ],
    architecture: [
      { step: '1. Ingestion', label: 'Media / YouTube / Doc Loader + Whisper', detail: 'Produces timestamped transcripts' },
      { step: '2. Intelligence', label: 'Modular Summarizer + GPT-4o-mini', detail: 'Generates chapters, concept cards & quizzes' },
      { step: '3. Delivery', label: 'FastAPI + Streamlit + SQLite', detail: 'Interactive tutor UI, REST API & exports' },
    ],
  },
  {
    id: 'ambient-travel',
    title: 'Ambient Travel Companion',
    subtitle: 'Agentic AI Travel Coordination (Proposal)',
    category: 'Concept / Proposed',
    status: 'Proposed',
    image: null,
    coverLabel: 'Proposed AI Architecture',
    githubUrl: 'https://github.com/niveditamk/The-Ambient-Travel-Companion-Proposal',
    liveUrl: null,
    summary:
      'Proposed agentic AI travel coordination concept currently registered as a proposal repository on GitHub (`The-Ambient-Travel-Companion-Proposal`, repository currently empty awaiting implementation).',
    problem:
      'Travelers constantly juggle fragmented schedules, live transit updates, and itinerary adjustments across disconnected apps.',
    solution:
      'Proposed concept for an ambient, context-aware multi-agent travel coordinator. Listed transparently as a Proposed / Concept project because the GitHub repository currently contains no source code yet.',
    technologies: ['Agentic AI', 'Proposed Concept'],
    features: [
      'Concept stage: multi-agent itinerary & travel coordination architecture proposal',
      'Transparent status: repository is currently empty on GitHub and awaiting active implementation',
    ],
    architecture: [
      { step: 'Concept', label: 'Proposal Stage Only', detail: 'Repository initialized on GitHub; implementation not yet started' },
    ],
  },
  {
    id: 'industrial-iot',
    title: 'Explainable Multi-Agent AI Industrial IoT System',
    subtitle: 'Digital Twin & Knowledge Graph Analytics',
    category: 'AI & Agentic Systems',
    status: 'Completed',
    image: '/assets/project_industrial_iot.jpg',
    coverLabel: 'Digital Twin + KG',
    githubUrl: null,
    liveUrl: null,
    summary:
      'Designed an AI-based industrial intelligence system using Digital Twin modeling and Knowledge Graph Analytics for intelligent monitoring, prediction, and explainable decision-making.',
    problem:
      'Industrial equipment monitoring models often act as black boxes that alert operators without explaining underlying component relationships.',
    solution:
      'Combined Digital Twin asset state modeling with Knowledge Graph Analytics and multi-agent reasoning to support predictive monitoring and explainable diagnostics.',
    technologies: ['Digital Twin', 'Knowledge Graph', 'AI / ML', 'Industrial IoT'],
    features: [
      'Digital Twin operational state representation for industrial monitoring',
      'Knowledge Graph analytics for explainable decision-making and diagnostics',
      'Multi-agent AI coordination for monitoring and predictive reasoning',
    ],
    architecture: [
      { step: '1. Telemetry', label: 'Industrial IoT Sensors', detail: 'Streams equipment status signals' },
      { step: '2. Modeling', label: 'Digital Twin + Knowledge Graph', detail: 'Maps asset dependencies & state' },
      { step: '3. Reasoning', label: 'Multi-Agent Explainable AI', detail: 'Surfaces predictions with causal explanations' },
    ],
  },
  {
    id: 'supply-chain-ai',
    title: 'Supply Chain Management Using AI',
    subtitle: 'Demand Prediction & Inventory Planning System',
    category: 'AI & Agentic Systems',
    status: 'Completed',
    image: '/assets/project_supply_chain.jpg',
    coverLabel: 'ML Demand Forecasting',
    githubUrl: null,
    liveUrl: null,
    summary:
      'Developed a Python-based AI supply chain management system for demand prediction and inventory planning by analyzing supply and demand patterns to support efficient resource management.',
    problem:
      'Imbalanced inventory forecasting causes either stockouts or excess holding overhead across supply networks.',
    solution:
      'Built a Python AI/ML pipeline analyzing historical supply and demand patterns to forecast future demand and assist inventory planning decisions.',
    technologies: ['Python', 'AI / ML', 'Demand Prediction', 'Inventory Management'],
    features: [
      'Supply and demand pattern analysis using Python machine learning',
      'Demand prediction workflow to support inventory planning and resource allocation',
    ],
    architecture: [
      { step: '1. Data', label: 'Historical Supply & Demand Records', detail: 'Cleans & prepares time-series signals' },
      { step: '2. Forecast', label: 'Python ML Prediction Engine', detail: 'Estimates upcoming demand trends' },
      { step: '3. Planning', label: 'Inventory Allocation Insights', detail: 'Guides stock & resource decisions' },
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'VIT University',
    duration: 'July 2025 – Current',
    badge: 'Pursuing',
    badgeType: 'status',
    description:
      'Focuses on advanced computing, software engineering, and industry-ready technical skill development.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'SRM University',
    duration: 'Aug 2022 – May 2025',
    badge: '8.80 CGPA',
    badgeType: 'cgpa',
    description:
      'Built strong foundations in programming languages, databases, computer networks, and core IT concepts.',
  },
  {
    degree: 'Class XII (Higher Secondary)',
    institution: 'Sri R.M. Jain Vidyashram Higher Secondary School',
    duration: 'Jun 2021 – May 2022',
    badge: '70%',
    badgeType: 'score',
    description: null,
  },
  {
    degree: 'Class X (Secondary School)',
    institution: 'Sri R.M. Jain Vidyashram Higher Secondary School',
    duration: 'Jun 2019 – May 2020',
    badge: '68.8%',
    badgeType: 'score',
    description: null,
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Microsoft Azure | Object Automation',
    issuer: 'Microsoft Cloud Certification',
    type: 'cloud',
  },
  {
    title: 'Full Stack Web Development',
    issuer: 'Campalin Innovatives',
    type: 'code',
  },
  {
    title: 'Hospitality Team Leadership',
    issuer: 'Led hospitality teams for university academic events',
    type: 'leadership',
  },
];

export const CHAT_SUGGESTIONS = [
  'Tell me about Nivedita’s education',
  'What AI & Full Stack projects has she built?',
  'List her verified technical skills',
  'Explain SecureHeal-AI architecture',
  'How can I contact or download her resume?',
];

/**
 * Honest deterministic portfolio knowledge-base fallback used ONLY when
 * Gemini API credentials are not configured on the backend.
 */
export function generateLocalPortfolioReply(question) {
  const q = question.toLowerCase();

  if (q.includes('education') || q.includes('mca') || q.includes('bca') || q.includes('vit') || q.includes('srm') || q.includes('cgpa')) {
    return (
      'Nivedita M K is currently pursuing her Master of Computer Applications (MCA) at VIT University (July 2025 – Current). ' +
      'Previously, she completed her Bachelor of Computer Applications (BCA) at SRM University (Aug 2022 – May 2025) with an 8.80 CGPA, ' +
      'Class XII (70%), and Class X (68.8%) from Sri R.M. Jain Vidyashram Higher Secondary School.'
    );
  }

  if (q.includes('secureheal')) {
    return (
      'SecureHeal-AI (github.com/niveditamk/SecureHeal-AI) is a completed multi-agent software security framework using 6 LangGraph agents, ' +
      'Semgrep, Tree-sitter, OWASP ZAP, OpenTelemetry, ChromaDB, FastAPI, Java Spring Boot, PostgreSQL, and a Streamlit Human Approval Gate to diagnose and verify repairs for common API vulnerabilities.'
    );
  }

  if (q.includes('athlete')) {
    return (
      'Athlete Performance Portal (github.com/niveditamk/Athlete-Performance-Portal) is a full-stack application built with Angular 18 (TypeScript), ' +
      'Java Spring Boot 3.3.5, a Node.js/Express OTP email microservice, and MySQL 8. It supports dual OTP/link verification, JWT token revocation, HTTP Range video streaming, and live rankings.'
    );
  }

  if (q.includes('equilens') || q.includes('rag') || q.includes('research') || q.includes('mainproject')) {
    return (
      'EquiLens / EQUITY-NEWS Research Tool (github.com/niveditamk/mainproject) is a Python RAG application built with Streamlit, LangChain, FAISS vector indexing, and Google Gemini embeddings/LLM to ingest URLs and answer questions with cited sources. ' +
      'Note: `EquityLens-main` in that repository is a placeholder file, while the working application is in `mainproject-main/main.py`.'
    );
  }

  if (q.includes('ambient') || q.includes('travel') || q.includes('proposed')) {
    return (
      'The Ambient Travel Companion (github.com/niveditamk/The-Ambient-Travel-Companion-Proposal) is currently a Proposed / Concept entry — the GitHub repository is initialized as an empty proposal and does not contain implemented code yet.'
    );
  }

  if (q.includes('bus') || q.includes('vitbus')) {
    return (
      'VIT Bus Tracker (github.com/niveditamk/VITBusTracker) is a Java 17 Maven WAR web portal running on Apache Tomcat with JSP views, role-based access control, and MySQL/SQLite persistence for campus bus stops and coordinates.'
    );
  }

  if (q.includes('project') || q.includes('work') || q.includes('github') || q.includes('built')) {
    return (
      'Nivedita’s key completed projects include:\n' +
      '• SecureHeal-AI — 6-agent LangGraph self-healing AppSec framework (Python, FastAPI, Spring Boot, Docker)\n' +
      '• Athlete Performance Portal — Angular 18, Spring Boot, Node.js OTP service, MySQL\n' +
      '• EquiLens / EQUITY-NEWS Research Tool — Python, LangChain, FAISS, Gemini RAG\n' +
      '• VIT Bus Tracker — Java Servlets, JSP, Tomcat, MySQL/SQLite\n' +
      '• AURELIS E-Commerce Platform — React, Express, SQLite, Python ML\n' +
      '• AI-Powered Video Learning Assistant — Python, FastAPI, Streamlit, OpenAI, SQLite\n' +
      '• Explainable Multi-Agent AI Industrial IoT System & Supply Chain Management Using AI.\n' +
      '(Plus Ambient Travel Companion, which is marked Proposed/Concept.)'
    );
  }

  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('language')) {
    return (
      'Verified skills across Nivedita’s projects and resume:\n' +
      '• Languages: Java, Python, JavaScript, TypeScript, C, C++\n' +
      '• Frontend: HTML5, CSS3, React, Angular 18, Bootstrap, Streamlit\n' +
      '• Backend: Node.js, Express, Java Spring Boot, FastAPI, REST APIs\n' +
      '• Databases: MySQL, SQLite, PostgreSQL, FAISS, ChromaDB\n' +
      '• AI/ML: LangChain, LangGraph, Gemini API, RAG, Agentic AI\n' +
      '• Tools & Cloud: Git, GitHub, VS Code, Microsoft Azure, Docker, Apache Tomcat.'
    );
  }

  if (q.includes('cert') || q.includes('experience') || q.includes('fresher') || q.includes('career') || q.includes('role')) {
    return (
      'Nivedita is an MCA Fresher targeting entry-level Full Stack Developer and AI Engineer roles. She holds certifications in Microsoft Azure | Object Automation and Full Stack Web Development (Campalin Innovatives), and led hospitality teams for university academic events.'
    );
  }

  if (q.includes('contact') || q.includes('email') || q.includes('resume') || q.includes('hire') || q.includes('whatsapp') || q.includes('linkedin')) {
    return (
      'You can reach Nivedita at niveditamk04@gmail.com, connect via LinkedIn (linkedin.com/in/nivedita-m-k-b600bb248), GitHub (github.com/niveditamk), or the direct WhatsApp button on this page. ' +
      'Her 1-page PDF resume can be downloaded directly from the "Download Resume" button in the hero or navbar.'
    );
  }

  return (
    'I can answer questions about Nivedita M K’s education (MCA at VIT, BCA 8.80 CGPA at SRM), verified technical skills, full-stack & AI projects (SecureHeal-AI, Athlete Performance Portal, EquiLens RAG, VIT Bus Tracker, AURELIS), certifications, resume PDF, or contact details. Try asking about any of those topics!'
  );
}
