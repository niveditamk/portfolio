import React from 'react';
import { Download, X } from 'lucide-react';
import { EDUCATION, PROFILE, PROJECTS } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
    >
      <div className="modal-container modal-container-resume" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close resume preview"
        >
          <X size={20} />
        </button>

        <div className="modal-resume-header">
          <h2 className="modal-name-title">NIVEDITA M K</h2>
          <div className="modal-fresher-tag">MCA FRESHER | FULL STACK DEVELOPER &amp; AI ENGINEER</div>
          <p className="modal-contact-details">
            {PROFILE.location.toUpperCase()} | {PROFILE.email}
            <br />
            <strong>LinkedIn:</strong> {PROFILE.linkedinHandle} | <strong>Portfolio:</strong>{' '}
            niveditamk.netlify.app | <strong>GitHub:</strong> github.com/{PROFILE.githubUsername}
          </p>
          <a
            href={PROFILE.resumePdfPath}
            download={PROFILE.resumeFileName}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary modal-download-btn"
          >
            <Download size={16} />
            <span>Download PDF Resume</span>
          </a>
        </div>

        <hr className="modal-divider" />

        <div className="modal-resume-body">
          <div>
            <h4 className="modal-section-heading">SUMMARY</h4>
            <p className="modal-text">
              MCA student with a strong foundation in software development, programming, databases, web technologies, cloud computing, and artificial intelligence. Experienced in developing full-stack and AI-driven applications involving RAG, Generative AI, LangGraph, Spring Boot, Angular, React, Digital Twin, and Knowledge Graph Analytics.
            </p>
          </div>

          <div>
            <h4 className="modal-section-heading">EDUCATION</h4>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="modal-edu-item">
                <div className="modal-edu-header">
                  <span>
                    {edu.degree} — {edu.institution}
                  </span>
                  <span className="modal-date">{edu.duration}</span>
                </div>
                {edu.badge && edu.badge !== 'Pursuing' && (
                  <div className="modal-cgpa">{edu.badge}</div>
                )}
                {edu.description && <div className="modal-text">{edu.description}</div>}
              </div>
            ))}
          </div>

          <div>
            <h4 className="modal-section-heading">TECHNICAL SKILLS</h4>
            <div className="modal-skills-grid">
              <div>
                <strong>Languages:</strong> Java, Python, JavaScript, TypeScript, C, C++
              </div>
              <div>
                <strong>Frontend:</strong> HTML5, CSS3, React, Angular 18, Bootstrap, Streamlit
              </div>
              <div>
                <strong>Backend:</strong> Node.js, Express, Spring Boot, FastAPI, REST APIs
              </div>
              <div>
                <strong>Database:</strong> MySQL, SQLite, PostgreSQL, FAISS, ChromaDB
              </div>
              <div>
                <strong>AI / ML:</strong> LangChain, LangGraph, Gemini API, RAG, Agentic AI
              </div>
              <div>
                <strong>Tools &amp; Cloud:</strong> Git, GitHub, VS Code, Microsoft Azure, Docker
              </div>
            </div>
          </div>

          <div>
            <h4 className="modal-section-heading">PROJECTS</h4>
            <div className="modal-projects-list">
              {PROJECTS.filter((p) => p.status !== 'Proposed').map((project) => (
                <div key={project.id}>
                  <div className="modal-project-name">• {project.title}</div>
                  <div className="modal-sub-tag">{project.technologies.join(' | ')}</div>
                  <ul className="modal-bullet-list">
                    <li>{project.summary}</li>
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="modal-section-heading">CERTIFICATIONS &amp; ADDITIONAL INFORMATION</h4>
            <ul className="modal-bullet-list">
              <li>
                <strong>Certifications:</strong> Microsoft Azure | Object Automation, Full Stack Web Development (Campalin Innovatives).
              </li>
              <li>
                <strong>Languages:</strong> English, Tamil, Telugu.
              </li>
              <li>
                <strong>Activities:</strong> Led hospitality teams for university academic events.
              </li>
            </ul>
          </div>
        </div>

        <div className="modal-footer-actions">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <Download size={16} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
