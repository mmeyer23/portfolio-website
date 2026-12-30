export const profile = {
  name: 'Mason Meyer',
  role: 'Systems analyst & solutions engineer',
  location: 'Portland, Oregon',
  email: 'mason.meyer@gmail.com',
  github: 'https://github.com/mmeyer23',
  linkedin: 'https://www.linkedin.com/in/-mason-meyer/',
  headline: 'I turn complex business needs into practical technical systems.',
  introduction:
    'I translate business needs into technical requirements, workflows, integrations, and software solutions. My background combines an M.S. in Computer Science with hands-on development, stakeholder discovery, and business systems experience from evaluation through implementation and adoption.',
};

export const signals = [
  { label: 'Education', value: 'M.S. Computer Science' },
  { label: 'Engagement impact', value: '+65% post-launch' },
  { label: 'Platform scale', value: '2,000+ users' },
  { label: 'Business impact', value: '50% → 80% retention' },
];

export const solutionLifecycle = [
  {
    label: 'Discover',
    detail: 'Stakeholder goals, requirements, and constraints',
  },
  {
    label: 'Map',
    detail: 'Processes, systems, and data flows',
  },
  {
    label: 'Design',
    detail: 'A practical solution and implementation plan',
  },
  {
    label: 'Deliver',
    detail: 'Build, configure, integrate, and deploy',
  },
  {
    label: 'Enable',
    detail: 'Documentation, handoff, and adoption',
  },
];

export const projects = [
  {
    id: 'data-wizard',
    eyebrow: '01 / Safe AI tooling',
    name: 'DataWizard',
    summary:
      'A preview-first workflow that turns natural-language requests into reviewable PostgreSQL seed plans.',
    contribution: 'Maintainer · Full-stack engineer',
    stack: ['React', 'Node.js', 'TypeScript', 'OpenAI', 'PostgreSQL', 'Jest'],
    highlights: [
      'Separated model-generated plans from deterministic SQL rendering and database execution.',
      'Added deterministic policy checks, credential masking, and human approval gates before transactional operations.',
      'Achieved 90% line coverage and 81% branch coverage while maintaining a 375 KiB production bundle.',
    ],
    link: 'https://github.com/mmeyer23/dataWizard',
    linkLabel: 'View repository',
    visual: 'pipeline',
  },
  {
    id: 'legacy-modernizer',
    eyebrow: '02 / Software modernization',
    name: 'Legacy Modernizer',
    summary:
      'An inspectable pipeline for analyzing legacy Fortran and producing structured Python migration guidance.',
    contribution: 'Creator · Systems engineer',
    stack: ['Python', 'FastAPI', 'Pydantic', 'LLMs', 'AST'],
    highlights: [
      'Introduced an intermediate representation between source analysis and code generation to make translation behavior inspectable.',
      'Combined Python AST analysis, typed Pydantic models, deterministic static analysis, and AI-assisted semantic review to identify unsupported constructs, placeholder implementations, and structural and semantic mapping gaps.',
    ],
    link: 'https://github.com/mmeyer23/legacy-code-modernizer',
    linkLabel: 'View repository',
    visual: 'migration',
  },
];

export const experience = [
  {
    dates: '04/2026 - Present',
    company: 'Independent',
    role: 'Technical Consultant (Contract)',
    detail:
      'Partner with small-business clients across health and wellness, agriculture, e-commerce, and medical devices to gather requirements, evaluate solutions, and deliver websites, applications, and business system improvements. Manage discovery through integration, deployment, and handoff, configuring Mailchimp, Resend, Cloudflare, and commerce platforms while providing ongoing consulting and application support.',
  },
  {
    dates: '09/2024 - 04/2026',
    company: 'The Daily Shred',
    role: 'Technical Product Lead',
    detail:
      'Led product strategy, functional requirements, and development roadmaps for a React/Node.js/PostgreSQL platform now serving 2,000+ users. Led a municipal wellness contract from proposal through implementation. Helped redesign leaderboard data access with Redis sorted sets and scheduled synchronization, reducing API response time by approximately 60% and PostgreSQL query load by approximately 80%.',
  },
  {
    dates: '03/2018 - 08/2024',
    company: 'The Forge Fitness Studio',
    role: 'Operations & Business System Manager, Co-Founder',
    detail:
      'Administered Mindbody, analyzed churn, coordinated vendor implementations, and trained staff. Improved monthly member retention from approximately 50% to 80%. Defined and built waitlist notifications, live status displays, and automated reassignment; partnered with FitMetrix engineers on a leaderboard rollout that contributed to a 65% increase in member engagement.',
  },
];

export const capabilities = [
  {
    label: 'Discovery & analysis',
    values:
      'Requirements gathering, stakeholder discovery, process analysis, workflow design, solution design, documentation',
  },
  {
    label: 'Solution delivery',
    values:
      'Software configuration, implementation, API integration, deployment, application support, troubleshooting, training, handoff, adoption',
  },
  {
    label: 'Business systems',
    values:
      'CRM administration, Mindbody, reporting, data analysis, vendor evaluation, Mailchimp, Resend, commerce integrations',
  },
  {
    label: 'Analysis & collaboration tools',
    values: 'Excel, Power BI, Visio, Jira, Agile/Scrum, Git/GitHub',
  },
  {
    label: 'Technical foundation',
    values:
      'Python, JavaScript, TypeScript, HTML, CSS, SQL, React, Node.js, Express, PostgreSQL, MySQL, MongoDB, Pandas',
  },
  {
    label: 'Cloud & operations',
    values:
      'AWS, IAM, Cloudflare, domain infrastructure, deployment, performance optimization',
  },
  {
    label: 'Communication & enablement',
    values:
      'Stakeholder presentations, product demonstrations, technical writing, process documentation, staff training',
  },
  {
    label: 'Credentials',
    values:
      'AWS Certified Cloud Practitioner; Kong Microservices Professional; Atlassian Agile Project Management Professional; PagerDuty DevOps Professional',
  },
  {
    label: 'In progress',
    values: 'AWS Certified Solutions Architect',
  },
  {
    label: 'Education',
    values:
      'M.S. Computer Science, Computing Systems — Western Governors University, 2026; B.S. Exercise Science, Magna Cum Laude — Oregon State University',
  },
  {
    label: 'Publications & presentations',
    values:
      'Database Optimization — Scismic Tech Talk Series, 2024; PodMD: Custom Kubernetes Pod Restart Configurations — Medium, 2024',
  },
];
