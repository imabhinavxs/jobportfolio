export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  role: string;
  outcome: string[];
  learned: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  /** How the screenshot fills its frame — use "contain" for full UI captures */
  imageFit?: "cover" | "contain";
  links: ProjectLink[];
}

export const impactMetrics = [
  { value: "4", label: "Products Launched", detail: "From idea to live" },
  { value: "1.5L+", label: "Orders Processed", detail: "DingDing, live ops" },
  { value: "400+", label: "Active Users", detail: "Real retention" },
  { value: "Live", label: "Revenue", detail: "Real transactions" },
  { value: "1000+", label: "Leads Generated", detail: "Organic distribution" },
  { value: "12+", label: "Experiments Run", detail: "Tested & iterated" },
];

export const projects: Project[] = [
  {
    id: "dingding",
    title: "DingDing",
    subtitle: "Hyperlocal homestyle food delivery",
    problem:
      "Office workers in Gurgaon wanted affordable, homestyle meals — but existing apps were expensive, impersonal, and slow to serve hyperlocal demand.",
    solution:
      "Built and operated a full food delivery platform connecting home cooks with nearby customers. Owned product, operations, user acquisition, and day-to-day execution.",
    role: "Product lead — owned roadmap, growth, ops, customer support, and QA. Ran the entire loop from cook onboarding to order fulfillment.",
    outcome: [
      "1.5L+ orders delivered",
      "400–500 monthly active users",
      "Live on Google Play & App Store",
      "Real revenue through daily transactions",
    ],
    learned:
      "Retention beats acquisition. Supply quality (cooks) matters more than features. Talking to users daily surfaces problems no dashboard will show you.",
    featured: true,
    imageFit: "contain",
    image:
      "https://firebasestorage.googleapis.com/v0/b/dingding-40c71.firebasestorage.app/o/WhatsApp%20Image%202026-06-14%20at%2021.53.01.jpeg?alt=media&token=2706a3b4-425b-415d-b17a-735c9ba2bfdc",
    imageAlt: "DingDing — homestyle food delivery in Gurgaon",
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.dingding.app",
      },
      {
        label: "App Store",
        url: "https://apps.apple.com/in/app/dingding-daily/id6749398767",
      },
    ],
  },
  {
    id: "elevnrooms",
    title: "Elevnrooms",
    subtitle: "Rental lead generation for Gurgaon brokers",
    problem:
      "Property brokers in Gurgaon needed a steady stream of qualified rental leads — but paid ads were expensive and most listing sites diluted intent.",
    solution:
      "Launched a focused rental discovery platform that captures high-intent leads and routes them directly to brokers. Drove traffic through organic channels where renters already search.",
    role: "Product & growth — product design, landing pages, lead capture flow, and distribution via Reddit and Facebook communities.",
    outcome: [
      "Live lead-gen funnel serving Gurgaon brokers",
      "Organic traffic from Reddit & Facebook",
      "Qualified renter inquiries captured daily",
    ],
    learned:
      "Distribution is half the product. The best MVP is one that meets users where they already are — not one with the most features.",
    imageFit: "contain",
    image:
      "https://firebasestorage.googleapis.com/v0/b/dingding-40c71.firebasestorage.app/o/WhatsApp%20Image%202026-06-14%20at%2021.25.20.jpeg?alt=media&token=f308a6db-a92a-40d6-9ec7-9e4606111231",
    imageAlt: "Elevnrooms landing page for Gurgaon room rentals",
    links: [{ label: "Visit site", url: "https://elevnrooms.vercel.app/" }],
  },
  {
    id: "furhood",
    title: "Furhood",
    subtitle: "Premium pet food delivery",
    problem:
      "Pet owners in premium Gurgaon neighborhoods needed reliable pet food delivery — but existing options lacked convenience and predictable replenishment.",
    solution:
      "Built an ecommerce experience with a predictive refill model so pet owners never run out. Validated demand in a hyperlocal niche before scaling.",
    role: "Product builder — market research, MVP development, payment integration, and go-to-market for a premium local audience.",
    outcome: [
      "End-to-end ecommerce flow live",
      "Payment processing via Razorpay",
      "Hyperlocal targeting for DLF / Golf Course Road",
    ],
    learned:
      "Niche beats broad at early stage. A tight geographic focus lets you learn faster and talk to every customer personally.",
    imageFit: "contain",
    image:
      "https://firebasestorage.googleapis.com/v0/b/dingding-40c71.firebasestorage.app/o/WhatsApp%20Image%202026-06-14%20at%2021.27.52.jpeg?alt=media&token=9f82ce3c-4360-4e70-bd61-f1d7fc573363",
    imageAlt: "Furhood pet food delivery landing page",
    links: [{ label: "Visit site", url: "https://furhood.vercel.app/" }],
  },
  {
    id: "dincharya",
    title: "Dincharya",
    subtitle: "Personal operations system",
    problem:
      "Running multiple products solo meant constant context-switching — tasks, priorities, and follow-ups were scattered across notes and memory.",
    solution:
      "Built a personal daily operations tool to structure routines, track priorities, and maintain execution discipline across parallel projects.",
    role: "Solo builder — identified the workflow gap, designed the system, and shipped it for my own daily use.",
    outcome: [
      "Daily use across all active projects",
      "Reduced missed follow-ups and context loss",
      "Proof of building tools to solve real workflow problems",
    ],
    learned:
      "The best internal tools come from your own pain. If you need it to operate, build it — dogfood everything.",
    imageFit: "contain",
    image:
      "https://firebasestorage.googleapis.com/v0/b/dingding-40c71.firebasestorage.app/o/WhatsApp%20Image%202026-06-14%20at%2021.29.35.jpeg?alt=media&token=8030ad3e-6c73-4781-bba8-bf0984d25bb0",
    imageAlt: "Dincharya daily operations tracker",
    links: [{ label: "Visit site", url: "https://dincharya-iota.vercel.app/" }],
  },
];

export interface JourneyMilestone {
  period: string;
  title: string;
  description: string;
  highlight?: string;
}

export const journey: JourneyMilestone[] = [
  {
    period: "2024",
    title: "QA & Product Testing",
    description:
      "Started in quality assurance — learning to break products, document edge cases, and think from the user's perspective. Built a foundation in rigor, attention to detail, and shipping quality.",
    highlight: "Quality mindset",
  },
  {
    period: "2025",
    title: "First Products & Experiments",
    description:
      "Moved from testing others' products to building my own. Started running rapid experiments — real estate lead gen, niche ecommerce, internal tools — learning what works by shipping, not planning.",
    highlight: "Builder instinct",
  },
  {
    period: "2025 – May '26",
    title: "DingDing — Live Operations",
    description:
      "Launched and operated a live food delivery platform. Acquired users, managed supply (home cooks), processed 1.5L+ orders, handled customer issues, and iterated based on real feedback every day.",
    highlight: "Hands-on product work",
  },
  {
    period: "2025 – 2026",
    title: "AI-Powered Execution",
    description:
      "Adopted AI tools (Cursor, Claude, ChatGPT) to compress build cycles from weeks to days. Shipped multiple MVPs — proving that one person with the right tools can move like a small team.",
    highlight: "10x speed",
  },
  {
    period: "Now",
    title: "What's Next",
    description:
      "Ready to bring hands-on experience to a team building something meaningful — owning problems, talking to users, and shipping what matters, wherever the role takes me.",
    highlight: "Next chapter",
  },
];

export interface Strength {
  icon: "brain" | "users" | "zap" | "sparkles" | "shield" | "message" | "compass";
  title: string;
  description: string;
}

export const strengths: Strength[] = [
  {
    icon: "brain",
    title: "Product Thinking",
    description:
      "I don't just build — I ask why. Every project starts with the problem, the user, and the simplest path to validation.",
  },
  {
    icon: "users",
    title: "User Understanding",
    description:
      "I've talked to hundreds of customers across food delivery, rentals, and ecommerce. Real conversations, not survey data.",
  },
  {
    icon: "zap",
    title: "Rapid Execution",
    description:
      "Idea to live product in days, not months. I move fast, ship early, and iterate based on what users actually do.",
  },
  {
    icon: "sparkles",
    title: "AI-Powered MVPs",
    description:
      "Cursor, Claude, ChatGPT, Supabase, Firebase — I use modern tools to prototype, validate, and ship without waiting on long build cycles.",
  },
  {
    icon: "shield",
    title: "Quality & Testing Mindset",
    description:
      "QA background means I catch what others miss. I test ruthlessly before shipping and monitor closely after launch.",
  },
  {
    icon: "message",
    title: "Customer Conversations",
    description:
      "Comfortable on support calls, user interviews, and feedback loops. I believe the best product insights come from direct contact.",
  },
  {
    icon: "compass",
    title: "Cross-Functional Execution",
    description:
      "I've worked across product, growth, support, and QA. I thrive where the work is ambiguous and the impact is real.",
  },
];

export interface RoleFit {
  role: string;
  description: string;
  mappings: string[];
}

export const roleFit: RoleFit[] = [
  {
    role: "Product Management",
    description:
      "I define problems, prioritize ruthlessly, and ship products that solve real user needs — backed by live products, real users, and measurable outcomes.",
    mappings: [
      "Owned product end-to-end on DingDing",
      "Ran user research through daily customer conversations",
      "Iterated based on retention, not vanity metrics",
    ],
  },
  {
    role: "Founder's Office",
    description:
      "I've operated as a founder's right hand — making daily decisions, running live ops, and executing across functions without waiting for a playbook.",
    mappings: [
      "Processed 1.5L+ orders and managed day-to-day operations",
      "Made product, growth, and ops decisions independently",
      "Comfortable with ambiguity and wearing multiple hats",
    ],
  },
  {
    role: "Operations & Growth",
    description:
      "I understand the full loop — from scoping and launch to distribution, monitoring, and iteration based on what users actually do.",
    mappings: [
      "Generated 1000+ leads through organic channels",
      "Built 4 live products across different verticals",
      "QA background with a rigorous testing discipline",
    ],
  },
];

export const navLinks = [
  { href: "#impact", label: "Impact" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#why-me", label: "Why Me" },
  { href: "#fit", label: "Fit" },
  { href: "#contact", label: "Contact" },
];

export const contact = {
  email: "imabhinavxs@gmail.com",
  whatsapp: "https://wa.me/918376819795",
  resume: "/resume.pdf",
};
