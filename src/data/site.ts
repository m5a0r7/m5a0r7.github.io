export const profile = {
  name: 'Mohammad Amin Roohi',
  shortName: 'Amin Roohi',
  role: 'Software & Machine Learning Engineer',
  location: 'Vancouver, BC, Canada',
  email: 'm5a0r7@gmail.com',
  phone: '+1 (236) 979-9944',
  phoneHref: '+12369799944',
  cv: '/CV.pdf',
  photo: '/images/amin.jpg',
  headline: 'I build AI systems that hold up in production.',
  tagline:
    'Software and Machine Learning Engineer with 5+ years architecting scalable backend infrastructure, production-grade AI agents, and high-performance LLM systems.',
  summary: [
    'I design and ship distributed backend services in Python and Kubernetes, and the AI systems that run on top of them — agent pipelines, RAG architectures, and fine-tuned LLMs serving real users.',
    'My work covers the full delivery path: API and data-model design, database and query optimization, container orchestration on GKE, automated CI/CD, and the production monitoring that catches problems before customers do.',
    'I care about the parts that decide whether a system survives contact with production — latency budgets, concurrency and memory behaviour, graceful degradation, and deployment pipelines fast enough that shipping is not a risk.',
  ],
} as const;

export const socials = [
  { label: 'GitHub', href: 'https://github.com/m5a0r7', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohammadaminroohi/', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:m5a0r7@gmail.com', icon: 'mail' },
] as const;

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
] as const;

export const focusAreas = [
  {
    icon: 'agent',
    title: 'AI Agents & LLM Systems',
    description:
      'Multi-agent orchestration, RAG pipelines, and Mixture-of-Experts architectures. Fine-tuning open-source LLMs and serving them under real concurrency and latency constraints.',
  },
  {
    icon: 'server',
    title: 'Backend Architecture',
    description:
      'Distributed services in Django and FastAPI, exposed over GraphQL, REST, gRPC, and SSE. Query optimization, async task pipelines, and caching that keeps response times predictable.',
  },
  {
    icon: 'cloud',
    title: 'Platform & DevOps',
    description:
      'Kubernetes on GKE with ConfigMaps, Secrets, and health probes. CI/CD via GitHub Actions and Cloud Build, plus the observability to run it all with confidence.',
  },
] as const;

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: 'Software Engineer',
    company: 'Relai AI',
    location: 'Maryland, US (Remote)',
    period: 'May 2025 — Present',
    current: true,
    highlights: [
      'Architected scalable AI agent pipelines, integrating a copilot microservice over gRPC and fine-tuning open-source LLMs with Unsloth for domain-specific developer workflows.',
      'Modernized the API layer by introducing Django Strawberry GraphQL alongside existing REST endpoints, secured end to end with OAuth2 credential integration.',
      'Built real-time frontend connectivity on Server-Sent Events (SSE) streaming channels, and managed high-concurrency agent memory through shared Redis pools to prevent session bloat.',
      'Reduced API response latency by 90% through database optimization, resolving N+1 query bottlenecks in the data-access layer.',
      'Automated the CI/CD lifecycle with GitHub Actions and GCP Cloud Build, cutting deployment turnaround from 20 minutes to 5 via build-stage parallelization and caching.',
      'Owned end-to-end Kubernetes deployments and backend feature lifecycles, managing ConfigMaps, Secrets, and health probes to keep availability high and downtime minimal.',
    ],
    stack: ['Python', 'Django', 'GraphQL', 'gRPC', 'SSE', 'Redis', 'Kubernetes', 'GCP'],
  },
  {
    role: 'Co-founder, Software & ML Engineer',
    company: 'Contacti AI',
    location: 'Vancouver, BC',
    period: 'Jan 2023 — May 2025',
    current: false,
    highlights: [
      'Led technical execution of conversational AI products, integrating LLMs, STT/TTS, and enterprise-grade RAG pipelines using multi-agent orchestration and Mixture-of-Experts (MoE) architectures.',
      'Architected a scalable full-stack platform on Django, FastAPI, and Next.js delivering high-performance web applications for complex customer scheduling workflows.',
      'Engineered omni-channel automation by integrating Twilio for real-time voice and chat, synchronized with internal CRMs and third-party webhook tools including Zapier and Make.com.',
    ],
    stack: ['Python', 'FastAPI', 'Next.js', 'LangChain', 'RAG', 'Twilio', 'PostgreSQL'],
  },
  {
    role: 'Software & Machine Learning Engineer',
    company: 'Visionish AI',
    location: 'Vancouver, BC',
    period: 'Aug 2022 — Jan 2023',
    current: false,
    highlights: [
      'Deployed production-grade computer vision models for wildlife detection, achieving over 90% F1-score while optimizing for constraint-heavy, real-time edge inference.',
      'Engineered ETL and automated dataset-scraping pipelines to streamline data ingestion, continuous model training, and vision pipeline scalability.',
    ],
    stack: ['Python', 'PyTorch', 'ONNX', 'Edge Inference', 'ETL'],
  },
  {
    role: 'AI Research Assistant',
    company: 'University of British Columbia',
    location: 'Vancouver, BC',
    period: 'Jan 2021 — Oct 2022',
    current: false,
    highlights: [
      'Authored and open-sourced a safe optimization library, implementing a novel algorithm that accelerated convergence rates from sub-linear to linear.',
      'Engineered data pipelines for the Raven simulator, applying constraint-relaxation methods to validate industrial optimization algorithms under production-like constraints.',
    ],
    stack: ['Python', 'Optimization', 'Numerical Methods', 'Simulation'],
  },
];

export const skillGroups = [
  {
    title: 'Languages & Backend',
    skills: [
      'Python',
      'TypeScript',
      'JavaScript',
      'Rust',
      'Django',
      'FastAPI',
      'GraphQL',
      'gRPC',
      'SSE',
      'Celery',
      'SQLAlchemy',
    ],
  },
  {
    title: 'AI & Machine Learning',
    skills: [
      'LLMs',
      'RAG',
      'AI Agents',
      'Hugging Face',
      'LangChain',
      'LlamaIndex',
      'LangSmith',
      'ONNX',
      'Pinecone',
      'STT / TTS',
    ],
  },
  {
    title: 'Data & DevOps',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Docker',
      'Kubernetes',
      'GKE',
      'GitHub Actions',
      'CI/CD',
      'Cloud Build',
    ],
  },
  {
    title: 'Cloud Platforms',
    skills: ['AWS', 'GCP', 'Azure', 'DigitalOcean'],
  },
] as const;

export const education = [
  {
    degree: 'Master of Applied Science, Electrical & Computer Engineering',
    school: 'University of British Columbia',
    location: 'Vancouver, BC, Canada',
    period: 'Sep 2020 — Oct 2022',
  },
  {
    degree: 'Bachelor of Science, Dual Major in Electrical Engineering & Computer Science',
    school: 'Sharif University of Technology',
    location: 'Tehran, Iran',
    period: 'Sep 2014 — Jul 2019',
  },
] as const;

export const awards = [
  {
    title: 'Second Place, Beeloud Build AI Hackathon',
    detail: '$1K prize · May 2024',
  },
  {
    title: 'NSERC Research Grant',
    detail: '$12K awarded for the NFRF project · Feb 2021',
  },
] as const;

export const languages = ['English', 'Persian (Native)'] as const;

export const contactFormAction =
  'https://script.google.com/macros/s/AKfycbw_Bu8zVOcXowzgifqtsn5pmxJMOE4uxE1D2kMleIrsOFpwIvfNALZCcOMXeWjT2bSrFw/exec';
