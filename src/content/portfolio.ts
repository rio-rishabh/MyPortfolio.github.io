export type HttpsUrl = `https://${string}`

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export interface Profile {
  name: string
  role: string
  location: string
  intro: string
  about: string[]
  email: string
  resume: string
  links: { label: string; href: HttpsUrl }[]
}

export const projectCategories = ['AI', 'iOS Apps', 'DevOps', 'Web Apps'] as const

export type ProjectCategory = (typeof projectCategories)[number]

export interface Project {
  id: string
  name: string
  category: ProjectCategory
  summary: string
  description: string
  image: string
  tags: string[]
  code: HttpsUrl
}

export interface Experience {
  id: string
  title: string
  organization: string
  location: string
  period: string
  points: string[]
}

export interface SkillGroup {
  name: string
  skills: string[]
}

export const profile: Profile = {
  name: 'Rishabh Sharma',
  role: 'Software Engineer',
  location: 'Boston, MA',
  intro: '3+ years building full-stack applications, backend services, and AI-powered automation.',
  about: [
    'I’m a full-stack software engineer and web automation specialist based in Boston. I recently finished my Master’s in Software Engineering Systems at Northeastern University.',
    'When I’m not behind a terminal, I’m behind a lens. I love photography and travel, and I’m always looking for a new perspective.',
    'I’m actively looking for full-time opportunities where I can contribute and keep growing.',
  ],
  email: 'sharma.rishabh@northeastern.edu',
  resume: asset('Rishabh_Sharma_Resume.pdf'),
  links: [
    { label: 'GitHub', href: 'https://github.com/rio-rishabh' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rishabhsharma7942/' },
    { label: 'Instagram', href: 'https://www.instagram.com/rio_rishabh/' },
  ],
}

export const projects: Project[] = [
  {
    id: 'tabsense',
    name: 'TabSense',
    category: 'AI',
    summary: 'Find any tab by meaning and context.',
    description:
      'An AI-powered Chrome extension for semantic tab search. It uses retrieval-augmented generation and vector embeddings to find tabs based on their content and context.',
    image: asset('projects/tabsense.png'),
    tags: ['RAG', 'Vector embeddings', 'Gemini API', 'LangChain4j', 'Redis', 'GraphQL', 'Manifest V3'],
    code: 'https://github.com/rio-rishabh/TabSense-AI-Powered-Semantic-Tab-Search',
  },
  {
    id: 'internhub',
    name: 'InternHub',
    category: 'AI',
    summary: 'An automated internship search for students.',
    description:
      'A platform that helps students find internships and jobs. It uses Playwright for web automation and MCP to automate the job process, with a Java backend.',
    image: asset('projects/internhub.png'),
    tags: ['Java', 'Spring Boot', 'Playwright', 'MCP', 'Notion'],
    code: 'https://github.com/rio-rishabh/JobScrapper',
  },
  {
    id: 'chat',
    name: 'Chatting Application',
    category: 'iOS Apps',
    summary: 'Real-time iOS chat that reads the mood.',
    description:
      'An iOS chat app with real-time messaging, sentiment analysis that detects emotional tone, and an adaptive UI. It includes user authentication and message encryption.',
    image: asset('projects/chat.jpg'),
    tags: ['Swift', 'SwiftUI', 'Firebase', 'Machine Learning'],
    code: 'https://github.com/rio-rishabh/FlashChatiOSApp',
  },
  {
    id: 'carrymate',
    name: 'CarryMate',
    category: 'Web Apps',
    summary: 'Peer-to-peer delivery for college students.',
    description:
      'A web app that helps college students deliver items to each other. Successful deliveries earn points that can be redeemed at college stores.',
    image: asset('projects/carrymate.webp'),
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', '2FA', 'JWT', 'OAuth'],
    code: 'https://github.com/rio-rishabhNEU/final-project-error404',
  },
  {
    id: 'jenkins',
    name: 'Jenkins Integration Plugin',
    category: 'DevOps',
    summary: 'Run mabl tests from your CI pipeline.',
    description: 'A Jenkins integration plugin for mabl test execution and error reporting, built with Java and Jenkins Pipeline.',
    image: asset('projects/jenkins.png'),
    tags: ['Java', 'CI/CD', 'Jenkins'],
    code: 'https://github.com/rio-rishabh/mabl-integration-plugin',
  },
  {
    id: 'gamescout',
    name: 'GameScout',
    category: 'iOS Apps',
    summary: 'Discover and track the games you love.',
    description:
      'A game discovery app for iOS with search, detailed game information, a wishlist, and personalized recommendations.',
    image: asset('projects/gamescout.jpg'),
    tags: ['Swift', 'SwiftUI', 'Core Data', 'REST API'],
    code: 'https://github.com/rio-rishabh/GameScout',
  },
  {
    id: 'hackernews',
    name: 'HackerNews',
    category: 'iOS Apps',
    summary: 'The latest tech headlines on iOS.',
    description:
      'A news reader for iOS powered by the Hacker News API, with article browsing, bookmarks, and offline reading.',
    image: asset('projects/hackernews.jpg'),
    tags: ['Swift', 'SwiftUI', 'REST API', 'URLSession'],
    code: 'https://github.com/rio-rishabh/HackerNews',
  },
  {
    id: 'quiz',
    name: 'Quiz India',
    category: 'iOS Apps',
    summary: 'Learn and play across categories and levels.',
    description:
      'A quiz app with multiple difficulty levels, category-based questions, score tracking, progress monitoring, and a leaderboard.',
    image: asset('projects/quiz.jpg'),
    tags: ['Swift', 'UIKit', 'Core Data'],
    code: 'https://github.com/rio-rishabh/multiDomain-Quiz',
  },
]

export const experience: Experience[] = [
  {
    id: 'northeastern',
    title: 'M.S. in Software Engineering Systems',
    organization: 'Northeastern University',
    location: 'Boston, MA',
    period: 'Jan 2024 – May 2026',
    points: ['Specialized in full-stack software engineering and mobile application development, with a focus on building scalable applications.'],
  },
  {
    id: 'mabl',
    title: 'Software Engineer Co-op',
    organization: 'Mabl',
    location: 'Boston, MA',
    period: 'May 2025 – Dec 2025',
    points: [
      'Built a bidirectional Jira integration that auto-generates detailed tickets with DOM screenshots, failure analysis, and test run metadata, reducing manual ticket creation by 75%.',
      'Developed an Xray integration that lets QA teams trigger mabl tests directly from Jira, reducing testing workflow overhead by 85%.',
      'Integrated the Jenkins CI/CD pipeline with the mabl test agent to automate test execution and error reporting.',
      'Improved datatable search and filtering, raising test authoring efficiency by 40%.',
    ],
  },
  {
    id: 'sapient',
    title: 'Software Engineer',
    organization: 'Publicis Sapient',
    location: 'Bangalore, India',
    period: 'Jun 2021 – May 2023',
    points: [
      'Implemented a microservices backend with Java Spring Boot, increasing scalability and performance by 15%.',
      'Developed responsive front-end components with React and Redux, improving load times by 20%.',
      'Implemented a Jenkins CI/CD pipeline, reducing release cycles from weeks to days.',
      'Integrated Elasticsearch, improving search relevance by 25% and query performance by 40%.',
    ],
  },
  {
    id: 'cerner',
    title: 'Software Engineer',
    organization: 'Oracle Cerner',
    location: 'Bangalore, India',
    period: 'Sep 2019 – Aug 2020',
    points: [
      'Engineered the “Sentinel” data channel security system, improving data security measures by 25%.',
      'Used Hadoop MapReduce for distributed processing, reducing data clustering latency by 40%.',
      'Engineered fault-tolerant messaging channels with Apache Kafka, reducing message loss.',
      'Implemented load balancing algorithms, increasing scalability by 35%.',
    ],
  },
]

export const education = [
  { school: 'Northeastern University', degree: 'M.S. Software Engineering Systems', year: '2026' },
  { school: 'Visvesvaraya Technological University', degree: 'B.E. Information Science', year: '2019' },
]

export const lookingFor = {
  title: 'Full-time Software Engineer roles',
  detail: 'Full-stack, backend, and AI or automation engineering.',
}

export const skillGroups: SkillGroup[] = [
  { name: 'Frontend', skills: ['React', 'JavaScript', 'Redux', 'Tailwind CSS', 'HTML', 'CSS', 'Bootstrap'] },
  { name: 'Backend', skills: ['Java', 'Spring Boot', 'Node.js', 'Express', 'MySQL', 'MongoDB', 'Redis', 'GraphQL'] },
  { name: 'Mobile', skills: ['Swift', 'SwiftUI', 'UIKit', 'Firebase'] },
  {
    name: 'Automation, AI & Tools',
    skills: [
      'RAG',
      'LLMs',
      'LangChain',
      'Vector Search',
      'Embeddings',
      'MCP',
      'Gemini API',
      'OpenRouter API',
      'Playwright',
      'Selenium',
      'Headless browsers',
      'Manifest V3',
      'Docker',
      'AWS',
      'GitHub Actions',
      'Git',
      'GitHub',
    ],
  },
]

export const learning = [
  'Advanced full-stack development',
  'Microservices and cloud deployment',
  'Advanced iOS development with SwiftUI',
  'AI integration and cross-browser automation',
]
