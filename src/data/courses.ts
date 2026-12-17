export interface SyllabusWeek {
  week: string;
  title: string;
  topics: string[];
  deliverable: string;
}

export interface CourseDetail {
  id: string;
  category: 'Design' | 'Business' | 'Data & AI' | 'Media';
  title: string;
  subtitle: string;
  description: string;
  image: string;
  duration: string;
  rating: string;
  students: string;
  instructor: string;
  instructorRole: string;
  instructorImage: string;
  price: string;
  nextCohort: string;
  liveHours: string;
  projectsCount: string;
  outcomes: string[];
  syllabus: SyllabusWeek[];
}

export const COURSES_DATA: CourseDetail[] = [
  {
    id: 'product-design',
    category: 'Design',
    title: 'Product Design & Design Systems',
    subtitle:
      'Craft intuitive interfaces, interactive prototypes, and scalable UI foundations from scratch.',
    description:
      'A 10-week studio intensive for designers ready to move from static screens to systematic, high-craft digital products. You will design, prototype, and ship a complete multi-platform design system.',
    image: '/images/course-design.jpg',
    duration: '10 Weeks',
    rating: '4.9',
    students: '1,420',
    instructor: 'Sora Takahashi',
    instructorRole: 'Principal Product Designer',
    instructorImage: '/images/mentor-2.png',
    price: '$480',
    nextCohort: 'May 12, 2026',
    liveHours: '40+ Live Hrs',
    projectsCount: '4 Portfolio Case Studies',
    outcomes: [
      'Architect multi-brand design tokens & accessible component libraries',
      'Design fluid micro-interactions and interactive prototypes',
      'Lead design critiques and collaborate seamlessly with engineering',
      'Ship a production-documented case study reviewed by design directors',
    ],
    syllabus: [
      {
        week: 'Weeks 1–2',
        title: 'Visual Hierarchy, Typography & Spatial Systems',
        topics: ['Editorial grid systems', 'Optical alignment & rhythm', 'Type scale pairing'],
        deliverable: 'Responsive editorial landing architecture',
      },
      {
        week: 'Weeks 3–5',
        title: 'Design Tokens & Scalable Component Architecture',
        topics: ['Semantic color systems', 'Figma variables & auto-layout', 'WCAG contrast audits'],
        deliverable: 'Complete multi-theme UI kit',
      },
      {
        week: 'Weeks 6–8',
        title: 'Motion Choreography & Interactive Prototyping',
        topics: ['State transitions', 'Micro-interaction timing', 'Usability testing'],
        deliverable: 'Interactive product prototype',
      },
      {
        week: 'Weeks 9–10',
        title: 'Capstone Polish & Portfolio Defense',
        topics: ['Design-to-code handoff', 'Storytelling for hiring', 'Live executive critique'],
        deliverable: 'Published flagship case study',
      },
    ],
  },
  {
    id: 'executive-strategy',
    category: 'Business',
    title: 'Product Strategy & Leadership',
    subtitle:
      'Master market positioning, executive decision-making, and high-velocity team execution.',
    description:
      'Built for senior ICs, product managers, and founders stepping into strategic leadership. Learn how to align product bets with business economics and lead cross-functional teams with clarity.',
    image: '/images/course-business.jpg',
    duration: '8 Weeks',
    rating: '4.9',
    students: '980',
    instructor: 'Elena Rostova',
    instructorRole: 'VP of Product Strategy',
    instructorImage: '/images/mentor-2.png',
    price: '$540',
    nextCohort: 'May 19, 2026',
    liveHours: '32+ Live Hrs',
    projectsCount: '3 Strategy Playbooks',
    outcomes: [
      'Formulate defensible product positioning and pricing strategies',
      'Run high-leverage quarterly roadmapping and resource allocation',
      'Communicate product vision persuasively to boards and executives',
      'Diagnose retention bottlenecks using cohort and unit-economics models',
    ],
    syllabus: [
      {
        week: 'Weeks 1–2',
        title: 'Market Diagnosis & Competitive Moats',
        topics: ['Category design', 'Customer discovery interviews', 'Value proposition mapping'],
        deliverable: 'Strategic market thesis memo',
      },
      {
        week: 'Weeks 3–4',
        title: 'Growth Loops, Pricing & Unit Economics',
        topics: ['Retention curves', 'Monetization packaging', 'LTV/CAC modeling'],
        deliverable: 'Growth & pricing architecture',
      },
      {
        week: 'Weeks 5–6',
        title: 'Org Design & High-Velocity Execution',
        topics: ['Decision frameworks', 'Cross-functional rituals', 'Managing stakeholders'],
        deliverable: 'Quarterly operating plan',
      },
      {
        week: 'Weeks 7–8',
        title: 'Executive Storytelling & Board Simulation',
        topics: ['Narrative decks', 'Handling tough Q&A', 'Live board pitch'],
        deliverable: 'Board-ready strategy presentation',
      },
    ],
  },
  {
    id: 'applied-data',
    category: 'Data & AI',
    title: 'Applied Data Science & AI',
    subtitle:
      'Turn raw datasets into clear visual stories, predictive models, and real business decisions.',
    description:
      'An applied, outcomes-driven program bridging statistical thinking, modern machine learning, and executive data storytelling. No fluff—only real datasets and production workflows.',
    image: '/images/course-data.jpg',
    duration: '12 Weeks',
    rating: '4.8',
    students: '1,850',
    instructor: 'Aarav Mehta',
    instructorRole: 'Director of Applied Data & AI',
    instructorImage: '/images/mentor-1.png',
    price: '$590',
    nextCohort: 'May 26, 2026',
    liveHours: '48+ Live Hrs',
    projectsCount: '4 Applied Labs',
    outcomes: [
      'Clean, explore, and model complex real-world datasets with confidence',
      'Design causal experiments and A/B testing frameworks',
      'Evaluate and deploy practical AI & predictive models safely',
      'Present analytical insights that drive measurable revenue or product impact',
    ],
    syllabus: [
      {
        week: 'Weeks 1–3',
        title: 'Exploratory Analysis & Visual Storytelling',
        topics: ['Data hygiene & pipelines', 'Statistical distributions', 'Decision-grade charts'],
        deliverable: 'Executive insight dossier',
      },
      {
        week: 'Weeks 4–6',
        title: 'Experimentation & Causal Inference',
        topics: ['A/B test design', 'Bayesian vs frequentist', 'Uplift modeling'],
        deliverable: 'Experimentation playbook',
      },
      {
        week: 'Weeks 7–9',
        title: 'Predictive Modeling & Applied AI Workflows',
        topics: ['Feature engineering', 'Model evaluation & drift', 'LLM-assisted analytics'],
        deliverable: 'End-to-end predictive pipeline',
      },
      {
        week: 'Weeks 10–12',
        title: 'Production Capstone & Stakeholder Briefing',
        topics: ['Monitoring dashboards', 'Cost & latency tradeoffs', 'Live presentation'],
        deliverable: 'Deployed analytics capstone',
      },
    ],
  },
  {
    id: 'visual-storytelling',
    category: 'Media',
    title: 'Visual Storytelling & Filmmaking',
    subtitle:
      'Direct compelling brand films, master natural lighting, and edit cinematic narratives.',
    description:
      'Learn the complete craft of modern visual storytelling—from storyboarding and natural light cinematography to pacing, sound design, and color grading.',
    image: '/images/course-media.jpg',
    duration: '8 Weeks',
    rating: '4.9',
    students: '760',
    instructor: 'Marcus Vance',
    instructorRole: 'Creative Director & Filmmaker',
    instructorImage: '/images/mentor-1.png',
    price: '$450',
    nextCohort: 'June 2, 2026',
    liveHours: '32+ Live Hrs',
    projectsCount: '3 Short Films',
    outcomes: [
      'Shape emotionally resonant scripts and visual shot lists',
      'Control natural and studio key lighting for cinematic depth',
      'Master editorial pacing, rhythm, and atmospheric sound design',
      'Color grade cohesive brand films ready for global release',
    ],
    syllabus: [
      {
        week: 'Weeks 1–2',
        title: 'Narrative Structure & Visual Language',
        topics: ['Story arcs', 'Framing & composition', 'Storyboarding'],
        deliverable: 'Director’s treatment & shot list',
      },
      {
        week: 'Weeks 3–4',
        title: 'Cinematography & Natural Lighting',
        topics: ['Lens selection', 'Key & fill ratios', 'Camera movement'],
        deliverable: '60-second lighting study',
      },
      {
        week: 'Weeks 5–6',
        title: 'Editorial Pacing & Sound Design',
        topics: ['Rhythmic cutting', 'Dialogue & foley', 'Music licensing'],
        deliverable: 'Rough cut with full soundscape',
      },
      {
        week: 'Weeks 7–8',
        title: 'Color Grading & Festival Premiere',
        topics: ['Color psychology', 'LUTs & skin tones', 'Final screening'],
        deliverable: 'Mastered 2-minute brand film',
      },
    ],
  },
];
