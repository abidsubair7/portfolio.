import { HELLO_GREETINGS } from '../data/helloGreetings';
import { portfolioData } from '../data/portfolioData';

export type ChatActionKind =
  | 'resume'
  | 'contact'
  | 'about'
  | 'works'
  | 'skills'
  | 'education';

export interface ChatAction {
  kind: ChatActionKind;
  label: string;
}

export interface AssistantReply {
  text: string;
  bullets?: string[];
  actions?: ChatAction[];
  suggestions?: string[];
}

interface KnowledgeChunk {
  id: string;
  source: 'resume' | 'portfolio';
  title: string;
  keywords: string[];
  text: string;
  bullets?: string[];
  actions?: ChatAction[];
  suggestions?: string[];
}

const VERIFIED_SKILLS = [
  { name: 'Python', aliases: ['python', 'py'] },
  { name: 'Django', aliases: ['django'] },
  { name: 'Django REST Framework', aliases: ['drf', 'django rest', 'rest framework'] },
  { name: 'FastAPI', aliases: ['fastapi', 'fast api'] },
  { name: 'React', aliases: ['react', 'reactjs', 'react.js'] },
  { name: 'TypeScript', aliases: ['typescript', 'ts'] },
  { name: 'SQLAlchemy', aliases: ['sqlalchemy'] },
  { name: 'MySQL', aliases: ['mysql', 'sql', 'database', 'databases', 'db'] },
  { name: 'REST APIs', aliases: ['rest api', 'rest apis', 'api', 'apis', 'backend'] },
  { name: 'JWT', aliases: ['jwt', 'json web token'] },
  { name: 'OAuth 2.0 / Google OAuth', aliases: ['oauth', 'oauth2', 'oauth 2.0', 'google oauth', 'auth', 'authentication'] },
  { name: 'Jinja2', aliases: ['jinja', 'jinja2'] },
  { name: 'HTML5', aliases: ['html', 'html5'] },
  { name: 'CSS3', aliases: ['css', 'css3', 'flexbox', 'grid'] },
  { name: 'JavaScript', aliases: ['javascript', 'js'] },
  { name: 'Bootstrap', aliases: ['bootstrap'] },
  { name: 'Three.js / WebGL', aliases: ['three', 'threejs', 'three.js', 'webgl'] },
  { name: 'RailRadar API', aliases: ['railradar', 'train api'] },
  { name: 'Nominatim Geocoding', aliases: ['nominatim', 'geocoding'] },
  { name: 'OSRM Routing API', aliases: ['osrm', 'routing'] },
  { name: 'OpenStreetMap', aliases: ['openstreetmap', 'osm', 'maps'] },
  { name: 'Git & GitHub', aliases: ['git', 'github'] },
  { name: 'Requests & Pillow', aliases: ['requests', 'pillow'] },
  { name: 'Generative AI', aliases: ['generative ai', 'gen ai', 'genai', 'ai', 'data science'] },
] as const;

const EXTERNAL_TECH_PROBES = [
  'docker',
  'kubernetes',
  'aws',
  'azure',
  'gcp',
  'mongodb',
  'postgres',
  'postgresql',
  'redis',
  'celery',
  'node',
  'nodejs',
  'express',
  'next.js',
  'nextjs',
  'angular',
  'vue',
  'graphql',
  'rust',
  'golang',
  'java',
  'spring',
  'php',
  'laravel',
  'flutter',
  'react native',
  'tailwind',
] as const;

function buildKnowledgeChunks(): KnowledgeChunk[] {
  const { curatedWorks, educationCredentials, about } = portfolioData;

  const caseStudyChunks: KnowledgeChunk[] = curatedWorks.map((work) => ({
    id: `work-${work.id}`,
    source: 'portfolio',
    title: `Portfolio Showcase — ${work.title} (${work.year})`,
    keywords: [
      work.title.toLowerCase(),
      work.id.toLowerCase(),
      work.client.toLowerCase(),
      ...work.deliverables.map((d) => d.toLowerCase()),
      ...work.category.toLowerCase().split(/[\s+]+/),
    ],
    text: `${work.title} (${work.category}) is featured in the interactive 3D Selected Work carousel on this portfolio:`,
    bullets: [
      work.summary,
      `Deliverables: ${work.deliverables.join(' · ')}.`,
      `Reported Outcome: ${work.metrics}.`,
    ],
    actions: [
      { kind: 'works', label: 'View Selected Work' },
      { kind: 'contact', label: 'Discuss Similar Build' },
    ],
  }));

  const staticChunks: KnowledgeChunk[] = [
    // Resume Projects
    {
      id: 'wherenext',
      source: 'resume',
      title: 'WhereNext – Smart Travel & Train Tracking Platform (2026)',
      keywords: ['wherenext', 'where next', 'train', 'rail', 'railradar', 'osrm', 'nominatim', 'openstreetmap', 'route', 'travel'],
      text: 'WhereNext is a Django & MySQL smart travel and live train tracking platform built in 2026.',
      bullets: [
        'Stack: Python, Django, MySQL, REST API, OpenStreetMap, OSRM.',
        'Integrated RailRadar API for live train running information and tracking via train numbers.',
        'Implemented route planning using Nominatim Geocoding + OSRM Routing API for distance & estimated duration.',
        'Includes Django authentication, profile management, password reset, and saved travel history.',
      ],
      actions: [
        { kind: 'resume', label: 'View Resume PDF' },
        { kind: 'contact', label: 'Discuss Project' },
      ],
    },
    {
      id: 'busgo',
      source: 'resume',
      title: 'BusGo – Online Bus Ticket Booking Platform (2026)',
      keywords: ['busgo', 'bus', 'ticket', 'booking', 'seat', 'qr', 'pdf ticket', 'fastapi', 'jinja2', 'jinja'],
      text: 'BusGo is a full-stack online bus ticket booking platform built with FastAPI, MySQL, JavaScript, and Jinja2 in 2026.',
      bullets: [
        'Enables users to search buses, view schedules, select seats, enter passenger details, and manage booking history.',
        'Includes simulated payment options, QR code ticket generation, downloadable PDF tickets, and passenger ratings/reviews.',
        'Uses seat availability validation, database constraints, and transaction locking to prevent duplicate seat bookings, plus an admin dashboard.',
      ],
      actions: [{ kind: 'resume', label: 'View Resume PDF' }],
    },
    {
      id: 'spotly',
      source: 'resume',
      title: 'Spotly – Travel & Place Discovery Platform (2026)',
      keywords: ['spotly', 'place', 'discovery', 'tourist', 'google oauth', 'pillow', 'review', 'rating', 'collection'],
      text: 'Spotly is a responsive Django travel and destination discovery platform (2026).',
      bullets: [
        'Stack: Python, Django, MySQL, HTML5, CSS3, Pillow.',
        'Features Google OAuth login, standard authentication, category filtering, search, and profile management.',
        'Includes user reviews, star ratings, saved places, and personalized travel collections.',
      ],
      actions: [{ kind: 'resume', label: 'View Resume PDF' }],
    },
    {
      id: 'starbucks',
      source: 'resume',
      title: 'Starbucks – Responsive Coffee Website UI Clone (2026)',
      keywords: ['starbucks', 'coffee', 'clone', 'ui clone', 'font awesome', 'svg', 'responsive ui'],
      text: 'Responsive Starbucks UI clone built in 2026 focusing on frontend craft and layout responsiveness.',
      bullets: [
        'Stack: HTML5, CSS3, Font Awesome, Custom SVG.',
        'Built with CSS Grid, Flexbox, media queries, promotional banners, showcase sections, and custom SVG assets.',
      ],
    },
    // Portfolio Architecture & Interactive Features
    {
      id: 'portfolio-architecture',
      source: 'portfolio',
      title: 'Portfolio Architecture & Tech Stack',
      keywords: ['portfolio', 'website', 'site', 'built with', 'made with', 'how was this', 'vite', 'design', 'ui', 'ux', 'theme', 'sections', 'pages', 'features'],
      text: 'This portfolio is a custom dark-first interactive web app built with React 19, TypeScript, and Vite on a pure #000000 black + #1436ff cobalt palette:',
      bullets: [
        'Hero & Opening: Preloader with odometer counter, ABID SUBAIR SVG wordmark, animated 16-language "Hello" script calligraphy, and 7×7 LED dot-matrix Contact button.',
        'Interactive Systems: Dynamic Island arcade capsule (Runner, Snake, Pong + high scores), curved S-wave SVG tech marquee, 3D coverflow Selected Work carousel, and this Resume & Portfolio AI.',
        'Dedicated Views & Tools: Standalone About page (#/about), categorized Tech Stack with custom SVG icons, Education ledger, and dual-mode PDF/Summary Resume viewer.',
      ],
      actions: [
        { kind: 'about', label: 'Open About Page' },
        { kind: 'works', label: 'Browse Selected Work' },
      ],
    },
    {
      id: 'dynamic-island',
      source: 'portfolio',
      title: 'Dynamic Island, Games & Navigation',
      keywords: ['dynamic island', 'island', 'game', 'games', 'snake', 'pong', 'runner', 'arcade', 'notch', 'top bar', 'menu', 'preloader', 'loader'],
      text: 'The top centered Dynamic Island dock combines quick portfolio navigation with interactive mini-apps:',
      bullets: [
        'Left Sunrise Circle Button: Opens the full navigation drawer with page jumps, Resume viewer, Contact modal, and Replay Loader.',
        'Dot-Matrix Capsule: Expands into playable Runner, Snake, and Pong arcade games (persisting best scores in localStorage) plus an INFO quick-links tab.',
      ],
    },
    {
      id: 'hero-hello',
      source: 'portfolio',
      title: 'Multilingual Animated Hello & Matrix CTA',
      keywords: ['hello', 'languages', 'calligraphy', 'animation', 'matrix', 'led', 'button', 'marquee', 'ribbon', 'wave', 'signature'],
      text: 'The Hero section pairs Apple-inspired multi-script calligraphy with interactive micro-craft:',
      bullets: [
        `Animated Hello: Cycles stroke-by-stroke across ${HELLO_GREETINGS.length} languages (${HELLO_GREETINGS.slice(0, 6).map((g) => g.label).join(', ')}, and more) once the preloader exits, and advances on click.`,
        '7×7 LED Button: "Let’s contact" button features a live pulsing 7×7 amber pixel constellation that forms a diagonal arrow on hover.',
        'Curved Marquee: Continuous SVG S-wave ribbon highlighting Python, Django, REST API, FastAPI, MySQL, OAuth2/JWT, and Generative AI.',
      ],
    },
    {
      id: 'about-page',
      source: 'portfolio',
      title: `About Page — ${about.pageTitle}`,
      keywords: ['about page', 'about me', 'separate page', 'philosophy', 'idukki', 'approach', 'pillars'],
      text: 'The portfolio includes a dedicated separate About page (#/about) accessible from the Hero bar, top menu drawer, Dynamic Island, and Footer:',
      bullets: [
        about.lead,
        `Philosophy: "${about.philosophy}"`,
        `Three Engineering Pillars: ${about.pillars.map((p) => p.title).join(' · ')}.`,
      ],
      actions: [{ kind: 'about', label: 'Open About Page' }],
    },
    {
      id: 'freelance',
      source: 'portfolio',
      title: 'Freelance Web & Full-Stack Services',
      keywords: [
        'freelance',
        'freelancer',
        'freelancing',
        'client',
        'clients',
        'custom website',
        'build website',
        'services',
        'service',
        'contract',
        'work together',
      ],
      text: 'Abid Subair takes on freelance projects alongside Python Full-Stack engineering, building custom websites, backend systems, and end-to-end web apps for clients:',
      bullets: [
        'Freelance Builds: Responsive React / HTML5 / CSS3 portfolios, business websites, custom dashboards, booking platforms, and REST API backends.',
        'Backend & Integrations: Python, Django, DRF, FastAPI, MySQL schemas, JWT / Google OAuth 2.0 login, map/routing APIs, and QR/PDF workflows.',
        'Location & Reach: Based in Idukki, Kerala (working remotely worldwide & on local freelance collaborations).',
      ],
      actions: [
        { kind: 'contact', label: 'Start Freelance Inquiry' },
        { kind: 'works', label: 'View Selected Work' },
      ],
      suggestions: ['Analyze Portfolio & Resume', 'Show all projects', 'Backend & API skills'],
    },
    // Resume Experience, Education, Certifications
    {
      id: 'experience',
      source: 'resume',
      title: 'Relevant Experience — HACA Kozhikode',
      keywords: ['experience', 'haca', 'haris', 'trainee', 'internship', 'intern', 'work history', 'training', 'kozhikode'],
      text: 'Abid Subair is currently a Python Full Stack Developer Trainee at HACA — Haris Academy Kozhikode (Jun 2026 – Present).',
      bullets: [
        educationCredentials[1]?.description ??
          'Undertaking practical training in Python full-stack development, Django, REST APIs, and Generative AI.',
        'Applies MySQL database modeling, OAuth2/JWT authentication, and third-party APIs across production-style apps.',
      ],
      actions: [
        { kind: 'about', label: 'Open About Page' },
        { kind: 'education', label: 'View Education Section' },
      ],
    },
    {
      id: 'education',
      source: 'resume',
      title: 'Education — B.Com in Computer Applications',
      keywords: [
        'education',
        'degree',
        'college',
        'university',
        'bcom',
        'b.com',
        'computer applications',
        'mar baselios',
        'adimaly',
        'mahatma gandhi',
        'mg',
        'qualification',
        'study',
        'tally',
        'ms office',
        'excel',
        'dbms',
        'accounting',
      ],
      text: 'Abid holds a Bachelor of Commerce in Computer Applications (Accounting) (2023 – 2026) from Mar Baselios College, Adimaly, affiliated with Mahatma Gandhi University, Kerala.',
      bullets: [
        'Covers Computerised Accounting, Business Management, MS Office (Word, Excel, PowerPoint), Tally ERP 9, Database Management Systems (DBMS), and Programming Fundamentals.',
        'Paired with intensive full-stack engineering training at HACA Kozhikode.',
      ],
      actions: [{ kind: 'education', label: 'Jump to Education' }],
    },
    {
      id: 'certifications',
      source: 'resume',
      title: 'Certifications, Languages & Volunteering',
      keywords: ['certification', 'certifications', 'certificate', 'hp', 'hp life', 'entri', 'ai fundamentals', 'literacy', 'nss', 'volunteer', 'volunteering', 'languages', 'malayalam', 'english'],
      text: 'Verified 2026 certifications plus additional profile details from Abid’s resume and portfolio:',
      bullets: [
        'Data Science & Analytics — HP LIFE (HP Foundation), Jul 2026.',
        'AI Fundamentals (AI Literacy) — Entri Software Pvt. Ltd., Jul 2026.',
        'Languages: English, Malayalam | Volunteering: National Service Scheme (NSS).',
      ],
      actions: [{ kind: 'education', label: 'View Credentials' }],
    },
  ];

  return [...staticChunks, ...caseStudyChunks];
}

const KNOWLEDGE_CHUNKS = buildKnowledgeChunks();

function buildFullOverview(): AssistantReply {
  const workTitles = portfolioData.curatedWorks.map((w) => w.title).join(', ');
  const resumeTitles = portfolioData.resumeProjects.map((p) => p.name.split('–')[0].trim()).join(', ');

  return {
    text: `Complete Portfolio & Resume Analysis for ${portfolioData.identity.name} (${portfolioData.identity.roleTitle}):`,
    bullets: [
      'Core Engineering & Freelance Profile: Python, Django, Django REST Framework, FastAPI, React, JavaScript, Jinja2, MySQL, SQLAlchemy, JWT & Google OAuth 2.0, plus Generative AI and client freelance web projects.',
      `Resume Builds (2026): ${resumeTitles} (featuring seat-locked QR/PDF bus ticketing, RailRadar live trains, OSRM routing, and Google OAuth).`,
      `Portfolio 3D Showcase: ${workTitles}, plus an interactive 3D coverflow carousel, standalone About page (#/about), Dynamic Island arcade (Runner/Snake/Pong), 16-language "Hello" animation, and 7×7 LED CTA.`,
      'Credentials: Freelance Web Developer, HACA Kozhikode Full-Stack Trainee (Jun 2026–Present), B.Com Computer Applications (MG University, 2023–2026), HP LIFE Data Science & Entri AI certs.',
    ],
    actions: [
      { kind: 'about', label: 'Open About Page' },
      { kind: 'works', label: 'Browse Selected Work' },
      { kind: 'resume', label: 'View Resume PDF' },
      { kind: 'contact', label: 'Contact Abid' },
    ],
    suggestions: [
      'Explain this portfolio UI',
      'Compare resume & showcase projects',
      'Backend & API skills',
    ],
  };
}

function buildSkillsBreakdown(categoryHint?: 'backend' | 'frontend'): AssistantReply {
  if (categoryHint === 'backend') {
    return {
      text: 'Backend, Database & API stack verified across Abid’s resume and portfolio:',
      bullets: [
        'Frameworks & ORMs: Python, Django, Django REST Framework (DRF), FastAPI, SQLAlchemy, Jinja2.',
        'Databases & Auth: MySQL, SQL relational modeling, JWT, OAuth2, Google OAuth 2.0.',
        'Third-Party APIs: RailRadar API, Nominatim Geocoding, OSRM Routing API, OpenStreetMap.',
      ],
      actions: [
        { kind: 'skills', label: 'Open Tech Stack' },
        { kind: 'resume', label: 'View Resume PDF' },
      ],
      suggestions: ['Frontend & UI stack', 'Explain BusGo', 'Explain WhereNext'],
    };
  }

  if (categoryHint === 'frontend') {
    return {
      text: 'Frontend & Interactive UI capabilities shown in Abid’s resume and this portfolio:',
      bullets: [
        'Core Stack: React, TypeScript (powering this portfolio), JavaScript, HTML5, CSS3, Bootstrap.',
        'Motion & Custom UI: SVG stroke calligraphy (16 languages), CSS 3D coverflow carousel, S-wave SVG marquee, Canvas arcade games (Runner/Snake/Pong), and 7×7 LED matrix button.',
      ],
      actions: [
        { kind: 'skills', label: 'Open Tech Stack' },
        { kind: 'works', label: 'Browse Selected Work' },
      ],
      suggestions: ['Explain this portfolio UI', 'Backend & API skills'],
    };
  }

  return {
    text: `Technical Stack across all ${portfolioData.techStack.length} categories in this portfolio & resume:`,
    bullets: portfolioData.techStack.map(
      (group) => `${group.category}: ${group.items.map((item) => item.name).join(' · ')}.`,
    ),
    actions: [
      { kind: 'skills', label: 'View Tech Stack Section' },
      { kind: 'resume', label: 'View Resume PDF' },
    ],
    suggestions: ['Backend & API skills', 'Frontend & UI stack', 'Show all projects'],
  };
}

function buildAllProjectsOverview(): AssistantReply {
  const resumeList = portfolioData.resumeProjects.map(
    (p) => `${p.name} — ${p.stack}`,
  );
  const portfolioList = portfolioData.curatedWorks.map(
    (w) => `${w.title} (${w.category}) — ${w.metrics}`,
  );

  return {
    text: 'This site highlights both Abid’s 4 core Resume projects and 4 Selected Work interactive case studies:',
    bullets: [
      `Resume Projects: ${resumeList.join(' | ')}`,
      `Portfolio 3D Showcase Case Studies: ${portfolioList.join(' | ')}`,
    ],
    actions: [
      { kind: 'works', label: 'Open Selected Work' },
      { kind: 'resume', label: 'View Resume PDF' },
    ],
    suggestions: ['BusGo details', 'WhereNext details', 'Spotly details'],
  };
}

export function analyzeResumeQuestion(rawQuery: string): AssistantReply {
  const q = rawQuery.trim().toLowerCase();

  if (!q) {
    return buildFullOverview();
  }

  // Greetings
  if (
    /^(hi|hello|hey|hai|halo|namaste|good morning|good evening)\b/.test(q) &&
    q.split(/\s+/).length <= 4
  ) {
    return {
      text: "Hi! I'm Abid Subair's Portfolio & Resume AI. Ask me anything about this portfolio's interactive features & projects, or Abid's freelance services, resume skills, HACA training, and availability.",
      suggestions: [
        'Analyze Portfolio & Resume',
        'Freelance & Hire',
        'Explain this portfolio UI',
        'Show all projects',
      ],
    };
  }

  // Contact, hiring, availability, or resume PDF queries
  if (
    /(contact|email|phone|call|number|hire|available|availability|reach|location|where.*based|idukki|kozhikode|kerala|resume|cv|pdf|download)/.test(
      q,
    )
  ) {
    const wantsResume =
      /(resume|cv|pdf|download)/.test(q) &&
      !/(email|phone|call|number|contact|hire)/.test(q);
    if (wantsResume) {
      return {
        text: 'Abid’s one-page resume (both interactive Summary view and downloadable PDF) is integrated directly in the Resume section and top menu:',
        bullets: [
          `File: ${portfolioData.identity.resumeFileName} (2026 edition).`,
          'Covers Python Full-Stack summary, 4 resume projects, HACA training, B.Com Computer Applications (MG University), and HP LIFE + Entri AI certs.',
        ],
        actions: [
          { kind: 'resume', label: 'Open Resume Viewer' },
          { kind: 'contact', label: 'Contact Abid' },
        ],
        suggestions: ['Analyze Portfolio & Resume', 'Show all projects'],
      };
    }

    return {
      text: 'Abid Subair is based in Idukki, Kerala and is available for freelance projects as well as Python Full-Stack / Backend roles:',
      bullets: [
        'Services: Custom freelance web development, Django / FastAPI REST APIs, responsive React UIs & MySQL platforms.',
        `Email: ${portfolioData.contact.email.toLowerCase()}`,
        `Phone: ${portfolioData.contact.phone}`,
        `Location: ${portfolioData.contact.address}`,
      ],
      actions: [
        { kind: 'contact', label: 'Send Inquiry Now' },
        { kind: 'resume', label: 'View Resume PDF' },
      ],
      suggestions: ['Analyze Portfolio & Resume', 'Show all projects'],
    };
  }

  // Combined Portfolio + Resume overview / strengths / who is Abid
  if (
    /(analy[sz]e|summar|overview|strength|profile|who is abid|tell me about abid|arannu|enth|why hire|bio|everything|both)/.test(
      q,
    )
  ) {
    return buildFullOverview();
  }

  // Tech-stack compatibility / "Does he know X / Y / Z?"
  const matchedVerified = VERIFIED_SKILLS.filter((skill) =>
    skill.aliases.some((alias) =>
      new RegExp(`\\b${alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(q),
    ),
  );
  const matchedExternal = EXTERNAL_TECH_PROBES.filter((tech) =>
    new RegExp(`\\b${tech.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(q),
  );

  if (
    (matchedVerified.length >= 2 || matchedExternal.length >= 1) &&
    /(know|suit|fit|role|match|check|has|does|experience with|worked|framework|stack)/.test(
      q,
    )
  ) {
    const bullets: string[] = [];
    if (matchedVerified.length > 0) {
      bullets.push(
        `Verified across Portfolio & Resume: ${matchedVerified.map((s) => s.name).join(', ')}.`,
      );
    }
    if (matchedExternal.length > 0) {
      bullets.push(
        `Note on ${matchedExternal.map((t) => t.toUpperCase()).join(', ')}: some concepts appear in the portfolio showcase case studies, while Abid’s core verified resume PDF stack centers on Python, Django, DRF, FastAPI, MySQL, React, JWT & OAuth 2.0.`,
      );
    }
    bullets.push(
      'Proof Implementations: BusGo, WhereNext, Spotly, Starbucks UI, plus this React + TypeScript portfolio.',
    );
    return {
      text: 'Combined Portfolio & Resume Compatibility Analysis:',
      bullets,
      actions: [
        { kind: 'resume', label: 'Inspect Resume PDF' },
        { kind: 'skills', label: 'Open Tech Stack' },
      ],
      suggestions: ['Show all projects', 'Explain this portfolio UI'],
    };
  }

  // Score across ALL Resume + Portfolio chunks
  let bestChunk: KnowledgeChunk | null = null;
  let bestScore = 0;

  for (const chunk of KNOWLEDGE_CHUNKS) {
    let score = 0;
    for (const kw of chunk.keywords) {
      if (q.includes(kw)) {
        score += kw.includes(' ') ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestChunk = chunk;
    }
  }

  if (bestChunk && bestScore >= 2) {
    return {
      text: `${bestChunk.title} — ${bestChunk.text}`,
      bullets: bestChunk.bullets,
      actions: bestChunk.actions,
      suggestions: bestChunk.suggestions ?? [
        'Analyze Portfolio & Resume',
        'Show all projects',
        'Tech Stack',
      ],
    };
  }

  // Portfolio projects & Selected Work carousel overview
  if (/(project|projects|built|build|works|showcase|carousel|case stud|compar)/.test(q)) {
    return buildAllProjectsOverview();
  }

  // Skills & Stack queries
  if (/(backend|api|apis|server|database|mysql|auth|oauth|jwt|fastapi|django)/.test(q)) {
    return buildSkillsBreakdown('backend');
  }
  if (/(frontend|ui|css|html|bootstrap|react|design|responsive|motion|svg|three)/.test(q)) {
    return buildSkillsBreakdown('frontend');
  }
  if (/(skill|skills|tech|stack|tools|languages|programming|know)/.test(q)) {
    return buildSkillsBreakdown();
  }

  // Single skill check fallback
  if (matchedVerified.length === 1) {
    const skillName = matchedVerified[0].name;
    return {
      text: `Yes — ${skillName} is part of Abid’s portfolio and/or resume.`,
      bullets: [
        'Used across his full-stack FastAPI/Django platforms (BusGo, WhereNext, Spotly), portfolio showcase projects, and interactive site architecture.',
      ],
      actions: [
        { kind: 'skills', label: 'View Tech Stack' },
        { kind: 'resume', label: 'View Resume PDF' },
      ],
      suggestions: ['Show all projects', 'Analyze Portfolio & Resume'],
    };
  }

  // Keyword overlap search across EVERY portfolio + resume knowledge chunk
  const words = q
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3);

  if (words.length > 0) {
    let fallbackChunk: KnowledgeChunk | null = null;
    let maxHits = 0;
    for (const chunk of KNOWLEDGE_CHUNKS) {
      const haystack = `${chunk.title} ${chunk.text} ${(chunk.bullets ?? []).join(' ')}`.toLowerCase();
      const hits = words.reduce((acc, w) => (haystack.includes(w) ? acc + 1 : acc), 0);
      if (hits > maxHits) {
        maxHits = hits;
        fallbackChunk = chunk;
      }
    }
    if (fallbackChunk && maxHits >= 1) {
      return {
        text: `Matched from Abid’s ${fallbackChunk.source === 'portfolio' ? 'Portfolio' : 'Resume'} (${fallbackChunk.title}):`,
        bullets: fallbackChunk.bullets,
        actions: fallbackChunk.actions,
        suggestions: ['Analyze Portfolio & Resume', 'Show all projects', 'Contact Abid'],
      };
    }
  }

  return {
    text: 'I analyze both this portfolio website and Abid Subair’s resume — ask about the portfolio UI (Dynamic Island games, 16-language Hello, 3D Selected Work, About page), freelance services, his projects, tech stack, HACA training, or hiring details.',
    suggestions: [
      'Analyze Portfolio & Resume',
      'Freelance & Hire',
      'Explain this portfolio UI',
      'Show all projects',
      'Backend & API skills',
    ],
  };
}
