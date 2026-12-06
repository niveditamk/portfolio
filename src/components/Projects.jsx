import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Bus,
  Compass,
  Cpu,
  ExternalLink,
  Layers,
  ShieldCheck,
  ShoppingBag,
  Video,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { GitHubIcon } from './Icons';

function ProjectCoverIcon({ id }) {
  switch (id) {
    case 'secureheal':
      return <ShieldCheck size={28} />;
    case 'athlete-portal':
      return <Award size={28} />;
    case 'aurelis-ecommerce':
      return <ShoppingBag size={28} />;
    case 'video-learning-assistant':
      return <Video size={28} />;
    case 'ambient-travel':
      return <Compass size={28} />;
    case 'equilens':
      return <BookOpen size={28} />;
    case 'vit-bus-tracker':
      return <Bus size={28} />;
    default:
      return <Cpu size={28} />;
  }
}

const CATEGORIES = ['All', 'AI & Agentic Systems', 'Full Stack', 'Concept / Proposed'];

export default function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState('All');

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section reveal-section">
      <div className="section-title-wrapper">
        <div className="section-tag">
          <Briefcase size={14} />
          <span>Featured Portfolio Work</span>
        </div>
        <h2 className="section-title">Featured Projects &amp; Case Studies</h2>
        <p className="section-subtitle">
          Inspect problem statements, architectures, technologies, and repository links across completed builds and proposed concepts.
        </p>
      </div>

      <div className="skills-filter" role="tablist" aria-label="Project category filter">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <article key={project.id} className="project-card">
            <div className="project-img-wrapper">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-img"
                  loading="lazy"
                />
              ) : (
                <div className="project-cover-graphic">
                  <div className="project-cover-icon">
                    <ProjectCoverIcon id={project.id} />
                  </div>
                  <div className="project-cover-label">{project.coverLabel}</div>
                </div>
              )}
              <div className="project-img-overlay"></div>
              <span
                className={`project-status-badge ${
                  project.status === 'Proposed' ? 'status-proposed' : 'status-completed'
                }`}
              >
                {project.status}
              </span>
            </div>

            <div className="project-body">
              <h3 className="project-title">{project.title}</h3>
              <div className="project-subtitle">{project.subtitle}</div>
              <p className="project-desc">{project.summary}</p>

              <div className="project-tags">
                {project.technologies.slice(0, 5).map((tech) => (
                  <span key={tech} className="tag-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <button
                  type="button"
                  className="btn btn-primary project-action-btn"
                  onClick={() => onSelectProject(project)}
                >
                  <Layers size={16} />
                  <span>Case Study</span>
                </button>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary project-action-btn"
                  >
                    <GitHubIcon size={16} />
                    <span>GitHub</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
