import { AchievementItem, ProjectItem, SkillPillar } from '../types';
import satqueryMockup from '../assets/images/satquery_ai_mockup_1793342092058.jpg';
import assignmentMockup from '../assets/images/assignment_system_mockup_1793342093357.jpg';
import bookingMockup from '../assets/images/booking_platform_mockup_1793342093743.jpg';
import bmwMockup from '../assets/images/bmw_showcase_mockup_1793342093743.jpg';
import graphicsMockup from '../assets/images/graphics_editor_mockup_1793342096031.jpg';

export const PROFILE = {
  name: 'Rachana H T',
  degree: 'B.Tech in Artificial Intelligence & Machine Learning',
  tenure: '2025–2029',
  college: 'REVA University, Bangalore',
  sgpa: '9.62 SGPA',
  leetcodeCount: '120+ LeetCode Solved',
  email: 'rachanaht25@gmail.com',
  portraitPath: '/rachana-portrait.jpg',
  links: {
    linkedin: 'https://www.linkedin.com/in/rachana-h-t-b84721384',
    github: 'https://github.com/Rachana-ht2007',
    leetcode: 'https://leetcode.com/u/Rachanaht',
  },
  aboutSummary:
    'I am an AI & Machine Learning undergraduate focused on building retrieval-augmented AI systems, interactive full-stack web apps, and strong algorithmic foundations in C and Python. Whether designing hybrid search pipelines with rerankers or crafting responsive, role-based web products with Supabase, I focus on turning complex systems into clear, fluid software.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'skillextractor-3d',
    number: '01',
    title: 'SkillExtractor 3D',
    domain: 'ai-ml',
    domainLabel: 'AI & ML',
    highlightNote: 'Live Production Deployment',
    summary:
      'AI job description skill extractor and comparator with an interactive 3D visual interface, non-negotiable/negotiable/soft skill tiers with verbatim evidence quotes, Supabase history, and exports.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Gemini API', 'Supabase'],
    buildFlow: [
      'Parse raw job descriptions using structured Gemini API extraction prompts into non-negotiable, negotiable, and soft skill tiers.',
      'Attach verbatim evidence quotes from the source posting to each extracted competency for transparent verification.',
      'Render tier relationships in an interactive 3D visual interface alongside side-by-side role comparison views.',
      'Persist evaluation snapshots in Supabase history and generate portable structured exports.',
    ],
    githubUrl: 'https://github.com/Rachana-ht2007',
    liveUrl: 'https://skillextractor-two.vercel.app',
    visualKey: 'skillextractor-3d',
  },
  {
    id: 'biocite-rag',
    number: '02',
    title: 'BioCite-RAG',
    domain: 'ai-ml',
    domainLabel: 'AI & ML',
    highlightNote: 'Hybrid Biomedical Retrieval',
    summary:
      'Hybrid biomedical RAG search system on PubMedQA combining BM25, FAISS (BGE-Small), and a Cross-Encoder reranker with a FastAPI backend and search UI.',
    stack: ['Python', 'FastAPI', 'FAISS', 'BM25', 'Cross-Encoder', 'React'],
    buildFlow: [
      'Index PubMedQA biomedical abstracts across sparse BM25 lexical tokens and dense FAISS BGE-Small vector embeddings.',
      'Execute dual-stage hybrid candidate retrieval to balance exact medical terminology with semantic context.',
      'Rescore top retrieved passages through a Cross-Encoder reranker for high-precision citation grounding.',
      'Serve ranked evidence snippets and citation attributions through a FastAPI backend to a clean React search interface.',
    ],
    githubUrl: 'https://github.com/Rachana-ht2007',
    visualKey: 'biocite-rag',
  },
  {
    id: 'satquery-ai',
    number: '03',
    title: 'SatQuery AI',
    domain: 'ai-ml',
    domainLabel: 'AI & ML',
    highlightNote: 'SIH 2026 Internal Selection · Team OrbitX',
    summary:
      'Vision-language system built with Team OrbitX for Smart India Hackathon 2026 to query and analyze Sentinel-1 and Sentinel-2 GeoTIFF satellite imagery.',
    stack: ['Python', 'Computer Vision', 'GeoTIFF', 'Vision-Language', 'React'],
    buildFlow: [
      'Ingest multi-band Sentinel-1 SAR and Sentinel-2 optical GeoTIFF imagery with geospatial metadata preservation.',
      'Run computer vision preprocessing to normalize spectral bands and isolate regions of interest.',
      'Couple visual features with vision-language querying so analysts can ask natural-language questions over terrain tiles.',
      'Present spatial overlays and analytical summaries inside a responsive React workspace.',
    ],
    githubUrl: 'https://github.com/Rachana-ht2007',
    liveUrl: 'https://rachana-ht2007.github.io/SatQuery-AI/',
    image: satqueryMockup,
    visualKey: 'satquery-ai',
  },
  {
    id: 'assignment-system',
    number: '04',
    title: 'Online Assignment Submission System',
    domain: 'fullstack',
    domainLabel: 'Full-Stack Web',
    highlightNote: 'Live Production Deployment',
    summary:
      'Role-based student and faculty submission and grading portal.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    buildFlow: [
      'Separate student submission workflows from faculty review and grading controls via role-aware authentication.',
      'Manage assignment deadlines, file uploads, and status transitions backed by Supabase relational tables.',
      'Streamline faculty rubric scoring and feedback publication directly within the review queue.',
      'Deliver instant submission state updates to students in a clean, responsive Tailwind CSS portal.',
    ],
    githubUrl: 'https://github.com/Rachana-ht2007',
    liveUrl: 'https://assignment-submission-system-ten.vercel.app',
    image: assignmentMockup,
    visualKey: 'assignment-system',
  },
  {
    id: 'stillwater',
    number: '05',
    title: 'Stillwater',
    domain: 'fullstack',
    domainLabel: 'Full-Stack Web',
    highlightNote: 'Live Production Deployment',
    summary:
      'Minimalist full-stack CRUD task and productivity web app with Supabase Auth and Row Level Security.',
    stack: ['React', 'Supabase Auth', 'Row Level Security', 'Tailwind CSS'],
    buildFlow: [
      'Authenticate users cleanly through Supabase Auth sessions with protected workspace routing.',
      'Enforce strict database-level isolation using PostgreSQL Row Level Security policies per user ID.',
      'Support full create, read, update, and delete task flows with calm visual feedback.',
      'Shape a distraction-free editorial interface focused on clarity and daily momentum.',
    ],
    githubUrl: 'https://github.com/Rachana-ht2007',
    liveUrl: 'https://stillwater-7083.ai.studio',
    visualKey: 'stillwater',
  },
  {
    id: 'ipl-booking',
    number: '06',
    title: 'IPL Ticket Booking Platform',
    domain: 'fullstack',
    domainLabel: 'Full-Stack Web',
    summary:
      'Interactive stadium match-ticket booking web application with tier/seat selection and reservation state.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    buildFlow: [
      'Model stadium stands and seating tiers with dynamic pricing and availability indicators.',
      'Enable interactive seat selection with real-time total calculation and reservation state tracking.',
      'Persist confirmed match bookings and seat occupancy state via Supabase.',
      'Render crisp match-pass summaries across desktop and mobile viewports.',
    ],
    githubUrl: 'https://github.com/Rachana-ht2007',
    image: bookingMockup,
    visualKey: 'ipl-booking',
  },
  {
    id: 'movie-booking',
    number: '07',
    title: 'Movie Ticket Booking Platform',
    domain: 'fullstack',
    domainLabel: 'Full-Stack Web',
    highlightNote: 'Live Deployment',
    summary:
      'Showtime browsing and interactive cinema seat selection web application.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    buildFlow: [
      'Structure film listings, auditorium timings, and showtime filters in a responsive React interface.',
      'Render an interactive screen-facing cinema seat grid distinguishing available, selected, and booked seats.',
      'Synchronize ticket selections and booking confirmation state cleanly with Supabase.',
      'Provide instant reservation confirmation summaries for selected seats and showtimes.',
    ],
    githubUrl: 'https://github.com/Rachana-ht2007',
    liveUrl: 'https://rachana-ht2007.github.io/movie_booking/',
    image: bookingMockup,
    visualKey: 'movie-booking',
  },
  {
    id: 'bmw-showcase',
    number: '08',
    title: 'BMW Aesthetic Showcase',
    domain: 'fullstack',
    domainLabel: 'Full-Stack Web',
    highlightNote: 'Live Deployment',
    summary:
      'Multi-page interactive automotive showcase and accessories web application with clean editorial layout and responsive grids.',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    buildFlow: [
      'Architect multi-page navigation covering signature vehicle models, specifications, and curated accessories.',
      'Design editorial grid compositions and interactive finish/model previews with Tailwind CSS.',
      'Optimize responsive image framing and typography across wide desktop and compact mobile screens.',
      'Ship a lightweight static Vite bundle deployed seamlessly via GitHub Pages.',
    ],
    githubUrl: 'https://github.com/Rachana-ht2007',
    liveUrl: 'https://rachana-ht2007.github.io/Bmw-aesthetic/',
    image: bmwMockup,
    visualKey: 'bmw-showcase',
  },
  {
    id: 'developer-portfolio',
    number: '09',
    title: 'Personal Developer Portfolio',
    domain: 'fullstack',
    domainLabel: 'Full-Stack Web',
    highlightNote: 'Live Production Deployment',
    summary:
      'Custom editorial portfolio showcasing AI/ML builds, web apps, and milestones.',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    buildFlow: [
      'Establish a cohesive editorial visual hierarchy pairing classic serif display headings with crisp sans-serif copy.',
      'Organize project case studies, technical pillars, and career milestones into an intuitive narrative flow.',
      'Integrate interactive filtering, direct contact workflows, and smooth section transitions.',
      'Optimize Vite production builds for fast initial loads on Vercel.',
    ],
    githubUrl: 'https://github.com/Rachana-ht2007/protfolio_website',
    liveUrl: 'https://protfolio-website-sooty.vercel.app',
    visualKey: 'developer-portfolio',
  },
  {
    id: 'graphics-editor-c',
    number: '10',
    title: '2D Graphics Editor in C',
    domain: 'c-systems',
    domainLabel: 'C / Systems',
    highlightNote: 'Zero External Libraries',
    summary:
      'Menu-driven terminal graphics editor written in C using 2D character arrays, rasterization, and geometric transformations without external graphics libraries.',
    stack: ['C', '2D Arrays', 'Rasterization', 'Geometric Transforms'],
    buildFlow: [
      'Represent the drawing canvas directly in memory as a 2D character matrix buffer.',
      'Implement discrete rasterization routines to plot lines, shapes, and boundaries cell by cell.',
      'Apply 2D geometric transformations—translation, scaling, and rotation—directly over coordinate vertices.',
      'Drive interactive canvas edits and buffer rendering through a clean menu-driven CLI loop in pure C.',
    ],
    githubUrl: 'https://github.com/Rachana-ht2007/2D-Graphics-Editor',
    image: graphicsMockup,
    visualKey: 'graphics-editor-c',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'sih-2026',
    index: '01',
    title: 'Smart India Hackathon (SIH) 2026 — Internal Selection',
    subtitle: 'Team OrbitX · SatQuery AI',
    yearOrScope: '2026 · National Innovation Track',
    detail:
      'Selected internally with Team OrbitX for building SatQuery AI, a vision-language pipeline querying and analyzing Sentinel-1 and Sentinel-2 GeoTIFF satellite imagery.',
  },
  {
    id: 'leetcode-120',
    index: '02',
    title: '120+ Problems Solved on LeetCode',
    subtitle: 'Handle: Rachanaht · C & Python',
    yearOrScope: 'Ongoing Practice',
    detail:
      'Consistent algorithmic problem solving across arrays, trees, graphs, recursion, and dynamic programming implemented cleanly in C and Python.',
  },
  {
    id: 'udemy-dsa',
    index: '03',
    title: 'DSA with Python — Udemy Certification',
    subtitle: 'Data Structures & Algorithmic Design',
    yearOrScope: 'Certification',
    detail:
      'Completed comprehensive training on asymptotic complexity, linked structures, sorting paradigms, trees, and graph traversal patterns in Python.',
  },
  {
    id: 'ibm-ds',
    index: '04',
    title: 'Python for Data Science — IBM Certification',
    subtitle: 'IBM Skills & Data Foundations',
    yearOrScope: 'Certification',
    detail:
      'Validated foundational proficiency in Python data structures, numerical computation, and structured data analysis workflows.',
  },
  {
    id: 'wmad-hackathon',
    index: '05',
    title: 'WMAD Hackathon — REVA University',
    subtitle: 'Web & Mobile Application Development',
    yearOrScope: 'REVA University',
    detail:
      'Collaborated under rapid prototyping constraints to design, structure, and ship a working full-stack web experience at REVA University.',
  },
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    id: 'programming-tech',
    index: '01',
    title: 'Programming & Tech Skills',
    tagline: 'Core languages, AI retrieval pipelines, and modern web stack',
    description:
      'Grounded in C and Python fundamentals while shipping full-stack web applications with React, FastAPI, Supabase, and hybrid RAG architectures.',
    items: [
      'Python',
      'C',
      'JavaScript',
      'React & Vite',
      'Tailwind CSS',
      'FastAPI',
      'Supabase',
      'MySQL',
      'RAG (BM25, FAISS, Cross-Encoder)',
      'Gemini API',
      'Git & GitHub',
    ],
  },
  {
    id: 'product-development',
    index: '02',
    title: 'Product Development',
    tagline: 'From scoped MVP to polished, access-controlled user flows',
    description:
      'Turning ambiguous problem statements into intuitive products with role-based workflows, clean editorial interfaces, and reliable data persistence.',
    items: [
      'End-to-end MVP scoping',
      'Role-based dashboards',
      'Clean UI & editorial layout',
      'Auth & access control flows',
      'Export & comparison UX',
      'Iterative rapid prototyping',
    ],
  },
  {
    id: 'problem-solving',
    index: '03',
    title: 'Problem Solving',
    tagline: 'Algorithmic rigor, ranking logic, and edge-case resilience',
    description:
      'Combining 120+ LeetCode practice solutions in C and Python with real-world engineering challenges across hybrid retrieval and matrix transformations.',
    items: [
      '120+ LeetCode DSA solutions',
      'Data structures & algorithms in C & Python',
      'Hybrid search & ranking logic',
      'Debugging & edge-case testing',
      'Spatial & matrix reasoning',
    ],
  },
  {
    id: 'communication',
    index: '04',
    title: 'Communication',
    tagline: 'Collaborative execution, clarity, and thoughtful documentation',
    description:
      'Working smoothly alongside teammates in hackathons like SIH with Team OrbitX, articulating technical choices clearly, and iterating from feedback.',
    items: [
      'Team collaboration with Team OrbitX & hackathons',
      'Clear technical walkthroughs',
      'Structured documentation & READMEs',
      'Active listening & feedback loops',
      'Calm presentation',
    ],
  },
];
