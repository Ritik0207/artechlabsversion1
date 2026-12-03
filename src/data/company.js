import { Lightbulb, Eye, Cpu, BookOpen, Handshake, Search, ChartLine, Layers, ShieldCheck, Users, Gem } from 'lucide-react'

export const capabilities = [
  {
    number: '01',
    title: 'Data Intelligence',
    description: 'Transform complex information into meaningful insights that support better decisions.',
  },
  {
    number: '02',
    title: 'Software Engineering',
    description: 'Build reliable, scalable, and purpose-driven software solutions.',
  },
  {
    number: '03',
    title: 'Digital Experiences',
    description: 'Create modern websites and web applications that help businesses grow.',
  },
]

export const approachSteps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business, requirements, challenges, and goals.',
  },
  {
    number: '02',
    title: 'Analyze',
    description: 'Evaluate data, identify opportunities, and define the right technical approach.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Design, engineer, and implement reliable digital solutions.',
  },
  {
    number: '04',
    title: 'Deliver & Improve',
    description: 'Launch, evaluate performance, and continuously improve the solution.',
  },
]

export const differentiators = [
  {
    icon: Search,
    title: 'Business-focused problem solving',
    description: 'We start with the business problem, not the technology, and measure work against real outcomes.',
  },
  {
    icon: ChartLine,
    title: 'Data-driven decision making',
    description: 'Recommendations are grounded in evidence from your data rather than assumptions.',
  },
  {
    icon: Cpu,
    title: 'Modern development practices',
    description: 'Version control, code review, testing, and documented architecture as standard.',
  },
  {
    icon: Layers,
    title: 'Scalable, maintainable solutions',
    description: 'Systems structured to grow with you and remain understandable to future developers.',
  },
  {
    icon: Users,
    title: 'Collaborative development',
    description: 'Regular check-ins, shared visibility, and decisions made together with your team.',
  },
  {
    icon: Gem,
    title: 'Quality and long-term value',
    description: 'We favour durable, well-built work over shortcuts that create problems later.',
  },
]

export const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We look for better ways to solve problems and stay current with how technology is evolving.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'Clear communication on scope, progress, and trade-offs, so there are no surprises.',
  },
  {
    icon: ShieldCheck,
    title: 'Technical Excellence',
    description: 'Careful engineering, sound architecture, and attention to the details that keep systems reliable.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description: 'We invest in learning as a team and in developing the next generation of technologists.',
  },
  {
    icon: Handshake,
    title: 'Customer Focus',
    description: 'We measure success by the value our work creates for the people and businesses we serve.',
  },
]

export const budgetOptions = [
  { value: 'under-1l', label: 'Under ₹1,00,000' },
  { value: '1l-3l', label: '₹1,00,000 – ₹3,00,000' },
  { value: '3l-10l', label: '₹3,00,000 – ₹10,00,000' },
  { value: 'above-10l', label: 'Above ₹10,00,000' },
  { value: 'not-sure', label: 'Not sure yet' },
]
