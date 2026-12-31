export interface StatItem {
  badge: string;
  value: string;
  description: string;
}

export interface AboutHighlightItem {
  label: string;
  value: string;
  accent?: boolean;
}

export interface AboutPillarItem {
  code: string;
  title: string;
  summary: string;
  tags: string;
}

export interface WorkItem {
  id: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  year: string;
  client: string;
  summary: string;
  deliverables: string[];
  metrics: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface TechChip {
  name: string;
}

export interface TechStackCategory {
  category: string;
  items: TechChip[];
}

export interface ResumeProjectHighlight {
  name: string;
  stack: string;
  year: string;
  note: string;
}

export interface EducationMetric {
  label: string;
  value: string;
  accent?: boolean;
}

export interface EducationCardItem {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  metrics?: EducationMetric[];
  focusNote?: string;
  locationTag?: string;
}

export const portfolioData = {
  identity: {
    name: 'ABID SUBAIR',
    roleTitle: 'Python Full-Stack Developer',
    bioParagraphs: [
      'PYTHON FULL STACK DEVELOPER FOCUSED ON BUILDING MODERN WEB APPLICATIONS, SCALABLE DIGITAL SOLUTIONS, AND REST APIs USING PYTHON, DJANGO, DJANGO REST FRAMEWORK, FASTAPI, AND REACT.',
      'WORKING WITH JAVASCRIPT, HTML, CSS, JINJA2, BOOTSTRAP, MYSQL, AND SQLALCHEMY TO DEVELOP RESPONSIVE INTERFACES, SECURE AUTHENTICATION (JWT & GOOGLE OAUTH 2.0), AND THIRD-PARTY API INTEGRATIONS.',
      'AVAILABLE FOR FREELANCE WEB DEVELOPMENT & CUSTOM CLIENT PLATFORMS ALONGSIDE B.COM IN COMPUTER APPLICATIONS (MG UNIVERSITY) AND GENERATIVE AI ENGINEERING.',
      'CURRENT FOCUS: FREELANCE PROJECTS, FULL-STACK DEVELOPMENT, BACKEND ENGINEERING, API DEVELOPMENT, AND GENERATIVE AI.',
      'MY PHILOSOPHY: THINK BEYOND CODE. BUILD WITH PURPOSE. KEEP EVOLVING.',
    ],
    ctaLabel: "LET'S CONTACT",
    resumeUrl: '/Abid-Subair-Resume.pdf',
    resumeFileName: 'Abid-Subair-Resume.pdf',
    timezone: 'Asia/Kolkata',
    timeLabel: 'OUR TIME',
    heroImage: '/images/abid-portrait.jpg',
    heroImageAlt: 'Portrait of Abid Subair',
  },
  stats: [
    {
      badge: 'PROJECTS',
      value: '05',
      description: 'NAATILEVIDE.IN, BUSGO, WHERENEXT, SPOTLY & STARBUCKS UI (2026)',
    },
    {
      badge: 'STACK & APIS',
      value: '20+',
      description: 'PYTHON, DJANGO, FASTAPI, REACT, JINJA2, MYSQL & GEO APIS',
    },
    {
      badge: 'CREDENTIALS',
      value: '03',
      description: 'HACA FULL-STACK TRAINEE · HP LIFE DATA & ENTRI AI CERTS',
    },
  ] satisfies StatItem[],
  partnerStatement:
    'THINK BEYOND CODE. BUILD WITH PURPOSE. KEEP EVOLVING — DELIVERING FREELANCE & FULL-STACK PYTHON, DJANGO, FASTAPI & REACT WEB APPLICATIONS WITH PRACTICAL GENERATIVE AI.',
  // Update `image` inside public/images/ if you want a separate About portrait
  about: {
    eyebrow: '01 / ABOUT ME',
    pageTitle: 'About Me',
    headlinePrimary: 'Building purposeful Python backends',
    headlineSecondary: '& modern web products.',
    headerNote: 'PYTHON FULL-STACK DEVELOPER · IDUKKI, KERALA',
    image: '/images/about-portrait.jpg',
    imageAlt: 'Abid Subair — Python Full-Stack Developer portrait',
    imageCoords: '9.8494° N · 76.9686° E',
    imageStatus: 'OPEN FOR FREELANCE & ROLES · 2026',
    captionRole: 'Freelance · Python · Django · FastAPI · React',
    lead: 'Building custom freelance web platforms, modern Python backends, scalable REST APIs, and responsive full-stack experiences with practical AI workflows.',
    paragraphs: [
      "Hi, I'm Abid Subair. I'm a Python Full-Stack Developer passionate about building scalable web applications, modern backend architectures, and practical AI-powered solutions. Alongside full-stack engineering, I work with freelance clients to deliver reliable custom web platforms and API-driven applications.",
      'My technical background includes Python, Django, Django REST Framework, FastAPI, React, and MySQL. I focus on building REST APIs, database-driven systems, authentication workflows, and responsive user interfaces.',
      "Through projects like BusGo, WhereNext, and Spotly, I've gained practical experience in full-stack development, API integrations, database management, route planning, and real-world problem solving.",
      "Alongside practical training in Python Full-Stack Development and Generative AI at HACA, Kozhikode, I take on freelance web development projects — turning client ideas into clean, fast, production-ready websites and applications.",
    ],
    philosophy: 'Think beyond code. Build with purpose. Keep evolving.',
    highlights: [
      {
        label: 'CURRENT FOCUS',
        value: 'Freelance Builds, APIs & Gen AI',
        accent: true,
      },
      {
        label: 'CORE STACK',
        value: 'Python · Django · FastAPI · MySQL',
      },
      {
        label: 'BASED IN',
        value: 'Idukki, Kerala',
      },
    ] satisfies AboutHighlightItem[],
    specs: [
      {
        label: 'CURRENT FOCUS',
        value: 'Backend, REST APIs & Gen AI',
        accent: true,
      },
      {
        label: 'CORE STACK',
        value: 'Python · Django · FastAPI · MySQL',
      },
      {
        label: 'DEGREE',
        value: 'B.Com Computer Application · MG University',
      },
      {
        label: 'TRAINING',
        value: 'HACA Kozhikode · Full-Stack (2026)',
      },
    ] satisfies AboutHighlightItem[],
    metrics: [
      { label: 'FULL-STACK & UI', value: '05' },
      { label: 'TECH STACK & APIS', value: '20+' },
      { label: 'PYTHON & GEN AI', value: 'HACA' },
      { label: 'B.COM CA · MG UNIV', value: '2026', accent: true },
    ] satisfies AboutHighlightItem[],
    pillars: [
      {
        code: '01 / BACKEND & APIS',
        title: 'Structured Python Architecture',
        summary:
          'Building modular web backends, clean CRUD flows, and documented REST APIs with Python, Django, Django REST Framework, FastAPI, and SQLAlchemy.',
        tags: 'Django · DRF · FastAPI · MySQL',
      },
      {
        code: '02 / SECURITY & INTEGRATIONS',
        title: 'Auth & Geo-Routing Systems',
        summary:
          'Implementing token-based JWT and Google OAuth 2.0 flows alongside third-party transit, geocoding, and interactive routing APIs.',
        tags: 'JWT · OAuth 2.0 · OSRM · RailRadar',
      },
      {
        code: '03 / FRONTEND & AI EXPLORATION',
        title: 'Responsive UI & Practical AI',
        summary:
          'Combining responsive React, HTML5, CSS3, and Bootstrap interfaces with foundational Data Science and Generative AI problem-solving.',
        tags: 'React · Responsive UI · Gen AI',
      },
    ] satisfies AboutPillarItem[],
  },
  educationCredentials: [
    {
      id: 'bcom-ca',
      eyebrow: 'ACADEMIC DEGREE',
      title: 'B.Com in Computer Applications',
      subtitle: 'Mar Baselios College, Adimaly · 2023 – 2026',
      description:
        'Undergraduate degree covering Computerised Accounting, Business Management, MS Office (Word, Excel, PowerPoint), Tally ERP 9, Database Management Systems (DBMS), and Programming Fundamentals under Mahatma Gandhi University.',
      metrics: [
        { label: 'UNIVERSITY', value: 'MG University', accent: true },
        { label: 'SPECIALIZATION', value: 'Computer Application' },
      ],
    },
    {
      id: 'haca-training',
      eyebrow: 'INTENSIVE ENGINEERING TRAINING',
      title: 'Python Full Stack Developer Trainee',
      subtitle: 'HACA — Haris Academy Kozhikode · Jun 2026 – Present',
      description:
        'Practical production training spanning Python, Django, Django REST Framework, FastAPI, MySQL schemas, OAuth2 / JWT authentication, third-party APIs, and Generative AI.',
      focusNote: 'Backend, APIs & Generative AI',
      locationTag: 'KOZHIKODE',
    },
    {
      id: 'certifications',
      eyebrow: 'PROFESSIONAL CERTIFICATIONS',
      title: 'Data Science & AI Fundamentals',
      subtitle: 'HP LIFE & Entri Software Pvt. Ltd. · Jul 2026',
      description:
        'Certified in Data Science & Analytics (HP Foundation) and AI Fundamentals / AI Literacy (Entri Software), alongside National Service Scheme (NSS) volunteering.',
      metrics: [
        { label: 'CERTIFIED BY', value: 'HP LIFE · Entri AI', accent: true },
        { label: 'LANGUAGES', value: 'English · Malayalam' },
      ],
    },
  ] satisfies EducationCardItem[],
  resumeProjects: [
    {
      name: 'BusGo – Online Bus Ticket Booking Platform',
      stack: 'Python · FastAPI · MySQL · HTML5 · CSS3 · JavaScript · Jinja2',
      year: '2026',
      note: 'Bus search, seat locking, admin dashboard, QR/PDF tickets, and passenger ratings.',
    },
    {
      name: 'WhereNext – Smart Travel & Train Tracking Platform',
      stack: 'Python · Django · MySQL · REST API · OpenStreetMap · OSRM',
      year: '2026',
      note: 'Live train tracking via RailRadar API plus Nominatim geocoding and OSRM route planning.',
    },
    {
      name: 'Spotly – Travel & Place Discovery Platform',
      stack: 'Python · Django · MySQL · HTML5 · CSS3 · Pillow',
      year: '2026',
      note: 'Google OAuth login, destination reviews, star ratings, and personalized travel collections.',
    },
    {
      name: 'Starbucks – Responsive Coffee Website UI Clone',
      stack: 'HTML5 · CSS3 · Font Awesome · Custom SVG',
      year: '2026',
      note: 'Responsive editorial UI powered by CSS Grid, Flexbox, media queries, and custom SVG assets.',
    },
  ] satisfies ResumeProjectHighlight[],
  // Add or replace your project images inside public/images/ and update `image` below
  curatedWorks: [
    {
      id: 'naatilevide-kerala',
      title: 'NAATILEVIDE · KERALA',
      category: 'PERSONAL PROJECT · LIVE WEB APP · PLACE DISCOVERY',
      image: '/images/work-naatilevide.jpg',
      imageAlt: 'Laptop mockup previewing Naatilevide Kerala destination discovery website naatilevide.in',
      year: '2026',
      client: 'Personal Project · Naatilevide.in',
      summary:
        'Built and launched Naatilevide (naatilevide.in) as a self-initiated personal project — a live Kerala place-discovery and travel reference web platform helping visitors explore destinations, tourist spots, and hidden gems across Kerala districts. Features geolocation-powered "Nearby Places" discovery relative to the user’s location, account-free local browser storage to bookmark favorite spots, and OpenStreetMap / Google Maps integrations for visual travel directions.',
      deliverables: ['Personal Project', 'Live Web App', 'Nearby Geo Tool', 'Local Saves & Maps'],
      metrics: 'Live personal project at naatilevide.in · Geo & map explorer',
      liveUrl: 'https://www.naatilevide.in/',
    },
    {
      id: 'busgo-booking',
      title: 'BUSGO TICKET BOOKING',
      category: 'PYTHON · FASTAPI · MYSQL · JINJA2',
      image: '/images/work-busgo.jpg',
      imageAlt: 'Laptop mockup previewing BusGo online bus ticket booking and search interface',
      year: '2026',
      client: 'BusGo · Online Bus Ticket Booking Platform',
      summary:
        'Developed a full-stack bus ticket booking platform using Python, FastAPI, MySQL, HTML5, CSS3, JavaScript, and Jinja2, enabling users to search buses, view schedules, and book seats online. The platform includes user authentication, profile management, seat selection, passenger details, and booking history alongside an admin dashboard to add buses, update bus details, and upload bus images. It also integrates simulated payment options, QR code ticket generation, downloadable PDF tickets, seat availability validation with database constraints and transaction locking to prevent duplicate seat bookings, and passenger ratings and reviews for booked buses.',
      deliverables: ['FastAPI & MySQL', 'Seat Lock Engine', 'QR & PDF Tickets', 'Admin & Reviews'],
      metrics: 'Transaction-locked seats + QR & PDF ticket generation',
      githubUrl: 'https://github.com/abidsubair7/BusGo-Bus-Booking-Platform',
    },
    {
      id: 'wherenext-travel',
      title: 'WHERENEXT TRAVEL PLATFORM',
      category: 'PYTHON · DJANGO · MYSQL · OSRM',
      image: '/images/work-wherenext.jpg',
      imageAlt: 'Tablet mockup previewing WhereNext smart travel, train tracking, and route planning interface',
      year: '2026',
      client: 'WhereNext · Smart Travel & Train Tracking',
      summary:
        'Developed a Django-based travel platform using Python, Django, MySQL, REST API, OpenStreetMap, and OSRM featuring train tracking, route planning, and nearby place discovery. The application integrates the RailRadar API to retrieve train running information and live tracking data by train number, implements route planning using the Nominatim Geocoding API and OSRM Routing API to calculate travel distance and estimated duration, and includes user authentication, profile management, password reset, and saved travel history built with Django.',
      deliverables: ['Python & Django', 'RailRadar & OSRM APIs', 'Nominatim + OSM', 'MySQL & Auth'],
      metrics: 'Live RailRadar tracking + OSRM distance & ETA routing',
      githubUrl: 'https://github.com/abidsubair7/WhereNext-',
    },
    {
      id: 'spotly-discovery',
      title: 'SPOTLY PLACE DISCOVERY',
      category: 'PYTHON · DJANGO · GOOGLE OAUTH2 · PILLOW',
      image: '/images/work-spotly.jpg',
      imageAlt: 'Laptop mockup previewing Spotly travel discovery and destination search interface',
      year: '2026',
      client: 'Spotly · Travel & Place Discovery',
      summary:
        'Developed a responsive Django-based travel discovery platform using Python, Django, MySQL, HTML5, CSS3, and Pillow, enabling users to explore, discover, and share tourist destinations. The application implements user authentication, Google OAuth login, profile management, place listings, search, and category-based filtering, alongside interactive features including user reviews, star ratings, saved places, and personalized travel collections.',
      deliverables: ['Django & MySQL', 'Google OAuth 2.0', 'Pillow Media Pipeline', 'Reviews & Collections'],
      metrics: 'Google OAuth 2.0 login + personalized collections',
      githubUrl: 'https://github.com/abidsubair7/spotly-web',
    },
    {
      id: 'starbucks-ui-clone',
      title: 'STARBUCKS COFFEE UI',
      category: 'HTML5 · CSS3 · CSS GRID · SVG ASSETS',
      image: '/images/work-starbucks.jpg',
      imageAlt: 'Laptop mockup showcasing responsive Starbucks coffee storefront UI layout and navigation',
      year: '2026',
      client: 'Starbucks UI · Responsive Frontend Showcase',
      summary:
        'Developed a responsive Starbucks-inspired website using HTML5, CSS3, and Font Awesome, replicating its modern homepage and visual identity with custom navigation, promotional banners, product showcase sections, and footer layouts. The interface is built with CSS Grid, Flexbox, and responsive media queries across desktop and mobile devices, enhanced with Font Awesome icons and custom SVG assets.',
      deliverables: ['CSS Grid & Flexbox', 'Mobile Media Queries', 'Font Awesome Icons', 'Custom SVG Assets'],
      metrics: 'Fluid cross-device grid & mobile-first breakpoints',
      githubUrl: 'https://github.com/abidsubair7/-Starbucks-Website-UI-Clone',
    },
  ] satisfies WorkItem[],
  techStack: [
    {
      category: 'LANGUAGES & FRONTEND',
      items: [
        { name: 'Python' },
        { name: 'JavaScript' },
        { name: 'SQL' },
        { name: 'HTML5' },
        { name: 'CSS3' },
        { name: 'React' },
        { name: 'Bootstrap' },
        { name: 'CSS Grid & Flexbox' },
        { name: 'Responsive UI' },
        { name: 'Font Awesome' },
        { name: 'Custom SVG' },
      ],
    },
    {
      category: 'BACKEND & APIS',
      items: [
        { name: 'Django' },
        { name: 'Django REST Framework' },
        { name: 'FastAPI' },
        { name: 'REST APIs' },
        { name: 'SQLAlchemy' },
        { name: 'JWT' },
        { name: 'OAuth2' },
        { name: 'Jinja2' },
      ],
    },
    {
      category: 'DATABASES & DEV TOOLS',
      items: [
        { name: 'MySQL' },
        { name: 'SQL Modeling' },
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'Requests' },
        { name: 'Pillow' },
      ],
    },
    {
      category: 'INTEGRATIONS & GEN AI',
      items: [
        { name: 'RailRadar API' },
        { name: 'Nominatim Geocoding' },
        { name: 'OSRM Routing API' },
        { name: 'OpenStreetMap' },
        { name: 'Google OAuth 2.0' },
        { name: 'Generative AI' },
        { name: 'Data Science & Analytics' },
      ],
    },
  ] satisfies TechStackCategory[],
  contact: {
    eyebrow: 'HAVE A FREELANCE PROJECT? CONTACT ME',
    email: 'ABIDSUBAIRR@GMAIL.COM',
    address: 'IDUKKI, KERALA — AVAILABLE FOR FREELANCE & FULL-STACK ROLES',
    phone: '+91 91881 26283',
    // Paste your free Web3Forms access key from https://web3forms.com for instant localhost + production delivery
    web3formsAccessKey: '',
  },
  footer: {
    copyright: '© 2026 ALL RIGHTS RESERVED.',
    legalSub: 'ABID SUBAIR · PYTHON FULL-STACK & FREELANCE',
    locationLabel: 'ADDRESS:',
    locationValue: 'IDUKKI, KERALA, INDIA',
    creditLabel: 'DEVELOPED BY:',
    creditValue: 'ABID SUBAIR',
    tagline: 'PYTHON FULL-STACK DEVELOPER ABID SUBAIR',
    wordmark: 'ABID',
  },
  footerLinks: {
    pages: [
      { label: 'HOME', href: '#top' },
      { label: 'ABOUT', href: '#about' },
      { label: 'WORKS', href: '#works' },
      { label: 'SKILLS', href: '#skills' },
      { label: 'EDUCATION', href: '#education' },
      { label: 'RESUME', href: '#resume' },
    ],
    others: [
      { label: 'CONTACT ME', href: '#contact-action' },
      { label: 'VIEW RESUME', href: '#resume-action' },
      { label: 'DOWNLOAD RESUME', href: '/Abid-Subair-Resume.pdf', download: true },
    ],
    followMe: [
      { label: 'GITHUB', href: 'https://github.com/abidsubair7' },
      { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/abidsubair' },
      { label: 'TWITTER', href: 'https://x.com' },
      { label: 'INSTAGRAM', href: 'https://instagram.com/abidsubairr' },
    ],
  },
};
