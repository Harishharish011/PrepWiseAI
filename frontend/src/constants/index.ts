import type { NavLink, Feature, PricingPlan, Testimonial, FAQ, Stat, InterviewCategory } from '@/types'

export const NAV_LINKS: NavLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const STATS: Stat[] = [
  { value: '50K+', label: 'Active Users' },
  { value: '1M+', label: 'Interviews Completed' },
  { value: '94%', label: 'Success Rate' },
  { value: '4.9/5', label: 'User Rating' },
]

export const FEATURES: Feature[] = [
  {
    icon: 'Brain',
    title: 'AI Interviewer',
    description: 'Advanced AI that adapts questions based on your responses, role, and experience level.',
  },
  {
    icon: 'MessageSquare',
    title: 'Realistic Conversations',
    description: 'Natural dialogue flow that mimics real interview scenarios with follow-up questions.',
  },
  {
    icon: 'BarChart3',
    title: 'Performance Reports',
    description: 'Detailed analytics on your answers, confidence level, and areas for improvement.',
  },
  {
    icon: 'Clock',
    title: 'Interview History',
    description: 'Track your progress over time with complete session recordings and transcripts.',
  },
  {
    icon: 'LayoutDashboard',
    title: 'Analytics Dashboard',
    description: 'Visual insights into your preparation journey with trends and benchmarks.',
  },
  {
    icon: 'Sparkles',
    title: 'Adaptive Questions',
    description: 'Questions that evolve based on your skill level and target role requirements.',
  },
  {
    icon: 'Mic',
    title: 'Voice Support',
    description: 'Practice speaking naturally with upcoming voice interaction capabilities.',
  },
]

export const INTERVIEW_STEPS = [
  {
    step: 1,
    title: 'Configure',
    description: 'Select your role, experience level, and focus areas for a tailored experience.',
  },
  {
    step: 2,
    title: 'Practice',
    description: 'Engage in realistic AI-powered interviews that adapt to your responses.',
  },
  {
    step: 3,
    title: 'Analyze',
    description: 'Receive instant AI analysis of your performance with detailed metrics.',
  },
  {
    step: 4,
    title: 'Improve',
    description: 'Get personalized recommendations and track your progress over time.',
  },
]

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started with AI interview practice.',
    features: [
      '3 interviews per month',
      'Basic AI feedback',
      'Interview history',
      'Email support',
      'Standard question bank',
    ],
    cta: 'Get Started Free',
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/month',
    description: 'For serious professionals who want to ace their interviews.',
    features: [
      'Unlimited interviews',
      'Advanced AI analysis',
      'Performance analytics',
      'Custom question sets',
      'Priority support',
      'Voice interviews',
      'Export reports',
      'Team sharing',
    ],
    highlighted: true,
    cta: 'Start Pro Trial',
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For teams and organizations preparing candidates at scale.',
    features: [
      'Everything in Pro',
      'Custom AI training',
      'Admin dashboard',
      'SSO integration',
      'Dedicated support',
      'API access',
      'Custom branding',
      'Volume discounts',
    ],
    cta: 'Contact Sales',
    badge: 'Coming Soon',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah Chen',
    role: 'Software Engineer',
    company: 'Google',
    content: 'PrepWise AI transformed my interview preparation. The AI feedback was incredibly detailed and helped me identify gaps I never knew existed. Landed my dream job!',
    avatar: 'SC',
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Product Manager',
    company: 'Meta',
    content: 'The adaptive questioning is brilliant. It felt like practicing with a real interviewer who understood exactly what I needed to work on.',
    avatar: 'MJ',
    rating: 5,
  },
  {
    name: 'Priya Patel',
    role: 'Senior Developer',
    company: 'Amazon',
    content: 'I practiced for 2 weeks before my Amazon interview. The performance analytics helped me focus on weak areas. Highly recommend!',
    avatar: 'PP',
    rating: 5,
  },
  {
    name: 'Alex Rivera',
    role: 'Data Scientist',
    company: 'Netflix',
    content: 'The best interview prep tool I have used. The AI asks relevant follow-up questions just like a real interviewer would.',
    avatar: 'AR',
    rating: 5,
  },
  {
    name: 'Emily Watson',
    role: 'Frontend Engineer',
    company: 'Stripe',
    content: 'Incredible how the AI adapts to your experience level. The detailed breakdown after each interview is pure gold.',
    avatar: 'EW',
    rating: 5,
  },
  {
    name: 'David Kim',
    role: 'Engineering Manager',
    company: 'Microsoft',
    content: 'Used this to prepare for my EM interviews. The behavioral question practice was spot-on. Worth every penny of Pro.',
    avatar: 'DK',
    rating: 5,
  },
]

export const FAQS: FAQ[] = [
  {
    question: 'How does the AI interviewer work?',
    answer: 'Our AI interviewer uses advanced language models trained on thousands of real interview scenarios. It adapts questions based on your role, experience, and responses, providing a realistic interview experience with meaningful follow-up questions.',
  },
  {
    question: 'Is the feedback accurate?',
    answer: 'Yes! Our AI provides detailed, actionable feedback on your answers, communication style, and overall performance. The analysis is based on patterns from successful interviews and is continuously improving.',
  },
  {
    question: 'Can I practice for any role?',
    answer: 'Absolutely! PrepWise AI supports interviews for software engineering, product management, data science, design, and many more roles. You can also customize focus areas within each role.',
  },
  {
    question: 'What is included in the free plan?',
    answer: 'The free plan includes 3 interviews per month, basic AI feedback, interview history, and access to the standard question bank. It is a great way to experience PrepWise AI before upgrading.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes, you can cancel your subscription at any time. There are no long-term contracts. If you cancel, you will continue to have access until the end of your current billing period.',
  },
  {
    question: 'Do you offer team plans?',
    answer: 'Yes! Our Enterprise plan is designed for teams and organizations. It includes custom AI training, admin dashboard, SSO integration, and volume discounts. Contact our sales team for details.',
  },
]

export const INTERVIEW_CATEGORIES: InterviewCategory[] = [
  { title: 'Software Engineering', description: 'Algorithms, system design, coding', icon: 'Code2', count: 150, color: 'primary' },
  { title: 'Product Management', description: 'Strategy, metrics, execution', icon: 'Target', count: 85, color: 'accent' },
  { title: 'Data Science', description: 'ML, statistics, analysis', icon: 'Database', count: 70, color: 'primary' },
  { title: 'UX Design', description: 'Process, portfolio, critique', icon: 'Palette', count: 60, color: 'accent' },
  { title: 'DevOps', description: 'Infrastructure, CI/CD, cloud', icon: 'Server', count: 45, color: 'primary' },
  { title: 'Behavioral', description: 'Leadership, teamwork, conflict', icon: 'Users', count: 100, color: 'accent' },
]

export const TRUSTED_COMPANIES = [
  'Google', 'Meta', 'Amazon', 'Microsoft', 'Apple', 'Netflix', 'Stripe', 'Uber'
]

export const AI_CAPABILITIES = [
  'Natural Language Understanding',
  'Adaptive Question Generation',
  'Real-time Sentiment Analysis',
  'Performance Benchmarking',
  'Personalized Feedback',
  'Multi-round Interviews',
]
