import { Brain, Image as ImageIcon, Laptop, FileCode, MessageSquare, Terminal, Award } from 'lucide-react';
import { ExperienceItem, SkillItem } from './types';

export const SOCIAL_LINKS = {
  github: "https://github.com/abdullah1234-bit",
  linkedin: "https://www.linkedin.com/in/ahkhan-51566827a",
  email: "muabdullahkhan28@gmail.com",
  phone: "03236824737"
};

export const TYPING_WORDS = ["AI/ML Engineer", "NLP Specialist", "Software Developer", "Educator"];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'corvit',
    role: "Lead Teacher",
    company: "Corvit Systems",
    date: "October 2024 - Present",
    location: "Lahore, Punjab, Pakistan",
    description: "Teaching technical subjects including Artificial Intelligence, Data Analysis, and Advanced Python programming to students and professionals.",
    technologies: ["Python", "Data Analysis", "Teaching"]
  },
  {
    id: 'al-jadeed',
    role: "AI/ML Engineer",
    company: "Al Jadeed Technologies",
    date: "April 2023 - Present",
    location: "Pakistan",
    description: "Spearheading NLP projects tailored to Pakistan's specific linguistic needs. Key contributions include developing Urdu text classification models, Named Entity Recognition (NER) systems, sentiment analysis tools for social media monitoring, and bilingual text summarization solutions.",
    technologies: ["NLP", "Urdu Processing", "BERT", "Text Classification"]
  },
  {
    id: 'ees',
    role: "Automation Engineer Trainee",
    company: "Electrical Engineering Services (EES)",
    date: "September 2024 - October 2024",
    location: "Lahore, Punjab, Pakistan",
    description: "Designed systems related to real-world applications in NI LabVIEW, focusing on system output optimization.",
    technologies: ["LabVIEW", "Automation"]
  },
  {
    id: 'micro',
    role: "Field Engineer",
    company: "Pakistan Microbiological Associates",
    date: "May 2024 - June 2024",
    location: "Lahore, Punjab, Pakistan",
    description: "Managed maintenance of specialized medical machinery including AU680 and Beckham Access 2.",
    technologies: ["Hardware Maintenance", "Medical Tech"]
  }
];

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'llm',
    name: "Large Language Models",
    category: "AI",
    icon: Brain,
    description: "RAG, Fine-tuning, LangChain"
  },
  {
    id: 'nlp',
    name: "NLP",
    category: "AI",
    icon: MessageSquare,
    description: "Text Classification, NER, Sentiment Analysis"
  },
  {
    id: 'cv',
    name: "Image Processing",
    category: "AI",
    icon: ImageIcon,
    description: "Computer Vision, Object Detection"
  },
  {
    id: 'python',
    name: "Python",
    category: "Dev",
    icon: Terminal,
    description: "Advanced Scripting, PyTorch, TensorFlow"
  },
  {
    id: 'web',
    name: "Full Stack",
    category: "Dev",
    icon: Laptop,
    description: "Modern Web Technologies, API Integration"
  },
  {
    id: 'chatbots',
    name: "Chatbots",
    category: "AI",
    icon: FileCode,
    description: "Conversational AI Agents"
  }
];

export const CERTIFICATIONS = [
  {
    id: 'genai',
    title: "AI for All: From Basics to GenAI",
    issuer: "Course Completion Certificate",
    icon: Award
  }
];
