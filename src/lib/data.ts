export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  featured?: boolean;
}

export const impactMetrics = [
  { value: "150k+", label: "Orders Processed", detail: "DingDing platform" },
  { value: "1,000+", label: "Leads Delivered", detail: "Real estate brokers" },
  { value: "0→1", label: "Businesses Built", detail: "From idea to live ops" },
  { value: "1+", label: "Years Ops", detail: "Startup & product work" },
];

export const experience: Experience[] = [
  {
    id: "freelance",
    title: "Independent Builder & Operator",
    company: "Freelance",
    period: "Jun 2025 – Present",
    location: "Gurugram, IN",
    featured: true,
    highlights: [
      "Built and launched DingDing, a hyperlocal food delivery business from 0→1, leading market research, product development, customer acquisition, operations, and customer support.",
      "Leveraged AI-assisted development to build and deploy the mobile application, enabling the business to process 150k+ orders through the platform.",
      "Analyzed customer feedback and operational bottlenecks to improve order fulfillment and enhance user experience across the platform.",
      "Developed a Reddit-based lead discovery system that identified high-intent rental prospects and delivered 1,000+ qualified leads to real estate brokers.",
    ],
  },
  {
    id: "z1tech",
    title: "QA Engineer",
    company: "Z1 Tech",
    period: "Jul 2024 – Jun 2025",
    location: "Gurugram, IN",
    highlights: [
      "Served as a key point of contact between Support, Sales, Product, and Engineering teams, facilitating issue resolution and ensuring smooth cross-functional collaboration.",
      "Collaborated with product and engineering teams to validate new features and support stable product releases.",
      "Designed and executed test scenarios across critical user journeys, identifying issues prior to production deployment.",
    ],
  },
];

export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Strategy",
    skills: [
      "Business Strategy",
      "Market Research",
      "Competitive Analysis",
      "GTM Strategy",
    ],
  },
  {
    category: "Operations",
    skills: [
      "Business Operations",
      "Process Optimization",
      "Project Management",
      "Program Management",
    ],
  },
  {
    category: "Execution",
    skills: [
      "Stakeholder Management",
      "Cross-functional Collaboration",
      "Problem Solving",
      "Initiative Ownership",
    ],
  },
  {
    category: "Analytics",
    skills: ["Data Analysis", "KPI Tracking", "Business Metrics"],
  },
  {
    category: "Tools",
    skills: [
      "Excel",
      "Google Sheets",
      "Notion",
      "Figma",
      "Jira",
      "AI Tools",
    ],
  },
];

export interface Education {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export const education: Education[] = [
  {
    degree: "B.Tech in Computer Science",
    institution: "Galgotias University",
    period: "2020 – 2024",
    score: "CGPA: 8.7",
  },
  {
    degree: "12th Boards",
    institution: "Aatmdeep Vidyalaya",
    period: "2019 – 2020",
    score: "Percentage: 85.2",
  },
  {
    degree: "10th Boards",
    institution: "St. Joseph's School",
    period: "2017 – 2018",
    score: "Percentage: 81.3",
  },
];

export interface Strength {
  icon: "rocket" | "target" | "users" | "chart" | "zap" | "compass";
  title: string;
  description: string;
}

export const strengths: Strength[] = [
  {
    icon: "rocket",
    title: "0→1 Execution",
    description:
      "Built DingDing from scratch — market research, product, acquisition, ops, and support — to 150k+ orders on the platform.",
  },
  {
    icon: "target",
    title: "Growth & Distribution",
    description:
      "Built a Reddit-based lead system that delivered 1,000+ qualified rental leads to real estate brokers.",
  },
  {
    icon: "users",
    title: "Cross-Functional Ops",
    description:
      "Bridged Support, Sales, Product, and Engineering at Z1 Tech — resolving issues and keeping releases stable.",
  },
  {
    icon: "chart",
    title: "Data-Driven Decisions",
    description:
      "Analyze customer feedback, operational bottlenecks, and business metrics to improve fulfillment and UX.",
  },
  {
    icon: "zap",
    title: "AI-Assisted Building",
    description:
      "Use AI tools to ship faster — from mobile apps to internal systems — without waiting on large teams.",
  },
  {
    icon: "compass",
    title: "Initiative Ownership",
    description:
      "Comfortable owning ambiguous problems end-to-end — strategy, execution, and follow-through.",
  },
];

export const navLinks = [
  { href: "#impact", label: "Impact" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#why-me", label: "Why Me" },
  { href: "#contact", label: "Contact" },
];

export const contact = {
  name: "Abhinav Shukla",
  email: "imabhinavxs@gmail.com",
  phone: "+918376819795",
  whatsapp: "https://wa.me/918376819795",
  linkedin: "https://linkedin.com/in/imabhinavxs",
  website: "https://www.imabhinavxs.netlify.app",
  location: "India",
};

export const summary =
  "Founder's Office and Operations professional with experience building and scaling startup initiatives from 0 to 1 across product execution, growth, and business operations.";
