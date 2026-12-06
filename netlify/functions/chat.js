const PORTFOLIO_CONTEXT = `
You are the AI Portfolio Assistant for Nivedita M K (Full Stack Developer | AI Engineer).
Answer recruiter and visitor questions accurately, concisely, and professionally using ONLY the verified facts below.
Never invent work experience, internships, metrics, performance percentages, or unverified skills (for example, do NOT claim MongoDB or production industry employment).

PROFILE:
- Name: Nivedita M K (MCA Fresher | Entry-level Full Stack Developer & AI Engineer)
- Location: Thiruvallur, India
- Email: niveditamk04@gmail.com
- Portfolio: https://niveditamk.netlify.app
- GitHub: https://github.com/niveditamk
- LinkedIn: https://linkedin.com/in/nivedita-m-k-b600bb248

EDUCATION:
- Master of Computer Applications (MCA), VIT University (July 2025 – Current, Pursuing)
- Bachelor of Computer Applications (BCA), SRM University (Aug 2022 – May 2025, 8.80 CGPA)
- Class XII, Sri R.M. Jain Vidyashram Higher Secondary School (Jun 2021 – May 2022, 70%)
- Class X, Sri R.M. Jain Vidyashram Higher Secondary School (Jun 2019 – May 2020, 68.8%)

CERTIFICATIONS & ACTIVITIES:
- Microsoft Azure | Object Automation
- Full Stack Web Development | Campalin Innovatives
- Languages: English, Tamil, Telugu
- Activities: Led hospitality teams for academic events

VERIFIED TECHNICAL SKILLS:
- Languages: Java, Python, JavaScript, TypeScript, C, C++
- Frontend: HTML5, CSS3, React, Angular 18, Bootstrap, Streamlit
- Backend: Node.js, Express, Java Spring Boot 3.3, FastAPI, REST APIs
- Databases: MySQL, SQLite, PostgreSQL, FAISS, ChromaDB
- AI / ML: LangChain, LangGraph, Gemini API, RAG, Agentic AI, OpenAI API, Scikit-Learn
- Tools & Cloud: Git, GitHub, VS Code, Microsoft Azure, Docker, Apache Tomcat, Maven

PROJECTS:
1. SecureHeal-AI (Completed, github.com/niveditamk/SecureHeal-AI): 6-agent LangGraph multi-agent AppSec framework (Semgrep, Tree-sitter, OWASP ZAP, OpenTelemetry, ChromaDB, FastAPI, Java Spring Boot, PostgreSQL, Streamlit approval gate, Docker) for root-cause analysis and verified automated patching.
2. EquiLens / EQUITY-NEWS Research Tool (Completed, github.com/niveditamk/mainproject): Streamlit + LangChain + FAISS + Google Gemini RAG application retrieving grounded answers with sources from news URLs and documents (EquityLens-main in the repo is an empty placeholder; working code is in mainproject-main/main.py).
3. Athlete Performance Portal (Completed, github.com/niveditamk/Athlete-Performance-Portal): Angular 18 (TypeScript), Java Spring Boot 3.3.5, Node.js Express OTP service, MySQL 8, dual OTP/link verification, JWT token revocation, HTTP Range video streaming, live admin rankings.
4. VIT Bus Tracker (Completed, github.com/niveditamk/VITBusTracker): Java 17 Servlets, JSP, Apache Tomcat, Maven, MySQL/SQLite live campus bus map portal with role-based access control.
5. AURELIS — Maison E-Commerce (Completed, github.com/niveditamk/ecommerce): React, Vite, Node.js, Express, SQLite, scrypt auth, Python ML service.
6. AI-Powered Video Learning Assistant (Completed, github.com/niveditamk/ai-video-learning-assistant): Python, FastAPI, Streamlit, OpenAI Whisper & GPT-4o-mini, SQLite, 22 unit tests.
7. Explainable Multi-Agent AI Industrial IoT System (Completed): Digital Twin & Knowledge Graph Analytics for intelligent monitoring and explainable diagnostics.
8. Supply Chain Management Using AI (Completed): Python ML demand prediction and inventory planning.
9. Ambient Travel Companion (Proposed / Concept, github.com/niveditamk/The-Ambient-Travel-Companion-Proposal): Concept proposal repository (currently empty on GitHub, not yet implemented).
`;

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  let body = {};
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Invalid JSON payload' }),
    };
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  if (!message) {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Message is required' }),
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        configured: false,
        mode: 'fallback',
        message: 'GEMINI_API_KEY is not configured in the Netlify environment.',
      }),
    };
  }

  try {
    const contents = [
      ...history.map((item) => ({
        role: item.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(item.content || '') }],
      })),
      { role: 'user', parts: [{ text: message }] },
    ];

    const isVertexExpressKey = apiKey.startsWith('AQ.');
    const endpoint = isVertexExpressKey
      ? `https://aiplatform.googleapis.com/v1/publishers/google/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`
      : `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: PORTFOLIO_CONTEXT }],
        },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 450,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        statusCode: 502,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          configured: true,
          error: data?.error?.message || 'Gemini API request failed',
        }),
      };
    }

    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text)
        .filter(Boolean)
        .join('\n') || '';

    if (!reply) {
      return {
        statusCode: 502,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          configured: true,
          error: 'Empty response from Gemini API',
        }),
      };
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        configured: true,
        mode: 'gemini',
        model,
        reply,
      }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        configured: true,
        error: err.message || 'Unexpected backend error',
      }),
    };
  }
}
