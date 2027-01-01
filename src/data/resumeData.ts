export type RoleCategory = 'all' | 'banking' | 'product';

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  domain: string;
  category: Exclude<RoleCategory, 'all'>;
  overview: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail: string;
  isSchool?: boolean;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  url: string;
  source: 'pdf' | 'github';
  note?: string;
}

export interface SyncChangeItem {
  area: string;
  status: 'fixed' | 'synced' | 'verify';
  summary: string;
  detail: string;
}

export interface ExportOptions {
  includePhone: boolean;
  includeSchoolGrades: boolean;
  includeExtraGithubCerts: boolean;
  experienceLabel: '10+ years' | '9+ years' | '8+ years';
  includeProfilePhoto: boolean;
  usePdfSkillsoftBadge: boolean;
}

export const RESUME_PROFILE = {
  name: 'Vishal Singh',
  gender: 'Male',
  title: 'Senior Application Developer (Assistant Vice President)',
  company: 'Citi Bank',
  location: 'Pune, Maharashtra, India',
  cityShort: 'Pune, India',
  email: 'vish9454@gmail.com',
  phone: '+91 9205725487',
  portfolioUrl: 'https://vish9454.github.io/resume/',
  githubUrl: 'https://github.com/Vish9454',
  githubRepoUrl: 'https://github.com/Vish9454/resume',
  mergedRepoUrl: 'https://github.com/Vish9454/vishal_resume',
  githubEditIndexUrl: 'https://github.com/Vish9454/resume/edit/master/index.html',
  linkedinUrl: 'https://www.linkedin.com/in/vishal-singh-22011994/',
  pdfReferenceUrl: '/assets/aistudio/Vishal_Singh_latest_6536cb28.pdf',
  photoUrl: '/assets/vishal.jpg',
  githubPhotoPath: 'assets/img/about/vishal.jpg',
  summaryParagraphs: (expLabel: string) => [
    `Working as Senior Application Developer (Assistant Vice President) in Citi Bank. Professional with ${expLabel} of experience in Python, Django/Flask/FastAPI, PostgreSQL, APIs, Payment Gateways, AWS, Azure, Docker, Celery, Redis, Pytest, Linux, Kafka, Scripting, Hadoop/HDFS, Spark/PySpark, SQL, Hive, Impala, Networking. Obtained certificates for AI/ML and Pandas. Have briefly worked on ML/AI, LLM, Data Science, JavaScript, HTML/CSS.`,
    `Experience in Migration, Research and Analysis, Requirement gathering, Product development, Dev testing and Production support, Backend Development using Open Source Technologies, Downstream/Upstream. Interested in Banking/Insurance/Medical/Teaching Domain Technology, Automation, Product and Research & Development.`,
  ],
  summaryTemplate: (expLabel: string) =>
    `Working as Senior Application Developer (Assistant Vice President) in Citi Bank. Professional with ${expLabel} of experience in Python, Django/Flask/FastAPI, PostgreSQL, APIs, Payment Gateways, AWS, Azure, Docker, Celery, Redis, Pytest, Linux, Kafka, Scripting, Hadoop/HDFS, Spark/PySpark, SQL, Hive, Impala, Networking. Obtained certificates for AI/ML and Pandas. Have briefly worked on ML/AI, LLM, Data Science, JavaScript, HTML/CSS. Experience in Migration, Research and Analysis, Requirement gathering, Product development, Dev testing and Production support, Backend Development using Open Source Technologies, Downstream/Upstream. Interested in Banking/Insurance/Medical/Teaching Domain Technology, Automation, Product and Research & Development.`,
  areasOfFocus: [
    'Backend Architecture (Python)',
    'Big Data & ETL Migrations',
    'Distributed Systems & Messaging',
    'Cloud Engineering (AWS & Azure)',
    'System Design (LLD / HLD)',
    'SOLID Principles & Design Patterns',
    'Data Structures & Algorithms',
    'Linux & Production Reliability',
  ],
  activities: [
    'Member of winning company cricket team',
    'Member of company athletics team',
    'Organizes team-building and technical knowledge-sharing sessions',
    'Delivers internal presentations and speeches',
  ],
};

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'citi-bank',
    company: 'Citi Bank',
    role: 'Senior Application Developer (Assistant Vice President)',
    period: 'Jan 2026 – Present',
    location: 'Pune, Maharashtra',
    domain: 'Global Liquidity Reporting System (GLRS)',
    category: 'banking',
    overview:
      'Leading legacy-to-modern platform migration from Scala to Python/PySpark within Citi’s Global Liquidity Reporting System.',
    highlights: [
      'Architecting and migrating legacy Scala batch pipelines to modern Python/PySpark workflows for regulatory liquidity reporting.',
      'Building and maintaining Big Data pipelines across Hadoop, Spark, PySpark, Kafka, HDFS, Hive, Impala, SQL, YAML, and Linux scripting.',
      'Managing upstream and downstream data workflows delivering accurate, auditable reports for government regulatory submissions.',
    ],
    technologies: ['Python', 'PySpark', 'Spark', 'Hadoop', 'HDFS', 'Kafka', 'Hive', 'Impala', 'Scala', 'SQL', 'YAML', 'Linux'],
  },
  {
    id: 'publicis-sapient',
    company: 'Publicis Sapient',
    role: 'Senior Software Engineer',
    period: 'July 2025 – Dec 2025',
    location: 'Pune, Maharashtra',
    domain: 'RBC (Royal Bank of Canada) · CMDL Cloud Migration',
    category: 'banking',
    overview:
      'Contributed to CMDL application migration from on-premise infrastructure to cloud-based architecture for Royal Bank of Canada.',
    highlights: [
      'Refactored core Python services for RBC by flattening nested UI logic and delegating complex UI flows to a dedicated API layer, improving performance and maintainability.',
      'Streamlined Python application workflows during migration from on-premise infrastructure to a cloud-based architecture across AWS and Azure, enhancing scalability and resilience.',
    ],
    technologies: ['Python', 'REST APIs', 'AWS', 'Azure', 'Cloud Migration', 'Refactoring'],
  },
  {
    id: 'bank-of-america',
    company: 'Bank of America',
    role: 'Software Engineer 2B',
    period: 'Jan 2023 – July 2025',
    location: 'Mumbai, Maharashtra',
    domain: 'Prime Brokerage · Uncleared Margin Rules (UMR)',
    category: 'banking',
    overview:
      'Built Python microservices, real-time trading workflows, and regulatory Initial Margin calculation pipelines within Prime Brokerage.',
    highlights: [
      'Delivered regulatory-compliant Initial Margin (IM) calculations for Uncleared Margin Rules (UMR), processing CRIF data across live and hypothetical trade portfolios with strict data governance controls.',
      'Designed trading workflow components interfacing with order management and pricing systems for real-time trade validations and T+1 reconciliation pipelines.',
      'Built RESTful Python microservices supporting real-time coupon quoting and high-availability event distribution through AMPS publish/subscribe messaging.',
      'Developed independent microservices using the Quartz (Athena) framework alongside BOB Jobs, Hugs Monitor, Sandra object-oriented database, Pandas DataFrames, and web visualization reports/KPI dashboards.',
      'Improved code quality using QzFit (unit testing framework), managed team members, conducted technical sessions, and drove end-to-end SDLC delivery via Jira and CI/CD pipelines.',
    ],
    technologies: ['Python', 'Quartz (Athena)', 'AMPS', 'Sandra DB', 'Pandas', 'QzFit', 'BOB Jobs', 'Hugs Monitor', 'CI/CD', 'Jira', 'Agile'],
  },
  {
    id: 'connectwise',
    company: 'ConnectWise',
    role: 'Software Engineer 2',
    period: 'Oct 2021 – Jan 2023',
    location: 'Mumbai, Maharashtra',
    domain: 'BrightGauge Product Engineering',
    category: 'product',
    overview:
      'Engineered integrations, asynchronous data sync pipelines, and PostgreSQL optimizations for the BrightGauge analytics platform.',
    highlights: [
      'Optimized application code and improved performance by 10% using advanced Python OOP patterns (inheritance, context managers, generators/yields) with TDD via Pytest and Mocker.',
      'Built new third-party product integrations for BrightGauge including SentinelOne and ITBoost.',
      'Offloaded large-scale parallel data sync workloads to asynchronous Celery workers backed by Redis for fast read/write processing.',
      'Designed scalable containerized microservices with Docker and YAML configuration management, resolving production issues across AWS (CloudWatch, EC2, S3, RDS reader/writer instances, Amazon Aurora), Sentry, and Datadog.',
      'Engineered PostgreSQL features including Foreign Data Wrappers (FDW), Foreign Tables, Materialized Views, table partitioning, and PgBouncer connection pooling.',
    ],
    technologies: ['Python', 'Celery', 'Redis', 'PostgreSQL', 'Amazon Aurora', 'PgBouncer', 'Docker', 'AWS', 'Pytest', 'Sentry', 'Datadog'],
  },
  {
    id: 'algoworks',
    company: 'Algoworks',
    role: 'Software Engineer',
    period: 'Nov 2020 – Oct 2021',
    location: 'Noida, UP',
    domain: 'Backend APIs & SaaS Delivery',
    category: 'product',
    overview:
      'Developed Django and FastAPI backend systems, payment gateway integrations, and cloud automation across multiple client platforms.',
    highlights: [
      'Developed and maintained RESTful APIs using FastAPI, improving data retrieval performance by 40% alongside asynchronous background jobs for responsive user experiences.',
      'Integrated Stripe for payment holds and recurring subscriptions, plus Google Play in-app purchases and cron-driven remote data synchronization.',
      'Designed core Django data models, REST/SOAP integrations, Generic ViewSets, Generic Foreign Keys, JSON/Array fields, and migration squashing/reverts.',
      'Optimized Django ORM query performance with indexing, pagination, filtering, SQL query logging, Django Debug Toolbar, and custom management commands.',
      'Automated document uploads with AWS Boto3, notifications via SendGrid and PyFCM, messaging via Twilio, code quality tracking with Sonar, and server setup alongside DevOps.',
      'Delivered client projects including Ryzemd, Crimpit, Addison, BrightGauge, FakeIT Photo, Food Installation App, and Pharmacy App.',
    ],
    technologies: ['Python', 'FastAPI', 'Django', 'DRF', 'REST/SOAP', 'Stripe', 'AWS Boto3', 'SendGrid', 'Twilio', 'PyFCM', 'Sonar'],
  },
  {
    id: 'ameyo',
    company: 'Ameyo Soft Solutions',
    role: 'Product Engineer',
    period: 'Nov 2018 – Nov 2020',
    location: 'Gurugram, Haryana',
    domain: 'Python Scripting, Database Automation & Web',
    category: 'product',
    overview:
      'Built server-side Python automation, multi-database reporting scripts, backup workflows, and responsive web interfaces.',
    highlights: [
      'Developed server-side Python automation scripts with Pandas and Matplotlib for operational reporting, connecting concurrently across multiple databases via cron jobs and multithreading.',
      'Automated code migrations, database schema creation, and backup/restoration workflows through scripted maintenance pipelines.',
      'Managed source control workflows with Git (branching, merging, commit/merge reverts, stashing) and integrated with the GitHub REST API.',
      'Built and maintained responsive company web interfaces with HTML, CSS, and modern ES6+ JavaScript, improving UI performance in collaboration with designers.',
    ],
    technologies: ['Python', 'Pandas', 'Matplotlib', 'SQL', 'Cron', 'Threading', 'Git', 'JavaScript (ES6+)', 'HTML/CSS'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages & Querying',
    items: ['Python', 'SQL', 'Scala (migration)', 'JavaScript (ES6+)', 'C', 'C++', 'HTML', 'CSS', 'YAML'],
  },
  {
    title: 'Big Data & Messaging',
    items: ['PySpark', 'Apache Spark', 'Hadoop', 'HDFS', 'Hive', 'Impala', 'Kafka', 'AMPS Pub/Sub', 'Pandas', 'Matplotlib'],
  },
  {
    title: 'Backend & APIs',
    items: ['FastAPI', 'Django', 'Django REST Framework', 'Flask', 'Celery', 'REST & SOAP APIs', 'Quartz (Athena)', 'Microservices'],
  },
  {
    title: 'Databases & Caching',
    items: ['PostgreSQL (FDW, MVs, Partitioning)', 'PgBouncer', 'Amazon Aurora', 'RDS', 'Redis', 'Sandra DB', 'RDBMS Design', 'pgAdmin'],
  },
  {
    title: 'Cloud, DevOps & OS',
    items: ['AWS (EC2, S3, CloudWatch, RDS, Boto3)', 'Azure', 'Docker', 'CI/CD', 'CircleCI', 'Git', 'GitLab', 'Bitbucket', 'Linux (Ubuntu, CentOS, RHEL, Fedora)'],
  },
  {
    title: 'Testing, Observability & Platforms',
    items: [
      'Pytest',
      'Mocker',
      'TDD',
      'QzFit',
      'QzDev',
      'Bob Monitor',
      'Hugs Monitor',
      'Sonar',
      'Sentry',
      'Datadog',
      'Zabbix',
      'Jira',
      'Swagger',
      'Postman',
      'Stripe',
      'SendGrid',
      'Twilio',
      'PyFCM',
      'Salesforce',
      'Zendesk',
      'Zoho',
      'LeadSquared',
    ],
  },
];

export const LEARNING_SKILLS = {
  title: 'Learning & Future Skills',
  subtitle: 'GenAI & LLMOps',
  items: [
    {
      label: 'End-to-End GenAI & LLMOps Architecture',
      text: 'Completed hands-on study of end-to-end GenAI & LLMOps architectures, covering retrieval pipelines (RAG, VectorDBs, Rerankers), agentic protocols (MCP, Agentic Memory), and production governance (LLM Gateways, Guardrails, Observability, Evals, and Red Teaming).',
    },
    {
      label: 'Production RAG & Agentic Chatbot (In Progress)',
      text: 'Building an end-to-end RAG assistant with LangGraph, MCP, Qdrant, and FlashRank, backed by hands-on proficiency across LangChain, ChromaDB/FAISS, LLM Gateways (Portkey/TensorZero), Evals/Observability (RAGAS, DeepEval, LangSmith, Logfire), and AI Safety (NeMo Guardrails, Llama Guard, PyRIT, Garak).',
    },
  ],
};

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    institution: 'JSS Academy of Technical Education, Noida, UP',
    period: '2013 – 2017',
    detail: 'UPTU / AKTU Board',
  },
  {
    degree: 'Class X & XII (ICSE / ISC Board)',
    institution: 'Holy Cross School, Ballia, UP',
    period: '2010 – 2012',
    detail: 'Science (Class X) · PCM (Class XII)',
    isSchool: true,
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    name: 'IBM Machine Learning Professional Certificate',
    issuer: 'Coursera / IBM',
    url: 'https://www.coursera.org/account/accomplishments/professional-cert/SCNAOVWX3LUK',
    source: 'pdf',
  },
  {
    name: 'Deep Learning ML',
    issuer: 'Coursera',
    url: 'https://coursera.org/share/3077a958b960370a52f1ca5926b2b74c',
    source: 'github',
  },
  {
    name: 'Pandas Learning Certification',
    issuer: 'Udemy',
    url: 'https://udemy-certificate.s3.amazonaws.com/pdf/UC-49f7178e-a219-45d4-a1dc-cecade9ead09.pdf',
    source: 'pdf',
  },
  {
    name: 'Python Certificate',
    issuer: 'Skillsoft',
    url: 'https://skillsoft.digitalbadges.skillsoft.com/faf82aa9-bf9a-4b9a-4b23-85c7-1d2c0952e4ae',
    source: 'pdf',
  },
  {
    name: 'Python Certificate',
    issuer: 'HackerRank',
    url: 'https://www.hackerrank.com/certificates/b9c679476df6',
    source: 'github',
  },
  {
    name: 'Problem Solving Certificate',
    issuer: 'HackerRank',
    url: 'https://www.hackerrank.com/certificates/cc2aeac4906a',
    source: 'pdf',
  },
];

export const GITHUB_SKILLSOFT_URL =
  'https://skillsoft.digitalbadges.skillsoft.com/168312f3-f828-4130-a5b6-a68a2777fcc2';

export const SYNC_CHANGELOG: SyncChangeItem[] = [
  {
    area: 'Experience Content Sync',
    status: 'synced',
    summary: 'Pulled all richer PDF bullets onto the web version',
    detail:
      'Added Citi Bank GLRS/migration summary, Bank of America UMR/CRIF/Equity Swaps & real-time coupon quoting bullets, ConnectWise 10% optimization metric, Algoworks FastAPI 40% metric & projects, and Ameyo ES6+/UI bullets.',
  },
  {
    area: 'ATS Technical Skills Matrix',
    status: 'synced',
    summary: 'Closed keyword gap across 6 categorized groups',
    detail:
      'Added PySpark, Spark, Hadoop, HDFS, Hive, Impala, Kafka, Scala, Azure, FastAPI, Django, Flask, PostgreSQL, Redis, Celery, Pytest, AMPS, Pandas, Stripe, Twilio, and SendGrid—and moved RDBMS out of Programming Languages.',
  },
  {
    area: 'Broken Links & HTML Bugs',
    status: 'fixed',
    summary: 'Replaced legacy template & fixed test mailto',
    detail:
      'Removed the test mailto ("subject=Resume Tesing&body=Hi Vishal, It is Testing"), fixed all dead navbar anchors (#TechinalSkills, #home, etc.), removed duplicate conflicting jQuery loads (2.1.4 + jquery-min.js), removed duplicate Ameyo bullet, and added your GitHub profile link.',
  },
  {
    area: 'Copy, Grammar & Privacy',
    status: 'fixed',
    summary: 'Corrected typos, tense, and removed sensitive fields',
    detail:
      'Fixed Arora → Amazon Aurora, TTD → TDD, Techinal → Technical, Agrregate → Aggregate, DeepLeraning → Deep Learning, ICSE → ISC for Class XII, API’s/UT’s/KPI’s plural apostrophes, and past-role "currently working on" phrases. Removed DOB, sex, and exact street/PIN address.',
  },
  {
    area: 'Years of Experience',
    status: 'synced',
    summary: 'Set to 10+ years per your preference',
    detail:
      'Updated the summary, profile table, and metrics row to display 10+ years. You can still adjust between 10+, 9+, and 8+ inside Export options if needed.',
  },
  {
    area: 'Skillsoft Badge & Algoworks Project',
    status: 'verify',
    summary: 'Two quick manual checks before committing',
    detail:
      'Confirm which Skillsoft Python badge URL is current (PDF: faf82aa9... vs GitHub: 168312f3...), and confirm whether listing BrightGauge under Algoworks was a prior client engagement (since BrightGauge is ConnectWise’s product).',
  },
];
