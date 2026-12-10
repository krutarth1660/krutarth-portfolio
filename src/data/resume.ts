export interface CompetencyGroup {
  category: string;
  accent: string;
  summary: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  badge?: string;
  note?: string;
  tracks: {
    title?: string;
    bullets: { label: string; detail: string }[];
  }[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  score: string;
  coursework?: string[];
}

export interface ProjectDetail {
  slug: string;
  title: string;
  category: string;
  company: string;
  period: string;
  role: string;
  impact: string;
  description: string;
  languagesUsed: string[];
  stack: string[];
  architecture: string;
  keyFeatures: string[];
  securityMeasures: string[];
}

export const RESUME = {
  name: 'KRUTARTH M. VISAVADIYA',
  shortName: 'Krutarth Visavadiya',
  headline: 'Full-Stack Software Engineer · IT Infrastructure Specialist',
  location: 'Gujarat, India',
  phone: '+91 97255 85367',
  email: 'krutarthvisavadiya@gmail.com',
  github: 'https://github.com/krutarth1660',
  githubHandle: 'github.com/krutarth1660',
  linkedin: 'https://www.linkedin.com/in/krutarth-visavadiya-257126340',
  linkedinHandle: 'linkedin.com/in/krutarth-visavadiya-257126340',
  stats: [
    { label: 'Enterprise Experience', value: '14+ Months' },
    { label: 'B.Sc. IT (Cyber Security)', value: '8.21 CGPA' },
    { label: 'Page-Load Latency Cut', value: '40% Faster' },
    { label: 'Critical Release Defects', value: 'Zero' },
  ],
  profile:
    'Results-driven Full-Stack Engineer and IT Infrastructure Specialist with 14+ months of enterprise-grade experience building scalable web platforms and managing end-to-end IT operations. Holds a B.Sc. in Information Technology (Cyber Security) with a strong academic record (CGPA 8.21). Expertise spans the complete software delivery lifecycle — from architecting RESTful and GraphQL APIs to deploying secure, production-ready applications — alongside proven capability in network administration, hardware support, and enterprise system management. Recognized for translating complex technical requirements into clean, maintainable code while maintaining zero critical defects across all client releases.',
  competencies: [
    {
      category: 'Languages',
      accent: 'from-rose-400 to-amber-300',
      summary: 'Strongly-typed frontend/backend logic, custom PHP engines, and semantic web markup.',
      items: ['TypeScript', 'JavaScript', 'PHP', 'HTML5', 'CSS3'],
    },
    {
      category: 'Frontend',
      accent: 'from-amber-300 to-emerald-300',
      summary: 'Modular component systems, SSR/SSG apps, custom hooks, and responsive utility styling.',
      items: ['React.js', 'Next.js', 'Tailwind CSS', 'SCSS'],
    },
    {
      category: 'Backend',
      accent: 'from-emerald-300 to-cyan-400',
      summary: 'RESTful & GraphQL API design, custom MVC routing, and multi-role server workflows.',
      items: ['Node.js', 'Express.js', 'Custom PHP MVC', 'GraphQL'],
    },
    {
      category: 'Databases',
      accent: 'from-cyan-400 to-blue-400',
      summary: 'Relational & NoSQL schema design, migrations, and type-safe ORM transactions.',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma ORM'],
    },
    {
      category: 'CMS',
      accent: 'from-blue-400 to-indigo-400',
      summary: 'Decoupled headless content pipelines enabling real-time editorial publishing.',
      items: ['Strapi', 'Sanity', 'Headless Architecture'],
    },
    {
      category: 'Security',
      accent: 'from-indigo-400 to-purple-400',
      summary: 'Hardened auth, role-based access control, and OWASP Top 10 vulnerability mitigation.',
      items: ['OWASP Top 10', 'JWT', 'RBAC', 'Secure Coding'],
    },
    {
      category: 'IT Support',
      accent: 'from-purple-400 to-pink-400',
      summary: 'Enterprise networking, hospitality/POS systems, and hardware/access control operations.',
      items: ['LAN/Wi-Fi', 'PMS', 'POS', 'Onity KCS', 'IP Config'],
    },
    {
      category: 'Tooling',
      accent: 'from-pink-400 to-rose-400',
      summary: 'Version control, Linux server administration, local stacks, and Agile delivery.',
      items: ['Git', 'GitHub', 'Linux', 'XAMPP', 'phpMyAdmin', 'Agile'],
    },
  ] as CompetencyGroup[],
  experience: [
    {
      company: 'TheDigitalJams',
      role: 'Full-Stack Software Engineer',
      period: 'Jan 2026 – Present',
      location: 'Gujarat, India',
      badge: 'Current Role',
      tracks: [
        {
          bullets: [
            {
              label: 'Platform Engineering',
              detail:
                'Spearheaded full-stack development of a production-grade ed-tech platform featuring real-time chat, course streaming, digital libraries, and structured Sanatan educational modules used by active learners.',
            },
            {
              label: 'Custom Framework',
              detail:
                'Co-architected a lightweight PHP MVC + vanilla JS application engine backed by MySQL, delivering a 40% reduction in page-load latency and eliminating third-party dependency overhead.',
            },
            {
              label: 'API & CMS Integration',
              detail:
                'Engineered RESTful and GraphQL API layers integrating Strapi and Sanity headless CMS pipelines into Next.js / Tailwind CSS frontends, enabling non-technical editors to publish content in real-time.',
            },
            {
              label: 'Security Implementation',
              detail:
                'Applied OWASP Top 10 mitigations, JWT token authentication, and role-based access control (RBAC) across all application layers, achieving zero critical vulnerabilities in production releases.',
            },
            {
              label: 'Technical Leadership',
              detail:
                'Owned code review cycles, schema migration planning, and CI/CD deployment workflows for live enterprise environments serving multi-role user bases.',
            },
          ],
        },
      ],
    },
    {
      company: 'Codage Habitation',
      role: 'Full-Stack Developer Intern · Software Trainee',
      period: 'Jan 2025 – Dec 2025',
      location: 'Gujarat, India',
      badge: 'Promoted',
      note: 'Promoted from Software Trainee (Jan–Jun 2025) to Full-Stack Developer Intern (Jul–Dec 2025) based on performance.',
      tracks: [
        {
          title: 'Software Development',
          bullets: [
            {
              label: 'Full-Stack Engineering',
              detail:
                'Contributed to multi-client web applications using React.js, TypeScript, Node.js, Express.js, and PostgreSQL/MySQL, delivering features across frontend, backend, and data-layer tiers.',
            },
            {
              label: 'UI Optimization',
              detail:
                'Refactored legacy interfaces into modular React.js component libraries with custom hooks and optimized state management, measurably improving page responsiveness and UX scores.',
            },
            {
              label: 'API & Data Layer',
              detail:
                'Designed and implemented RESTful endpoints with Prisma ORM and MongoDB, enforcing strict data validation, error handling, and transactional integrity standards.',
            },
            {
              label: 'QA & Code Quality',
              detail:
                'Executed systematic cross-browser testing and peer code reviews, maintaining zero critical defects across all client project deliverables.',
            },
          ],
        },
        {
          title: 'IT Support & Infrastructure',
          bullets: [
            {
              label: 'Hardware & Desktop Support',
              detail:
                'Resolved desktop and laptop hardware/software issues; installed, configured, and supported printers and scanners across the organization.',
            },
            {
              label: 'Network Administration',
              detail:
                'Diagnosed and resolved LAN, Wi-Fi, and internet connectivity faults; configured IP addresses and maintained reliable network infrastructure for all departments.',
            },
            {
              label: 'Enterprise System Support',
              detail:
                'Administered Microsoft Outlook and email clients; provided operational support for PMS (Property Management System), POS (Point of Sale), and Onity Key Card access control systems.',
            },
            {
              label: 'System Administration',
              detail:
                'Managed software installation, updates, and patch cycles; performed server and network maintenance tasks to ensure high system availability.',
            },
            {
              label: 'IT Operations',
              detail:
                'Maintained IT inventory records, coordinated vendor relationships for hardware procurement and service contracts, handled user complaints, and produced daily IT issue reports for management review.',
            },
          ],
        },
      ],
    },
  ] as ExperienceItem[],
  projects: [
    {
      slug: 'ed-tech-learning-platform',
      title: 'Production Ed-Tech Learning Platform',
      category: 'Full-Stack Web Platform',
      company: 'TheDigitalJams',
      period: 'Jan 2026 – Present',
      role: 'Full-Stack Software Engineer',
      impact: 'Real-time Chat · Course Streaming · Zero Critical Vulns',
      description:
        'Spearheaded full-stack development of a production-grade ed-tech platform featuring real-time chat, course streaming, digital libraries, and structured Sanatan educational modules used by active learners.',
      languagesUsed: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
      stack: ['Next.js', 'React.js', 'Tailwind CSS', 'GraphQL', 'Node.js', 'JWT', 'RBAC'],
      architecture:
        'Multi-role Next.js frontend communicating with GraphQL and RESTful API layers, backed by structured relational schemas and real-time messaging channels.',
      keyFeatures: [
        'Real-time learner chat and interactive course streaming modules',
        'Structured digital libraries and Sanatan educational curriculum views',
        'Multi-role dashboards for learners, instructors, and administrators',
        'CI/CD deployment workflows and schema migration planning',
      ],
      securityMeasures: [
        'OWASP Top 10 mitigations across all application endpoints',
        'Stateless JWT authentication with role-based access control (RBAC)',
        'Zero critical vulnerabilities verified across production releases',
      ],
    },
    {
      slug: 'custom-php-mvc-engine',
      title: 'Custom PHP MVC + Vanilla JS Engine',
      category: 'Framework & Performance Architecture',
      company: 'TheDigitalJams',
      period: 'Jan 2026 – Present',
      role: 'Co-Architect & Full-Stack Engineer',
      impact: '40% Reduction in Page-Load Latency',
      description:
        'Co-architected a lightweight PHP MVC + vanilla JS application engine backed by MySQL, delivering a 40% reduction in page-load latency and eliminating third-party dependency overhead.',
      languagesUsed: ['PHP', 'JavaScript', 'SQL', 'HTML5', 'CSS3'],
      stack: ['Custom PHP MVC', 'Vanilla JS', 'MySQL', 'XAMPP', 'phpMyAdmin'],
      architecture:
        'Zero-bloat Model-View-Controller router and request lifecycle engineered in pure PHP with prepared MySQL statements and modular vanilla JavaScript controllers.',
      keyFeatures: [
        'Custom routing, controller dispatch, and lightweight view rendering',
        'Zero external framework bloat for ultra-fast cold starts',
        'Optimized MySQL query layer and connection handling',
        'Clean separation of business logic, data models, and templates',
      ],
      securityMeasures: [
        'Parameterized SQL queries preventing injection attacks',
        'Input sanitization and strict output escaping across views',
        'Role-aware route guards and secure session handling',
      ],
    },
    {
      slug: 'headless-cms-publishing-pipeline',
      title: 'Headless CMS & GraphQL Publishing Pipeline',
      category: 'API & Content Infrastructure',
      company: 'TheDigitalJams',
      period: 'Jan 2026 – Present',
      role: 'API & Frontend Integration Lead',
      impact: 'Real-Time Editorial Publishing',
      description:
        'Engineered RESTful and GraphQL API layers integrating Strapi and Sanity headless CMS pipelines into Next.js / Tailwind CSS frontends, enabling non-technical editors to publish content in real-time.',
      languagesUsed: ['TypeScript', 'JavaScript', 'GraphQL'],
      stack: ['Strapi', 'Sanity', 'Next.js', 'Tailwind CSS', 'REST APIs', 'GraphQL'],
      architecture:
        'Decoupled content modeling in Strapi and Sanity exposed via typed GraphQL/REST endpoints, consumed by Next.js pages with dynamic revalidation.',
      keyFeatures: [
        'Unified RESTful and GraphQL data-fetching layers',
        'Instant publishing workflow for non-technical editorial teams',
        'Reusable Tailwind CSS content blocks mapped to CMS schemas',
        'Type-safe content contracts between CMS and Next.js frontend',
      ],
      securityMeasures: [
        'Scoped API tokens and role-restricted editorial permissions',
        'Strict schema validation before frontend hydration',
      ],
    },
    {
      slug: 'multi-client-react-node-suite',
      title: 'Multi-Client Full-Stack Web Applications',
      category: 'Client Engineering & UI Modernization',
      company: 'Codage Habitation',
      period: 'Jan 2025 – Dec 2025',
      role: 'Full-Stack Developer Intern (Promoted from Trainee)',
      impact: 'Zero Critical Defects · Measurable UX & Speed Gains',
      description:
        'Delivered multi-client web applications across frontend, backend, and database tiers, refactoring legacy interfaces into modular React.js component libraries with custom hooks and Prisma/MongoDB APIs.',
      languagesUsed: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS'],
      stack: ['React.js', 'Node.js', 'Express.js', 'Prisma ORM', 'PostgreSQL', 'MongoDB'],
      architecture:
        'Modular React.js frontend with custom hooks and optimized state management paired with Express.js REST services using Prisma ORM and MongoDB.',
      keyFeatures: [
        'Refactored legacy UIs into reusable React.js component libraries',
        'Transactional RESTful endpoints with strict payload validation',
        'Cross-browser QA testing and peer code review workflows',
        'Maintained zero critical defects across all client deliverables',
      ],
      securityMeasures: [
        'Strict server-side data validation and structured error handling',
        'Transactional integrity safeguards in Prisma ORM & MongoDB',
      ],
    },
    {
      slug: 'enterprise-it-network-operations',
      title: 'Enterprise IT Infrastructure & Network Operations',
      category: 'IT Infrastructure & Systems Administration',
      company: 'Codage Habitation',
      period: 'Jan 2025 – Dec 2025',
      role: 'IT Support & Infrastructure Specialist',
      impact: 'High System Availability · Multi-Department Support',
      description:
        'Managed end-to-end IT operations including LAN/Wi-Fi network administration, IP configuration, desktop/printer hardware support, server patch cycles, and enterprise PMS, POS, and Onity Key Card systems.',
      languagesUsed: ['Networking / IP Config', 'Linux', 'System Admin'],
      stack: ['LAN/Wi-Fi', 'PMS', 'POS', 'Onity KCS', 'Microsoft Outlook', 'Linux'],
      architecture:
        'Structured departmental network topology with managed IP allocation, scheduled server/software patching, and vendor-coordinated hardware lifecycle management.',
      keyFeatures: [
        'Diagnosed and resolved LAN, Wi-Fi, and connectivity faults across departments',
        'Operational support for PMS, POS, and Onity Key Card access control systems',
        'Administered Microsoft Outlook, email clients, printers, and scanners',
        'Maintained IT inventory, vendor procurement, and daily management issue reports',
      ],
      securityMeasures: [
        'Access control maintenance via Onity Key Card Systems (KCS)',
        'Consistent OS/software patch cycles and network fault isolation',
      ],
    },
  ] as ProjectDetail[],
  education: [
    {
      institution: 'Ganpat University',
      degree: 'B.Sc. Information Technology — Cyber Security',
      period: 'May 2026',
      score: 'CGPA: 8.21 / 10.0',
      coursework: [
        'Web Application Security',
        'Network & Infrastructure Security',
        'Secure Software Engineering',
        'Database Systems & Design',
        'Object-Oriented Architecture',
      ],
    },
    {
      institution: 'Shakti Vidhyalaya',
      degree: 'Higher Secondary Certificate (12th Commerce)',
      period: 'March 2023',
      score: '55.97 PR',
    },
  ] as EducationItem[],
};
