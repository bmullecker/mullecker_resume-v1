export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  portfolio?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  date: string;
  responsibilities: string[];
}

export interface Education {
  degree: string;
  major: string;
  school: string;
  year: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  skills: SkillCategory[];
  experience: Experience[];
  education: Education[];
}

export interface ResumeVersion {
  id: string;
  name: string;
  createdAt: string;
  data: ResumeData;
}

export interface VersionsStore {
  activeId: string;
  versions: ResumeVersion[];
}

export const resumeData: ResumeData = {
  "personalInfo": {
    "name": "William Mullecker",
    "title": "Senior Front-End Developer",
    "location": "",
    "phone": "570-573-6459",
    "email": "bmullecker@gmail.com",
    "linkedin": "linkedin.com/in/bmullecker",
    "portfolio": "mullecker.com"
  },
  "summary": "Senior Front-End Developer & UI/UX Designer with over <strong>13</strong> years of experience bridging the gap between high-fidelity design and scalable implementation. A rare hybrid of creative vision and technical precision specializing in building responsive, high-performance web interfaces that drive measurable business growth. Expert in accessibility, performance optimization, and custom CMS integrations for enterprise and SaaS environments.",
  "skills": [
    {
      "category": "Front-End",
      "items": [
        "HTML5",
        "CSS3",
        "JavaScript (ES6+)",
        "jQuery",
        "Sass",
        "CSS Grid/Flexbox",
        "Tailwind",
        "Bootstrap",
        "React"
      ]
    },
    {
      "category": "Back-End",
      "items": [
        "PHP",
        "WordPress",
        "WooCommerce",
        "ACF",
        "Laravel",
        "REST APIs",
        "Headless CMS",
        "Shopify",
        "MySQL"
      ]
    },
    {
      "category": "Design",
      "items": [
        "UI/UX Design",
        "Figma",
        "Prototyping",
        "Photoshop",
        "Illustrator",
        "Adobe XD",
        "Sketch"
      ]
    },
    {
      "category": "Practices",
      "items": [
        "Accessibility (WCAG)",
        "Performance",
        "Core Web Vitals",
        "SEO",
        "Git",
        "Agile/Scrum",
        "AI-Assisted Dev"
      ]
    }
  ],
  "experience": [
    {
      "role": "Front-End & WordPress Developer",
      "company": "TAG Digital Marketing",
      "date": "2026 – Present",
      "responsibilities": [
        "Help develop and maintain <strong>100+</strong> main, join, and offer sites for <strong>60+</strong> fitness and recreation clients in the US and Canada.",
        "Led the launch of the high-volume membership join site for Absolute Recomp, a gym chain expanding nationally.",
        "Build conversion-focused join funnels with REST API integrations for GymSales, ABC Fitness, and Zapier.",
        "Created automated AI workflows for campaign rollouts, development, testing, and client offboarding."
      ]
    },
    {
      "role": "Front-End Developer",
      "company": "Independent & Contract Projects",
      "date": "2025 – 2026",
      "responsibilities": [
        "Engineered a React-based headless CMS and landing page builder optimized for local business SEO.",
        "Built a custom CRM and client portal with e-signatures, invoicing, file uploads, and status tracking.",
        "Developed a React resume builder and a real-time shirt design tool."
      ]
    },
    {
      "role": "Front-End Developer",
      "company": "Listrak",
      "date": "2021 – 2025",
      "responsibilities": [
        "Designed and built email/SMS popups for enterprise retail, growing lists <strong>30%</strong> and helping lift trigger revenue up to <strong>562%</strong>.",
        "Served as the team’s go-to CSS expert, solving styling and layout issues for other developers, including seniors.",
        "Architected a JavaScript demo platform for strategy teams, and demoed campaigns live to clients and stakeholders.",
        "Ran cross-browser QA, built and tested HTML emails, and maintained enterprise boilerplates to WCAG standards."
      ]
    },
    {
      "role": "Senior Full-Stack Developer",
      "company": "WebTek",
      "date": "2020 – 2021",
      "responsibilities": [
        "Built <strong>25+</strong> custom WordPress themes from scratch for agency clients, including WooCommerce stores, using PHP and ACF.",
        "Tuned boilerplates and custom PHP plugins to reach <strong>90+</strong> Lighthouse performance scores."
      ]
    },
    {
      "role": "Front-End Developer",
      "company": "OPEN MINDS",
      "date": "2017 – 2019",
      "responsibilities": [
        "Led the redesign and front-end build of PsychU.org, a mental health community that grew from <strong>19,000</strong> to <strong>48,000</strong> members.",
        "Refactored legacy Laravel front ends to meet WCAG accessibility standards for clinical audiences.",
        "Kept PsychU.org stable during high-traffic national events through performance tuning and caching."
      ]
    },
    {
      "role": "Front-End Developer",
      "company": "Shift Lab NY",
      "date": "2016 – 2017",
      "responsibilities": [
        "Engineered responsive React components for corporate marketing projects, including <strong>Microsoft’s Sonoma</strong> project.",
        "Built reusable component libraries for WordPress and headless CMS sites, shipping through Git and code reviews."
      ]
    },
    {
      "role": "Full-Stack Developer & UI/UX Designer",
      "company": "AGIS",
      "date": "2014 – 2016",
      "responsibilities": [
        "Served as sole technical and creative lead, modernizing legacy web apps in PHP, WordPress, Shopify, .NET, and Drupal.",
        "Partnered with stakeholders to define goals, turn requirements into designs and code, and train client teams."
      ]
    }
  ],
  "education": [
    {
      "degree": "B.S.",
      "major": "Web Design & Interactive Media",
      "school": "Art Institute of York, PA",
      "year": "2013"
    },
    {
      "degree": "A.S.",
      "major": "Digital Arts",
      "school": "Art Institute of York, PA",
      "year": "2011"
    }
  ]
};
