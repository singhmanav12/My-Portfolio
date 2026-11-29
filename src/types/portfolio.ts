export interface TechChip {
  name: string;
  icon: string;
}

export interface ButtonConfig {
  text: string;
  link: string;
}

export interface HeroData {
  name: string;
  role: string;
  description: string;
  buttons: {
    primary: ButtonConfig;
    secondary: ButtonConfig;
  };
  techChips: TechChip[];
  photo?: string;
  photoPlaceholder: string;
  backgroundText: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectItem {
  name: string;
  category: string;
  description: string;
  status?: string;
  features?: ProjectFeature[];
  tech: string[];
  image?: string;
  imageBadge?: 'dark' | 'light';
  imagePlaceholder: string;
  link: string;
  github?: string;
}

export interface StatItem {
  value: string;
  label: string;
  target?: string;
}

export interface AboutFocusArea {
  title: string;
  description: string;
}

export interface AboutDetailData {
  headline: string;
  subheadline: string;
  photo?: string;
  story: string[];
  education: {
    degree: string;
    institution: string;
    period: string;
    highlights: string;
  };
  focusAreas: AboutFocusArea[];
  beyondCode: string;
}

export interface AboutData {
  text: string;
  stats: StatItem[];
  quote: string;
  detail: AboutDetailData;
}

export interface ToolkitData {
  [category: string]: string[];
}

export interface ExperienceItem {
  year: string;
  title: string;
  company: string;
  location?: string;
  type?: string;
  description: string;
  responsibilities?: string[];
  highlights?: string[];
  tags?: string[];
  certificateImage?: string;
  link?: string;
}

export interface AchievementItem {
  year: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  tags?: string[];
  certificateImage?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issuerLogo?: string;
  category: string;
  issueDate: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
  description: string;
  skills?: string[];
}

export interface ContactData {
  heading: string;
  subheading: string;
  email: string;
  formspreeEndpoint: string;
  github: string;
  linkedin: string;
  x: string;
}

export interface PortfolioData {
  hero: HeroData;
  projects: ProjectItem[];
  about: AboutData;
  toolkit: ToolkitData;
  experience: ExperienceItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
  learning: string[];
  contact: ContactData;
}

