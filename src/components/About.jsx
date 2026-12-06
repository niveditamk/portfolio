import React from 'react';
import { CheckCircle2, Sparkles, Target } from 'lucide-react';
import { ABOUT_INFO } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section reveal-section">
      <div className="section-title-wrapper">
        <div className="section-tag">
          <Sparkles size={14} />
          <span>About Me</span>
        </div>
        <h2 className="section-title">Engineering Full-Stack &amp; Intelligent Systems</h2>
        <p className="section-subtitle">
          Combining strong computer science fundamentals with practical full-stack architecture and applied AI engineering.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <h3 className="about-card-heading">Academic Foundation &amp; Focus</h3>
          <p className="about-text">{ABOUT_INFO.mcaSummary}</p>
          <p className="about-text">{ABOUT_INFO.bcaSummary}</p>

          <div className="about-objective-box">
            <div className="about-objective-title">
              <Target size={16} />
              <span>Career Objective</span>
            </div>
            <p className="about-objective-text">{ABOUT_INFO.objective}</p>
          </div>
        </div>

        <div className="about-card">
          <h3 className="about-card-heading">Core Capabilities &amp; Strengths</h3>
          <ul className="highlights-list">
            {ABOUT_INFO.highlights.map((item, idx) => (
              <li key={idx} className="highlight-item">
                <CheckCircle2 size={18} className="highlight-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
