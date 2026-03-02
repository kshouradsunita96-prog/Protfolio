import { 
  BarChart3, 
  Target, 
  Leaf, 
  TrendingUp, 
  Users, 
  Mail, 
  Linkedin, 
  ExternalLink, 
  Award,
  CheckCircle2,
  Layout,
  PieChart,
  Search
} from 'lucide-react';

export const HERO_CONTENT = {
  headline: "Turning Consumer Data into Marketing Strategy",
  subheadline: "Final-year BBA student specializing in market research and consumer behavior analysis. I build proof-of-concept brands and pricing strategies backed by real-world data.",
  cta: "View Case Studies",
  secondaryCta: "Download Resume"
};

export const ABOUT_CONTENT = {
  summary: "I am a strategic marketing student with a focus on the intersection of consumer psychology and data analytics. My experience ranges from conducting pricing research for automotive showrooms to developing sustainable brand identities from scratch. I don't just 'do marketing'—I analyze the 'why' behind the buy.",
  strengths: [
    "Quantitative & Qualitative Research",
    "Pricing Strategy Evaluation",
    "Sustainable Brand Development",
    "Consumer Behavior Mapping"
  ],
  techStack: [
    { name: "Excel", level: "Advanced (Data Analysis)" },
    { name: "Canva", level: "Brand Identity & Visuals" },
    { name: "Notion AI", level: "Strategic Planning" },
    { name: "Digital Marketing", level: "Certified Fundamentals" }
  ]
};

export const PROJECTS = [
  {
    id: "pricing-strategy",
    title: "The Pricing Transparency Study",
    company: "Bellad Hero Showroom",
    icon: <BarChart3 className="w-6 h-6" />,
    problem: "Understanding the friction points in the two-wheeler purchasing journey related to pricing and financing.",
    whyItMatters: "High-ticket purchases often stall at the 'final price' stage due to hidden costs or complex EMI structures.",
    approach: "Conducted a primary survey of 50+ respondents. Analyzed feedback on discounts, EMI options, and pricing transparency using Excel to identify conversion blockers.",
    tools: ["Microsoft Excel", "Survey Design", "Quantitative Analysis"],
    results: "Identified that pricing transparency is a 40% stronger driver of customer trust than raw discount percentages. Developed 5+ recommendations for sales communication.",
    metrics: "50+ Respondents | 5 Strategic Recommendations",
    demoLink: "#",
    githubLink: "#"
  },
  {
    id: "green-ghar",
    title: "Green Ghar: Sustainable Branding",
    company: "Digital Marketing Workshop",
    icon: <Leaf className="w-6 h-6 text-emerald-600" />,
    problem: "How to position an eco-friendly household brand in a market dominated by low-cost chemical alternatives?",
    whyItMatters: "Sustainability is often perceived as 'expensive' or 'ineffective.' The brand needed to bridge the gap between values and utility.",
    approach: "Developed a full brand identity including logo, product visuals, and a 30-day Instagram content strategy focused on 'Practical Sustainability.'",
    tools: ["Canva", "Instagram Strategy", "Copywriting"],
    results: "Created a cohesive brand ecosystem. Published promotional content that emphasized durability and cost-savings over time, rather than just 'being green.'",
    metrics: "Full Brand Identity | 30-Day Content Plan",
    demoLink: "#",
    githubLink: "#"
  },
  {
    id: "consumer-behavior",
    title: "Retail Impulse Analysis",
    company: "Vishal Mart",
    icon: <Users className="w-6 h-6 text-blue-600" />,
    problem: "Identifying the environmental triggers that lead to unplanned purchases in high-traffic retail environments.",
    whyItMatters: "Retailers can optimize floor layouts and point-of-sale displays if they understand the 'impulse trigger' for their specific demographic.",
    approach: "Primary research through on-site observation and customer surveys to map the correlation between shelf placement and purchase intent.",
    tools: ["Consumer Psychology", "Observational Research", "Data Mapping"],
    results: "Identified 3 key factors (Visual Prominence, Bundle Pricing, and Checkout Friction) that directly influenced 65% of impulse purchases.",
    metrics: "65% Correlation Found | Retail Optimization Insights",
    demoLink: "#",
    githubLink: "#"
  }
];

export const EXPERIENCE = [
  {
    role: "Marketing Intern",
    company: "Bellad Hero Showroom",
    period: "2024",
    bullets: [
      "Owned the end-to-end execution of a 50+ person customer pricing survey, translating raw data into actionable sales insights.",
      "Analyzed customer feedback on EMI and discount structures to identify gaps in pricing communication.",
      "Collaborated with the sales team to observe 20+ customer interactions, identifying real-world purchasing objections.",
      "Delivered a final report with data-backed recommendations to improve customer satisfaction and pricing transparency."
    ]
  },
  {
    role: "Treasurer",
    company: "Rotaract Club, KLE BBA Dharwad",
    period: "2023 - Present",
    bullets: [
      "Managing financial records and budgeting for college-wide events, ensuring 100% transparency in fund allocation.",
      "Coordinating with vendors and sponsors to secure resources for community service projects.",
      "Optimized event spending by 15% through strategic vendor negotiation and budget tracking."
    ]
  }
];

export const SKILLS = [
  {
    category: "Marketing Strategy",
    items: ["Market Research", "Consumer Behavior", "Pricing Evaluation", "Brand Development", "Survey Data Analysis"]
  },
  {
    category: "Tools & Analytics",
    items: ["Microsoft Excel", "Canva", "Notion AI", "Business Analytics", "Digital Marketing Tools"]
  },
  {
    category: "Soft Skills",
    items: ["Strategic Communication", "Financial Management", "Event Coordination", "Analytical Thinking"]
  }
];

export const CERTIFICATIONS = [
  "Digital Marketing Certification",
  "Business Analytics Certification",
  "Basic Excel Certification",
  "Generative AI Fundamentals"
];

export const ACHIEVEMENTS = [
  {
    title: "Runner-Up",
    event: "Inter College Marketing Marathon, Ranebennur",
    description: "Competed against 20+ teams in a high-pressure marketing strategy simulation."
  }
];

export const CONTACT = {
  email: "kshouradsunita96@gmail.com",
  linkedin: "https://linkedin.com/in/sunita-kshourad",
  pitch: "I'm looking for opportunities to apply my analytical skills to a forward-thinking marketing team. Let's discuss how I can help you turn consumer insights into growth."
};

export const SEO_BIO = `Sunita Basavaraj Kshourad is a high-potential marketing student and BBA candidate at KLE Society's College of Business Administration, Dharwad (Expected 2026). With a strong foundation in market research, consumer behavior analysis, and pricing strategy, Sunita has demonstrated her ability to translate data into actionable marketing insights through internships at Bellad Hero Showroom and retail studies at Vishal Mart. Her portfolio showcases a diverse range of projects, from sustainable brand development (Green Ghar) to quantitative pricing research. Certified in Digital Marketing and Business Analytics, she combines analytical rigor with creative brand storytelling. As a former Treasurer of the Rotaract Club and a Marketing Marathon runner-up, Sunita brings leadership experience and a competitive edge to any marketing team. Optimized for roles in Market Research, Brand Management, and Marketing Analytics.`;
