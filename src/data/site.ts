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
  headline: 'I build AI agents that hold up in production.',
  intro:
    "I'm Amin Roohi, an AI engineer in Vancouver. At Relai AI I built copilot agents and fine-tuned open-source LLMs. Before that I co‑founded Contacti AI and shipped its voice and chat agents.",
  availability: 'Open to AI engineering roles',
  description:
    'Mohammad Amin Roohi is an AI engineer in Vancouver who builds production AI agents: copilot agents and fine-tuned LLMs at Relai AI, voice and chat agents at Contacti AI.',
} as const;

export const socials = [
  { label: 'GitHub', href: 'https://github.com/m5a0r7', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohammadaminroohi/', icon: 'linkedin' },
] as const;

export const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Contact', href: '#contact' },
] as const;

export type SystemNode = {
  name: string;
  detail: string;
  /** Label for the connection into this node from the one above, e.g. 'gRPC'. */
  via?: string;
};

export type Featured = {
  id: string;
  company: string;
  monogram: string;
  role: string;
  location: string;
  start: string;
  end?: string;
  /** What was built, in a few words. */
  title: string;
  summary: string;
  /** HTML is allowed for emphasis (<strong>). */
  highlights: string[];
  impact?: { value: string; label: string }[];
  stack: string[];
  system: { nodes: SystemNode[]; footer: string };
};

/** The two roles the page leads with. */
export const featured: Featured[] = [
  {
    id: 'relai',
    company: 'Relai AI',
    monogram: 'R',
    role: 'Software Engineer',
    location: 'Maryland, US (Remote)',
    start: '2025-05',
    title: 'Copilot agents for developer workflows',
    summary:
      'I designed the AI agent pipelines behind a developer copilot, and the backend that serves them in real time.',
    highlights: [
      'Built the <strong>agent pipelines</strong> and integrated the copilot microservice over gRPC.',
      '<strong>Fine-tuned open-source LLMs</strong> with Unsloth for domain-specific tasks.',
      'Streamed results to the frontend with Server-Sent Events and kept agent memory in shared Redis pools, so sessions stay lean under heavy load.',
      'Added a Strawberry GraphQL API next to the Django REST endpoints, secured with OAuth2.',
      'Owned the Kubernetes deployments on GKE, from ConfigMaps and Secrets to health probes and monitoring.',
    ],
    impact: [
      { value: '90%', label: 'lower API response latency after fixing N+1 query bottlenecks' },
      { value: '4×', label: 'faster deployments, from 20 minutes to 5, with parallel cached builds' },
    ],
    stack: ['Python', 'Django', 'GraphQL', 'gRPC', 'SSE', 'Redis', 'Unsloth', 'Kubernetes', 'GCP'],
    system: {
      nodes: [
        { name: 'Web app', detail: 'Live agent output in the browser' },
        { name: 'API', detail: 'Django with GraphQL, REST and OAuth2', via: 'SSE' },
        { name: 'Copilot service', detail: 'Agent pipelines with shared Redis memory', via: 'gRPC' },
        { name: 'Models', detail: 'Open-source LLMs fine-tuned with Unsloth' },
      ],
      footer: 'Deployed on Kubernetes (GKE)',
    },
  },
  {
    id: 'contacti',
    company: 'Contacti AI',
    monogram: 'C',
    role: 'Co-founder, Software & ML Engineer',
    location: 'Vancouver, BC',
    start: '2023-01',
    end: '2025-05',
    title: 'Voice and chat AI agents',
    summary:
      'As co-founder I led the technical side of our conversational AI products: voice and chat agents built on LLMs, speech and retrieval.',
    highlights: [
      'Combined <strong>LLMs with speech-to-text and text-to-speech</strong> for real-time voice conversations over Twilio.',
      'Built <strong>enterprise RAG pipelines</strong> with multi-agent orchestration and Mixture-of-Experts architectures.',
      'Connected the agents to customer CRMs and webhook automation through Zapier and Make.com.',
      'Architected the scheduling platform on Django, FastAPI and Next.js.',
    ],
    stack: ['Python', 'FastAPI', 'Django', 'Next.js', 'LangChain', 'RAG', 'Twilio', 'PostgreSQL'],
    system: {
      nodes: [
        { name: 'Phone and chat', detail: 'Twilio real-time voice and messaging' },
        { name: 'Speech', detail: 'Speech-to-text in, text-to-speech out' },
        { name: 'Agents', detail: 'Multi-agent orchestration with Mixture of Experts' },
        { name: 'Knowledge', detail: 'Enterprise RAG pipelines' },
      ],
      footer: 'Connected to CRMs, Zapier and Make.com',
    },
  },
];

/** Older experience, shown compactly. */
export const earlier = [
  {
    title: 'Software & ML Engineer',
    org: 'Visionish AI',
    years: '2022 – 2023',
    text: 'Deployed wildlife-detection computer vision models with over 90% F1-score for real-time inference on edge devices.',
  },
  {
    title: 'AI Research Assistant',
    org: 'University of British Columbia',
    years: '2021 – 2022',
    text: 'Built and open-sourced a safe-optimization library whose algorithm converges linearly instead of sub-linearly.',
    link: { label: 'Read the thesis', href: 'https://open.library.ubc.ca/cIRcle/collections/24/items/1.0421375' },
  },
];

export const education = [
  { title: 'M.A.Sc., Electrical & Computer Engineering', org: 'University of British Columbia', years: '2020 – 2022' },
  {
    title: 'B.Sc., Electrical Engineering & Computer Science (dual major)',
    org: 'Sharif University of Technology',
    years: '2014 – 2019',
  },
];

export const awards = [
  { title: 'Second place, Beeloud Build AI Hackathon', org: '$1K prize', years: '2024' },
  { title: 'NSERC research grant', org: '$12K for the NFRF project', years: '2021' },
];

export const toolkit = [
  {
    group: 'Agents & LLMs',
    items: [
      'Multi-agent orchestration',
      'RAG',
      'Fine-tuning with Unsloth',
      'Mixture of Experts',
      'Speech-to-text & text-to-speech',
      'LangChain',
      'LlamaIndex',
      'LangSmith',
      'Hugging Face',
    ],
  },
  {
    group: 'Backend & APIs',
    items: ['Python', 'TypeScript', 'Rust', 'Django', 'FastAPI', 'GraphQL', 'REST', 'gRPC', 'Server-Sent Events', 'OAuth2', 'Next.js'],
  },
  { group: 'Data & ML', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Pinecone', 'ETL pipelines', 'PyTorch', 'ONNX', 'Computer vision'] },
  { group: 'Infrastructure', items: ['Kubernetes (GKE)', 'Docker', 'Celery', 'GitHub Actions', 'Cloud Build', 'GCP', 'AWS', 'Azure'] },
] as const;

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
