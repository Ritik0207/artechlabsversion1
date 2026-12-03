import { ChartColumn, Terminal, Globe, Layers, CodeXml, FileSearch } from 'lucide-react'

export const STIPEND_AMOUNT = '₹25,000'

export const internshipPhases = [
  {
    id: 'phase-1',
    label: 'Phase 1',
    title: 'Foundation & Training',
    months: 'Months 1–3',
    duration: 'First 3 Months',
    compensation: 'Unpaid',
    compensationNote: 'Training & internship phase',
    description:
      'Build your technical foundation, understand development workflows, work on guided assignments, and develop practical skills through structured learning and project-based activities.',
    focusAreas: [
      'Technical fundamentals',
      'Practical assignments',
      'Development tools and workflows',
      'Problem-solving',
      'Guided project experience',
    ],
  },
  {
    id: 'phase-2',
    label: 'Phase 2',
    title: 'Paid Internship',
    months: 'Months 4–6',
    duration: 'Next 3 Months',
    compensation: STIPEND_AMOUNT,
    compensationNote: 'per month',
    description:
      'Candidates who successfully complete the initial three-month phase and meet the required performance criteria may progress to the paid internship phase, where they contribute to practical company projects and take on greater responsibilities.',
    focusAreas: [
      'Real-world project contribution',
      'Advanced technical implementation',
      'Team collaboration',
      'Code quality and best practices',
      'Professional development',
    ],
  },
]

export const progressionNotice =
  'The paid phase is subject to successful completion of the initial three-month phase and performance evaluation. Progression is not automatic.'

export const internshipDomains = [
  {
    id: 'data-analytics',
    title: 'Data Analytics Intern',
    icon: ChartColumn,
    summary: 'Work with real datasets to clean, analyse, and visualise information that supports business decisions.',
    skills: [
      'Excel and spreadsheet analysis',
      'SQL fundamentals',
      'Data cleaning',
      'Power BI / data visualization',
      'Analytical thinking',
    ],
  },
  {
    id: 'python-developer',
    title: 'Python Developer Intern',
    icon: Terminal,
    summary: 'Build backend logic, APIs, and data-driven programs using Python and its ecosystem.',
    skills: [
      'Python programming',
      'Backend fundamentals',
      'API development',
      'Database integration',
      'Practical development',
    ],
  },
  {
    id: 'web-developer',
    title: 'Web Developer Intern',
    icon: Globe,
    summary: 'Create responsive, accessible interfaces and connect them to live data through APIs.',
    skills: [
      'HTML, CSS, JavaScript',
      'React.js',
      'Responsive website development',
      'API integration',
      'Frontend development',
    ],
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer Intern',
    icon: Layers,
    summary: 'Contribute across the stack, from user interface to server logic and database design.',
    skills: [
      'Frontend development',
      'Backend development',
      'Database management',
      'API integration',
      'Full-stack project development',
    ],
  },
  {
    id: 'software-development',
    title: 'Software Development Intern',
    icon: CodeXml,
    summary: 'Learn how professional software is planned, built, tested, and maintained in a team setting.',
    skills: [
      'Programming fundamentals',
      'Software development lifecycle',
      'Debugging',
      'Git and GitHub',
      'Application development',
    ],
  },
  {
    id: 'business-data-research',
    title: 'Business/Data Research Intern',
    icon: FileSearch,
    summary: 'Gather, organise, and report on information that informs business and technical decisions.',
    skills: [
      'Data research',
      'Information gathering',
      'Data organization',
      'Analytical reporting',
      'Documentation',
    ],
  },
]

export const domainOptions = internshipDomains.map(({ id, title }) => ({ value: id, label: title }))

export const durationOptions = [
  { value: '3-months', label: '3 Months', description: 'Phase 1 · Foundation & Training' },
  { value: '6-months', label: '6 Months', description: 'Phase 1 + Phase 2, subject to evaluation' },
]

export const qualificationOptions = [
  { value: 'undergraduate', label: 'Undergraduate (pursuing)' },
  { value: 'undergraduate-final', label: 'Undergraduate (final year)' },
  { value: 'graduate', label: 'Graduate' },
  { value: 'postgraduate', label: 'Postgraduate (pursuing)' },
  { value: 'postgraduate-complete', label: 'Postgraduate' },
  { value: 'diploma', label: 'Diploma' },
  { value: 'other', label: 'Other' },
]

export const whoCanApply = [
  'College students',
  'Final-year students',
  'Recent graduates',
  'Beginners interested in technology',
  'Candidates willing to learn and work on practical assignments',
]

export const applicationSteps = [
  {
    number: '01',
    title: 'Submit Application',
    description: 'Complete the application form with your details, preferred domain, and resume.',
  },
  {
    number: '02',
    title: 'Application Review',
    description: 'Our team reviews your background, skills, and motivation for joining.',
  },
  {
    number: '03',
    title: 'Technical Assessment / Interview',
    description: 'Shortlisted candidates complete an assessment or conversation suited to their domain.',
  },
  {
    number: '04',
    title: 'Selection & Onboarding',
    description: 'Selected candidates receive confirmation and begin onboarding into Phase 1.',
  },
]

export const whyJoin = [
  {
    title: 'Learn through practical projects',
    description: 'Apply concepts on structured assignments and project work rather than theory alone.',
  },
  {
    title: 'Work with modern technologies',
    description: 'Use the languages, frameworks, and tools that current development teams rely on.',
  },
  {
    title: 'Develop problem-solving skills',
    description: 'Learn to break down requirements, reason about trade-offs, and debug with method.',
  },
  {
    title: 'Understand real development workflows',
    description: 'Experience version control, code review, task planning, and iterative delivery.',
  },
  {
    title: 'Collaborate with technical professionals',
    description: 'Work alongside developers and get feedback on how professional work is done.',
  },
  {
    title: 'Build a strong professional portfolio',
    description: 'Leave with documented work that demonstrates what you can actually build.',
  },
]
