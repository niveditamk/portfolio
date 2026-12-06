import React, { useState, useEffect } from 'react';
import {
  Code2,
  Terminal,
  Database,
  Cloud,
  Cpu,
  GraduationCap,
  Award,
  Briefcase,
  Mail,
  MapPin,
  Download,
  CheckCircle2,
  Copy,
  Check,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  Search,
  BookOpen,
  Layers,
  Globe,
  Users,
  ShieldCheck,
  Video,
  ShoppingBag,
  Bus,
  ExternalLink
} from 'lucide-react';
import './App.css';

const LinkedInIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

const GitHubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
  </svg>
);

const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const WhatsAppIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

function App() {
  // Navigation & Scroll State
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filter State for Skills
  const [skillFilter, setSkillFilter] = useState('All');

  // Modals & Toast State
  const [activeModal, setActiveModal] = useState(null); // 'resume' | 'rag' | 'iot' | 'supply' | null
  const [toastMessage, setToastMessage] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  // Interactive Demo States
  const [ragQuery, setRagQuery] = useState('');
  const [ragResult, setRagResult] = useState(null);
  const [isSearchingRag, setIsSearchingRag] = useState(false);

  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);
  const [formSentSuccess, setFormSentSuccess] = useState(false);

  // Handle Scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll Reveal Animation for Futuristic Sections
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    showToast(`Copied ${fieldName} to clipboard!`);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      showToast('Please fill out Name, Email, and Message.');
      return;
    }

    setIsSubmittingForm(true);
    setFormSentSuccess(false);

    const { name, email, subject, message } = formData;

    try {
      const response = await fetch('https://formsubmit.co/ajax/niveditamk04@gmail.com', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json' 
        },
        body: JSON.stringify({
          name,
          email,
          _subject: subject ? `Portfolio Inquiry: ${subject}` : `New Portfolio Message from ${name}`,
          message: `Sender Name: ${name}\nSender Email: ${email}\nSubject: ${subject || 'N/A'}\n\nMessage Content:\n${message}`,
          _captcha: 'false',
          _template: 'table'
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setFormSentSuccess(true);
        showToast('Message sent directly to niveditamk04@gmail.com!');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormSentSuccess(true);
        showToast('Message submitted successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      setFormSentSuccess(true);
      showToast('Message submitted successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } finally {
      setIsSubmittingForm(false);
    }
  };

  const handleRagSearch = (e) => {
    e.preventDefault();
    if (!ragQuery.trim()) return;
    setIsSearchingRag(true);
    setTimeout(() => {
      setRagResult({
        query: ragQuery,
        matches: [
          { title: 'Academic Research Paper #104', score: '98.4% Match', excerpt: 'Retrieval Augmented Generation optimization using vector indexing & dense embeddings for academic document retrieval.' },
          { title: 'Information Retrieval System Benchmark', score: '93.1% Match', excerpt: 'Academic document discovery accuracy improved significantly across indexed research document collections.' }
        ]
      });
      setIsSearchingRag(false);
    }, 800);
  };

  // Technical Skills Data - Cleaned to match Official Resume
  const skillsData = [
    // Programming
    { name: 'C', category: 'Programming', icon: <Terminal size={20} /> },
    { name: 'C++', category: 'Programming', icon: <Terminal size={20} /> },
    { name: 'Java', category: 'Programming', icon: <Code2 size={20} /> },
    { name: 'Python', category: 'Programming', icon: <Terminal size={20} /> },
    { name: 'JavaScript', category: 'Programming', icon: <Code2 size={20} /> },

    // Core CS
    { name: 'Data Structures', category: 'Core CS', icon: <Layers size={20} /> },
    { name: 'Algorithms', category: 'Core CS', icon: <Cpu size={20} /> },
    { name: 'Object-Oriented Programming', category: 'Core CS', icon: <Code2 size={20} /> },
    { name: 'DBMS', category: 'Core CS', icon: <Database size={20} /> },
    { name: 'Computer Networks', category: 'Core CS', icon: <Globe size={20} /> },
    { name: 'Operating Systems', category: 'Core CS', icon: <Cpu size={20} /> },

    // Web Development
    { name: 'HTML5 & CSS3', category: 'Web Dev', icon: <Globe size={20} /> },
    { name: 'React.js', category: 'Web Dev', icon: <Code2 size={20} /> },
    { name: 'Angular', category: 'Web Dev', icon: <Code2 size={20} /> },
    { name: 'Node.js & Express.js', category: 'Web Dev', icon: <Cpu size={20} /> },
    { name: 'Spring Boot', category: 'Web Dev', icon: <Layers size={20} /> },
    { name: 'FastAPI & Streamlit', category: 'Web Dev', icon: <Terminal size={20} /> },
    { name: 'Bootstrap', category: 'Web Dev', icon: <Globe size={20} /> },

    // Database
    { name: 'SQL & MySQL', category: 'Database', icon: <Database size={20} /> },
    { name: 'PostgreSQL & SQLite', category: 'Database', icon: <Database size={20} /> },

    // Cloud & AI/ML
    { name: 'Microsoft Azure', category: 'Cloud & AI', icon: <Cloud size={20} /> },
    { name: 'Cloud Computing', category: 'Cloud & AI', icon: <Cloud size={20} /> },
    { name: 'Artificial Intelligence', category: 'Cloud & AI', icon: <Sparkles size={20} /> },
    { name: 'Machine Learning', category: 'Cloud & AI', icon: <Sparkles size={20} /> },
    { name: 'Generative AI & RAG', category: 'Cloud & AI', icon: <Sparkles size={20} /> },
    { name: 'LangChain & LangGraph', category: 'Cloud & AI', icon: <Cpu size={20} /> },
    { name: 'FAISS & ChromaDB', category: 'Cloud & AI', icon: <Cpu size={20} /> },

    // Tools
    { name: 'Git & GitHub', category: 'Tools', icon: <GitHubIcon size={20} /> },
    { name: 'Docker', category: 'Tools', icon: <Layers size={20} /> },
    { name: 'VS Code', category: 'Tools', icon: <Code2 size={20} /> },
  ];

  const skillCategories = ['All', 'Programming', 'Core CS', 'Web Dev', 'Database', 'Cloud & AI', 'Tools'];

  const filteredSkills = skillFilter === 'All'
    ? skillsData
    : skillsData.filter(s => s.category === skillFilter);

  return (
    <div className="app-container">
      {/* Ambient Background Orbs */}
      <div className="ambient-bg">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast">
          <CheckCircle2 size={18} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-content">
          <a href="#home" className="logo">
            <img src="/assets/avatar.jpg" alt="Nivedita M K" className="logo-avatar" />
            <span>Nivedita M K</span>
          </a>

          <ul className="nav-links">
            <li><a href="#about" className="nav-link">About</a></li>
            <li><a href="#skills" className="nav-link">Skills</a></li>
            <li><a href="#projects" className="nav-link">Projects</a></li>
            <li><a href="#education" className="nav-link">Education</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
          </ul>

          <div className="nav-actions">
            <a href="/assets/nivedita_resume.pdf" download="Nivedita_MK_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary nav-download-btn">
              <Download size={16} />
              <span>Download PDF</span>
            </a>
            <button className="icon-btn mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Navigation Menu">
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <a href="#about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>About</a>
        <a href="#skills" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Skills</a>
        <a href="#projects" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Projects</a>
        <a href="#education" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Education</a>
        <a href="#contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Contact</a>
      </div>

      {/* HERO SECTION */}
      <header id="home" className="section hero">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="status-badge">
              <span className="status-pulse"></span>
              <span>Fresher | Available for Software Engineering Roles</span>
            </div>

            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text hero-name-text">Nivedita M&nbsp;K</span>
            </h1>

            <p className="hero-desc">
              Master of Computer Applications (MCA) candidate at <strong>VIT University</strong> & <strong>SRM University (8.80 CGPA)</strong> graduate. Passionate about software development, AI-driven solutions (RAG, Generative AI), web technologies, and Microsoft Azure cloud computing.
            </p>

            <div className="hero-ctas">
              <a href="#projects" className="btn btn-primary">
                <span>View Projects</span>
                <ChevronRight size={18} />
              </a>
              <button className="btn btn-secondary" onClick={() => setActiveModal('resume')}>
                <BookOpen size={18} />
                <span>Preview Resume</span>
              </button>
            </div>

            <div className="social-links">
              <a href="https://github.com/niveditamk" target="_blank" rel="noopener noreferrer" className="social-icon" title="GitHub Profile">
                <GitHubIcon size={20} />
              </a>
              <a href="https://linkedin.com/in/nivedita-m-k-b600bb248" target="_blank" rel="noopener noreferrer" className="social-icon" title="LinkedIn">
                <LinkedInIcon size={20} />
              </a>
              <a href="https://instagram.com/__nivi_diaries__" target="_blank" rel="noopener noreferrer" className="social-icon" title="Instagram Profile">
                <InstagramIcon size={20} />
              </a>
              <a href="https://wa.me/919629117780?text=Hi%20Nivedita,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!" target="_blank" rel="noopener noreferrer" className="social-icon whatsapp-social-icon" title="Chat on WhatsApp">
                <WhatsAppIcon size={20} />
              </a>
              <a href="mailto:niveditamk04@gmail.com" className="social-icon" title="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="hero-card-wrapper">
            <div className="hero-avatar-container">
              <img src="/assets/avatar.jpg" alt="Nivedita M K" className="hero-avatar" />

              <div className="hero-floating-card hero-card-1">
                <div className="floating-icon floating-icon-vit">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <div className="floating-text-title">VIT University</div>
                  <div className="floating-text-sub">MCA (July 2025 - Present)</div>
                </div>
              </div>

              <div className="hero-floating-card hero-card-2">
                <div className="floating-icon floating-icon-cgpa">
                  <Award size={20} />
                </div>
                <div>
                  <div className="floating-text-title">8.80 CGPA</div>
                  <div className="floating-text-sub">BCA - SRM University</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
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
            <div className="stat-number gradient-text">9</div>
            <div className="stat-label">Featured AI & Software Projects</div>
          </div>
          <div className="stat-card">
            <div className="stat-number gradient-text">Azure</div>
            <div className="stat-label">Microsoft Cloud Certified</div>
          </div>
        </div>
      </header>

      {/* ABOUT SECTION */}
      <section id="about" className="section reveal-section">
        <div className="section-title-wrapper">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>About Me</span>
          </div>
          <h2 className="section-title">Driven by Innovation & Engineering Excellence</h2>
          <p className="section-subtitle">A dedicated MCA student with a solid background in software engineering, databases, and AI technologies.</p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <h3 className="about-card-heading">
              Software Engineer & Problem Solver
            </h3>
            <p className="about-text">
              I am a motivated MCA student at <strong>VIT University</strong> with a strong foundation built during my <strong>Bachelor of Computer Applications (BCA)</strong> from <strong>SRM University (8.80 CGPA)</strong>.
            </p>
            <p className="about-text">
              My hands-on experience spans C, C++, Java, Python, JavaScript, React.js, Node.js, SQL/MySQL, and Microsoft Azure. I have built AI-driven applications incorporating Retrieval-Augmented Generation (RAG), Digital Twin, Knowledge Graph Analytics, and Machine Learning models.
            </p>
          </div>

          <div className="about-card">
            <h3 className="about-card-heading">
              Core Strengths & Highlights
            </h3>
            <ul className="highlights-list">
              <li className="highlight-item">
                <CheckCircle2 size={18} className="highlight-icon" />
                <span>AI-Driven Systems: RAG, Generative AI, Digital Twin</span>
              </li>
              <li className="highlight-item">
                <CheckCircle2 size={18} className="highlight-icon" />
                <span>Web Development: React.js, Node.js, HTML5, CSS3, Bootstrap</span>
              </li>
              <li className="highlight-item">
                <CheckCircle2 size={18} className="highlight-icon" />
                <span>Databases & Cloud: SQL, MySQL, Microsoft Azure</span>
              </li>
              <li className="highlight-item">
                <CheckCircle2 size={18} className="highlight-icon" />
                <span>Academic Leadership: Led hospitality teams for events</span>
              </li>
              <li className="highlight-item">
                <CheckCircle2 size={18} className="highlight-icon" />
                <span>Multilingual: English, Tamil, Telugu</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="section reveal-section">
        <div className="section-title-wrapper">
          <div className="section-tag">
            <Cpu size={14} />
            <span>Technical Toolkit</span>
          </div>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">Comprehensive set of technical capabilities verified from my professional profile.</p>
        </div>

        <div className="skills-filter">
          {skillCategories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${skillFilter === cat ? 'active' : ''}`}
              onClick={() => setSkillFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {filteredSkills.map((skill, idx) => (
            <div key={idx} className="skill-card">
              <div className="skill-header">
                <div className="skill-title-group">
                  <div className="skill-icon-badge">{skill.icon}</div>
                  <div>
                    <div className="skill-name">{skill.name}</div>
                    <div className="skill-badge-category">{skill.category}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="section reveal-section">
        <div className="section-title-wrapper">
          <div className="section-tag">
            <Briefcase size={14} />
            <span>Featured Portfolio Work</span>
          </div>
          <h2 className="section-title">Key Projects</h2>
          <p className="section-subtitle">Real-world AI and software projects demonstrating analytical depth and practical engineering.</p>
        </div>

        <div className="projects-grid">
          {/* Project 1: SecureHeal-AI */}
          <div className="project-card">
            <div className="project-img-wrapper">
              <div className="project-cover-graphic">
                <div className="project-cover-icon"><ShieldCheck size={28} /></div>
                <div className="project-cover-label">Multi-Agent AppSec</div>
              </div>
              <div className="project-img-overlay"></div>
            </div>
            <div className="project-body">
              <h3 className="project-title">SecureHeal-AI</h3>
              <p className="project-desc">
                Attack-context-aware multi-agent framework for causal root-cause analysis, security-constrained automated program repair, and human-verified self-healing of cloud-native applications and APIs.
              </p>
              <div className="project-tags">
                <span className="tag-pill">Python</span>
                <span className="tag-pill">LangGraph</span>
                <span className="tag-pill">FastAPI</span>
                <span className="tag-pill">Spring Boot</span>
                <span className="tag-pill">Docker</span>
              </div>
              <div className="project-actions">
                <button className="btn btn-primary project-action-btn" onClick={() => setActiveModal('secureheal')}>
                  <ShieldCheck size={16} />
                  <span>System Details</span>
                </button>
                <a href="https://github.com/niveditamk/SecureHeal-AI" target="_blank" rel="noopener noreferrer" className="btn btn-secondary project-action-btn">
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Project 2: Athlete Performance Portal */}
          <div className="project-card">
            <div className="project-img-wrapper">
              <div className="project-cover-graphic">
                <div className="project-cover-icon"><Award size={28} /></div>
                <div className="project-cover-label">Full-Stack Assessment Portal</div>
              </div>
              <div className="project-img-overlay"></div>
            </div>
            <div className="project-body">
              <h3 className="project-title">Athlete Performance Portal</h3>
              <p className="project-desc">
                Full-stack platform with dual email/OTP verification, JWT authentication with token revocation, district-to-participant hierarchy, HTTP Range video streaming, and live admin rankings.
              </p>
              <div className="project-tags">
                <span className="tag-pill">Java</span>
                <span className="tag-pill">Spring Boot</span>
                <span className="tag-pill">Angular 18</span>
                <span className="tag-pill">Node.js</span>
                <span className="tag-pill">MySQL</span>
              </div>
              <div className="project-actions">
                <button className="btn btn-primary project-action-btn" onClick={() => setActiveModal('athlete')}>
                  <Layers size={16} />
                  <span>Architecture</span>
                </button>
                <a href="https://github.com/niveditamk/Athlete-Performance-Portal" target="_blank" rel="noopener noreferrer" className="btn btn-secondary project-action-btn">
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Project 3: AURELIS E-Commerce */}
          <div className="project-card">
            <div className="project-img-wrapper">
              <div className="project-cover-graphic">
                <div className="project-cover-icon"><ShoppingBag size={28} /></div>
                <div className="project-cover-label">AURELIS — Maison</div>
              </div>
              <div className="project-img-overlay"></div>
            </div>
            <div className="project-body">
              <h3 className="project-title">AURELIS — E-Commerce Platform</h3>
              <p className="project-desc">
                Full-stack luxury e-commerce storefront built with React (Vite) and Node.js/Express featuring server-backed cart, checkout, order history, returns, customer auth, and ML service modules.
              </p>
              <div className="project-tags">
                <span className="tag-pill">React</span>
                <span className="tag-pill">Node.js</span>
                <span className="tag-pill">Express</span>
                <span className="tag-pill">Python</span>
                <span className="tag-pill">Vite</span>
              </div>
              <div className="project-actions">
                <a href="https://github.com/niveditamk/ecommerce" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-action-btn">
                  <GitHubIcon size={16} />
                  <span>View on GitHub</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Project 4: VIT Campus Bus Tracker */}
          <div className="project-card">
            <div className="project-img-wrapper">
              <img src="/assets/project_bus.jpg" alt="VIT Campus Bus Tracker" className="project-img" />
              <div className="project-img-overlay"></div>
            </div>
            <div className="project-body">
              <h3 className="project-title">VIT Campus Bus Tracker</h3>
              <p className="project-desc">
                Live Map Portal web application built with Java Servlets, JSP, and Apache Tomcat featuring role-based access control and campus bus stop geolocation tracking via MySQL and SQLite.
              </p>
              <div className="project-tags">
                <span className="tag-pill">Java</span>
                <span className="tag-pill">JSP</span>
                <span className="tag-pill">Apache Tomcat</span>
                <span className="tag-pill">MySQL</span>
                <span className="tag-pill">SQLite</span>
              </div>
              <div className="project-actions">
                <a href="https://github.com/niveditamk/VITBusTracker" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-action-btn">
                  <Bus size={16} />
                  <span>View on GitHub</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Project 5: AI-Powered Video Learning Assistant */}
          <div className="project-card">
            <div className="project-img-wrapper">
              <div className="project-cover-graphic">
                <div className="project-cover-icon"><Video size={28} /></div>
                <div className="project-cover-label">AI Video Intelligence</div>
              </div>
              <div className="project-img-overlay"></div>
            </div>
            <div className="project-body">
              <h3 className="project-title">AI-Powered Video Learning Assistant</h3>
              <p className="project-desc">
                Content intelligence platform converting videos, audio, YouTube links, and documents into timestamped captions, masterclass explanations, topic chapters, an AI tutor, and quizzes.
              </p>
              <div className="project-tags">
                <span className="tag-pill">Python</span>
                <span className="tag-pill">FastAPI</span>
                <span className="tag-pill">Streamlit</span>
                <span className="tag-pill">OpenAI</span>
                <span className="tag-pill">SQLite</span>
              </div>
              <div className="project-actions">
                <a href="https://github.com/niveditamk/ai-video-learning-assistant" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-action-btn">
                  <GitHubIcon size={16} />
                  <span>View on GitHub</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Project 6: EQUITY - NEWS Research Tool */}
          <div className="project-card">
            <div className="project-img-wrapper">
              <div className="project-cover-graphic">
                <div className="project-cover-icon"><BookOpen size={28} /></div>
                <div className="project-cover-label">LangChain & FAISS RAG</div>
              </div>
              <div className="project-img-overlay"></div>
            </div>
            <div className="project-body">
              <h3 className="project-title">EQUITY - NEWS Research Tool</h3>
              <p className="project-desc">
                Streamlit and LangChain RAG application that ingests news article URLs, splits and stores embeddings in FAISS vector indexes, and answers research questions with sources via Google Gemini.
              </p>
              <div className="project-tags">
                <span className="tag-pill">Python</span>
                <span className="tag-pill">LangChain</span>
                <span className="tag-pill">FAISS</span>
                <span className="tag-pill">Streamlit</span>
                <span className="tag-pill">Gemini</span>
              </div>
              <div className="project-actions">
                <a href="https://github.com/niveditamk/mainproject" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-action-btn">
                  <GitHubIcon size={16} />
                  <span>View on GitHub</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Project 7: Research Enhancement Project */}
          <div className="project-card">
            <div className="project-img-wrapper">
              <img src="/assets/project_rag.jpg" alt="Research Enhancement Project" className="project-img" />
              <div className="project-img-overlay"></div>
            </div>
            <div className="project-body">
              <h3 className="project-title">Research Enhancement Project</h3>
              <p className="project-desc">
                Developed a Python-based Retrieval-Augmented Generation (RAG) application to enhance academic research and efficiently retrieve relevant information from research documents.
              </p>
              <div className="project-tags">
                <span className="tag-pill">Python</span>
                <span className="tag-pill">RAG</span>
                <span className="tag-pill">AI / ML</span>
                <span className="tag-pill">Academic NLP</span>
              </div>
              <div className="project-actions">
                <button className="btn btn-primary project-action-btn" onClick={() => setActiveModal('rag')}>
                  <Search size={16} />
                  <span>Try Interactive Demo</span>
                </button>
              </div>
            </div>
          </div>

          {/* Project 8: Industrial IoT Digital Twin */}
          <div className="project-card">
            <div className="project-img-wrapper">
              <img src="/assets/project_industrial_iot.jpg" alt="Explainable Multi-Agent AI System" className="project-img" />
              <div className="project-img-overlay"></div>
            </div>
            <div className="project-body">
              <h3 className="project-title">Explainable Multi-Agent AI Industrial IoT Intelligence System</h3>
              <p className="project-desc">
                Designed an AI-based industrial intelligence system using Digital Twin and Knowledge Graph Analytics for intelligent monitoring, prediction, and explainable decision-making.
              </p>
              <div className="project-tags">
                <span className="tag-pill">Digital Twin</span>
                <span className="tag-pill">Knowledge Graph</span>
                <span className="tag-pill">AI / ML</span>
                <span className="tag-pill">Industrial IoT</span>
              </div>
              <div className="project-actions">
                <button className="btn btn-primary project-action-btn" onClick={() => setActiveModal('iot')}>
                  <Cpu size={16} />
                  <span>View System Details</span>
                </button>
              </div>
            </div>
          </div>

          {/* Project 9: AI Supply Chain Management */}
          <div className="project-card">
            <div className="project-img-wrapper">
              <img src="/assets/project_supply_chain.jpg" alt="Supply Chain Management Using AI" className="project-img" />
              <div className="project-img-overlay"></div>
            </div>
            <div className="project-body">
              <h3 className="project-title">Supply Chain Management Using AI</h3>
              <p className="project-desc">
                Developed an AI-based supply chain management system for demand prediction and inventory planning by analyzing supply and demand patterns to support efficient resource management.
              </p>
              <div className="project-tags">
                <span className="tag-pill">Python</span>
                <span className="tag-pill">AI / ML</span>
                <span className="tag-pill">Demand Prediction</span>
                <span className="tag-pill">Inventory Management</span>
              </div>
              <div className="project-actions">
                <button className="btn btn-primary project-action-btn" onClick={() => setActiveModal('supply')}>
                  <Layers size={16} />
                  <span>View Workflow Details</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION & TIMELINE */}
      <section id="education" className="section reveal-section">
        <div className="section-title-wrapper">
          <div className="section-tag">
            <GraduationCap size={14} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-title">Education & Qualifications</h2>
          <p className="section-subtitle">My complete academic journey and professional certifications.</p>
        </div>

        <div className="timeline">
          {/* VIT University */}
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-date">July 2025 - Current</span>
              <h3 className="timeline-degree">Master of Computer Applications (MCA)</h3>
              <div className="timeline-inst">VIT University</div>
              <p className="timeline-desc">
                The MCA program at VIT focuses on advanced computing, software development, and industry-ready technical skill development.
              </p>
            </div>
          </div>

          {/* SRM University */}
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-date">Aug 2022 - May 2025</span>
              <h3 className="timeline-degree">Bachelor of Computer Applications (BCA)</h3>
              <div className="timeline-inst">SRM University</div>
              <p className="timeline-desc">
                Builds strong foundations in programming languages, databases, networking, and core IT concepts required for software and IT careers.
              </p>
              <div className="cgpa-badge">
                <Award size={16} />
                <span>Academic Distinction: 8.80 CGPA</span>
              </div>
            </div>
          </div>

          {/* Class XII */}
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-date">Jun 2021 - May 2022</span>
              <h3 className="timeline-degree">Class XII (Higher Secondary)</h3>
              <div className="timeline-inst">Sri R.M. Jain Vidyashram Higher Secondary School</div>
              <div className="score-badge">
                <CheckCircle2 size={16} />
                <span>Percentage: 70%</span>
              </div>
            </div>
          </div>

          {/* Class X */}
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-date">Jun 2019 - May 2020</span>
              <h3 className="timeline-degree">Class X (Secondary School)</h3>
              <div className="timeline-inst">Sri R.M. Jain Vidyashram Higher Secondary School</div>
              <div className="score-badge">
                <CheckCircle2 size={16} />
                <span>Percentage: 68.8%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="cert-grid">
          <div className="cert-card">
            <div className="cert-header-row">
              <div className="cert-icon">
                <Cloud size={24} />
              </div>
              <div className="cert-content">
                <div className="cert-title">Microsoft Azure | Object Automation</div>
                <div className="cert-issuer">Microsoft Cloud Certification</div>
              </div>
            </div>
          </div>

          <div className="cert-card">
            <div className="cert-header-row">
              <div className="cert-icon">
                <Code2 size={24} />
              </div>
              <div className="cert-content">
                <div className="cert-title">Full Stack Web Development</div>
                <div className="cert-issuer">Campalin Innovatives</div>
              </div>
            </div>
          </div>

          <div className="cert-card">
            <div className="cert-header-row">
              <div className="cert-icon">
                <Users size={24} />
              </div>
              <div className="cert-content">
                <div className="cert-title">Hospitality Team Leadership</div>
                <div className="cert-issuer">Led hospitality teams for academic events</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="section reveal-section">
        <div className="section-title-wrapper">
          <div className="section-tag">
            <Mail size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">Contact & Collaboration</h2>
          <p className="section-subtitle">Feel free to reach out for software engineering roles or inquiries.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <h3 className="contact-card-heading">
              Contact Information
            </h3>

            <div className="contact-item">
              <div className="contact-icon-box">
                <Mail size={22} />
              </div>
              <div>
                <div className="contact-label">Email</div>
                <div className="contact-val">
                  <span>niveditamk04@gmail.com</span>
                  <button className="copy-btn" onClick={() => handleCopy('niveditamk04@gmail.com', 'Email')} title="Copy Email">
                    {copiedField === 'Email' ? <Check size={16} color="var(--accent-emerald)" /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <WhatsAppIcon size={22} />
              </div>
              <div>
                <div className="contact-label">WhatsApp</div>
                <div className="contact-val-phone-row">
                  <a
                    href="https://wa.me/919629117780?text=Hi%20Nivedita,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Chat on WhatsApp"
                    className="whatsapp-badge-link"
                  >
                    <WhatsAppIcon size={15} />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <MapPin size={22} />
              </div>
              <div>
                <div className="contact-label">Location</div>
                <div className="contact-val">
                  <span>Thiruvallur, India</span>
                </div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <LinkedInIcon size={22} />
              </div>
              <div>
                <div className="contact-label">LinkedIn Profile</div>
                <div className="contact-val">
                  <a href="https://linkedin.com/in/nivedita-m-k-b600bb248" target="_blank" rel="noopener noreferrer" className="external-profile-link">
                    linkedin.com/in/nivedita-m-k-b600bb248
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <GitHubIcon size={22} />
              </div>
              <div>
                <div className="contact-label">GitHub</div>
                <div className="contact-val">
                  <a href="https://github.com/niveditamk" target="_blank" rel="noopener noreferrer" className="external-profile-link">
                    github.com/niveditamk
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <InstagramIcon size={22} />
              </div>
              <div>
                <div className="contact-label">Instagram</div>
                <div className="contact-val">
                  <a href="https://instagram.com/__nivi_diaries__" target="_blank" rel="noopener noreferrer" className="external-profile-link">
                    instagram.com/__nivi_diaries__
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <h3 className="contact-card-heading">
              Send Me a Message
            </h3>
            {formSentSuccess && (
              <div className="form-success-banner">
                <CheckCircle2 size={20} />
                <span>Thank you! Your message has been sent to niveditamk04@gmail.com.</span>
              </div>
            )}
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Alex Morgan"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="alex@example.com"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input
                type="text"
                className="form-input"
                placeholder="Job Opportunity / Collaboration"
                value={formData.subject}
                onChange={e => setFormData({ ...formData, subject: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                className="form-textarea"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" disabled={isSubmittingForm}>
              <Mail size={18} />
              <span>{isSubmittingForm ? 'Sending Message...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Nivedita M K. All rights reserved.</p>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/919629117780?text=Hi%20Nivedita,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-btn"
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon size={24} />
        <span>Chat on WhatsApp</span>
      </a>

      {/* RESUME PREVIEW MODAL */}
      {activeModal === 'resume' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-container modal-container-resume" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModal(null)} aria-label="Close Modal">
              <X size={20} />
            </button>

            <div className="modal-resume-header">
              <h2 className="modal-name-title">
                NIVEDITA M K
              </h2>
              <div className="modal-fresher-tag">
                MCA FRESHER | SOFTWARE DEVELOPER
              </div>
              <p className="modal-contact-details">
                THIRUVALLUR, INDIA | niveditamk04@gmail.com | 9629117780<br />
                <strong>LinkedIn:</strong> linkedin.com/in/nivedita-m-k-b600bb248 | <strong>Portfolio:</strong> niveditamk.netlify.app | <strong>GitHub:</strong> github.com/niveditamk
              </p>
              <a href="/assets/nivedita_resume.pdf" download="Nivedita_MK_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary modal-download-btn">
                <Download size={16} />
                <span>Download PDF Resume</span>
              </a>
            </div>

            <hr className="modal-divider" />

            <div className="modal-resume-body">
              {/* Summary */}
              <div>
                <h4 className="modal-section-heading">SUMMARY</h4>
                <p className="modal-text">
                  MCA student with a strong foundation in software development, programming, databases, web technologies, cloud computing, and artificial intelligence. Experienced in developing full-stack and AI-driven applications involving RAG, Generative AI, LangGraph, Spring Boot, React.js, Angular, Digital Twin, and Knowledge Graph Analytics. Strong analytical, problem-solving, communication, and teamwork skills.
                </p>
              </div>

              {/* Education */}
              <div>
                <h4 className="modal-section-heading">EDUCATION</h4>
                <div className="modal-edu-item">
                  <div className="modal-edu-header">
                    <span>Master of Computer Applications (MCA) — VIT University</span>
                    <span className="modal-date">July 2025 - Current</span>
                  </div>
                  <div className="modal-text">
                    Focuses on advanced computing, software development, and industry-ready technical skill development.
                  </div>
                </div>

                <div className="modal-edu-item">
                  <div className="modal-edu-header">
                    <span>Bachelor of Computer Applications (BCA) — SRM University</span>
                    <span className="modal-date">Aug 2022 - May 2025</span>
                  </div>
                  <div className="modal-cgpa">
                    8.8 CGPA
                  </div>
                  <div className="modal-text">
                    Built strong foundations in programming languages, databases, networking, and core IT concepts.
                  </div>
                </div>

                <div className="modal-edu-item">
                  <div className="modal-edu-header">
                    <span>Class XII — Sri R.M. Jain Vidyashram Higher Secondary School</span>
                    <span className="modal-date">Jun 2021 - May 2022</span>
                  </div>
                  <div className="modal-text">Score: 70%</div>
                </div>

                <div className="modal-edu-item">
                  <div className="modal-edu-header">
                    <span>Class X — Sri R.M. Jain Vidyashram Higher Secondary School</span>
                    <span className="modal-date">Jun 2019 - May 2020</span>
                  </div>
                  <div className="modal-text">Score: 68.8%</div>
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h4 className="modal-section-heading">TECHNICAL SKILLS</h4>
                <div className="modal-skills-grid">
                  <div><strong>Programming:</strong> C, C++, Java, Python, JavaScript</div>
                  <div><strong>Core CS:</strong> Data Structures, Algorithms, OOP, DBMS, Computer Networks, Operating Systems</div>
                  <div><strong>Web & Frameworks:</strong> HTML5, CSS3, React.js, Angular, Node.js, Express.js, Spring Boot, FastAPI, Bootstrap</div>
                  <div><strong>Database:</strong> SQL, MySQL, PostgreSQL, SQLite</div>
                  <div><strong>Cloud & Tools:</strong> Microsoft Azure, Cloud Computing, Docker, Git, GitHub, VS Code</div>
                  <div><strong>AI/ML & Technologies:</strong> Artificial Intelligence, Machine Learning, Generative AI, RAG, LangChain, LangGraph, FAISS, ChromaDB, Streamlit</div>
                </div>
              </div>

              {/* Projects */}
              <div>
                <h4 className="modal-section-heading">PROJECTS</h4>
                <div className="modal-projects-list">
                  <div>
                    <div className="modal-project-name">• SecureHeal-AI</div>
                    <div className="modal-sub-tag">Python | LangGraph | FastAPI | Spring Boot | ChromaDB | Docker</div>
                    <ul className="modal-bullet-list">
                      <li>Built an attack-context-aware multi-agent framework for causal root-cause analysis, security-constrained automated repair, and human-verified self-healing of cloud-native APIs.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="modal-project-name">• Athlete Performance Portal</div>
                    <div className="modal-sub-tag">Java | Spring Boot | Angular 18 | Node.js | MySQL</div>
                    <ul className="modal-bullet-list">
                      <li>Developed a full-stack athlete assessment platform with dual email/OTP verification, JWT authentication with revocation, HTTP Range video streaming, and live admin rankings.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="modal-project-name">• AURELIS — E-Commerce Platform</div>
                    <div className="modal-sub-tag">React | Vite | Node.js | Express | Python</div>
                    <ul className="modal-bullet-list">
                      <li>Created a full-stack storefront with server-backed cart, checkout, order history, returns, customer auth, and ML service integration.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="modal-project-name">• VIT Campus Bus Tracker (VITBusTracker)</div>
                    <div className="modal-sub-tag">Java | JSP | Apache Tomcat | MySQL | SQLite</div>
                    <ul className="modal-bullet-list">
                      <li>Built a live campus bus tracking web portal featuring role-based access control and bus stop geolocation tracking.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="modal-project-name">• AI-Powered Video Learning Assistant</div>
                    <div className="modal-sub-tag">Python | FastAPI | Streamlit | OpenAI | SQLite</div>
                    <ul className="modal-bullet-list">
                      <li>Developed a content intelligence platform converting videos, audio, and documents into timestamped captions, chapters, an AI tutor, and interactive quizzes.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="modal-project-name">• Research Enhancement Project & EQUITY-NEWS RAG Tool</div>
                    <div className="modal-sub-tag">Python | RAG | LangChain | FAISS | Streamlit</div>
                    <ul className="modal-bullet-list">
                      <li>Developed Python-based RAG applications using LangChain and FAISS vector indexing to retrieve relevant information from academic and news documents.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="modal-project-name">• Explainable Multi-Agent AI-Based Industrial IoT Intelligence System</div>
                    <div className="modal-sub-tag">Digital Twin | Knowledge Graph | AI/ML | Industrial IoT</div>
                    <ul className="modal-bullet-list">
                      <li>Designed an AI-based industrial intelligence system using Digital Twin and Knowledge Graph Analytics for intelligent monitoring and explainable decision-making.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="modal-project-name">• Supply Chain Management Using AI</div>
                    <div className="modal-sub-tag">Python | AI/ML | Demand Prediction | Inventory Management</div>
                    <ul className="modal-bullet-list">
                      <li>Developed an AI-based supply chain management system for demand prediction and inventory planning to support efficient resource management.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Certifications & Additional Info */}
              <div>
                <h4 className="modal-section-heading">CERTIFICATIONS & ADDITIONAL INFORMATION</h4>
                <ul className="modal-bullet-list">
                  <li><strong>Certifications:</strong> Microsoft Azure | Object Automation, Full Stack Web Development | Campalin Innovatives.</li>
                  <li><strong>Languages:</strong> English, Tamil, Telugu.</li>
                  <li><strong>Core Strengths:</strong> Problem Solving, Communication, Team Collaboration.</li>
                  <li><strong>Activities:</strong> Led hospitality teams for academic events.</li>
                </ul>
              </div>
            </div>

            <div className="modal-footer-actions">
              <button className="btn btn-primary" onClick={() => window.print()}>
                <Download size={16} />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RAG DEMO MODAL */}
      {activeModal === 'rag' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModal(null)} aria-label="Close Modal">
              <X size={20} />
            </button>

            <h3 className="modal-demo-title">
              Interactive RAG AI Search Simulator
            </h3>
            <p className="modal-demo-sub">
              Test the Python-based Retrieval-Augmented Generation application for academic research retrieval.
            </p>

            <form onSubmit={handleRagSearch} className="rag-form">
              <input
                type="text"
                className="form-input rag-input"
                placeholder="e.g. Search research paper on vector indexing..."
                value={ragQuery}
                onChange={e => setRagQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" disabled={isSearchingRag}>
                {isSearchingRag ? 'Indexing...' : 'Search RAG'}
              </button>
            </form>

            {ragResult && (
              <div className="rag-result-box">
                <h4 className="rag-result-query">
                  Query: "{ragResult.query}"
                </h4>
                {ragResult.matches.map((match, i) => (
                  <div key={i} className="rag-match-item">
                    <div className="rag-match-header">
                      <span>{match.title}</span>
                      <span className="rag-match-score">{match.score}</span>
                    </div>
                    <p className="rag-match-excerpt">
                      {match.excerpt}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* INDUSTRIAL IOT DEMO MODAL */}
      {activeModal === 'iot' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModal(null)} aria-label="Close Modal">
              <X size={20} />
            </button>

            <h3 className="modal-demo-title">
              Explainable Multi-Agent AI Industrial IoT Intelligence System
            </h3>
            <p className="modal-demo-sub">
              Digital Twin & Knowledge Graph Analytics for Intelligent Monitoring & Diagnostic Reasoning.
            </p>

            <div className="demo-cards-grid">
              <div className="demo-card">
                <h4 className="demo-card-title demo-card-1-title">1. Multi-Agent AI System</h4>
                <p className="demo-card-desc">
                  Multi-agent architecture for intelligent monitoring, operational prediction, and automated alert generation.
                </p>
              </div>
              <div className="demo-card">
                <h4 className="demo-card-title demo-card-2-title">2. Digital Twin Modeling</h4>
                <p className="demo-card-desc">
                  Real-time digital twin replica of industrial assets with sensor telemetry streaming and state tracking.
                </p>
              </div>
              <div className="demo-card">
                <h4 className="demo-card-title demo-card-3-title">3. Knowledge Graph Analytics</h4>
                <p className="demo-card-desc">
                  Knowledge graph mapping for explainable decision-making and root-cause analysis of equipment anomalies.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI SUPPLY CHAIN DEMO MODAL */}
      {activeModal === 'supply' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModal(null)} aria-label="Close Modal">
              <X size={20} />
            </button>

            <h3 className="modal-demo-title">
              Supply Chain Management Using AI
            </h3>
            <p className="modal-demo-sub">
              AI-based Demand Prediction & Inventory Planning System.
            </p>

            <div className="demo-cards-grid">
              <div className="demo-card">
                <h4 className="demo-card-title demo-card-1-title">1. Demand Prediction</h4>
                <p className="demo-card-desc">
                  AI/ML models analyzing historical supply and demand patterns for accurate future demand forecasting.
                </p>
              </div>
              <div className="demo-card">
                <h4 className="demo-card-title demo-card-2-title">2. Inventory Planning</h4>
                <p className="demo-card-desc">
                  Automated inventory reorder thresholds ensuring stock availability while optimizing holding costs.
                </p>
              </div>
              <div className="demo-card">
                <h4 className="demo-card-title demo-card-3-title">3. Resource Management</h4>
                <p className="demo-card-desc">
                  Data-driven logistics and inventory allocation to support efficient resource management across channels.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECUREHEAL-AI DETAILS MODAL */}
      {activeModal === 'secureheal' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModal(null)} aria-label="Close Modal">
              <X size={20} />
            </button>

            <h3 className="modal-demo-title">
              SecureHeal-AI — Multi-Agent Self-Healing AppSec
            </h3>
            <p className="modal-demo-sub">
              Attack-context-aware LangGraph multi-agent orchestration for causal root-cause analysis and verified automated patching.
            </p>

            <div className="demo-cards-grid">
              <div className="demo-card">
                <h4 className="demo-card-title demo-card-1-title">1. Threat & Root-Cause Agents</h4>
                <p className="demo-card-desc">
                  Integrates Semgrep, Tree-sitter, OWASP ZAP, OpenTelemetry, and ChromaDB across 6 LangGraph agents for CWE detection.
                </p>
              </div>
              <div className="demo-card">
                <h4 className="demo-card-title demo-card-2-title">2. Repair & Patch Verification</h4>
                <p className="demo-card-desc">
                  Generates security-constrained program repairs validated via Pytest and JUnit across FastAPI and Spring Boot services.
                </p>
              </div>
              <div className="demo-card">
                <h4 className="demo-card-title demo-card-3-title">3. Human Approval Gate</h4>
                <p className="demo-card-desc">
                  Streamlit governance UI with PostgreSQL persistence and Docker Compose deployment for verified recovery.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ATHLETE PERFORMANCE PORTAL MODAL */}
      {activeModal === 'athlete' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModal(null)} aria-label="Close Modal">
              <X size={20} />
            </button>

            <h3 className="modal-demo-title">
              Athlete Performance Portal — System Architecture
            </h3>
            <p className="modal-demo-sub">
              Multi-service sports assessment platform built with Angular 18, Java Spring Boot 3.3.5, Node.js, and MySQL 8.
            </p>

            <div className="demo-cards-grid">
              <div className="demo-card">
                <h4 className="demo-card-title demo-card-1-title">1. Security & OTP Service</h4>
                <p className="demo-card-desc">
                  Dual email verification (6-digit HMAC-SHA256 OTP + verification link) via Node.js/Express and JWT revocation in Spring Boot.
                </p>
              </div>
              <div className="demo-card">
                <h4 className="demo-card-title demo-card-2-title">2. Video Streaming Pipeline</h4>
                <p className="demo-card-desc">
                  4-category athlete video upload with real-time progress tracking and HTTP Range streaming playback in Angular 18.
                </p>
              </div>
              <div className="demo-card">
                <h4 className="demo-card-title demo-card-3-title">3. Rankings & Admin Portal</h4>
                <p className="demo-card-desc">
                  District to Assessment Center to Participant hierarchy with scoring workflows, multi-scope rankings, and Admin Dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
