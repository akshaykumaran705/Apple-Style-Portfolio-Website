/**
 * Single source of truth for everything the page says about Akshay.
 *
 * Sourced from Akshay_Kumaran_Resume.pdf and the LinkedIn profile export.
 * Where the two disagreed the résumé won, since it is the newer document;
 * the LinkedIn export contributed the teaching assistantship, the
 * certifications and the publication, none of which fit on a one-page CV.
 *
 * Keeping this out of the components means the next résumé update is one
 * file, not seven.
 */

export const PROFILE = {
  name: 'Akshay Kumaran Venkatesan',
  shortName: 'Akshay Kumaran',
  role: 'Technical Engineer',
  employer: 'US Tech Solutions',
  tagline: 'Software & AI Engineer',
  location: 'Atlanta, GA',
  email: 'akskum7050@gmail.com',
  linkedin: 'https://www.linkedin.com/in/akshay-kumaran-venkatesan-a179b5112',
  github: 'https://github.com/akshaykumaran705',
  githubHandle: '@akshaykumaran705',
  site: 'https://akshays-portfolio-bjf6.onrender.com',

  /** Hero lede, adapted from the résumé summary. */
  lede:
    'I build systems and automation that stay reliable and cheap to run — evaluation pipelines for voice agents, RPA workflows, and the APIs and dashboards operators use every day.',
} as const;

export const SPECS = [
  { label: 'Based in', value: 'Atlanta, GA' },
  { label: 'Currently', value: 'US Tech Solutions' },
  { label: 'Education', value: 'MS, Boston University' },
] as const;

/**
 * Career facts, shown beneath the portrait.
 *
 * Deliberately only career-level figures. The per-role impact metrics
 * (100+ evals, 95% manual work removed, 40% accuracy gain) are not repeated
 * here — they already appear in the Experience bullets, where they carry the
 * context that makes them mean something.
 *
 * The open-source figure counts pull requests opened against third-party
 * public repositories — NousResearch/hermes-agent, browser-use/browser-use
 * and FlowiseAI/Flowise. It excludes the 14 PRs to private repos (a team
 * project and a hiring take-home), which are real work but not open source,
 * and says "PRs" rather than "contributions" because none has merged yet.
 */
export const FACTS = [
  { value: '1+ yr', label: 'Professional experience' },
  { value: '2', label: 'Hackathons won' },
  { value: '3', label: 'Open-source PRs' },
] as const;

export const ABOUT_PARAGRAPHS = [
  "I'm a software engineer with business operations experience, working across Go, Python and TypeScript — from APIs and services through to the RPA, evaluation pipelines and dashboards that operators actually use.",
  "Right now I'm at US Tech Solutions as a Technical Engineer on hyperautomation, building an evaluation pipeline on Google's CX Agent Studio that generates and runs simulation tests against contact-centre voice agents, and working with Google's team to validate agent behaviour before release.",
  "Before that I built an internal operations portal end to end at Omnidya, data warehouse pipelines and Power BI dashboards at NCR Voyix, and resumable extraction microservices at Springer Capital. I also spent a semester as a graduate teaching assistant for Data Mining at Boston University.",
] as const;

/** Section ledes live here too, so a role change can't leave a stale count
 *  like "two internships" sitting in a component. */
export const LEDES = {
  experience:
    'Four engineering roles, a semester teaching data mining, and a running interest in the unglamorous work that keeps systems upright.',
  work:
    'A control plane, a clinical reasoning system, a workday orchestrator and a multi-tenant data architecture — four projects, each solving a problem I actually had.',
  skills: 'Give the globe a spin — or read the list. Both say the same thing.',
  contact:
    "I'm open to software, backend and AI engineering roles. The fastest way to reach me is email.",
} as const;

export const CAPABILITIES = [
  'Backend Engineering',
  'AI & Agentic Tooling',
  'Hyperautomation & RPA',
  'Data Pipelines',
  'Cloud & Observability',
  'Full-Stack Development',
] as const;

export interface Role {
  company: string;
  role: string;
  period: string;
  location: string;
  achievements: string[];
}

export const ROLES: Role[] = [
  {
    company: 'US Tech Solutions',
    role: 'Technical Engineer, Hyperautomation (Client: NCR Voyix)',
    period: 'Aug 2026 — Present',
    location: 'Atlanta, GA',
    achievements: [
      "Build an automated evaluation pipeline in Python on Google's CX Agent Studio library that generates and runs simulation tests for contact centre voice agents.",
      'Created and ran 100+ evals through the pipeline, replacing manual test case creation and widening voice agent test coverage.',
      'Build RPA workflows in Power Automate for the hyperautomation team, replacing manual steps in business operations.',
      "Work with Google's team on CX Agent Studio features, applying its simulation tooling to validate agent behaviour before release.",
    ],
  },
  {
    company: 'NCR Voyix',
    role: 'Supply Chain & Operations Intern',
    period: 'Jun 2026 — Aug 2026',
    location: 'Atlanta, GA',
    achievements: [
      'Built reports catching defects in sales opportunity data before deployment, improving revenue outlook accuracy 40%.',
      'Built Power BI dashboards tracking the service maintenance production schedule, improving schedule visibility 40%.',
      'Designed data warehouse pipelines with cross-functional teams and integrated AI agents into operational workflows to improve data accessibility and query efficiency.',
    ],
  },
  {
    company: 'Omnidya',
    role: 'Full Stack Software Engineer Intern',
    period: 'Mar 2026 — May 2026',
    location: 'Remote, USA',
    achievements: [
      'Built an internal operations portal end to end (TypeScript, Fastify, Next.js, MongoDB) with role-based access control, multi-module entity management and multi-field search.',
      'Automated a multi-step business workflow with an event-driven pipeline across microservices and background jobs.',
      'Delivered a bidirectional third-party API integration: OAuth2, a circuit-breaker HTTP client, and 7 webhook handlers with idempotency and rate limiting.',
    ],
  },
  {
    company: 'Boston University',
    role: 'Graduate Teaching Assistant, Data Mining',
    period: 'Sep 2025 — Dec 2025',
    location: 'Boston, MA',
    achievements: [
      'Assisted faculty in evaluating student projects and assignments involving data mining, R, Python and SQL.',
      'Managed course content, assessments and communication through Blackboard and related academic technologies.',
      'Collaborated with the Instructor of Record to deliver instruction, training and applied analytics support across the semester.',
    ],
  },
  {
    company: 'Springer Capital',
    role: 'Software Engineer Intern',
    period: 'Jun 2025 — Aug 2025',
    location: 'Remote, USA',
    achievements: [
      'Built extraction microservices (Flask-RESTX, DLT, PostgreSQL) ingesting 2,500+ events per calendar from Google Calendar and Jira, cutting manual work 95%.',
      'Shipped API architecture with rate limiting, Prometheus metrics and 15+ endpoints, cutting integration issues 40% at 1,000 req/hr.',
    ],
  },
];

export interface Degree {
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export const DEGREES: Degree[] = [
  {
    institution: 'Boston University',
    degree: 'MS, Applied Data Analytics',
    period: 'Sep 2024 — Jan 2026',
    location: 'Boston, MA',
  },
  {
    institution: 'Vellore Institute of Technology',
    degree: 'BTech, Computer Science and Engineering',
    period: 'Sep 2020 — May 2024',
    location: 'Vellore, India',
  },
];

export const PUBLICATION = {
  title: 'Blockchain Technology for Securing Internet of Vehicle: Issues and Challenges',
} as const;

export const CERTIFICATIONS = [
  'Foundations: Data, Data, Everywhere',
  'Java Programming: Solving Problems with Software',
  'Operating Systems and You: Becoming a Power User',
  'Introduction to Packet Tracer',
  'Robotics Programme',
] as const;

export interface SkillGroup {
  id: string;
  title: string;
  blurb: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    blurb: 'Go and Python for services and pipelines; TypeScript across the stack.',
    items: ['Python', 'Go', 'TypeScript', 'JavaScript', 'SQL', 'Java'],
  },
  {
    id: 'backend',
    title: 'Backend & Frontend',
    blurb: 'Services, APIs and the interfaces that sit on top of them.',
    items: [
      'FastAPI', 'Node.js', 'Flask-RESTX', 'Spring Boot', 'React.js',
      'Next.js', 'Microservices', 'REST APIs', 'OAuth2 / JWT',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Agentic Tooling',
    blurb: 'Voice agents, evaluation harnesses and retrieval-backed reasoning.',
    items: [
      'Google CX Agent Studio', 'Voice AI Agents', 'Agent Evaluation',
      'MCP Servers', 'RAG', 'LangChain', 'XGBoost',
    ],
  },
  {
    id: 'data',
    title: 'Data & Operations',
    blurb: 'Warehouses, pipelines and the automation that keeps operations running.',
    items: [
      'PostgreSQL', 'MongoDB', 'Redis', 'ETL Pipelines',
      'Data Warehousing', 'RPA', 'Power Automate', 'Power BI',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Observability',
    blurb: 'Shipping it, then being able to see what it does in production.',
    items: [
      'Docker', 'Kubernetes', 'CI/CD', 'Git', 'Prometheus',
      'Grafana', 'OpenTelemetry', 'Playwright', 'Linux', 'Agile SDLC',
    ],
  },
];
