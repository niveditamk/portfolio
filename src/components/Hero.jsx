import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Bot,
  ChevronRight,
  Download,
  GraduationCap,
  Mail,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './Icons';

export default function Hero({ onOpenResume, onOpenAssistant }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PROFILE.roles[roleIndex];
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setTypedText(PROFILE.roles[0]);
      return;
    }

    const speed = isDeleting ? 38 : 68;
    const timer = setTimeout(() => {
      if (!isDeleting && typedText.length < currentRole.length) {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1300);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  const completedCount = PROJECTS.filter((p) => p.status === 'Completed').length;

  return (
    <header id="home" className="section hero">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="status-badge">
            <span className="status-pulse"></span>
            <span>MCA Fresher | Available for Full Stack &amp; AI Engineering Roles</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text hero-name-text">{PROFILE.name}</span>
          </h1>

          <div className="hero-role-row">
            <span className="hero-role-static">{PROFILE.title}</span>
            <span className="hero-role-divider" aria-hidden="true">•</span>
            <span className="hero-typing-badge" aria-live="polite">
              <span>{typedText}</span>
              <span className="typing-cursor" aria-hidden="true">|</span>
            </span>
          </div>

          <p className="hero-desc">{PROFILE.intro}</p>

          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ChevronRight size={18} />
            </a>

            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeFileName}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>

            <button type="button" className="btn btn-secondary" onClick={onOpenResume}>
              <BookOpen size={18} />
              <span>Preview Resume</span>
            </button>

            <button type="button" className="btn btn-ghost-neon" onClick={onOpenAssistant}>
              <Bot size={18} />
              <span>Ask AI Assistant</span>
            </button>
          </div>

          <div className="social-links">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <GitHubIcon size={20} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
            >
              <LinkedInIcon size={20} />
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon whatsapp-social-icon"
              title="Chat on WhatsApp"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon size={20} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="social-icon"
              title="Send Email"
              aria-label="Send Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="hero-card-wrapper">
          <div className="hero-avatar-container">
            <img src={PROFILE.avatarPath} alt={PROFILE.name} className="hero-avatar" />

            <div className="hero-floating-card hero-card-1">
              <div className="floating-icon floating-icon-vit">
                <GraduationCap size={20} />
              </div>
              <div>
                <div className="floating-text-title">VIT University</div>
                <div className="floating-text-sub">MCA (July 2025 – Present)</div>
              </div>
            </div>

            <div className="hero-floating-card hero-card-2">
              <div className="floating-icon floating-icon-cgpa">
                <Award size={20} />
              </div>
              <div>
                <div className="floating-text-title">8.80 CGPA</div>
                <div className="floating-text-sub">BCA — SRM University</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number gradient-text">8.80</div>
          <div className="stat-label">BCA CGPA (SRM University)</div>
        </div>
        <div className="stat-card">
          <div className="stat-number gradient-text">MCA</div>
          <div className="stat-label">VIT University Candidate</div>
        </div>
        <div className="stat-card">
          <div className="stat-number gradient-text">{completedCount}</div>
          <div className="stat-label">Completed Full-Stack &amp; AI Projects</div>
        </div>
        <div className="stat-card">
          <div className="stat-number gradient-text">Azure</div>
          <div className="stat-label">Microsoft Cloud Certified</div>
        </div>
      </div>
    </header>
  );
}
