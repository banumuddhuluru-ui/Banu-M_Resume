import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin, Download,
  Code2, Sparkles, Menu, X, ExternalLink, GraduationCap, Award, ChevronDown
} from 'lucide-react';

const projects = [
  {
    number: '01', name: 'EcoNexa', type: 'WASTE MANAGEMENT SYSTEM',
    description: 'A waste management web application with separate User and Admin roles. Users can report waste issues and track the reports they have submitted.',
    stack: ['HTML', 'CSS', 'JavaScript', 'MongoDB', 'API Testing'],
    github: 'https://github.com/banumuddhuluru-ui', demo: 'https://econexa-frontend-d6so.onrender.com/', featured: true, visual: 'clean'
  },
  {
    number: '02', name: 'MiraMart', type: 'ONLINE SHOPPING WEBSITE',
    description: 'A responsive online shopping website with a user-friendly product layout. Integrated the Fake Store API to fetch and display product details.',
    stack: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    github: 'https://github.com/banumuddhuluru-ui', demo: 'https://milestone2-40lg.onrender.com', visual: 'store'
  },
  {
    number: '03', name: 'Income & Expense Tracker', type: 'PERSONAL FINANCE WEB APP',
    description: 'A personal finance web app to record income and expenses by category and date. Displays totals, available balance, transaction filters and CSV download.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/banumuddhuluru-ui/Milestone', demo: 'https://banumuddhuluru-ui.github.io/Milestone/', visual: 'finance'
  }
];

const skills = [
  { group: 'Programming languages', items: ['Python', 'Java', 'SQL', 'JavaScript'] },
  { group: 'Frontend development', items: ['HTML', 'CSS', 'React.js'] },
  { group: 'Backend development', items: ['Node.js', 'Express.js', 'Flask'] },
  { group: 'Databases & tools', items: ['MongoDB', 'SQLite', 'Git', 'GitHub', 'Figma', 'VS Code', 'Postman', 'Render'] }
];

const certifications = [
  ['Data Science for Engineers', 'NPTEL', '2024'],
  ['Python Foundation', 'Infosys', '2025']
];

function SectionHeading({ eyebrow, title, note }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{note && <p>{note}</p>}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const closeMenu = () => setMenuOpen(false);
  const navItems = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['experience', 'Education'], ['contact', 'Contact']];

  return <>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">B.</span><span>BANU<span className="brand-dot">/</span>M</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {navItems.map(([id, label]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        <a className="nav-resume" href="mailto:banumuddhuluru@gmail.com">Contact <ArrowUpRight size={14}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> OPEN TO LEARNING & OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Banu<br/><span>M.</span></h1>
          <div className="role-line"><span className="role-bar" /> Junior Software Developer</div>
          <p className="hero-description">I enjoy learning new technologies, solving problems, and building useful web applications with clean and user-friendly designs.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="mailto:banumuddhuluru@gmail.com">Get in touch <Mail size={16}/></a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/banumuddhuluru-ui" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <a href="https://linkedin.com/in/banu-muddhuluru-44063032a" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href="mailto:banumuddhuluru@gmail.com" aria-label="Email"><Mail size={18}/></a>
            <span className="social-caption">LET'S CONNECT</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="photo-frame"><img src="/assets/banu-profile.webp" alt="Banu M profile portrait" /></div>
          <div className="photo-tag tag-top"><Sparkles size={14}/> Developer in progress</div>
          <div className="photo-tag tag-bottom"><span className="tag-dot"/> Building with purpose</div>
          <div className="hero-index">01 <span>/ 06</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={16}/></a>
      </section>

      <section className="about section-shell section-pad" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind.<br/><em>Builder's mindset.</em></>} note="A quick introduction to the person behind the projects." />
        <div className="about-grid">
          <div className="about-statement"><span className="quote-mark">“</span><p>I'm a Computer Science and Engineering student who enjoys turning ideas into practical digital experiences.</p></div>
          <div className="about-detail">
            <p>I'm pursuing my B.E. in Computer Science and Engineering at Prathyusha Engineering College. I am interested in software development and building responsive web applications.</p>
            <p>I have worked on projects involving frontend development, backend technologies, and databases. I enjoy learning, solving problems, and improving my skills through hands-on projects.</p>
            <div className="quick-facts">
              <div><span className="fact-value">2028</span><span className="fact-label">GRADUATION</span></div>
              <div><span className="fact-value">03</span><span className="fact-label">PROJECTS</span></div>
              <div><span className="fact-value">02</span><span className="fact-label">CERTIFICATIONS</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills section-shell section-pad" id="skills">
        <SectionHeading eyebrow="WHAT I WORK WITH" title={<>Tools of my <em>trade.</em></>} note="Technologies and tools I use while learning and building projects." />
        <div className="skills-grid">{skills.map((s, i) => <article className="skill-card" key={s.group}><div className="skill-card-top"><span className="skill-number">0{i + 1}</span><Code2 size={19}/></div><h3>{s.group}</h3><div className="skill-tags">{s.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="projects section-shell section-pad" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title={<>Things I've <em>built.</em></>} note="A selection of projects that helped me learn by making." />
        <div className="project-list">{projects.map(project => <article className={`project-card ${project.featured ? 'featured' : ''}`} key={project.number}>
          <div className={`project-art art-${project.visual}`}><div className="art-window"><div className="window-top"><i/><i/><i/><span>{project.name}</span></div>
            {project.visual === 'clean' ? <div className="mock-map"><div className="map-road road-one"/><div className="map-road road-two"/><div className="map-pin pin-one"/><div className="map-pin pin-two"/><div className="map-panel"><b>Waste reports</b><span>Report. Track. Resolve.</span><div className="mini-bars"><i/><i/><i/></div></div></div> : project.visual === 'finance' ? <div className="mock-finance"><small>AVAILABLE BALANCE</small><b>Income − Expenses</b><div className="finance-line"><span>Income</span><strong>Track totals</strong></div><div className="finance-line"><span>Expenses</span><strong>By category</strong></div><div className="finance-chart"><i/><i/><i/><i/><i/><i/><i/></div></div> : <div className="mock-store"><div className="store-swatch swatch-one"/><div className="store-swatch swatch-two"/><div className="store-swatch swatch-three"/><b>shop your<br/>favourites.</b><span>EXPLORE PRODUCTS ↗</span></div>}
          </div><span className="art-glow"/></div>
          <div className="project-info"><div className="project-meta"><span>{project.number} / 03</span><span>{project.type}</span></div><h3>{project.name}</h3>{project.featured && <span className="featured-label"><Sparkles size={12}/> FEATURED PROJECT</span>}<p>{project.description}</p><div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links"><a href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={14}/></a><a href={project.demo} target="_blank" rel="noreferrer">Live preview <ExternalLink size={14}/></a></div></div>
        </article>)}</div>
      </section>

      <section className="experience section-shell section-pad" id="experience">
        <SectionHeading eyebrow="MY JOURNEY" title={<>Learning by <em>doing.</em></>} note="My education and certifications." />
        <div className="timeline"><article className="timeline-item"><div className="timeline-icon"><GraduationCap size={19}/></div><div className="timeline-content"><div className="timeline-date">2024 — 2028</div><h3>Bachelor of Engineering · Computer Science and Engineering</h3><p>Prathyusha Engineering College</p></div></article></div>
        <div className="cert-section"><div className="cert-heading"><Award size={18}/><h3>Certifications</h3></div><div className="cert-grid">{certifications.map(([name, org, year]) => <div className="cert-item" key={name}><span className="cert-year">{year}</span><b>{name}</b><span>{org}</span></div>)}</div></div>
        <div className="language-row"><span className="eyebrow">LANGUAGES</span><div><span>English</span><span>Tamil</span><span>Telugu</span></div></div>
      </section>

      <section className="contact section-shell section-pad" id="contact">
        <div className="contact-panel"><div className="contact-orb"/><span className="eyebrow">LET'S CONNECT</span><h2>Let's make<br/><em>something meaningful.</em></h2><p>I'm happy to connect, learn about opportunities, and talk about ideas worth building.</p><a className="button button-primary" href="mailto:banumuddhuluru@gmail.com">Say hello <ArrowUpRight size={17}/></a></div>
        <div className="contact-details">
          <a href="mailto:banumuddhuluru@gmail.com"><Mail size={18}/><span><small>EMAIL</small>banumuddhuluru@gmail.com</span><ArrowUpRight size={15}/></a>
          <a href="tel:+918825740796"><Phone size={18}/><span><small>PHONE</small>+91 88257 40796</span><ArrowUpRight size={15}/></a>
          <div><MapPin size={18}/><span><small>LOCATION</small>Thiruvallur, Tamil Nadu, India</span></div>
          <a href="https://linkedin.com/in/banu-muddhuluru-44063032a" target="_blank" rel="noreferrer"><Linkedin size={18}/><span><small>LINKEDIN</small>Connect professionally</span><ArrowUpRight size={15}/></a>
          <a href="https://github.com/banumuddhuluru-ui" target="_blank" rel="noreferrer"><Github size={18}/><span><small>GITHUB</small>Explore my repositories</span><ArrowUpRight size={15}/></a>
        </div>
      </section>
    </main>
    <footer className="footer section-shell"><a className="brand" href="#home"><span className="brand-mark">B.</span><span>BANU<span className="brand-dot">/</span>M</span></a><span>Designed & built with curiosity.</span><a href="#home" className="back-top">BACK TO TOP ↑</a><span className="copyright">© {new Date().getFullYear()} BANU M</span></footer>
  </>;
}
