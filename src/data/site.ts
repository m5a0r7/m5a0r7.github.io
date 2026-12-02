// All site content lives here. Dates are 'YYYY-MM'; leave `end` out for a role that is ongoing.

export const profile = {
  name: 'Mohammad Amin Roohi',
  shortName: 'Amin Roohi',
  role: 'AI Engineer',
  location: 'Vancouver, BC, Canada',
  email: 'm5a0r7@gmail.com',
  cv: '/CV.pdf',
  photo: '/images/amin.jpg',
  url: 'https://m5a0r7.github.io',
  headline: 'I build AI systems that hold up in production.',
  intro:
    "I'm Amin Roohi, an AI engineer in Vancouver with more than five years in machine learning. I started with computer vision on edge devices; now I build LLM agents, RAG pipelines and voice AI, along with the Python backends and Kubernetes infrastructure they run on.",
  availability: 'Open to AI engineering roles',
  description:
    'Mohammad Amin Roohi is an AI engineer in Vancouver who builds production LLM systems: agent pipelines, RAG, voice AI and fine-tuned models on Python and Kubernetes.',
} as const;

export const socials = [
  { label: 'GitHub', href: 'https://github.com/m5a0r7', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohammadaminroohi/', icon: 'linkedin' },
] as const;

export const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'Research', href: '#research' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
] as const;

/** Colour family used for the role in the career trace. */
export type Kind = 'industry' | 'research' | 'study';

export type Role = {
  id: string;
  title: string;
  company: string;
  location: string;
  start: string;
  end?: string;
  kind: Kind;
  /** Short label for the career trace. */
  traceLabel: string;
  /** HTML is allowed for emphasis (<strong>). */
  highlights: string[];
  stack: string[];
};

export const roles: Role[] = [
  {
    id: 'relai',
    title: 'Software Engineer',
    company: 'Relai AI',
    location: 'Maryland, US (Remote)',
    start: '2025-05',
    kind: 'industry',
    traceLabel: 'Software Engineer',
    highlights: [
      'Architected <strong>AI agent pipelines</strong> for developer workflows and shipped them as a copilot microservice over gRPC; fine-tuned open-source LLMs with Unsloth for domain-specific tasks.',
      'Built real-time streaming to the frontend with Server-Sent Events, and moved high-concurrency agent memory to shared Redis pools to prevent session bloat.',
      'Cut API response latency by <strong>90%</strong> by resolving N+1 query bottlenecks in the database layer.',
      'Reduced deployment time from <strong>20 to 5 minutes</strong> by parallelizing and caching build stages in GitHub Actions and Cloud Build.',
      'Added a Strawberry GraphQL API alongside the existing Django REST endpoints, secured with OAuth2.',
      'Owned Kubernetes deployments on GKE end to end, including ConfigMaps, Secrets and health probes, from design through production monitoring.',
    ],
    stack: ['Python', 'Django', 'GraphQL', 'gRPC', 'SSE', 'Redis', 'Unsloth', 'Kubernetes', 'GCP'],
  },
  {
    id: 'contacti',
    title: 'Co-founder, Software & ML Engineer',
    company: 'Contacti AI',
    location: 'Vancouver, BC',
    start: '2023-01',
    end: '2025-05',
    kind: 'industry',
    traceLabel: 'Co-founder',
    highlights: [
      'Led technical execution of <strong>conversational AI products</strong>: voice and chat agents built on LLMs, speech-to-text and text-to-speech, enterprise RAG pipelines, multi-agent orchestration and Mixture-of-Experts architectures.',
      'Integrated Twilio real-time voice and chat with customer CRMs and webhook automation through Zapier and Make.com.',
      'Architected the full-stack scheduling platform on Django, FastAPI and Next.js.',
    ],
    stack: ['Python', 'FastAPI', 'Django', 'Next.js', 'LangChain', 'RAG', 'Twilio', 'PostgreSQL'],
  },
  {
    id: 'visionish',
    title: 'Software & Machine Learning Engineer',
    company: 'Visionish AI',
    location: 'Vancouver, BC',
    start: '2022-08',
    end: '2023-01',
    kind: 'industry',
    traceLabel: 'ML Engineer',
    highlights: [
      'Deployed wildlife-detection computer vision models with <strong>over 90% F1-score</strong>, optimized for real-time inference on edge devices.',
      'Built ETL and automated dataset-scraping pipelines that fed continuous model training.',
    ],
    stack: ['Python', 'PyTorch', 'ONNX', 'Edge inference', 'ETL'],
  },
  {
    id: 'ubc-research',
    title: 'AI Research Assistant',
    company: 'University of British Columbia',
    location: 'Vancouver, BC',
    start: '2021-01',
    end: '2022-10',
    kind: 'research',
    traceLabel: 'Research Assistant',
    highlights: [
      'Built and open-sourced a <strong>safe-optimization library</strong> around a novel algorithm that speeds convergence from sub-linear to linear.',
      'Built data pipelines for the Raven simulator to validate industrial optimization algorithms under production-like constraints, using constraint-relaxation methods.',
    ],
    stack: ['Python', 'Optimization', 'Numerical methods', 'Simulation'],
  },
];

export type Degree = {
  id: string;
  degree: string;
  short: string;
  school: string;
  shortSchool: string;
  location: string;
  start: string;
  end: string;
  note?: { label: string; href: string };
};

export const education: Degree[] = [
  {
    id: 'masc',
    degree: 'Master of Applied Science, Electrical & Computer Engineering',
    short: 'M.A.Sc., ECE',
    school: 'University of British Columbia',
    shortSchool: 'UBC',
    location: 'Vancouver, BC',
    start: '2020-09',
    end: '2022-10',
    note: {
      label: 'Thesis: Safe optimization developments and applications',
      href: 'https://open.library.ubc.ca/cIRcle/collections/24/items/1.0421375',
    },
  },
  {
    id: 'bsc',
    degree: 'Bachelor of Science, Electrical Engineering & Computer Science (dual major)',
    short: 'B.Sc., EE & CS',
    school: 'Sharif University of Technology',
    shortSchool: 'Sharif',
    location: 'Tehran, Iran',
    start: '2014-09',
    end: '2019-07',
  },
];

export const awards = [
  { title: 'Second place, Beeloud Build AI Hackathon', detail: '$1K prize', date: '2024-05' },
  { title: 'NSERC research grant', detail: '$12K for the NFRF project', date: '2021-02' },
] as const;

export const languages = 'English, Persian (native)';

export const research = {
  title: 'Safe optimization developments and applications',
  venue: 'M.A.Sc. thesis, University of British Columbia, 2022',
  href: 'https://open.library.ubc.ca/cIRcle/collections/24/items/1.0421375',
  summary: [
    'Many machine learning problems have to be optimized under constraints you cannot write down in advance; you can only measure them near points you have already tried. Safe optimization keeps every step inside those constraints while it searches.',
    'My thesis introduced a safe optimization algorithm that converges linearly instead of sub-linearly, and I released it as an open-source library. I also built data pipelines for the Raven simulator to test optimization algorithms on industrial problems.',
  ],
} as const;

/** Layers of an AI system, top (closest to users) to bottom (closest to hardware). */
export const stackLayers = [
  { layer: 'Interfaces', items: ['Next.js', 'Server-Sent Events', 'gRPC', 'GraphQL', 'REST', 'Twilio voice & chat'] },
  {
    layer: 'Agents & models',
    items: [
      'Multi-agent orchestration',
      'RAG',
      'Fine-tuning with Unsloth',
      'Mixture of Experts',
      'Speech-to-text & text-to-speech',
      'LangChain',
      'LlamaIndex',
      'Hugging Face',
      'PyTorch',
    ],
  },
  { layer: 'Retrieval & data', items: ['Pinecone', 'PostgreSQL', 'MongoDB', 'Redis', 'ETL pipelines'] },
  {
    layer: 'Serving & operations',
    items: ['Kubernetes (GKE)', 'Docker', 'Celery', 'ONNX edge inference', 'LangSmith', 'GitHub Actions', 'Cloud Build'],
  },
  { layer: 'Cloud', items: ['GCP', 'AWS', 'Azure', 'DigitalOcean'] },
  { layer: 'Programming languages', items: ['Python', 'TypeScript', 'Rust', 'JavaScript'] },
] as const;

export type Span = {
  id: string;
  label: string;
  detail: string;
  kind: Kind;
  start: string;
  end?: string;
};

/** Career trace rows, in start order like a tracing waterfall. Built from the data above. */
export const spans: Span[] = [
  ...education.map((d) => ({ id: d.id, label: d.shortSchool, detail: d.short, kind: 'study' as const, start: d.start, end: d.end })),
  ...roles.map((r) => ({ id: r.id, label: r.company === 'University of British Columbia' ? 'UBC' : r.company, detail: r.traceLabel, kind: r.kind, start: r.start, end: r.end })),
].sort((a, b) => a.start.localeCompare(b.start));

export type Project = {
  name: string;
  /** One or two sentences: the problem and what you built. */
  summary: string;
  /** The result, ideally measured: an eval score, latency, cost or users. */
  outcome?: string;
  stack: string[];
  links: { label: string; href: string }[];
};

/**
 * Two or three projects with a live demo or a repo. The Projects section only
 * appears once this list has entries.
 */
export const projects: Project[] = [
  // {
  //   name: 'paper_expert',
  //   summary: 'What problem it solves and how it works.',
  //   outcome: 'What it achieved, for example accuracy on a held-out eval set.',
  //   stack: ['Python', 'LlamaIndex'],
  //   links: [{ label: 'Code', href: 'https://github.com/m5a0r7/paper_expert' }],
  // },
];

export const contactFormAction =
  'https://script.google.com/macros/s/AKfycbw_Bu8zVOcXowzgifqtsn5pmxJMOE4uxE1D2kMleIrsOFpwIvfNALZCcOMXeWjT2bSrFw/exec';
