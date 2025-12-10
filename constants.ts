import { Skill, Experience, Project, Education, Certificate, SocialLink, Interest } from './types';
import { Github, Linkedin, Mail, Phone, Code, Database, Cloud, Terminal, Brain, Cpu, Globe, Server } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Anugrah P",
  title: "AI Engineer | Agentic AI Specialist",
  email: "anugrahprathap@gmail.com",
  phone: "9495276168",
  location: "Kannur, Kerala",
  summary: "Highly skilled MCA graduate with nearly 1.5 years of experience in agentic AI and machine learning at Lowtouch AI. Strong background in Python, C++, and secure, scalable AI solutions. Proficient in developing AI agents for enterprise automation (FinOps, Help Desk) and predictive models using LSTM.",
};

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "LinkedIn", url: "https://linkedin.com/in/AnugrahP", icon: "Linkedin" },
  { platform: "GitHub", url: "https://github.com/anugrahprathap", icon: "Github" },
  { platform: "Email", url: `mailto:${PERSONAL_INFO.email}`, icon: "Mail" },
];

export const SKILLS: Skill[] = [
  { name: "Python", level: 95, category: "Language" },
  { name: "C / C++", level: 85, category: "Language" },
  { name: "Java", level: 80, category: "Language" },
  { name: "JavaScript", level: 85, category: "Language" },
  { name: "TensorFlow / Keras", level: 90, category: "Data Science" },
  { name: "Scikit Learn", level: 90, category: "Data Science" },
  { name: "NumPy / Pandas", level: 90, category: "Data Science" },
  { name: "Django / DRF", level: 90, category: "Backend" },
  { name: "Flask", level: 85, category: "Backend" },
  { name: "Node.js", level: 80, category: "Backend" },
  { name: "React.js", level: 85, category: "Frontend" },
  { name: "Google Cloud Platform", level: 85, category: "Cloud" },
  { name: "Agentic AI / LLMs", level: 95, category: "AI/ML" },
  { name: "LangChain / LangGraph", level: 90, category: "AI/ML" },
  { name: "Vector Databases", level: 85, category: "AI/ML" },
  { name: "Git / Jenkins", level: 80, category: "Tools" },
];

export const EXPERIENCE: Experience[] = [
  {
    company: "Lowtouch AI",
    role: "AI Engineer",
    period: "2024 – Present",
    description: [
      "Developed and deployed agentic AI solutions integrating with Enterprise APIs, Salesforce, SAP, and ServiceNow.",
      "Designed the FinOps Agent to optimize cloud/GPU spending, achieving significant ROI through automated resource allocation.",
      "Built the Help Desk Agent increasing customer satisfaction by 30% via automated ticket resolution and email automation.",
      "Created the Cucumber Agent for behavior-driven automation and testing in AI workflows.",
      "Implemented predictive models using LSTM for market trends, demand prediction, and anomaly detection.",
      "Ensured GDPR/HIPAA/SOC 2 compliance for on-premises AI deployments with enterprise-grade encryption."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Audio Surveillance System (CRNN)",
    description: "Engineered a deep learning model to detect abnormal sound events using dataset augmentation and Mel spectrogram feature extraction.",
    tech: ["Python", "Deep Learning", "CNN", "RNN"],
    type: "Academic"
  },
  {
    title: "E-Commerce App",
    description: "Full-stack e-commerce application with RESTful APIs, secure authentication, product catalog, cart management, and CI/CD using Jenkins.",
    tech: ["Django REST", "React.js", "Jenkins", "PostgreSQL"],
    type: "Personal"
  },
  {
    title: "Eduspace Job Portal",
    description: "Online job portal for graduates facilitating job searching and employer management.",
    tech: ["Flask", "MySQL", "Web Tech"],
    type: "Personal"
  },
  {
    title: "Campus Recruitment System",
    description: "Web application for managing campus drives, placements, and student profiles with secure auth.",
    tech: ["Django", "MySQL", "Frontend"],
    type: "Academic"
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Pondicherry University",
    year: "2023"
  },
  {
    degree: "BSc Computer Science",
    institution: "Ems Memorial College Of Applied Science Iritty",
    year: "2020"
  }
];

export const CERTIFICATES: Certificate[] = [
  { name: "Introduction to Cybersecurity" },
  { name: "Generative AI Fundamentals" },
  { name: "Introduction to Data Science" },
  { name: "Architecting with Google Compute Engine (Google Cloud)" },
  { name: "The Joy of Computing using Python (NPTEL)" }
];

export const INTERESTS: Interest[] = [
  { name: "Cricket", icon: "Activity" },
  { name: "Football", icon: "Target" },
  { name: "Music", icon: "Music" },
  { name: "Movies", icon: "Film" }
];