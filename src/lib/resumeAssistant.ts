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

export interface BlueprintProofItem {
  skill: string;
  proof: string;
  status: 'verified' | 'gap';
}

export interface BlueprintPhase {
  step: string;
  title: string;
  detail: string;
}

export interface AIBlueprintAnalysis {
  kind: 'role-fit' | 'project-scope';
  title: string;
  matchPercent: number;
  matchSummary: string;
  matchedCount: number;
  totalChecks: number;
  proofItems: BlueprintProofItem[];
  phases: BlueprintPhase[];
  inquiryDraft: string;
}

export interface DossierQAItem {
  question: string;
  project: string;
  answer: string;
}

export interface AIDossierBrief {
  title: string;
  pitchPoints: string[];
  malayalamIntro: string;
  malayalamHighlights: string[];
  qaItems: DossierQAItem[];
  downloadText: string;
  inquiryTopic: string;
}

export interface AssistantReply {
  text: string;
  bullets?: string[];
  actions?: ChatAction[];
  suggestions?: string[];
  blueprint?: AIBlueprintAnalysis;
  dossier?: AIDossierBrief;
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
  { name: 'Python', proof: 'BusGo · WhereNext · Spotly', aliases: ['python', 'py'] },
  { name: 'Django', proof: 'WhereNext · Spotly', aliases: ['django'] },
  { name: 'Django REST Framework', proof: 'REST APIs · HACA', aliases: ['drf', 'django rest', 'rest framework'] },
  { name: 'FastAPI', proof: 'BusGo Booking Engine', aliases: ['fastapi', 'fast api'] },
  { name: 'React', proof: 'Full-Stack UI', aliases: ['react', 'reactjs', 'react.js'] },
  { name: 'TypeScript', proof: 'Strict UI Architecture', aliases: ['typescript', 'ts'] },
  { name: 'SQLAlchemy', proof: 'ORM & DB Modeling', aliases: ['sqlalchemy'] },
  { name: 'MySQL', proof: 'BusGo · WhereNext · Spotly', aliases: ['mysql', 'sql', 'database', 'databases', 'db'] },
  { name: 'REST APIs', proof: 'WhereNext · BusGo', aliases: ['rest api', 'rest apis', 'api', 'apis', 'backend'] },
  { name: 'JWT', proof: 'Auth Workflows', aliases: ['jwt', 'json web token'] },
  { name: 'OAuth 2.0 / Google OAuth', proof: 'Spotly OAuth2 Login', aliases: ['oauth', 'oauth2', 'oauth 2.0', 'google oauth', 'auth', 'authentication', 'login'] },
  { name: 'Jinja2', proof: 'BusGo Templates', aliases: ['jinja', 'jinja2'] },
  { name: 'HTML5', proof: 'Starbucks UI · BusGo · Spotly', aliases: ['html', 'html5'] },
  { name: 'CSS3', proof: 'Starbucks Responsive Grid', aliases: ['css', 'css3', 'flexbox', 'grid'] },
  { name: 'JavaScript', proof: 'BusGo · Interactive Frontends', aliases: ['javascript', 'js'] },
  { name: 'Bootstrap', proof: 'Responsive UI Layouts', aliases: ['bootstrap'] },
  { name: 'RailRadar API', proof: 'WhereNext Live Tracking', aliases: ['railradar', 'train api'] },
  { name: 'Nominatim Geocoding', proof: 'WhereNext Geocoding', aliases: ['nominatim', 'geocoding'] },
  { name: 'OSRM Routing API', proof: 'WhereNext ETA & Routes', aliases: ['osrm', 'routing'] },
  { name: 'OpenStreetMap', proof: 'WhereNext Map Layer', aliases: ['openstreetmap', 'osm', 'maps'] },
  { name: 'Git & GitHub', proof: '4 Public Repositories', aliases: ['git', 'github'] },
  { name: 'Requests & Pillow', proof: 'Spotly Media & HTTP', aliases: ['requests', 'pillow'] },
  { name: 'Generative AI', proof: 'HACA · Entri AI Cert', aliases: ['generative ai', 'gen ai', 'genai', 'ai', 'data science'] },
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
    title: `Project — ${work.title} (${work.year})`,
    keywords: [
      work.title.toLowerCase(),
      work.id.toLowerCase(),
      work.client.toLowerCase(),
      ...(work.client.toLowerCase().includes('personal') ? ['personal project', 'personal'] : []),
      ...(work.liveUrl
        ? [
            work.liveUrl.toLowerCase(),
            work.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '').toLowerCase(),
          ]
        : []),
      ...work.deliverables.map((d) => d.toLowerCase()),
      ...work.category.toLowerCase().split(/[\s+]+/),
    ],
    text: `${work.title} (${work.category}) — ${work.client.toLowerCase().includes('personal') ? 'personal project' : 'project'} by Abid Subair:`,
    bullets: [
      work.summary,
      ...(work.liveUrl ? [`Live Site: ${work.liveUrl}`] : []),
      `Deliverables: ${work.deliverables.join(' · ')}.`,
      `Highlights: ${work.metrics}.`,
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
    {
      id: 'about-abid',
      source: 'portfolio',
      title: `About Abid Subair — ${about.pageTitle}`,
      keywords: ['about', 'about me', 'philosophy', 'idukki', 'approach', 'pillars', 'background', 'story'],
      text: 'Overview of Abid Subair from his portfolio profile:',
      bullets: [
        about.lead,
        `Philosophy: "${about.philosophy}"`,
        `Focus Pillars: ${about.pillars.map((p) => p.title).join(' · ')}.`,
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
  const resumeTitles = portfolioData.resumeProjects.map((p) => p.name.split('–')[0].trim()).join(', ');

  return {
    text: `Profile & Resume Summary for ${portfolioData.identity.name} (${portfolioData.identity.roleTitle}):`,
    bullets: [
      'Technical Stack: Python, Django, Django REST Framework, FastAPI, React, JavaScript, Jinja2, HTML5, CSS3, Bootstrap, MySQL, SQLAlchemy, JWT & Google OAuth 2.0, plus Generative AI.',
      `Key Projects (2026): Naatilevide (https://www.naatilevide.in/, personal project), ${resumeTitles} (featuring live Kerala place discovery, transaction-locked booking, QR/PDF tickets, RailRadar live tracking, OSRM routing, Google OAuth, and responsive layouts).`,
      'Experience & Education: Freelance Web Developer based in Idukki, Kerala; Python Full-Stack Developer Trainee at HACA Kozhikode (Jun 2026–Present); B.Com in Computer Applications (MG University, 2023–2026).',
      'Certifications: Data Science & Analytics (HP LIFE) and AI Fundamentals (Entri Software), plus NSS volunteering and fluent English & Malayalam.',
    ],
    blueprint: {
      kind: 'role-fit',
      title: 'Full-Stack Core Capability Matrix',
      matchPercent: 100,
      matchSummary: 'All 6 core Python full-stack domains verified across portfolio & resume',
      matchedCount: 6,
      totalChecks: 6,
      proofItems: [
        { skill: 'Python & FastAPI', proof: 'BusGo Ticketing Platform', status: 'verified' },
        { skill: 'Django & DRF', proof: 'WhereNext & Spotly', status: 'verified' },
        { skill: 'MySQL & SQLAlchemy', proof: 'Transaction-Locked Schemas', status: 'verified' },
        { skill: 'JWT & Google OAuth 2.0', proof: 'Spotly Auth Workflows', status: 'verified' },
        { skill: 'React & Responsive UI', proof: 'Starbucks UI & Frontends', status: 'verified' },
        { skill: 'Gen AI & External APIs', proof: 'RailRadar · OSRM · HACA', status: 'verified' },
      ],
      phases: [
        {
          step: '01',
          title: 'Schema & Architecture',
          detail: 'Normalize MySQL models, user auth (JWT / Google OAuth 2.0), and secure API contracts.',
        },
        {
          step: '02',
          title: 'Backend & Integrations',
          detail: 'Build Django / FastAPI services with third-party REST APIs, payments, QR/PDF, or map routing.',
        },
        {
          step: '03',
          title: 'Responsive Launch',
          detail: 'Deliver mobile-responsive React / Jinja2 UIs cleanly ready for production deployment.',
        },
      ],
      inquiryDraft:
        'Hi Abid, I reviewed your Full-Stack Core Capability Matrix and would like to discuss a project / role with you.',
    },
    actions: [
      { kind: 'about', label: 'Open About Page' },
      { kind: 'works', label: 'Browse Selected Work' },
      { kind: 'resume', label: 'View Resume PDF' },
      { kind: 'contact', label: 'Contact Abid' },
    ],
    suggestions: [
      'Project Blueprint Simulator',
      'Show all projects',
      'Backend & API skills',
      'Freelance & Hire',
    ],
  };
}

function buildNeuralBlueprint(
  rawQuery: string,
  matchedVerified: ReadonlyArray<(typeof VERIFIED_SKILLS)[number]>,
  matchedExternal: readonly string[],
  isProjectIdea: boolean,
): AssistantReply {
  const q = rawQuery.toLowerCase();
  const proofItems: BlueprintProofItem[] = matchedVerified.map((skill) => ({
    skill: skill.name,
    proof: skill.proof,
    status: 'verified',
  }));

  for (const ext of matchedExternal) {
    proofItems.push({
      skill: ext.toUpperCase(),
      proof: 'Not listed in resume',
      status: 'gap',
    });
  }

  // Fallback capability synthesis for open-ended project ideas without named stack keywords
  if (proofItems.length === 0) {
    proofItems.push(
      { skill: 'Python / Django / FastAPI', proof: 'BusGo · WhereNext', status: 'verified' },
      { skill: 'MySQL Database Architecture', proof: 'Relational Constraints', status: 'verified' },
      { skill: 'User Auth (JWT / OAuth2)', proof: 'Spotly OAuth 2.0', status: 'verified' },
      { skill: 'Responsive React / CSS UI', proof: 'Cross-Device Layouts', status: 'verified' },
    );
  }

  const matchedCount = proofItems.filter((item) => item.status === 'verified').length;
  const totalChecks = proofItems.length;
  const matchPercent = Math.round((matchedCount / totalChecks) * 100);

  const hasBooking = /(book|ticket|seat|ecommerce|e-commerce|shop|store|order|payment|qr)/.test(q);
  const hasMaps = /(map|route|travel|track|delivery|location|geo)/.test(q);
  const hasAuth = /(auth|login|oauth|jwt|user|account|role|admin)/.test(q);
  const hasAI = /(ai|chat|bot|llm|ml|smart|recommend)/.test(q);

  const phase1Detail = hasBooking
    ? 'Design relational MySQL schema with transaction locking, user accounts, and validation rules.'
    : 'Set up MySQL relational schema, normalized tables, and Django / FastAPI project foundation.';
  const phase2Detail = hasMaps
    ? 'Integrate REST endpoints with OSRM / Nominatim geolocation and live tracking workflows.'
    : hasBooking
      ? 'Implement FastAPI / Django booking APIs, payment flows, and QR/PDF receipt generation.'
      : hasAuth
        ? 'Build JWT / Google OAuth 2.0 authentication, role permissions, and documented REST APIs.'
        : 'Develop modular REST API endpoints, validation, and third-party API integrations.';
  const phase3Detail = hasAI
    ? 'Connect responsive React UI with AI-assisted workflows and mobile-first responsive polish.'
    : 'Craft a mobile-responsive React / HTML5 frontend and verify end-to-end production readiness.';

  const modeKind: AIBlueprintAnalysis['kind'] = isProjectIdea ? 'project-scope' : 'role-fit';
  const cleanGoal = rawQuery.trim().slice(0, 120);

  return {
    text:
      modeKind === 'project-scope'
        ? `Synthesized Architecture Blueprint & Proof Matrix for: "${cleanGoal}"`
        : `Role-Fit Evaluation against Abid’s verified resume & project proofs:`,
    blueprint: {
      kind: modeKind,
      title:
        modeKind === 'project-scope'
          ? 'Custom Build Execution Blueprint'
          : 'Resume & Stack Compatibility Matrix',
      matchPercent,
      matchSummary:
        matchedExternal.length > 0
          ? `${matchedCount} of ${totalChecks} requested items verified directly (${matchedExternal.map((t) => t.toUpperCase()).join(', ')} unlisted)`
          : `${matchedCount} of ${totalChecks} capabilities verified across live portfolio projects`,
      matchedCount,
      totalChecks,
      proofItems: proofItems.slice(0, 6),
      phases: [
        { step: '01', title: 'Data & Core Schema', detail: phase1Detail },
        { step: '02', title: 'APIs, Auth & Logic', detail: phase2Detail },
        { step: '03', title: 'Frontend UI & Launch', detail: phase3Detail },
      ],
      inquiryDraft:
        modeKind === 'project-scope'
          ? `Project Idea: ${rawQuery.trim()}\nVerified Stack Match: ${matchPercent}% (${proofItems
              .filter((p) => p.status === 'verified')
              .map((p) => p.skill)
              .join(', ')})`
          : `Role / Requirement Check: ${rawQuery.trim()}\nVerified Match: ${matchPercent}% (${matchedCount}/${totalChecks} matched)`,
    },
    actions: [
      { kind: 'resume', label: 'Inspect Resume PDF' },
      { kind: 'skills', label: 'Open Tech Stack' },
    ],
    suggestions: ['Show all projects', 'Freelance & Hire', 'Analyze Profile & Resume'],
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
      text: 'Frontend & UI skills listed across Abid’s portfolio profile and resume:',
      bullets: [
        'Core Stack: React, JavaScript, HTML5, CSS3, Bootstrap, Jinja2, Font Awesome, and Custom SVG.',
        'Layout & Implementation: Responsive web interfaces built with CSS Grid, Flexbox, and cross-device media queries.',
      ],
      actions: [
        { kind: 'skills', label: 'Open Tech Stack' },
        { kind: 'works', label: 'Browse Selected Work' },
      ],
      suggestions: ['Backend & API skills', 'Show all projects', 'Freelance & Hire'],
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

function buildExecutiveDossier(): AssistantReply {
  const downloadText = [
    'ABID SUBAIR — CANDIDATE & FREELANCE DEVELOPER BRIEF',
    '====================================================',
    `Role: ${portfolioData.identity.roleTitle}`,
    `Location: ${portfolioData.footer.locationValue}`,
    `Email: ${portfolioData.contact.email.toLowerCase()}`,
    `Phone: ${portfolioData.contact.phone}`,
    'GitHub: https://github.com/abidsubair7',
    'LinkedIn: https://www.linkedin.com/in/abidsubair',
    '',
    'CORE TECHNICAL STACK',
    '- Backend & APIs: Python, Django, Django REST Framework, FastAPI, SQLAlchemy, Jinja2, REST APIs',
    '- Auth & Security: JWT, OAuth2, Google OAuth 2.0',
    '- Database: MySQL, Relational Modeling & Transaction Locking',
    '- Frontend: React, JavaScript, HTML5, CSS3, Bootstrap',
    '- Geo & AI: RailRadar API, Nominatim Geocoding, OSRM Routing, OpenStreetMap, Generative AI',
    '',
    'LIVE PERSONAL PROJECT & KEY PROJECTS (2026)',
    '- Naatilevide (https://www.naatilevide.in/): Personal project — live Kerala place-discovery platform with district exploration, geolocation Nearby Places, local browser favorites, and OpenStreetMap / Google Maps directions.',
    ...portfolioData.resumeProjects.map((p) => `- ${p.name} (${p.stack}): ${p.note}`),
    '',
    'EDUCATION & CERTIFICATIONS',
    '- B.Com in Computer Applications (2023 - 2026), Mar Baselios College Adimaly, MG University',
    '- Python Full-Stack Developer Trainee, HACA Kozhikode (Jun 2026 - Present)',
    '- Data Science & Analytics (HP LIFE) | AI Fundamentals (Entri Software)',
  ].join('\n');

  return {
    text: 'Generated an interactive 3-Lens Executive AI Dossier (30s Pitch · Technical Q&A · Malayalam Brief):',
    dossier: {
      title: 'Abid Subair — Executive AI Dossier',
      pitchPoints: [
        'Full-Stack & Freelance Ready: Builds end-to-end Python (Django, DRF, FastAPI), MySQL, and React web platforms tailored to real users.',
        'Production Thinking: Implements transaction seat-locking (BusGo), live rail/OSRM geo-routing (WhereNext), and Google OAuth 2.0 flows (Spotly).',
        'Location & Credentials: Based in Idukki, Kerala; B.Com in Computer Applications (MG University) + practical Full-Stack & Gen AI training at HACA Kozhikode.',
      ],
      qaItems: [
        {
          question: 'How does BusGo prevent duplicate seat bookings?',
          project: 'BusGo · FastAPI + MySQL',
          answer:
            'BusGo enforces relational MySQL database constraints paired with transaction locking during seat selection, preventing race conditions and double-booked seats before generating QR and downloadable PDF tickets.',
        },
        {
          question: 'How does WhereNext calculate routes and live train status?',
          project: 'WhereNext · Django + OSRM',
          answer:
            'It integrates the RailRadar API for live train running updates by train number, Nominatim for address/place geocoding, and the OSRM Routing API over OpenStreetMap to compute travel distance and estimated duration.',
        },
        {
          question: 'How is authentication secured across your web platforms?',
          project: 'Spotly & Django APIs',
          answer:
            'Applications implement password-reset and role workflows in Django/DRF alongside stateless JWT token authentication and Google OAuth 2.0 social login (featured in Spotly).',
        },
      ],
      malayalamIntro:
        'കേരളത്തിലെ ഇടുക്കി സ്വദേശിയായ അബിദ് സുബൈർ ഒരു Python Full-Stack & Freelance Developer ആണ്. Python, Django, Django REST Framework, FastAPI, React, MySQL എന്നിവ ഉപയോഗിച്ച് ക്ലയന്റുകൾക്കും കമ്പനികൾക്കും വേണ്ടി ആധുനിക വെബ് ആപ്ലിക്കേഷനുകളും REST API-കളും നിർമ്മിക്കുന്നു.',
      malayalamHighlights: [
        'Naatilevide (https://www.naatilevide.in/ - Personal Project · Kerala Place Discovery), BusGo (FastAPI + MySQL), WhereNext (Django + Live Train Tracking), Spotly (Google OAuth 2.0) എന്നിവ പ്രധാന പ്രോജക്റ്റുകൾ ആണ്.',
        'ഫ്രീലാൻസ് വെബ്സൈറ്റ് നിർമ്മാണവും Full-Stack / Backend ഡെവലപ്പർ റോളുകൾക്കും ലഭ്യമാണ് (Idukki, Kerala · Remote Worldwide).',
      ],
      downloadText,
      inquiryTopic:
        'Hi Abid, I reviewed your Executive AI Dossier and would like to connect regarding a role / freelance build.',
    },
    actions: [
      { kind: 'resume', label: 'View Resume PDF' },
      { kind: 'works', label: 'Browse Selected Work' },
    ],
    suggestions: ['Project Blueprint Simulator', 'Analyze Profile & Resume', 'Freelance & Hire'],
  };
}

function buildAllProjectsOverview(): AssistantReply {
  const resumeList = portfolioData.resumeProjects.map(
    (p) => `${p.name} — ${p.stack}`,
  );
  const portfolioList = portfolioData.curatedWorks.map(
    (w) => `${w.title} (${w.category})${w.liveUrl ? ` — ${w.liveUrl}` : ''} — ${w.metrics}`,
  );

  return {
    text: `Abid’s profile covers ${portfolioData.resumeProjects.length} core technical projects and ${portfolioData.curatedWorks.length} featured Selected Work builds (including live site naatilevide.in):`,
    bullets: [
      `Core Technical Projects: ${resumeList.join(' | ')}`,
      `Featured Builds & Case Studies: ${portfolioList.join(' | ')}`,
    ],
    actions: [
      { kind: 'works', label: 'Open Selected Work' },
      { kind: 'resume', label: 'View Resume PDF' },
    ],
    suggestions: ['Naatilevide details', 'BusGo details', 'WhereNext details', 'Spotly details'],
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
      text: "Hi! I'm Abid Subair's Portfolio & Resume AI. Ask me anything about Abid's skills, projects, freelance services, HACA training, education, or resume analysis.",
      suggestions: [
        'Analyze Profile & Resume',
        'Freelance & Hire',
        'Show all projects',
        'Backend & API skills',
      ],
    };
  }

  // Executive Dossier / Interview Q&A / Malayalam Summary
  if (
    /(dossier|pitch|interview|q&a|qa|deep dive|deep-dive|malayalam|export brief|executive|technical question|why hire)/.test(
      q,
    )
  ) {
    return buildExecutiveDossier();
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
        suggestions: ['Analyze Profile & Resume', 'Show all projects'],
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
      suggestions: ['Project Blueprint Simulator', 'Show all projects'],
    };
  }

  // Tech-stack compatibility / JD scan / Project Blueprint simulator
  const matchedVerified = VERIFIED_SKILLS.filter((skill) =>
    skill.aliases.some((alias) =>
      new RegExp(`\\b${alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(q),
    ),
  );
  const matchedExternal = EXTERNAL_TECH_PROBES.filter((tech) =>
    new RegExp(`\\b${tech.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(q),
  );

  const isExplicitSimulation =
    /(blueprint|simulator|architecture|roadmap|project idea|project scope|need a website|want to build|looking to build|build a |develop a |create an )/.test(
      q,
    );
  const isRoleFitScan =
    (matchedVerified.length >= 2 || matchedExternal.length >= 1) &&
    /(know|suit|fit|role|match|check|has|does|need|looking|hiring|developer|engineer|stack|idea|build)/.test(
      q,
    );

  if (isExplicitSimulation || isRoleFitScan) {
    const isProjectIdea =
      isExplicitSimulation || /(build|platform|website|app|booking|shop|portal|system|idea)/.test(q);
    return buildNeuralBlueprint(rawQuery, matchedVerified, matchedExternal, isProjectIdea);
  }

  // Combined Portfolio + Resume overview / strengths / who is Abid
  if (
    /(analy[sz]e|summar|overview|strength|profile|who is abid|tell me about abid|arannu|enth|why hire|bio|everything|both)/.test(
      q,
    )
  ) {
    return buildFullOverview();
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
        'Analyze Profile & Resume',
        'Project Blueprint Simulator',
        'Show all projects',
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
  if (/(frontend|css|html|bootstrap|react|responsive|ui)/.test(q)) {
    return buildSkillsBreakdown('frontend');
  }
  if (/(skill|skills|tech|stack|tools|languages|programming|know)/.test(q)) {
    return buildSkillsBreakdown();
  }

  // Single skill check fallback
  if (matchedVerified.length === 1) {
    const skillName = matchedVerified[0].name;
    return {
      text: `Yes — ${skillName} is part of Abid’s verified skillset.`,
      bullets: [
        'Applied across his Python, Django, and FastAPI web projects including BusGo, WhereNext, and Spotly.',
      ],
      actions: [
        { kind: 'skills', label: 'View Tech Stack' },
        { kind: 'resume', label: 'View Resume PDF' },
      ],
      suggestions: ['Show all projects', 'Analyze Profile & Resume'],
    };
  }

  // Keyword overlap search across portfolio + resume profile chunks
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
        text: `Matched from Abid’s ${fallbackChunk.source === 'portfolio' ? 'Profile' : 'Resume'} (${fallbackChunk.title}):`,
        bullets: fallbackChunk.bullets,
        actions: fallbackChunk.actions,
        suggestions: ['Analyze Profile & Resume', 'Show all projects', 'Freelance & Hire'],
      };
    }
  }

  return {
    text: 'I answer questions about Abid Subair based on his portfolio details and resume analysis — ask about his skills, projects (Naatilevide, BusGo, WhereNext, Spotly), freelance services, HACA training, B.Com degree, or contact details.',
    suggestions: [
      'Analyze Profile & Resume',
      'Freelance & Hire',
      'Show all projects',
      'Backend & API skills',
      'Education & Certs',
    ],
  };
}
