import React from 'react';
import { Award, CheckCircle2, Cloud, Code2, GraduationCap, Users } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

function CertIcon({ type }) {
  if (type === 'cloud') return <Cloud size={22} />;
  if (type === 'code') return <Code2 size={22} />;
  return <Users size={22} />;
}

export default function Education() {
  return (
    <section id="education" className="section reveal-section">
      <div className="section-title-wrapper">
        <div className="section-tag">
          <GraduationCap size={14} />
          <span>Academic Background</span>
        </div>
        <h2 className="section-title">Education &amp; Certifications</h2>
        <p className="section-subtitle">
          Academic progression, verified grades, and technical certifications.
        </p>
      </div>

      <div className="timeline">
        {EDUCATION.map((item) => (
          <div key={item.degree} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-date">{item.duration}</span>
              <h3 className="timeline-degree">{item.degree}</h3>
              <div className="timeline-inst">{item.institution}</div>
              {item.description && <p className="timeline-desc">{item.description}</p>}
              {item.badge && (
                <div
                  className={
                    item.badgeType === 'cgpa' ? 'cgpa-badge' : 'score-badge'
                  }
                >
                  {item.badgeType === 'cgpa' ? <Award size={16} /> : <CheckCircle2 size={16} />}
                  <span>{item.badge}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="cert-grid">
        {CERTIFICATIONS.map((cert) => (
          <div key={cert.title} className="cert-card">
            <div className="cert-header-row">
              <div className="cert-icon">
                <CertIcon type={cert.type} />
              </div>
              <div className="cert-content">
                <div className="cert-title">{cert.title}</div>
                <div className="cert-issuer">{cert.issuer}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
