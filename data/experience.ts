export interface Experience {
  company: string
  position: string
  period: string
  location: string
  website?: string
  tech: string[]
  responsibilities: string[]
  color: string
}

export const experiences: Experience[] = [
  {
    company: 'Techspire College',
    position: 'R Programming & AWS Teaching Assistant',
    period: 'Dec 2026 – Present',
    location: 'New Baneshwor, Kathmandu',
    website: 'https://techspire.edu.np/',
    tech: ['R', 'AWS', 'Data Analysis', 'Cloud Computing'],
    responsibilities: [
      'Assisting students in R programming, covering data manipulation, visualization, and statistical analysis.',
      'Supporting AWS coursework with hands-on guidance on core cloud services and practical lab exercises.',
      'Helping students debug code, understand concepts, and complete practical assignments.'
    ],
    color: 'border-primary-500 bg-primary-500'
  },
  {
    company: 'Treeleaf Technologies',
    position: 'AI Automation Engineer',
    period: 'March 2026 – July 2026',
    location: 'Shankhamul, Lalitpur',
    website: 'https://treeleaf.ai/',
    tech: ['Python', 'n8n', 'AI Agents', 'FastAPI'],
    responsibilities: [
      'Designed and built AI-driven automation workflows to reduce manual operations.',
      'Developed AI agents and integrated them with business systems and APIs.',
      'Collaborated with teams to turn business requirements into reliable automated solutions.'
    ],
    color: 'border-primary-500 bg-primary-500'
  },
  {
    company: 'Tridev Innovation',
    position: 'Machine Learning Engineer Intern',
    period: 'Sep 2025 – Feb 2026',
    location: 'Kupondole, Lalitpur',
    website: 'https://www.tridevinnovation.com/',
    tech: ['Python', 'YOLOv8', 'n8n', 'FastAPI', 'OpenCV', 'AI Agents'],
    responsibilities: [
      'Architected production-ready Computer Vision systems utilizing YOLO-based object detection for real-time industrial applications.',
      'Engineered complex AI automation ecosystems with n8n, significantly optimizing business operations and reducing manual overhead.',
      'Developed high-performance API infrastructures using FastAPI for seamless ML model deployment and cross-system integration.',
      'Designed "Self-Healing" 24/7 intelligent workflows that automated critical business processes across multiple departments.',
      'Collaborated with stakeholders to translate abstract business requirements into scalable, practical AI solutions.'
    ],
    color: 'border-primary-500 bg-primary-500'
  }
]
