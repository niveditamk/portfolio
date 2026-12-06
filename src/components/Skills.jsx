import React, { useState } from 'react';
import { Cpu } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="section reveal-section">
      <div className="section-title-wrapper">
        <div className="section-tag">
          <Cpu size={14} />
          <span>Technical Toolkit</span>
        </div>
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">
          Technologies verified across my full-stack applications, AI/RAG pipelines, and academic foundation.
        </p>
      </div>

      <div className="skills-filter" role="tablist" aria-label="Skill category filter">
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          All Categories
        </button>
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat.id}
            className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            {cat.title}
          </button>
        ))}
      </div>

      <div className="skill-categories-grid">
        {visibleCategories.map((cat) => (
          <div key={cat.id} className="skill-category-card">
            <div className="skill-cat-header">
              <h3 className="skill-cat-heading">{cat.title}</h3>
              <span className="skill-cat-count">{cat.skills.length}</span>
            </div>
            <div className="skill-pills-list">
              {cat.skills.map((skill) => (
                <div key={`${cat.id}-${skill.name}`} className="skill-pill-item">
                  <span className="skill-pill-name">{skill.name}</span>
                  <span className="skill-pill-note">{skill.note}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
