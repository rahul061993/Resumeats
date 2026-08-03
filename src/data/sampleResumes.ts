import { ResumeData } from '../types';

export const SAMPLE_SOFTWARE_ENGINEER: ResumeData = {
  personalInfo: {
    fullName: "Alex Mercer",
    jobTitle: "Senior Full Stack Engineer",
    email: "alex.mercer@devmail.com",
    phone: "+1 (555) 349-8201",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexmercer-dev",
    github: "github.com/alexmercer",
    website: "alexmercer.dev",
    summary: "Results-driven Senior Full Stack Engineer with 6+ years of experience architecting cloud-native web applications, distributed microservices, and high-throughput real-time systems. Proven track record of boosting system performance by 40% and leading cross-functional teams of 8 developers."
  },
  workExperience: [
    {
      id: "exp-1",
      company: "Apex Tech Innovations",
      position: "Senior Full Stack Engineer",
      location: "San Francisco, CA",
      startDate: "2022-03",
      endDate: "Present",
      current: true,
      highlights: [
        "Architected scalable microservices using Node.js, TypeScript, and React, reducing API response latency by 35% across 2M daily active users.",
        "Engineered real-time data sync pipeline with Redis and WebSockets, resulting in 99.99% uptime and zero data loss during peak load.",
        "Mentored 5 junior and mid-level software engineers, establishing automated CI/CD pipelines with GitHub Actions that reduced deployment cycles from 3 days to 15 minutes."
      ]
    },
    {
      id: "exp-2",
      company: "CloudScale Software Solutions",
      position: "Frontend Software Engineer",
      location: "Austin, TX",
      startDate: "2019-06",
      endDate: "2022-02",
      current: false,
      highlights: [
        "Developed responsive web dashboard using React, Next.js, and Tailwind CSS, increasing user retention by 28% in 6 months.",
        "Optimized client-side bundle size by 45% through aggressive code-splitting and tree-shaking techniques.",
        "Collaborated with UX designers and product managers to deliver 12 major feature rollouts ahead of schedule."
      ]
    }
  ],
  education: [
    {
      id: "edu-1",
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science",
      fieldOfStudy: "Computer Science",
      location: "Berkeley, CA",
      startDate: "2015-08",
      endDate: "2019-05",
      gpa: "3.85 / 4.0",
      honors: "Dean's List, Cum Laude"
    }
  ],
  skills: {
    technical: ["TypeScript", "React", "Node.js", "Express", "GraphQL", "PostgreSQL", "Redis", "Docker", "AWS", "REST APIs"],
    soft: ["Technical Leadership", "Agile/Scrum", "Problem Solving", "Code Review", "Cross-functional Collaboration"],
    tools: ["Git", "GitHub Actions", "Vite", "VS Code", "Postman", "Datadog", "Jira"],
    languages: ["English (Native)", "Spanish (Professional)"]
  },
  projects: [
    {
      id: "proj-1",
      name: "DevPulse - System Analytics Dashboard",
      description: "Real-time infrastructure monitoring platform for containerized applications.",
      highlights: [
        "Built responsive visualization suite rendering 10k data points/sec with zero frame drops using D3.js and Canvas.",
        "Attracted 1,200+ active open-source stars on GitHub within 4 months of launch."
      ],
      techStack: ["React", "TypeScript", "Node.js", "WebSockets", "Tailwind CSS"],
      link: "github.com/alexmercer/devpulse"
    }
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      date: "2023-05",
      credentialId: "AWS-ASA-948201"
    }
  ],
  customSections: []
};

export const SAMPLE_MARKETING_MANAGER: ResumeData = {
  personalInfo: {
    fullName: "Elena Rostova",
    jobTitle: "Growth Marketing Manager",
    email: "elena.rostova@marketinghub.com",
    phone: "+1 (555) 782-9910",
    location: "New York, NY",
    linkedin: "linkedin.com/in/elenarostova",
    github: "",
    website: "elenarostova.com",
    summary: "Strategic Growth Marketing Manager with 5+ years driving multi-channel customer acquisition, PPC, and content strategies for fast-growing SaaS companies. Scaled annual recurring revenue (ARR) from $2M to $8M through data-driven campaigns."
  },
  workExperience: [
    {
      id: "exp-1",
      company: "Vanguard SaaS Inc.",
      position: "Senior Growth Marketing Manager",
      location: "New York, NY",
      startDate: "2021-08",
      endDate: "Present",
      current: true,
      highlights: [
        "Managed $1.5M annual performance marketing budget across Google Ads, LinkedIn, and Meta, lowering Customer Acquisition Cost (CAC) by 24%.",
        "Orchestrated inbound content and SEO roadmap that generated 150k monthly organic visitors and 1,400 qualified sales leads/month.",
        "Executed A/B testing on landing pages that improved signup conversion rates from 3.2% to 6.8%."
      ]
    }
  ],
  education: [
    {
      id: "edu-1",
      institution: "New York University",
      degree: "Bachelor of Business Administration",
      fieldOfStudy: "Marketing & Analytics",
      location: "New York, NY",
      startDate: "2016-09",
      endDate: "2020-05"
    }
  ],
  skills: {
    technical: ["SEO/SEM", "Google Analytics 4", "Paid Acquisition", "A/B Testing", "HubSpot", "Copywriting", "CRM Management"],
    soft: ["Strategic Planning", "Data Analytics", "Campaign Strategy", "Budget Management"],
    tools: ["Google Ads", "Meta Business Suite", "Semrush", "Mixpanel", "HubSpot", "Figma"],
    languages: ["English (Native)", "French (Fluent)"]
  },
  projects: [],
  certifications: [
    {
      id: "cert-1",
      name: "Google Analytics 4 Certified Professional",
      issuer: "Google",
      date: "2023-01"
    }
  ],
  customSections: []
};
