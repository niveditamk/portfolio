import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Layers, Search, X } from 'lucide-react';
import { GitHubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  const [ragQuery, setRagQuery] = useState('');
  const [ragResult, setRagResult] = useState(null);
  const [isSearchingRag, setIsSearchingRag] = useState(false);

  if (!project) return null;

  const handleRagSearch = (e) => {
    e.preventDefault();
    if (!ragQuery.trim()) return;
    setIsSearchingRag(true);
    setTimeout(() => {
      setRagResult({
        query: ragQuery,
        matches: [
          {
            title: 'Indexed Research Chunk #1 (FAISS Vector Match)',
            score: 'Simulated Local Preview',
            excerpt:
              'Demonstrates how RecursiveCharacterTextSplitter chunks ingested URLs/articles for similarity retrieval via FAISS and Gemini embeddings.',
          },
          {
            title: 'Source-Grounded QA Pipeline',
            score: 'LangChain RetrievalQA',
            excerpt:
              'RetrievalQAWithSourcesChain attaches source URLs alongside synthesized answers in mainproject-main/main.py.',
          },
        ],
      });
      setIsSearchingRag(false);
    }, 550);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div className="modal-container modal-container-wide" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close project case study"
        >
          <X size={20} />
        </button>

        <div className="case-study-header">
          <div className="case-study-badges">
            <span
              className={`project-status-badge inline-status ${
                project.status === 'Proposed' ? 'status-proposed' : 'status-completed'
              }`}
            >
              {project.status}
            </span>
            <span className="case-study-cat">{project.category}</span>
          </div>
          <h3 id="case-study-title" className="modal-demo-title">
            {project.title}
          </h3>
          <p className="modal-demo-sub">{project.subtitle}</p>
        </div>

        <div className="case-study-grid">
          <div className="case-study-block">
            <h4 className="case-study-heading">Problem Statement</h4>
            <p className="case-study-text">{project.problem}</p>
          </div>
          <div className="case-study-block">
            <h4 className="case-study-heading">Proposed Solution</h4>
            <p className="case-study-text">{project.solution}</p>
          </div>
        </div>

        <div className="case-study-block case-study-arch-block">
          <h4 className="case-study-heading">
            <Layers size={15} />
            <span>System Architecture</span>
          </h4>
          <div className="arch-diagram" aria-label="Architecture flow diagram">
            {project.architecture.map((node, idx) => (
              <React.Fragment key={node.step}>
                <div className="arch-node">
                  <div className="arch-step">{node.step}</div>
                  <div className="arch-label">{node.label}</div>
                  <div className="arch-detail">{node.detail}</div>
                </div>
                {idx < project.architecture.length - 1 && (
                  <div className="arch-arrow" aria-hidden="true">
                    <ArrowRight size={18} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="case-study-block">
          <h4 className="case-study-heading">Main Features</h4>
          <ul className="case-study-features">
            {project.features.map((feat, idx) => (
              <li key={idx}>
                <CheckCircle2 size={15} className="highlight-icon" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="case-study-block">
          <h4 className="case-study-heading">Technologies Used</h4>
          <div className="project-tags case-study-tags">
            {project.technologies.map((tech) => (
              <span key={tech} className="tag-pill">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {project.hasInteractiveRagDemo && (
          <div className="case-study-block rag-sim-block">
            <h4 className="case-study-heading">
              <Search size={15} />
              <span>RAG Pipeline Query Walkthrough (Local Simulation)</span>
            </h4>
            <form onSubmit={handleRagSearch} className="rag-form">
              <input
                type="text"
                className="form-input rag-input"
                placeholder="e.g. How does FAISS index news articles?"
                value={ragQuery}
                onChange={(e) => setRagQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" disabled={isSearchingRag}>
                {isSearchingRag ? 'Simulating...' : 'Preview Flow'}
              </button>
            </form>
            {ragResult && (
              <div className="rag-result-box">
                <h5 className="rag-result-query">Query: &quot;{ragResult.query}&quot;</h5>
                {ragResult.matches.map((match, idx) => (
                  <div key={idx} className="rag-match-item">
                    <div className="rag-match-header">
                      <span>{match.title}</span>
                      <span className="rag-match-score">{match.score}</span>
                    </div>
                    <p className="rag-match-excerpt">{match.excerpt}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="case-study-footer">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <GitHubIcon size={18} />
              <span>View GitHub Repository</span>
              <ExternalLink size={15} />
            </a>
          ) : (
            <span className="case-study-note">Repository link not published publicly</span>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <span>Live Demo</span>
              <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
