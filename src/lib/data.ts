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
  { value: "1,200+", label: "Bugs Identified", detail: "Across all testing cycles" },
  { value: "100+", label: "Test Cases Written", detail: "Regression & integration suites" },
  { value: "1.5", label: "Years Experience", detail: "Manual & automation QA" },
  { value: "30%", label: "Time Saved", detail: "Via automation suites" },
  { value: "1L+", label: "Orders Tested", detail: "Live production scale" },
  { value: "25%", label: "Coverage Increase", detail: "API & integration testing" },
];

export const experience: Experience[] = [
  {
    id: "bento",
    title: "QA Engineer",
    company: "Bento Kaisaki Pvt Ltd (Freelance)",
    period: "Jun 2025 – Jun 2026",
    location: "Gurugram, IN",
    featured: true,
    highlights: [
      "Owned end-to-end manual QA — test case design, regression testing, and release sign-off — for a product scaling to 500–600 daily active users and 1 lakh+ processed orders.",
      "Identified 500+ bugs across testing cycles, including critical issues affecting order accuracy, payment flow, and app stability.",
      "Executed API testing via Postman and frontend debugging with browser DevTools, validating backend responses to capture 15% more data consistency issues before production.",
      "Leveraged AI tools like Cursor to build automation suites for happy path and business operations using Selenium WebDriver and Appium, reducing regression testing time by 30%.",
    ],
  },
  {
    id: "z1tech",
    title: "Junior Analyst I – QA",
    company: "Z1 Tech",
    period: "Jul 2024 – Jun 2025",
    location: "Gurugram, IN",
    highlights: [
      "Manually tested frontend and backend panels for 4+ ad tech products including ad players and banner ads, ensuring 100% feature alignment with design specs.",
      "Identified and tracked 700+ bugs and usability issues, helping improve product quality, reliability, and user experience.",
      "Designed and executed 100+ test cases and regression suites, validating programmatic ads, VAST/VPAID, and GAM inventory.",
      "Used Postman for API testing and frontend debugging with browser DevTools, increasing overall test coverage by 25% across core system integration points.",
    ],
  },
];

export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Testing",
    skills: [
      "Functional Testing",
      "Regression Testing",
      "Integration Testing",
      "Test Plans",
      "Test Cases",
      "Bug Tracking",
      "API Testing",
    ],
  },
  {
    category: "Tools",
    skills: [
      "Selenium WebDriver",
      "Appium",
      "Playwright",
      "Postman",
      "Jira",
      "TestRail",
      "Bugzilla",
      "Git & GitHub",
    ],
  },
  {
    category: "Technical",
    skills: [
      "Python",
      "SQL",
      "GenAI / Cursor",
      "Agile / Scrum",
      "Kanban",
    ],
  },
  {
    category: "Analytics",
    skills: [
      "Excel",
      "Google Sheets",
      "KPI Tracking",
      "Data Analysis",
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
    score: "85.2%",
  },
  {
    degree: "10th Boards",
    institution: "St. Joseph's School",
    period: "2017 – 2018",
    score: "81.3%",
  },
];

export interface Strength {
  icon: "bug" | "clipboard" | "zap" | "bot" | "shield" | "users" | "search";
  title: string;
  description: string;
}

export const strengths: Strength[] = [
  {
    icon: "bug",
    title: "Bug Hunter",
    description:
      "1,200+ bugs identified across web and mobile — from critical payment failures to subtle UI edge cases others miss.",
  },
  {
    icon: "clipboard",
    title: "Test Planning",
    description:
      "Skilled at writing test plans, designing test cases, and building regression suites that cover real user flows.",
  },
  {
    icon: "zap",
    title: "Automation",
    description:
      "Built automation suites with Selenium, Appium, and Playwright — reducing regression testing time by 30%.",
  },
  {
    icon: "bot",
    title: "AI-Assisted QA",
    description:
      "Use Cursor and GenAI tools to accelerate test case generation, automation scripting, and edge case discovery.",
  },
  {
    icon: "shield",
    title: "Release Sign-Off",
    description:
      "Owned release sign-off for a live product processing 1 lakh+ orders — nothing ships without thorough validation.",
  },
  {
    icon: "search",
    title: "API & Integration Testing",
    description:
      "Postman for API validation, DevTools for frontend debugging — increased test coverage by 25% at Z1 Tech.",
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
  phone: "+91 8376819795",
  whatsapp: "https://wa.me/918376819795",
  linkedin: "https://linkedin.com/in/imabhinavxs",
  location: "Gurugram, India",
};

export const summary =
  "QA Engineer with 1.5 years of experience in manual and automation testing across web and mobile. Skilled at writing test plans, finding edge cases, and collaborating with dev teams to ship bug-free software.";
