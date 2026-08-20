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
  Phone,
  MapPin,
  Download,
  ExternalLink,
  CheckCircle2,
  Copy,
  Check,
  Sun,
  Moon,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  Search,
  BookOpen,
  Bus,
  Layers,
  ShieldCheck,
  Globe,
  Users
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


function App() {
  // Theme State
  const [theme, setTheme] = useState('dark');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filter State for Skills
  const [skillFilter, setSkillFilter] = useState('All');

  // Modals & Toast State
  const [activeModal, setActiveModal] = useState(null); // 'resume' | 'rag' | 'bus' | null
  const [selectedCert, setSelectedCert] = useState(null); // certificate object or null
  const [toastMessage, setToastMessage] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  // Interactive Demo States
  const [ragQuery, setRagQuery] = useState('');
  const [ragResult, setRagResult] = useState(null);
  const [isSearchingRag, setIsSearchingRag] = useState(false);

  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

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

  // Sync Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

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

  const [messagesDB, setMessagesDB] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_contact_messages');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showMessagesModal, setShowMessagesModal] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Please fill out all required fields.');
      return;
    }

    const newMessage = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      subject: formData.subject || 'Portfolio Contact Inquiry',
      message: formData.message,
      date: new Date().toLocaleString()
    };

    // 1. Save to Database (localStorage)
    const updatedDB = [newMessage, ...messagesDB];
    setMessagesDB(updatedDB);
    localStorage.setItem('portfolio_contact_messages', JSON.stringify(updatedDB));

    // 2. Open Mail Client prefilled to niveditamk04@gmail.com
    const mailtoSubject = encodeURIComponent(formData.subject || `Portfolio Contact Message from ${formData.name}`);
    const mailtoBody = encodeURIComponent(`Sender Name: ${formData.name}\nSender Email: ${formData.email}\nDate: ${newMessage.date}\n\nMessage:\n${formData.message}`);
    
    window.location.href = `mailto:niveditamk04@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    showToast('Message saved to Database & email client opened!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleRagSearch = (e) => {
    e.preventDefault();
    if (!ragQuery.trim()) return;
    setIsSearchingRag(true);
    setTimeout(() => {
      setRagResult({
        query: ragQuery,
        matches: [
          { title: 'Academic Research Paper #104', score: '98.4% Match', excerpt: 'Retrieval Augmented Search optimization using vector indexing & dense embeddings.' },
          { title: 'System Performance Report v2', score: '92.1% Match', excerpt: 'Academic document discovery accuracy improved by 20% across dataset indexing.' }
        ]
      });
      setIsSearchingRag(false);
    }, 800);
  };

  // Skills Data
  const skillsData = [
    { name: 'Java', category: 'Languages', icon: <Code2 size={20} /> },
    { name: 'JavaScript', category: 'Languages', icon: <Code2 size={20} /> },
    { name: 'C++', category: 'Languages', icon: <Terminal size={20} /> },
    { name: 'Python', category: 'Languages', icon: <Terminal size={20} /> },
    { name: 'HTML & CSS', category: 'Frontend', icon: <Globe size={20} /> },
    { name: 'React', category: 'Frontend', icon: <Code2 size={20} /> },
    { name: 'Node.js', category: 'Backend', icon: <Cpu size={20} /> },
    { name: 'Java Servlets & JDBC', category: 'Backend', icon: <Layers size={20} /> },
    { name: 'MySQL', category: 'Backend', icon: <Database size={20} /> },
    { name: 'Microsoft Azure', category: 'Cloud', icon: <Cloud size={20} /> },
    { name: 'AI', category: 'Cloud', icon: <Sparkles size={20} /> },
    { name: 'Git & Version Control', category: 'Tools', icon: <GitHubIcon size={20} /> },
    { name: 'Photo Animation', category: 'Tools', icon: <Sparkles size={20} /> },
    { name: 'Video Editing', category: 'Tools', icon: <Sparkles size={20} /> },
    { name: 'DevOps', category: 'Cloud', icon: <Sparkles size={20} /> }
  ];

  const filteredSkills = skillFilter === 'All'
    ? skillsData
    : skillsData.filter(s => s.category === skillFilter);

  return (
    <div className="app-container">
      {/* Background Orbs */}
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
            <div className="logo-badge">N</div>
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
            <button className="icon-btn" onClick={toggleTheme} title="Toggle Dark/Light Mode">
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="btn btn-primary" onClick={() => setActiveModal('resume')}>
              <Download size={16} />
              <span>Resume</span>
            </button>
            <button className="icon-btn mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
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
              <span>Available for Software Engineering & Full-Stack Roles</span>
            </div>

            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text" style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>Nivedita M&nbsp;K</span>
            </h1>

            <p className="hero-desc">
              Master of Computer Applications (MCA) student at <strong>VIT University</strong> & <strong>SRM University (8.8 CGPA)</strong> graduate. Passionate about building robust full-stack web applications, AI-driven RAG solutions, and cloud integration with Java, C++, Python, and React.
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
              <a href="https://linkedin.com/in/nivedita-m-k-b600bb248" target="_blank" rel="noopener noreferrer" className="social-icon" title="LinkedIn">
                <LinkedInIcon size={20} />
              </a>
              <a href="mailto:niveditamk04@gmail.com" className="social-icon" title="Email">
                <Mail size={20} />
              </a>
              <a href="tel:9629117780" className="social-icon" title="Phone">
                <Phone size={20} />
              </a>
            </div>
          </div>

          <div className="hero-card-wrapper">
            <div className="hero-avatar-container animate-float">
              <img src="/assets/avatar.jpg" alt="Nivedita M K" className="hero-avatar" />

              <div className="hero-floating-card hero-card-1">
                <div className="floating-icon" style={{ background: 'var(--gradient-primary)' }}>
                  <GraduationCap size={20} />
                </div>
                <div>
                  <div className="floating-text-title">VIT University</div>
                  <div className="floating-text-sub">MCA (Automotive Tech)</div>
                </div>
              </div>

              <div className="hero-floating-card hero-card-2">
                <div className="floating-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                  <Award size={20} />
                </div>
                <div>
                  <div className="floating-text-title">8.8 CGPA</div>
                  <div className="floating-text-sub">BCA - SRM University</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number gradient-text">8.8</div>
            <div className="stat-label">BCA CGPA at SRM University</div>
          </div>
          <div className="stat-card">
            <div className="stat-number gradient-text">MCA</div>
            <div className="stat-label">VIT University Candidate</div>
          </div>
          <div className="stat-card">
            <div className="stat-number gradient-text">Azure</div>
            <div className="stat-label">Microsoft Cloud Certified</div>
          </div>
        </div>
      </header>

      {/* ABOUT SECTION */}
      <section id="about" className="section">
        <div className="section-title-wrapper">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>About Me</span>
          </div>
          <h2 className="section-title">Driven by Innovation & Engineering Excellence</h2>
          <p className="section-subtitle">A quick overview of my background, strengths, and vision.</p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-primary)' }}>
              Software Engineer & Problem Solver
            </h3>
            <p className="about-text">
              I am a dedicated software developer currently pursuing my <strong>Master of Computer Applications (MCA)</strong> at <strong>VIT University</strong> with a major in Automotive Technology. I completed my <strong>Bachelor of Computer Applications (BCA)</strong> from <strong>SRM University</strong> with an <strong>8.8 CGPA</strong>.
            </p>
            <p className="about-text">
              My technical core spans full-stack Java web applications (Servlets, JDBC, MySQL, Tomcat), modern JavaScript & React frontends, Python-driven AI search systems (RAG), and cloud computing with Microsoft Azure. I focus on clean separation of concerns using MVC and DAO patterns.
            </p>
          </div>

          <div className="about-card">
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-primary)' }}>
              Core Strengths & Competencies
            </h3>
            <ul className="highlights-list">
              <li className="highlight-item">
                <CheckCircle2 size={18} className="highlight-icon" />
                <span>Full-Stack Java & Web Architecture (MVC / DAO)</span>
              </li>
              <li className="highlight-item">
                <CheckCircle2 size={18} className="highlight-icon" />
                <span>RAG AI Search & Python NLP Optimization</span>
              </li>
              <li className="highlight-item">
                <CheckCircle2 size={18} className="highlight-icon" />
                <span>Microsoft Azure Cloud Certification</span>
              </li>
              <li className="highlight-item">
                <CheckCircle2 size={18} className="highlight-icon" />
                <span>Academic Event Hospitality Team Leadership</span>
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
      <section id="skills" className="section">
        <div className="section-title-wrapper">
          <div className="section-tag">
            <Cpu size={14} />
            <span>Technical Toolkit</span>
          </div>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">Proficiency across backend, frontend, databases, cloud, and tools.</p>
        </div>

        <div className="skills-filter">
          {['All', 'Languages', 'Frontend', 'Backend', 'Cloud', 'Tools'].map(cat => (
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
      <section id="projects" className="section">
        <div className="section-title-wrapper">
          <div className="section-tag">
            <Briefcase size={14} />
            <span>Featured Portfolio Work</span>
          </div>
          <h2 className="section-title">Highlighted Projects</h2>
          <p className="section-subtitle">Real-world applications delivering measurable impact.</p>
        </div>

        <div className="projects-grid">
          {/* Project 1 */}
          <div className="project-card">
            <div className="project-img-wrapper">
              <img src="/assets/project_rag.jpg" alt="Research Enhancement Project" className="project-img" />
              <div className="project-img-overlay"></div>
            </div>
            <div className="project-body">
              <h3 className="project-title">Research Enhancement Project (AI & RAG)</h3>
              <p className="project-desc">
                Implemented Retrieval-Augmented Generation (RAG) search techniques using Python to dramatically improve research document discovery accuracy and information retrieval efficiency.
              </p>
              <div className="project-tags">
                <span className="tag-pill">Python</span>
                <span className="tag-pill">RAG</span>
                <span className="tag-pill">AI Integration</span>
                <span className="tag-pill">Academic NLP</span>
              </div>
              <div className="project-actions">
                <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setActiveModal('rag')}>
                  <Search size={16} />
                  <span>Try Interactive Demo</span>
                </button>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <div className="project-img-wrapper">
              <img src="/assets/project_bus.jpg" alt="Full-stack Java Bus Web App" className="project-img" />
              <div className="project-img-overlay"></div>
            </div>
            <div className="project-body">
              <h3 className="project-title">Smart Campus Bus Management System</h3>
              <p className="project-desc">
                Developed a full-stack Java web application using Core Java, Servlets, JDBC, and MySQL for campus transit management. Implemented authentication, bus routes, stops, schedules, and admin management with layered MVC & DAO patterns deployed on Tomcat.
              </p>
              <div className="project-tags">
                <span className="tag-pill">Java</span>
                <span className="tag-pill">Servlets & JDBC</span>
                <span className="tag-pill">MySQL</span>
                <span className="tag-pill">MVC & DAO</span>
                <span className="tag-pill">Tomcat</span>
              </div>
              <div className="project-actions">
                <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setActiveModal('bus')}>
                  <Bus size={16} />
                  <span>View System Architecture</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION & TIMELINE */}
      <section id="education" className="section">
        <div className="section-title-wrapper">
          <div className="section-tag">
            <GraduationCap size={14} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-title">Education & Certifications</h2>
          <p className="section-subtitle">Academic journey and professional credentials.</p>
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
                Major in Automotive Technology. Program focuses on advanced computing, software development methodology, cloud computing, and industry-ready technical skill development.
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
                Built strong foundations in programming languages, relational databases, software engineering, networking, and IT fundamentals.
              </p>
              <div className="cgpa-badge">
                <Award size={16} />
                <span>Academic Distinction: 8.8 CGPA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="cert-grid">
          {/* Certificate 1: Web Dev Internship */}
          <div className="cert-card" style={{ cursor: 'pointer' }} onClick={() => setSelectedCert({
            title: 'Web Development Internship Certificate',
            issuer: 'Campalin Innovations (Cert ID: CAMP 2633)',
            date: 'Jan 2023 - Feb 2023',
            img: '/assets/cert_internship_webdev.jpg'
          })}>
            <div className="cert-img-container">
              <img src="/assets/cert_internship_webdev.jpg" alt="Web Development Internship Certificate" className="cert-img" />
            </div>
            <div className="cert-content">
              <div className="cert-header-row">
                <div className="cert-icon"><Award size={22} /></div>
                <div>
                  <div className="cert-title">Web Development Internship</div>
                  <div className="cert-issuer">Campalin Innovations</div>
                </div>
              </div>
              <div className="cert-meta">05-01-2023 to 28-02-2023 • ID: CAMP 2633</div>
              <button className="btn btn-secondary cert-view-btn" onClick={(e) => {
                e.stopPropagation();
                setSelectedCert({
                  title: 'Web Development Internship Certificate',
                  issuer: 'Campalin Innovations (Cert ID: CAMP 2633)',
                  date: 'Jan 2023 - Feb 2023',
                  img: '/assets/cert_internship_webdev.jpg'
                });
              }}>
                <ExternalLink size={14} />
                <span>View Full Certificate</span>
              </button>
            </div>
          </div>

          {/* Certificate 2: Computer Networking */}
          <div className="cert-card" style={{ cursor: 'pointer' }} onClick={() => setSelectedCert({
            title: 'Basics of Computer Networking Certificate',
            issuer: 'NetworkGeek (Cert No: 10394443)',
            date: 'Jul 2023',
            img: '/assets/cert_networking.jpg'
          })}>
            <div className="cert-img-container">
              <img src="/assets/cert_networking.jpg" alt="Computer Networking Certificate" className="cert-img" />
            </div>
            <div className="cert-content">
              <div className="cert-header-row">
                <div className="cert-icon"><Globe size={22} /></div>
                <div>
                  <div className="cert-title">Basics of Computer Networking</div>
                  <div className="cert-issuer">NetworkGeek</div>
                </div>
              </div>
              <div className="cert-meta">Jul 2023 • Cert No: 10394443</div>
              <button className="btn btn-secondary cert-view-btn" onClick={(e) => {
                e.stopPropagation();
                setSelectedCert({
                  title: 'Basics of Computer Networking Certificate',
                  issuer: 'NetworkGeek (Cert No: 10394443)',
                  date: 'Jul 2023',
                  img: '/assets/cert_networking.jpg'
                });
              }}>
                <ExternalLink size={14} />
                <span>View Full Certificate</span>
              </button>
            </div>
          </div>

          {/* Certificate 3: HTML & CSS */}
          <div className="cert-card" style={{ cursor: 'pointer' }} onClick={() => setSelectedCert({
            title: 'HTML & CSS Course Certificate',
            issuer: 'SRM Institute of Science and Technology (SRM AXIS)',
            date: 'Academic Year 2022 - 2023',
            img: '/assets/cert_html_css.jpg'
          })}>
            <div className="cert-img-container">
              <img src="/assets/cert_html_css.jpg" alt="HTML & CSS Certificate" className="cert-img" />
            </div>
            <div className="cert-content">
              <div className="cert-header-row">
                <div className="cert-icon"><Code2 size={22} /></div>
                <div>
                  <div className="cert-title">CSS & HTML Course</div>
                  <div className="cert-issuer">SRM Institute of Science & Technology</div>
                </div>
              </div>
              <div className="cert-meta">Academic Year 2022 - 2023</div>
              <button className="btn btn-secondary cert-view-btn" onClick={(e) => {
                e.stopPropagation();
                setSelectedCert({
                  title: 'HTML & CSS Course Certificate',
                  issuer: 'SRM Institute of Science and Technology (SRM AXIS)',
                  date: 'Academic Year 2022 - 2023',
                  img: '/assets/cert_html_css.jpg'
                });
              }}>
                <ExternalLink size={14} />
                <span>View Full Certificate</span>
              </button>
            </div>
          </div>

          {/* Certificate 4: Microsoft Azure */}
          <div className="cert-card">
            <div className="cert-content">
              <div className="cert-header-row">
                <div className="cert-icon"><Cloud size={22} /></div>
                <div>
                  <div className="cert-title">Microsoft Azure Certification</div>
                  <div className="cert-issuer">Microsoft Cloud Fundamentals</div>
                </div>
              </div>
              <div className="cert-meta">Official Microsoft Certification</div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="section">
        <div className="section-title-wrapper">
          <div className="section-tag">
            <Mail size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">Contact & Collaboration</h2>
          <p className="section-subtitle">Feel free to reach out for opportunities or inquiries.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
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
                  <button className="copy-btn" onClick={() => handleCopy('niveditamk04@gmail.com', 'Email')}>
                    {copiedField === 'Email' ? <Check size={16} color="var(--accent-emerald)" /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <Phone size={22} />
              </div>
              <div>
                <div className="contact-label">Phone</div>
                <div className="contact-val">
                  <span>+91 9629117780</span>
                  <button className="copy-btn" onClick={() => handleCopy('+919629117780', 'Phone')}>
                    {copiedField === 'Phone' ? <Check size={16} color="var(--accent-emerald)" /> : <Copy size={16} />}
                  </button>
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
                  <span>Thiruvallur, Tamil Nadu, India</span>
                </div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <LinkedInIcon size={22} />
              </div>
              <div>
                <div className="contact-label">LinkedIn</div>
                <div className="contact-val">
                  <a href="https://linkedin.com/in/nivedita-m-k-b600bb248" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-indigo)', textDecoration: 'none' }}>
                    linkedin.com/in/nivedita-m-k
                  </a>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)' }}>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ width: '100%', fontSize: '0.85rem' }}
                onClick={() => setShowMessagesModal(true)}
              >
                <Database size={16} />
                <span>View Messages Inbox ({messagesDB.length} Saved)</span>
              </button>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Send Me a Message
            </h3>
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
            <button type="submit" className="btn btn-primary">
              <Mail size={18} />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Nivedita M K. Built with React.</p>
      </footer>

      {/* RESUME PREVIEW MODAL */}
      {activeModal === 'resume' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>

            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '0.05em' }}>
                NIVEDITA M K
              </h2>
              <div style={{ color: 'var(--accent-indigo)', fontWeight: 700, fontSize: '0.9rem', marginTop: '0.2rem', marginBottom: '0.4rem' }}>
                FRESHER | SOFTWARE ENGINEER
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                THIRUVALLUR, INDIA | niveditamk04@gmail.com | +91 9629117780 | linkedin.com/in/nivedita-m-k-b600bb248
              </p>
            </div>

            <hr style={{ borderColor: 'var(--border-color)', margin: '1rem 0' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Summary */}
              <div>
                <h4 style={{ color: 'var(--accent-indigo)', textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                  SUMMARY
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                  Eager to contribute to organizational success by applying hands-on experience in developing and implementing software solutions using C, C++, Java, HTML, CSS, JavaScript, and Microsoft Azure. Dedicated to adding value by quickly adapting to new challenges, delivering measurable results, and advancing both team and company goals in a fast-paced environment.
                </p>
              </div>

              {/* Technical Skills */}
              <div>
                <h4 style={{ color: 'var(--accent-indigo)', textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                  TECHNICAL SKILLS
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <div><strong>Cloud & DevOps:</strong> Microsoft Azure, GitHub</div>
                  <div><strong>Languages:</strong> C++, Java, Python, JavaScript, SQL</div>
                  <div><strong>Web & Frameworks:</strong> React, Node.js, Bootstrap, Mongoose, MySQL, HTML, CSS</div>
                  <div><strong>AI & Media:</strong> AI ML, Photo Animation, Video Editing</div>
                </div>
              </div>

              {/* Projects */}
              <div>
                <h4 style={{ color: 'var(--accent-indigo)', textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
                  PROJECTS
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                      • Research Enhancement Project
                    </div>
                    <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.2rem' }}>
                      <li>Implemented retrieval-augmented search techniques using Python to improve research capabilities.</li>
                      <li>Enhanced accuracy and efficiency of academic document discovery.</li>
                    </ul>
                  </div>

                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                      • Explainable Multi-Agent AI-Based Industrial IoT Intelligence System Using Digital Twin and Knowledge Graph Analytics
                    </div>
                    <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.2rem' }}>
                      <li>Designed the system for intelligent industrial monitoring, analysis, prediction, and explainable decision-making.</li>
                      <li>Provides interpretable insights from industrial data to support efficient and informed operational decisions.</li>
                    </ul>
                  </div>

                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                      • Supply Chain Management Using AI
                    </div>
                    <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.2rem' }}>
                      <li>Developed an AI-based supply chain management system to support demand prediction, inventory management, and supply chain decision-making.</li>
                      <li>Analyzes supply and demand patterns to improve inventory and resource planning.</li>
                      <li>Designed to improve operational efficiency and reduce supply chain delays and inefficiencies.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div>
                <h4 style={{ color: 'var(--accent-indigo)', textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                  EDUCATION
                </h4>
                <div style={{ marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.92rem' }}>
                    <span>Master of Computer Applications (MCA) — VIT University</span>
                    <span style={{ color: 'var(--accent-cyan)' }}>July 2025 - Current</span>
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.1rem' }}>
                    Major in Automotive Technology. Program focuses on advanced computing, software development, and industry-ready technical skill development.
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.92rem' }}>
                    <span>Bachelor of Computer Applications (BCA) — SRM University</span>
                    <span style={{ color: 'var(--accent-cyan)' }}>Aug 2022 - May 2025</span>
                  </div>
                  <div style={{ color: 'var(--accent-amber)', fontSize: '0.85rem', fontWeight: 700, marginTop: '0.1rem' }}>
                    8.8 CGPA
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.1rem' }}>
                    Builds strong foundations in programming languages, databases, networking, and core IT concepts required for software and IT careers.
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div>
                <h4 style={{ color: 'var(--accent-indigo)', textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                  ADDITIONAL INFORMATION
                </h4>
                <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  <li><strong>Languages:</strong> English, Tamil, Telugu.</li>
                  <li><strong>Certifications:</strong> Microsoft Azure, Full stack Web Development.</li>
                  <li><strong>Activities:</strong> Led hospitality teams for academic events.</li>
                  <li><strong>Core Strength:</strong> Problem-solving, Communication, Team Collaboration.</li>
                </ul>
              </div>
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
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
            <button className="modal-close-btn" onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>

            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Interactive RAG AI Search Simulator
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              Test the Retrieval-Augmented Generation academic search engine engine built with Python.
            </p>

            <form onSubmit={handleRagSearch} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <input
                type="text"
                className="form-input"
                style={{ flexGrow: 1 }}
                placeholder="e.g. Search academic paper on vector indexing..."
                value={ragQuery}
                onChange={e => setRagQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" disabled={isSearchingRag}>
                {isSearchingRag ? 'Indexing...' : 'Search RAG'}
              </button>
            </form>

            {ragResult && (
              <div style={{ background: 'var(--bg-card)', padding: '1.25rem', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ color: 'var(--accent-emerald)', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                  Query: "{ragResult.query}"
                </h4>
                {ragResult.matches.map((match, i) => (
                  <div key={i} style={{ marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: i < ragResult.matches.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--text-primary)' }}>
                      <span>{match.title}</span>
                      <span style={{ color: 'var(--accent-indigo)' }}>{match.score}</span>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                      {match.excerpt}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* BUS MANAGEMENT DEMO MODAL */}
      {activeModal === 'bus' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>

            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Campus Bus Management Architecture
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              Full-Stack Java Web Application with MVC Architecture & DAO Pattern.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ color: 'var(--accent-indigo)', fontSize: '0.95rem', fontWeight: 700 }}>1. User Auth Module</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                  Secure Login, Session Management, Role-Based Access (Admin/Student).
                </p>
              </div>
              <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ color: 'var(--accent-cyan)', fontSize: '0.95rem', fontWeight: 700 }}>2. Route & Schedule DAO</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                  JDBC DAO layer managing bus stops, timings, and capacity allocations.
                </p>
              </div>
              <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ color: 'var(--accent-emerald)', fontSize: '0.95rem', fontWeight: 700 }}>3. Tomcat & MySQL Deployment</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                  Tested and deployed on Apache Tomcat servlet container with relational MySQL backend.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CERTIFICATE IMAGE VIEW MODAL */}
      {selectedCert && (
        <div className="modal-backdrop" onClick={() => setSelectedCert(null)}>
          <div className="modal-container" style={{ maxWidth: '850px', padding: '1.75rem' }} onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedCert(null)}>
              <X size={20} />
            </button>

            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
              {selectedCert.title}
            </h3>
            <p style={{ color: 'var(--accent-indigo)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '1.25rem' }}>
              {selectedCert.issuer} — {selectedCert.date}
            </p>

            <div style={{ width: '100%', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-color)', background: '#000', display: 'flex', justifyContent: 'center' }}>
              <img src={selectedCert.img} alt={selectedCert.title} style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain' }} />
            </div>

            <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <a href={selectedCert.img} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <ExternalLink size={16} />
                <span>Open Full Size Image</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* MESSAGES DATABASE INBOX MODAL */}
      {showMessagesModal && (
        <div className="modal-backdrop" onClick={() => setShowMessagesModal(false)}>
          <div className="modal-container" style={{ maxWidth: '750px', padding: '1.75rem' }} onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setShowMessagesModal(false)}>
              <X size={20} />
            </button>

            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
              Received Contact Messages (Database Inbox)
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
              Total Messages Saved in Database: <strong>{messagesDB.length}</strong>
            </p>

            {messagesDB.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                No messages stored in the database yet. Send a test message from the contact form!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '60vh', overflowY: 'auto' }}>
                {messagesDB.map((msg) => (
                  <div key={msg.id} style={{ background: 'var(--bg-card)', padding: '1.25rem', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <strong style={{ color: 'var(--text-primary)' }}>{msg.name} ({msg.email})</strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>{msg.date}</span>
                    </div>
                    <div style={{ color: 'var(--accent-indigo)', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                      Subject: {msg.subject}
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5', whiteSpace: 'pre-line' }}>
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
