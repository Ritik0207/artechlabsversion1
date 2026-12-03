import { ChartColumn, Database, CodeXml, Globe, AppWindow, Workflow } from 'lucide-react'

export const services = [
  {
    id: 'data-analytics',
    number: '01',
    title: 'Data Analytics & Business Intelligence',
    shortTitle: 'Data Analytics & BI',
    icon: ChartColumn,
    visual: 'analytics',
    summary:
      'Turn scattered business data into clear dashboards, reports, and insights your team can act on with confidence.',
    highlights: [
      'Business data analysis',
      'Data visualization',
      'Interactive dashboards',
      'Reporting solutions',
      'Data-driven business insights',
    ],
    description:
      'Most organisations already hold the answers to their biggest questions, spread across spreadsheets, databases, and business tools. We help you bring that information together, analyse it properly, and present it in a form that decision-makers actually use: focused dashboards, dependable reports, and clear analytical findings.',
    problems: [
      'Reports are compiled manually and arrive too late to be useful.',
      'Different teams work from different numbers for the same metric.',
      'Leadership lacks a single, reliable view of business performance.',
      'Valuable data exists but is never analysed in depth.',
    ],
    deliverables: [
      'KPI definition and metric documentation',
      'Interactive business intelligence dashboards',
      'Automated recurring reports',
      'Exploratory and diagnostic analysis',
      'Insight summaries for stakeholders',
    ],
    technologies: ['Power BI', 'Excel', 'SQL', 'Python', 'Pandas', 'Looker Studio'],
  },
  {
    id: 'data-processing',
    number: '02',
    title: 'Data Processing & Management',
    shortTitle: 'Data Processing',
    icon: Database,
    visual: 'pipeline',
    summary:
      'Clean, transform, and organise your data into structured, reliable pipelines that downstream systems can trust.',
    highlights: [
      'Data cleaning',
      'Data transformation',
      'Data integration',
      'Database management',
      'Structured data pipelines',
    ],
    description:
      'Analytics and software are only as good as the data underneath them. We design processes that collect data from multiple sources, standardise and validate it, and store it in well-structured databases, so your information stays consistent, accessible, and ready for use.',
    problems: [
      'Duplicate, incomplete, or inconsistent records across systems.',
      'Data is locked in files, exports, and disconnected tools.',
      'Time is lost preparing data before any analysis can begin.',
      'Databases have grown without structure or documentation.',
    ],
    deliverables: [
      'Data audits and quality assessment',
      'Cleaning and transformation workflows',
      'Source-to-database integration',
      'Database design and optimisation',
      'Scheduled, monitored data pipelines',
    ],
    technologies: ['Python', 'SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'ETL tooling'],
  },
  {
    id: 'software-development',
    number: '03',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    icon: CodeXml,
    visual: 'architecture',
    summary:
      'Purpose-built business software, APIs, and backend systems engineered around the way your organisation works.',
    highlights: [
      'Business software',
      'Custom web applications',
      'Backend development',
      'API development',
      'Database architecture',
    ],
    description:
      'Off-the-shelf tools rarely fit every process. We engineer custom software around your specific workflows, with clean architecture, well-documented APIs, and maintainable code that can evolve as your business grows.',
    problems: [
      'Generic tools force teams into inefficient workarounds.',
      'Critical processes depend on spreadsheets and manual steps.',
      'Existing systems cannot communicate with each other.',
      'Legacy software has become difficult to maintain or extend.',
    ],
    deliverables: [
      'Requirements analysis and solution design',
      'Backend services and business logic',
      'REST API design and development',
      'Database architecture and modelling',
      'Documentation and handover',
    ],
    technologies: ['Node.js', 'Python', 'REST APIs', 'PostgreSQL', 'Git', 'Docker'],
  },
  {
    id: 'website-development',
    number: '04',
    title: 'Website Development',
    shortTitle: 'Websites',
    icon: Globe,
    visual: 'website',
    summary:
      'Fast, responsive, professionally designed websites that represent your business clearly and credibly online.',
    highlights: [
      'Corporate websites',
      'Business websites',
      'Responsive websites',
      'E-commerce solutions',
      'Website redesign',
    ],
    description:
      'Your website is often the first serious interaction someone has with your business. We design and build websites that are structured around your audience, perform well on every device, and are straightforward for your team to maintain.',
    problems: [
      'An outdated website no longer reflects the business.',
      'Pages load slowly or break on mobile devices.',
      'Visitors struggle to find information or get in touch.',
      'The site is difficult to update without a developer.',
    ],
    deliverables: [
      'Information architecture and content structure',
      'Custom visual design',
      'Responsive, accessible front-end build',
      'SEO and performance fundamentals',
      'E-commerce and payment integration',
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript', 'Headless CMS'],
  },
  {
    id: 'web-applications',
    number: '05',
    title: 'Web Application Development',
    shortTitle: 'Web Applications',
    icon: AppWindow,
    visual: 'webapp',
    summary:
      'SaaS platforms, portals, and management systems built for reliability, usability, and long-term scale.',
    highlights: [
      'SaaS platforms',
      'Management systems',
      'Admin dashboards',
      'Workflow applications',
      'Custom business portals',
    ],
    description:
      'From internal management systems to customer-facing platforms, we build web applications with secure authentication, role-based access, and interfaces designed around real user tasks, supported by a backend that is built to scale.',
    problems: [
      'Operations are spread across too many disconnected tools.',
      'Customers or partners need self-service access to information.',
      'Teams need a central place to manage records and workflows.',
      'A product idea needs a dependable technical foundation.',
    ],
    deliverables: [
      'User flows, wireframes, and interface design',
      'Authentication and role-based access control',
      'Admin panels and operational dashboards',
      'Third-party service integrations',
      'Deployment and ongoing improvement',
    ],
    technologies: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'REST APIs', 'Cloud hosting'],
  },
  {
    id: 'business-automation',
    number: '06',
    title: 'Business Automation',
    shortTitle: 'Automation',
    icon: Workflow,
    visual: 'automation',
    summary:
      'Remove repetitive manual work by connecting systems and automating the processes your business runs every day.',
    highlights: [
      'Process automation',
      'Workflow optimization',
      'System integrations',
      'Operational efficiency solutions',
    ],
    description:
      'Repetitive tasks consume time that your team could spend on higher-value work. We map your existing processes, identify what can be automated safely, and connect your systems so information moves between them without manual effort.',
    problems: [
      'Staff re-enter the same information into multiple systems.',
      'Approvals and hand-offs depend on email and reminders.',
      'Routine reports and notifications are produced manually.',
      'Errors creep in through repetitive copy-and-paste work.',
    ],
    deliverables: [
      'Process mapping and automation assessment',
      'Automated workflows and scheduled jobs',
      'API-based system integrations',
      'Automated notifications and reporting',
      'Monitoring and exception handling',
    ],
    technologies: ['Python', 'Node.js', 'Webhooks', 'REST APIs', 'Cron jobs', 'Google Workspace APIs'],
  },
]

export const serviceOptions = services.map(({ id, title }) => ({ value: id, label: title }))
