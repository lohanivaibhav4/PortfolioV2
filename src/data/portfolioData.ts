export interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  type: string
  highlights: string[]
  tags: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  location: string
  score: string
  description: string
}

export interface SkillCategory {
  title: string
  subtitle: string
  items: string[]
}

export interface ProjectItem {
  title: string
  subtitle: string
  description: string
  highlights: string[]
  tech: string[]
  featured?: boolean
  githubUrl: string
  liveUrl?: string
}

export interface MiniProjectLink {
  name: string
  subtitle: string
  description: string
  url: string
}

export interface AwardItem {
  title: string
  issuer: string
  date: string
  category: 'Award' | 'Certification' | 'Achievement'
  description: string
  credentialUrl?: string
  credentialLabel?: string
  projects?: Omit<MiniProjectLink, 'description'>[]
}

export const PROFILE = {
  name: 'Vaibhav Lohani',
  initials: 'VL',
  title: 'Full-Stack Software Developer',
  location: 'Raipur, Chhattisgarh, India',
  availability: 'Open to impactful engineering roles & collaborations',
  email: 'mail@lohanivaibhav.me',
  phone: '+91-9039785642',
  phoneHref: 'tel:+919039785642',
  resumeUrl: 'https://drive.google.com/file/d/1r7phm1lYpzm4Hd1DSjo9SDsIuqqNOTes/view?usp=sharing',
  github: 'https://github.com/lohanivaibhav4',
  linkedin: 'https://www.linkedin.com/in/lohanivaibhav4',
  leetcode: 'https://leetcode.com/u/lohanivaibhav4/',
  instagram: 'https://www.instagram.com/lohanivaibhav.4/',
  summary:
    'Full-Stack Developer with hands-on experience building enterprise web and mobile applications using React.js, React Native, Node.js, Express.js, MongoDB, and REST APIs. Experienced in working directly with transporters, logistics, coal trading, and media/marketing businesses to understand real-world operations, gather requirements, identify inefficiencies, and translate business needs into scalable software solutions. Experienced in ERP development, HRMS and logistics mobile applications, freelance client delivery, solution enhancement, manual testing, and software architecture while leveraging AI-driven development practices to improve productivity, code quality, and delivery speed.',
}

export const HERO_METRICS = [
  { value: 'Client Delivery', label: 'Requirement gathering & end-to-end execution' },
  { value: 'AI & Testing', label: 'AI-assisted workflows & thorough QA' },
  { value: '200+ LeetCode', label: 'DSA & algorithmic problems solved' },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Software Development Engineer',
    company: 'Global Digital Connect',
    period: '03/2026 – Present',
    location: 'Raipur, Chhattisgarh',
    type: 'Full-Time',
    highlights: [
      'Collaborated with transportation, logistics, and coal trading clients to gather requirements, analyze operations, and identify process improvement opportunities.',
      'Contributed to MERN/Next.js ERP solutions, streamlining business workflows for improved efficiency, usability, and scalability.',
      'Conducted client-site requirement gathering and process analysis, translating operational needs into software features, enhancements, and workflow improvements.',
      'Developed an end-to-end React Native HRMS application covering attendance, leave, payslips, and employee workflows.',
      'Developed a React Native logistics support application to simplify operational processes and improve field-level access to business information.',
      'Contributed to the software architecture team for a leading digital/physical media and marketing agency and supported solution design for business products.',
      'Performed manual, functional, UI, and backend testing, collaborating with developers to strengthen product quality and reliability.',
    ],
    tags: ['React Native', 'Next.js', 'MERN Stack', 'ERP', 'Client Handling', 'QA Testing'],
  },
  {
    role: 'Freelance Full-Stack & Mobile Developer',
    company: 'Independent Consulting',
    period: 'Freelance',
    location: 'India & Australia (Remote)',
    type: 'Client Projects',
    highlights: [
      'Partnered with an Australia-based client to design and deliver a Transport Management Website and companion mobile application for dispatch, fleet tracking, and operations.',
      'Built custom mobile applications for local business clients, handling direct client communication, requirement scoping, UI/UX execution, and delivery.',
    ],
    tags: ['React.js', 'React Native', 'Transport Management', 'Client Consulting', 'Mobile Apps'],
  },
  {
    role: 'SDE Intern',
    company: 'Aimsoft Technologies',
    period: '02/2025 – 07/2025',
    location: 'Bhilai, Chhattisgarh',
    type: 'Internship',
    highlights: [
      'Developed a full-stack MERN application with responsive UI, RESTful APIs, and MongoDB integration.',
    ],
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs'],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Application (MCA)',
    institution: 'Shri Shankaracharya Technical Campus',
    location: 'Durg, Chhattisgarh',
    score: '7.6 CGPA',
    description:
      'Specialized in advanced computer science and emerging technologies. Focused on building expertise in Artificial Intelligence, Data Science, Data Structures & Algorithms, DBMS, and Computer Networks, with practical applications in secure and scalable systems.',
  },
  {
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'Maharaja Agrasen International College',
    location: 'Raipur, Chhattisgarh',
    score: '7.0 CGPA',
    description:
      'Built a strong foundation in core computer science principles and applied mathematics. Gained hands-on experience in programming with Java and C++.',
  },
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    subtitle: 'Core languages for web, mobile, and algorithmic problem solving',
    items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++'],
  },
  {
    title: 'Frameworks & Libraries',
    subtitle: 'Modern UI engineering, mobile apps, and backend services',
    items: [
      'React.js',
      'React Native',
      'Next.js',
      'Node.js',
      'Express.js',
      'Redux',
      'Tailwind CSS',
      'Bootstrap',
    ],
  },
  {
    title: 'Databases',
    subtitle: 'Relational and document data modeling & querying',
    items: ['MongoDB', 'PostgreSQL', 'SQL', 'DBMS'],
  },
  {
    title: 'Tools & Cloud',
    subtitle: 'API testing, version control, containers, and cloud platforms',
    items: ['Git', 'GitHub', 'REST APIs', 'Postman', 'Docker', 'AWS'],
  },
  {
    title: 'CS Fundamentals & Problem Solving',
    subtitle: '200+ LeetCode problems solved across core engineering topics',
    items: ['Data Structures', 'Algorithms', 'System Design', 'Computer Networks', '200+ LeetCode'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Zameen Lite',
    subtitle: 'Personal Property Management Application',
    description:
      'A responsive property management application built to manage properties, tenants, rent, expenses, and ownership details with clear financial and occupancy visibility.',
    highlights: [
      'Dashboard insights tracking portfolio value, monthly rent, occupancy, and vacancy metrics.',
      'End-to-end management flows for properties, tenants, rent collection, expenses, and ownership.',
      'Leveraged AI-assisted development workflows to accelerate feature delivery, debugging, UI refinement, and code optimization.',
    ],
    tech: ['React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'AI-Assisted Dev'],
    featured: true,
    githubUrl: 'https://github.com/lohanivaibhav4',
    liveUrl: 'https://zameen-lite.netlify.app/',
  },
  {
    title: 'Developer Portfolio',
    subtitle: 'Personal Showcase & Interactive Web App',
    description:
      'A responsive developer portfolio web application engineered to present software projects, technical skills, engineering experience, and achievements with clean visual hierarchy.',
    highlights: [
      'Responsive layout engineered with React.js, modern CSS, and motion choreography.',
      'Accessible light and dark themes with smooth animated section transitions.',
      'Structured presentation of full-stack capabilities, work history, and direct contact flows.',
    ],
    tech: ['React.js', 'TypeScript', 'Framer Motion', 'HTML5', 'CSS3'],
    featured: false,
    githubUrl: 'https://github.com/lohanivaibhav4',
  },
]

export const MORE_GITHUB_PROJECTS: MiniProjectLink[] = [
  {
    name: 'SecuGen',
    subtitle: 'Secure Password Generator',
    description:
      'Generate strong, customizable cryptographic passwords with instant strength controls and one-click copy.',
    url: 'https://lohanivaibhav4-secu-gen.netlify.app/',
  },
  {
    name: 'Parcha',
    subtitle: 'Notes App',
    description:
      'Clean, responsive note-taking web app for capturing, organizing, and editing notes effortlessly.',
    url: 'https://parcha-note.netlify.app/',
  },
]

export const AWARDS: AwardItem[] = [
  {
    title: 'Winner — IDEATHON 2024 (Healthcare Technology Theme)',
    issuer: 'SSTC Bhilai',
    date: '01 Jul 2024',
    category: 'Award',
    description:
      'Collaborated in a team of 4 to design and develop a pet care platform integrating services like pet daycare, grooming, veterinary assistance, pet supplies, and community engagement.',
    credentialUrl:
      'https://drive.google.com/file/d/1iRHNYY2_x9dKB2u7exscRPEYQYCTw-7P/view?usp=sharing',
    credentialLabel: 'View Certificate',
  },
  {
    title: '200+ Problems Solved on LeetCode',
    issuer: 'LeetCode',
    date: 'Ongoing',
    category: 'Achievement',
    description:
      'Consistently practiced Data Structures and Algorithms across arrays, trees, graphs, recursion, dynamic programming, and greedy problem solving.',
    credentialUrl: 'https://leetcode.com/u/lohanivaibhav4/',
    credentialLabel: 'View LeetCode Profile',
  },
  {
    title: 'OCI — AI Foundations Associate',
    issuer: 'Oracle',
    date: '01 Aug 2025',
    category: 'Certification',
    description:
      'Completed the OCI AI Foundations learning path, covering AI, Machine Learning, Deep Learning, and Generative AI with hands-on knowledge.',
    credentialUrl:
      'https://drive.google.com/file/d/168iQnS8aVrP_tQQjIOeAHd2EBwljCFW3/view?usp=sharing',
    credentialLabel: 'View Certificate',
  },
  {
    title: 'The Frontend Developer Path',
    issuer: 'Scrimba',
    date: '05 May 2025',
    category: 'Certification',
    description:
      'Gained hands-on experience in React.js, JavaScript, and advanced frontend development concepts and practices through an 81+ hour certification program.',
    credentialUrl:
      'https://drive.google.com/file/d/1h9QuU6F_w94yuol2UFGkb5Px9OQZWEyT/view?usp=sharing',
    credentialLabel: 'View Certificate',
    projects: [
      {
        name: 'Assembly',
        subtitle: 'Word Guessing Game',
        url: 'https://assemblyguessgame.netlify.app/',
      },
      {
        name: 'Tenzies',
        subtitle: 'Interactive Dice Game',
        url: 'https://playtenzies-online.netlify.app/',
      },
    ],
  },
]
