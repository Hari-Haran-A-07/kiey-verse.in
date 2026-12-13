export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface ColorTheme {
  primary: string;
  glow: string;
  border: string;
  bgSubtle: string;
  gradient: string;
  name: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  colorName: 'purple' | 'cyan' | 'blue' | 'lime' | 'orange' | 'magenta' | 'violet';
  color: string;
  glowColor: string;
  borderColor: string;
  bgSubtle: string;
  icon: string;
  capabilities: string[];
  deliverables: string[];
  businessValue: string;
}

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  title: string;
  bio: string;
  quote: string;
  experienceHighlight: string;
  image: string;
  specializations: string[];
  linkedin?: string;
  accentColor: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  metrics: string;
  capabilities: string[];
}

export interface RecruitmentStep {
  step: string;
  title: string;
  description: string;
  detail: string;
  color: string;
  icon: string;
}

export interface StrategicStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
  icon: string;
}

export interface LearningStep {
  step: string;
  title: string;
  description: string;
  badge: string;
  icon: string;
}

export interface MetricItem {
  value: string;
  suffix?: string;
  label: string;
  sublabel: string;
  description: string;
  color: string;
}

export interface InsightItem {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  date: string;
  color: string;
  tags: string[];
  highlights?: string[];
  content?: string[];
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}
