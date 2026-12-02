import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const projects = [
  {
    title: 'COASTPULSE CORE',
    kind: 'AI PLATFORM · PRODUCT ENGINEERING',
    year: '2026',
    art: 'coast',
    desc: 'A modular AI platform concept built around workflow orchestration, schema validation and secure sessions.',
    tags: ['AI Systems', 'React', 'Node.js'],
    link: 'https://github.com/Rohan-09-hacker'
  },
  {
    title: 'STUDENT RISK PREDICTION',
    kind: 'MACHINE LEARNING · RESEARCH',
    year: '2026',
    art: 'risk',
    desc: 'An interpretable ML pipeline that identifies academic risk and explains predictions with SHAP.',
    tags: ['Python', 'XGBoost', 'SHAP'],
    link: 'https://github.com/Rohan-09-hacker/Interpretable-Student-Academic-Risk-Prediction'
  },
  {
    title: 'MORE STORIES LOADING',
    kind: 'NEXT PROJECT · IN PROGRESS',
    year: '2027',
    art: 'future',
    desc: 'The next chapter is being written. Come back soon to see what ships next.',
    tags: ['Building', 'Learning', 'Creating'],
    link: 'https://github.com/Rohan-09-hacker'
  }
];

const collections = [
  {
    title: 'Development & Programming',
    subtitle: 'Languages, frameworks & everyday tools',
    symbol: '</>',
    items: [
      { name: 'Python', mark: 'Py', accent: '#8bb8ed' },
      { name: 'Java', mark: 'J', accent: '#f0a57b' },
      { name: 'C#', mark: 'C#', accent: '#b28be3' },
      { name: 'JavaScript', mark: 'JS', accent: '#f2d36e' },
      { name: 'React.js', mark: '⚛', accent: '#7bdcf5' },
      { name: 'Node.js', mark: 'Node', accent: '#8ccf8f' },
      { name: 'HTML & CSS', mark: '</>', accent: '#ed9b73' },
      { name: 'SQL', mark: 'SQL', accent: '#83b9e8' },
      { name: 'Git & GitHub', mark: '⑂', accent: '#f2a17c' },
      { name: 'VS Code', mark: '<>', accent: '#6ebcf0' },
      { name: 'Eclipse', mark: '◉', accent: '#b6a0f4' },
      { name: 'Android Studio', mark: 'A', accent: '#8ed7a7' },
      { name: 'Cursor', mark: '⌖', accent: '#d8d1f2' }
    ]
  },
  {
    title: 'AI & Intelligent Tools',
    subtitle: 'Assistants, notebooks & experimentation',
    symbol: '✳',
    items: [
      { name: 'ChatGPT', mark: '✳', accent: '#86d7b4' },
      { name: 'Claude', mark: '✦', accent: '#e5ad83' },
      { name: 'Jupyter Notebook', mark: 'J', accent: '#f1a36f' },
      { name: 'Google Colab', mark: 'Co', accent: '#f2c877' },
      { name: 'Notebook-based AI/ML experimentation', mark: '▤', accent: '#9eb6e8' }
    ]
  },
  {
    title: 'Data Science & Analytics',
    subtitle: 'Analysis tools, libraries & workflows',
    symbol: '⌁',
    items: [
      { name: 'RStudio', mark: 'R', accent: '#8db7e5' },
      { name: 'Jupyter Notebook', mark: 'J', accent: '#f1a36f' },
      { name: 'Python data science ecosystem', mark: 'Py', accent: '#8bb8ed' },
      { name: 'Machine Learning', mark: 'ML', accent: '#b89be8' },
      { name: 'Data Science', mark: 'DS', accent: '#81c9c0' },
      { name: 'XGBoost', mark: 'X', accent: '#dfbd73' },
      { name: 'LightGBM', mark: 'L', accent: '#9ec37e' },
      { name: 'SHAP', mark: 'Sh', accent: '#df9b9b' }
    ]
  },
  {
    title: 'Design & Creative',
    subtitle: 'Design thinking & visual prototyping',
    symbol: '✦',
    items: [
      { name: 'UI/UX Thinking', mark: 'UX', accent: '#e19cae' },
      { name: 'Figma', mark: '◈', accent: '#e9a1a1' }
    ]
  },
  {
    title: 'Game Development & Interactive Experiences',
    subtitle: 'Building in worlds you can move through',
    symbol: '◇',
    items: [
      { name: 'Unity', mark: 'U', accent: '#d4d7e2' }
    ]
  }
];

const chapters = [
  { index: '01', date: 'THE FOUNDATION', title: 'Curiosity found its medium.', detail: 'B.Tech · Computer Science, specialising in AI & ML.' },
  { index: '02', date: 'THE EXPLORATION', title: 'From questions to experiments.', detail: 'Exploring machine learning, interpretable models and thoughtful product engineering.' },
  { index: '03', date: 'NOW SHOWING · 2026', title: 'Building things that make people stop and look.', detail: 'Coastpulse Core and an interpretable student-risk prediction project.' },
  { index: '04', date: 'NEXT UP', title: 'The story is still unfolding.', detail: 'Learning in public, making the next thing, and staying curious.' }
];

const mindClues = [
  {
    id: 'the-pause',
    index: '01',
    label: 'THE PAUSE',
    signal: 'A tiny change in the rhythm.',
    detail: 'A half-second shift in someone’s tone can say more than a paragraph. People are fascinating. Subtlety is basically their push notification.'
  },
  {
    id: 'the-pattern',
    index: '02',
    label: 'THE PATTERN',
    signal: 'Details that do not belong together. Yet.',
    detail: 'I connect the odd detail to the other odd detail to the thing everyone forgot. Give me the strategy, the mind game, an intelligent antagonist and a twist you can trace backward. Predicting the next move is fun; being wrong is just plot development.'
  },
  {
    id: 'the-unknown',
    index: '03',
    label: 'THE UNKNOWN',
    signal: 'A question with no easy exit.',
    detail: 'Psychology, unsolved incidents, science, aliens, deep space, parallel dimensions. I like mysteries that refuse to stay in their lane.'
  }
];

const sectionLinks = [
  ['Home', 'home'],
  ['Stories', 'projects'],
  ['Collections', 'skills'],
  ['The journey', 'journey'],
  ['Contact', 'contact']
];

const riseIn = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

function SectionHeading({ eyebrow, title, note, id }) {
  return (
    <motion.div className="section-heading" variants={riseIn}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {note && <span className="section-note">{note}</span>}
    </motion.div>
  );
}

function ProjectCard({ project, index, onSelect }) {
  return (
    <motion.article className="project-card" variants={riseIn}>
      <button className="poster-button" onClick={() => onSelect(project)} aria-label={`View details for ${project.title}`}>
        <div className={`project-art ${project.art}`}>
          <span className="art-index">RONNIE-FLEX ORIGINAL <span>0{index + 1}</span></span>
          <span className="poster-orbit" aria-hidden="true" />
          <strong>{project.art === 'coast' ? <>COAST<br />PULSE</> : project.art === 'risk' ? <>AT<br />RISK?</> : <>NEXT<br />UP</>}</strong>
          <span className="art-bottom">{project.kind}</span>
          <span className="poster-open" aria-hidden="true">↗</span>
        </div>
        <div className="project-info">
          <div><small>{project.kind} <span>· {project.year}</span></small><h3>{project.title}</h3></div>
          <span className="plus" aria-hidden="true">↗</span>
        </div>
        <p className="project-desc">{project.desc}</p>
        <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </button>
    </motion.article>
  );
}

function SkillCollection({ collection, index, expanded, onToggle }) {
  const [hoveredTool, setHoveredTool] = useState(null);
  const [selectedTool, setSelectedTool] = useState(null);
  const activeTool = hoveredTool || selectedTool;

  return (
    <motion.article className={`skill-card ${expanded ? 'is-expanded' : ''}`} variants={riseIn}>
      <button className="skill-toggle" onClick={onToggle} aria-expanded={expanded}>
        <span className="skill-topline"><span className="skill-symbol">{collection.symbol}</span><span className="collection-index">COLLECTION 0{index + 1} · {collection.items.length} TOOLS</span></span>
        <span className="skill-title">{collection.title}</span>
        <span className="skill-subtitle">{collection.subtitle}</span>
        <span className="skill-expand" aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div className="skill-list" role="region" aria-label={`${collection.title} tools`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}>
            <div className="skill-list-inner">
              {collection.items.map((tool, toolIndex) => {
                const isSelected = selectedTool?.name === tool.name;
                return (
                  <motion.button
                    className={`tool-tile ${isSelected ? 'is-active' : ''}`}
                    key={`${tool.name}-${toolIndex}`}
                    onMouseEnter={() => setHoveredTool(tool)}
                    onMouseLeave={() => setHoveredTool(null)}
                    onFocus={() => setHoveredTool(tool)}
                    onBlur={() => setHoveredTool(null)}
                    onClick={() => setSelectedTool(isSelected ? null : tool)}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.96 }}
                    style={{ '--tool-accent': tool.accent }}
                    aria-label={`${tool.name}, ${collection.title}`}
                    aria-pressed={isSelected}
                  >
                    <span className="tool-icon" aria-hidden="true">{tool.mark}</span>
                  </motion.button>
                );
              })}
            </div>
            <div className={`tool-detail ${activeTool ? 'is-visible' : ''}`} style={{ '--tool-accent': activeTool?.accent || '#9b8b98' }} aria-live="polite">
              <span className="tool-detail-icon" aria-hidden="true">{activeTool ? activeTool.mark : '↗'}</span>
              <span className="tool-detail-copy">
                <b>{activeTool ? activeTool.name : 'Explore this collection'}</b>
                <small>{activeTool ? collection.title : 'Hover or select a mark to see its category'}</small>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <motion.div className="modal-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: 0.98 }} transition={{ duration: 0.24 }}>
        <button className="modal-close" onClick={onClose} aria-label="Close project details">✕</button>
        <p className="eyebrow">{project.kind} · {project.year}</p>
        <h2 id="modal-title">{project.title}</h2>
        <p>{project.desc}</p>
        <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <a className="btn primary" href={project.link} target="_blank" rel="noreferrer">Explore the project <span aria-hidden="true">↗</span></a>
      </motion.section>
    </motion.div>
  );
}

function MindCreatorChapters({ onExploreProjects }) {
  const [openClues, setOpenClues] = useState(() => new Set());
  const [secretOpen, setSecretOpen] = useState(false);

  const toggleClue = (id) => {
    setOpenClues((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <>
      <motion.section className="mind-chapter" id="mind" aria-labelledby="mind-title" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.65 }}>
        <div className="mind-header">
          <p className="eyebrow"><span className="red-dot" /> CHAPTER 01 <span className="mind-slash">/</span> THE MIND</p>
          <span className="mind-case-number">FIELD NOTES · 001</span>
        </div>
        <div className="mind-layout">
          <div className="mind-intro">
            <h2 id="mind-title">THE DETAIL<br />CHANGES <em>EVERYTHING.</em></h2>
            <p>I notice the pause, the almost-right answer, the tiny change in how a room feels. Then I start connecting dots. It’s less “reading people,” more “the pattern was being loud.”</p>
            <p className="mind-aside">Other people’s problems? Surprisingly clear. Mine? Still under investigation.</p>
            <div className="mind-readout" aria-live="polite"><span className="readout-dot" /> EVIDENCE CONNECTED <b>{openClues.size} / 3</b></div>
          </div>
          <div className="mind-board" role="group" aria-label="Interactive investigation notes">
            <svg className="mind-thread" viewBox="0 0 720 270" preserveAspectRatio="none" aria-hidden="true">
              <path d="M38 138 C126 15 180 38 250 112 S388 237 468 132 S595 40 682 122" />
              <circle cx="38" cy="138" r="4" /><circle cx="250" cy="112" r="4" /><circle cx="468" cy="132" r="4" /><circle cx="682" cy="122" r="4" />
            </svg>
            {mindClues.map((clue, index) => {
              const isOpen = openClues.has(clue.id);
              return (
                <motion.article className={`clue-note clue-note-${index + 1} ${isOpen ? 'is-open' : ''}`} key={clue.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.08 }}>
                  <button className="clue-toggle" onClick={() => toggleClue(clue.id)} aria-expanded={isOpen} aria-controls={isOpen ? `clue-detail-${clue.id}` : undefined}>
                    <span className="clue-index">{clue.index} <i>·</i> EVIDENCE</span>
                    <span className="clue-label">{clue.label}</span>
                    <span className="clue-signal">{clue.signal}</span>
                    <span className="clue-mark" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p className="clue-detail" id={`clue-detail-${clue.id}`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.24 }}>
                        {clue.detail}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        </div>
        <a className="mind-bridge" href="#creator">
          <span className="bridge-rule" aria-hidden="true" />
          <span>EVERY MYSTERY BEGINS WITH A QUESTION.<br /><b>EVERY CREATION BEGINS WITH AN IMAGINATION.</b></span>
          <span className="bridge-next">FOLLOW THE THREAD <i aria-hidden="true">↓</i></span>
        </a>
      </motion.section>

      <motion.section className="creator-chapter" id="creator" aria-labelledby="creator-title" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.65 }}>
        <div className="creator-atmosphere" aria-hidden="true"><span /><span /><span /></div>
        <div className="creator-header">
          <p className="eyebrow"><span className="creator-star" aria-hidden="true">✳</span> CHAPTER 02 <span className="creator-slash">/</span> THE CREATOR</p>
          <span className="creator-kicker">SAME MIND. DIFFERENT REALITIES.</span>
        </div>
        <div className="creator-layout">
          <div className="creator-copy">
            <h2 id="creator-title">WHAT IF<br />IT COULD BE<br /><em>OTHERWISE?</em></h2>
            <p>The mystery doesn’t end when the clues connect. That’s when the world-building starts. I want to make interfaces, products and stories with their own rules—and one detail you only notice the second time.</p>
            <ul className="creator-instincts">
              <li><span>01</span><div><b>WORLDS WITH RULES</b><small>Then find the detail that breaks them.</small></div></li>
              <li><span>02</span><div><b>INTERFACES WITH ATMOSPHERE</b><small>A screen can feel like an invitation.</small></div></li>
              <li><span>03</span><div><b>TECH AS RAW MATERIAL</b><small>Tools are interesting. Possibility is better.</small></div></li>
              <li><span>04</span><div><b>FRESH CHALLENGES</b><small>When a process stops teaching me, change the experiment.</small></div></li>
            </ul>
            <button className="btn creator-project-link" onClick={onExploreProjects}>See what’s taking shape <span aria-hidden="true">↗</span></button>
          </div>
          <div className="creator-world">
            <div className="creator-orbit creator-orbit-one" aria-hidden="true" />
            <div className="creator-orbit creator-orbit-two" aria-hidden="true" />
            <div className="creator-orbit creator-orbit-three" aria-hidden="true" />
            <span className="creator-coordinate">IMAGINATION · UNMAPPED</span>
            <span className="creator-axis creator-axis-top" aria-hidden="true">WHAT IF</span>
            <span className="creator-axis creator-axis-bottom" aria-hidden="true">THEN WHAT?</span>
            <button className={`creator-secret ${secretOpen ? 'is-open' : ''}`} onClick={() => setSecretOpen((open) => !open)} aria-expanded={secretOpen} aria-controls={secretOpen ? 'creator-secret-note' : undefined} aria-label={secretOpen ? 'Hide the hidden creator note' : 'Reveal the hidden creator note'}>
              <span className="secret-core" aria-hidden="true">?</span>
              <span className="secret-instruction">TAP TO OPEN A SIDE-QUEST</span>
            </button>
            <AnimatePresence initial={false}>
              {secretOpen && <motion.p className="creator-secret-note" id="creator-secret-note" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}>“At least I’m original.”</motion.p>}
            </AnimatePresence>
          </div>
        </div>
        <div className="creator-footer">
          <span>OBSERVE <i>→</i> CONNECT <i>→</i> MAKE SOMETHING NEW</span>
          <span>NO TEMPLATE. NO SPOILERS.</span>
        </div>
      </motion.section>
    </>
  );
}

function App() {
  const [stage, setStage] = useState('splash');
  const [active, setActive] = useState('Home');
  const [selected, setSelected] = useState(null);
  const [profile, setProfile] = useState('The Creator');
  const [expandedSkill, setExpandedSkill] = useState(null);
  const projectsRail = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (stage !== 'splash') return undefined;
    const timer = window.setTimeout(() => setStage('profiles'), reduceMotion ? 100 : 1750);
    return () => window.clearTimeout(timer);
  }, [stage, reduceMotion]);

  const go = (label, id) => {
    setActive(label);
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const scrollProjects = (direction) => {
    if (projectsRail.current) {
      projectsRail.current.scrollBy({ left: direction * projectsRail.current.clientWidth * 0.8, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  const enterStory = (name) => {
    setProfile(name);
    setStage('site');
  };

  return (
    <AnimatePresence mode="wait">
      {stage !== 'site' ? (
        <motion.main className={`gate ${stage === 'splash' ? 'gate-splash' : 'gate-profiles'}`} key={stage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.025 }} transition={{ duration: 0.55 }}>
          <div className="gate-top">
            <span className="brand"><i>R</i> RONNIE-FLEX</span>
            <span className="gate-kicker">AN ORIGINAL PRODUCTION</span>
          </div>
          {stage === 'splash' ? (
            <section className="splash-center">
              <motion.div className="splash-mark" initial={{ scale: 0.7, rotate: -12, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>R</motion.div>
              <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>ONE LIFE. MANY STORIES.</motion.p>
              <motion.div className="splash-progress" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: reduceMotion ? 0.1 : 1.1, delay: 0.4, ease: 'easeInOut' }} />
              <button className="skip-intro" onClick={() => setStage('profiles')}>SKIP INTRO <span aria-hidden="true">↗</span></button>
            </section>
          ) : (
            <motion.section className="gate-center" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } } }}>
              <motion.p className="eyebrow" variants={riseIn}>ONE LIFE. MANY STORIES.</motion.p>
              <motion.h1 variants={riseIn}>CHOOSE YOUR<br /><em>POINT OF VIEW.</em></motion.h1>
              <motion.p className="gate-copy" variants={riseIn}>Different sides of the same curious mind.</motion.p>
              <motion.div className="profiles" variants={riseIn}>
                {[
                  ['The Developer', '</>', 'blue'],
                  ['The Mind', '✳', 'violet'],
                  ['The Creator', '✦', 'red']
                ].map(([name, icon, color], index) => (
                  <motion.button className="profile" key={name} onClick={() => enterStory(name)} whileHover={{ y: -7 }} whileTap={{ scale: 0.96 }}>
                    <span className={`avatar ${color}`}><span className="avatar-index">0{index + 1}</span>{icon}</span>
                    <span>{name}</span>
                    <span className="profile-enter">ENTER STORY ↗</span>
                  </motion.button>
                ))}
              </motion.div>
            </motion.section>
          )}
          <div className="gate-bottom"><span>ROHAN R. SHEJAWADAKAR</span><span>EST. 2026 · BENGALURU, INDIA</span></div>
        </motion.main>
      ) : (
        <motion.div className="site" key="site" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.75 }}>
          <header className="nav">
            <button className="brand" onClick={() => go('Home', 'home')} aria-label="RONNIE-FLEX home"><i>R</i> RONNIE-FLEX</button>
            <nav aria-label="Main navigation">{sectionLinks.map(([label, id]) => <button className={active === label ? 'active' : ''} key={id} onClick={() => go(label, id)}>{label}</button>)}</nav>
            <button className="profile-pill" onClick={() => setStage('profiles')} aria-label={`Change profile, currently ${profile}`}><span className="tiny-avatar">R</span><span>{profile}</span><b>⌄</b></button>
          </header>

          <main>
            <section className="hero" id="home">
              <div className="hero-art">
                <motion.img className="hero-photo" src={`${import.meta.env.BASE_URL}images/rohan-hero.webp`} alt="Rohan beside his motorcycle, outlined by golden rim light" fetchPriority="high" initial={{ opacity: 0, scale: 1.045 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }} />
                <div className="hero-grid" />
              </div>
              <motion.div className="hero-content" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.13, delayChildren: 0.25 } } }}>
                <motion.p className="eyebrow" variants={riseIn}><span className="red-dot" /> FEATURED STORY <span className="muted">· 2026</span></motion.p>
                <motion.h1 variants={riseIn}>ROHAN<br /><em>SHEJAWADAKAR</em></motion.h1>
                <motion.p className="hero-sub" variants={riseIn}>Developer by curiosity. Designer by instinct.<br />Building things that make people stop and look.</motion.p>
                <motion.div className="hero-actions" variants={riseIn}>
                  <button className="btn primary" onClick={() => go('Stories', 'projects')}><span className="play-icon">▶</span> Explore my work</button>
                  <button className="btn glass" onClick={() => go('The journey', 'journey')}><span aria-hidden="true">＋</span> The story so far</button>
                </motion.div>
                <motion.div className="hero-meta" variants={riseIn}><span><b>01</b> THE INTRODUCTION</span><span>COMPUTER SCIENCE · AI & ML</span></motion.div>
              </motion.div>
              <button className="hero-scroll" onClick={() => go('Stories', 'projects')}><span /> SCROLL TO EXPLORE</button>
            </section>

            <motion.section className="section moments" id="moments" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}>
              <SectionHeading eyebrow="A QUICK LOOK BEHIND THE SCREEN" title={<>THE <em>LOGLINE</em></>} note="A few things that make this story mine." />
              <div className="moment-grid">
                <motion.article className="moment-card m1" variants={riseIn}><span className="moment-number">01 / THE FOUNDATION</span><div><h3>Curiosity<br />in code.</h3><p>B.Tech · CSE (AI & ML)</p></div><span className="moment-mark">01</span></motion.article>
                <motion.article className="moment-card m2" variants={riseIn}><span className="moment-number">02 / THE BUILDER</span><div><h3>Ideas into<br />interfaces.</h3><p>Web · Product · AI</p></div><span className="moment-mark">02</span></motion.article>
                <motion.article className="moment-card m3" variants={riseIn}><span className="moment-number">03 / THE EXPLORER</span><div><h3>Always<br />in progress.</h3><p>Learn. Build. Repeat.</p></div><span className="moment-mark">03</span></motion.article>
              </div>
            </motion.section>

            <motion.section className="mystery-story" aria-labelledby="mystery-title" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}>
              <motion.img className="mystery-photo" src={`${import.meta.env.BASE_URL}images/rohan-mystery.webp`} alt="Rohan in a motorcycle helmet, caught in a beam of light" loading="lazy" decoding="async" initial={{ opacity: 0, scale: 1.035 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} />
              <div className="mystery-shade" aria-hidden="true" />
              <motion.div className="mystery-copy" variants={riseIn}>
                <p className="eyebrow"><span className="red-dot" /> A STORY STILL UNWRITTEN</p>
                <h2 id="mystery-title">THE UNKNOWN<br /><em>ROAD.</em></h2>
                <p>Not every chapter needs an ending. Some are made for the ride.</p>
                <span className="mystery-caption">NO SPOILERS · JUST THE NEXT TURN</span>
              </motion.div>
              <span className="mystery-index" aria-hidden="true">CHAPTER 00</span>
            </motion.section>

            <MindCreatorChapters onExploreProjects={() => go('Stories', 'projects')} />

            <motion.section className="section stories-section" id="projects" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.11 } } }}>
              <SectionHeading eyebrow="NOW SHOWING · SELECTED WORK" title={<>ROHAN <em>ORIGINALS</em></>} note="Projects are the plot twists." />
              <div className="rail-toolbar">
                <span>FEATURED PROJECTS <i>03</i></span>
                <div className="rail-controls">
                  <button onClick={() => scrollProjects(-1)} aria-label="Scroll projects left">←</button>
                  <button onClick={() => scrollProjects(1)} aria-label="Scroll projects right">→</button>
                </div>
              </div>
              <div className="project-rail" ref={projectsRail}>{projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} onSelect={setSelected} />)}</div>
            </motion.section>

            <motion.section className="section skills-section" id="skills" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.16 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}>
              <SectionHeading eyebrow="THE TOOLKIT · OPEN A COLLECTION" title={<>SKILL <em>UNIVERSE</em></>} note="Different tools. One curious mind." />
              <div className="skill-grid">{collections.map((collection, index) => <SkillCollection key={collection.title} collection={collection} index={index} expanded={expandedSkill === collection.title} onToggle={() => setExpandedSkill(expandedSkill === collection.title ? null : collection.title)} />)}</div>
            </motion.section>

            <motion.section className="journey-section" id="journey" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
              <div className="journey-intro">
                <motion.figure className="about-photo-frame" variants={riseIn}>
                  <motion.img src={`${import.meta.env.BASE_URL}images/rohan-about.webp`} alt="Rohan smiling with his dog" loading="lazy" decoding="async" initial={{ opacity: 0, scale: 1.035 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
                  <figcaption>OFF CAMERA · JUST BEING ME</figcaption>
                </motion.figure>
                <p className="eyebrow">THE PERSON BEHIND THE PIXELS</p>
                <h2>Still writing<br />the <em>good part.</em></h2>
                <p>I’m Rohan, a Computer Science student specialising in AI & ML. I enjoy connecting technology, thoughtful design and problem-solving to create useful digital experiences. Still learning, always building.</p>
                <button className="btn glass" onClick={() => go('Contact', 'contact')}>Let's connect <span aria-hidden="true">↗</span></button>
              </div>
              <div className="timeline">
                {chapters.map((chapter) => (
                  <motion.article className="timeline-entry" key={chapter.index} variants={riseIn}>
                    <span className="timeline-marker">{chapter.index}</span>
                    <div className="timeline-copy"><small>{chapter.date}</small><h3>{chapter.title}</h3><p>{chapter.detail}</p></div>
                  </motion.article>
                ))}
              </div>
            </motion.section>

            <motion.section className="contact section" id="contact" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={riseIn}>
              <span className="contact-watermark" aria-hidden="true">RF</span>
              <p className="eyebrow"><span className="red-dot" /> THE NEXT EPISODE STARTS HERE</p>
              <h2>HAVE A STORY<br />TO <em>BUILD?</em></h2>
              <p className="contact-copy">Open to ideas, collaborations, internships and interesting conversations.</p>
              <a className="btn primary contact-button" href="mailto:hello@ronnie-flex.dev"><span aria-hidden="true">✉</span> Get in touch <span aria-hidden="true">↗</span></a>
              <div className="socials"><a href="https://github.com/Rohan-09-hacker" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="mailto:hello@ronnie-flex.dev">EMAIL ↗</a></div>
            </motion.section>
          </main>
          <footer><span className="brand"><i>R</i> RONNIE-FLEX</span><span>MADE WITH CURIOSITY BY ROHAN</span><span>© 2026 · ALL STORIES RESERVED</span></footer>
          <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
