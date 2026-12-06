# Nivedita M K — Developer Portfolio

Interactive portfolio website for **Nivedita M K** (*Full Stack Developer | AI Engineer*).

## Features Implemented
- **Futuristic Dark Theme:** Obsidian black, deep violet, and cyan neon accents with frosted glassmorphism cards, scroll-reveal animations, and a hardware-friendly 3D perspective particle background (`src/components/ParticleBackground.jsx`).
- **Modular Sections:** Hero (with typing role animation), About Me, Categorized Technical Skills (`src/components/Skills.jsx`), Filterable Featured Projects with Case Study & Architecture Diagram Modals (`src/components/Projects.jsx`, `src/components/ProjectModal.jsx`), Live GitHub Activity feed (`src/components/GitHubActivity.jsx`), Education & Certifications (`src/components/Education.jsx`), Validated Contact form (`src/components/Contact.jsx`), and Resume Preview + PDF Download (`src/components/ResumeModal.jsx`).
- **AI Portfolio Assistant:** Interactive chat widget (`src/components/AIAssistant.jsx`) backed by `/api/chat` (`netlify/functions/chat.js` and optional `server/index.js`) using Google Gemini when `GEMINI_API_KEY` is configured, with a transparent local verified knowledge-base fallback when unconfigured.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. (Optional) Configure Gemini API key for the AI Assistant:
   ```bash
   cp .env.example .env
   # Edit .env and set GEMINI_API_KEY
   ```
3. Run frontend locally:
   ```bash
   npm run dev
   ```
4. (Optional) Run the local backend API server in a second terminal for live Gemini chat on `http://localhost:5000`:
   ```bash
   node server/index.js
   ```

## Updating Your Resume PDF
Replace the file at:
- `public/assets/nivedita_resume.pdf` (served at `/assets/nivedita_resume.pdf` for the Download Resume buttons).

## Production Build & Netlify Deployment
```bash
npm run build
```
`netlify.toml` is preconfigured with `command = "npm run build"`, `publish = "dist"`, `functions = "netlify/functions"`, and `/api/*` function routing.
To enable live Gemini responses in production, add `GEMINI_API_KEY` in Netlify Dashboard → **Site configuration → Environment variables**, then redeploy.
