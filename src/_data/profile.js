// Single source of truth for every fact about Navin used across the site.
// Edit here once — every page (hero, about, JSON-LD, FAQ, footer, llms.txt) reads from this file.
// Mirrors actnavin.github.io/src/_data/profile.js — same person, separate repo. Keep in sync.

const CAREER_START = "2016-08-01";

function yearsOfExperience(fromISO, asOf = new Date()) {
  const start = new Date(fromISO);
  const years = (asOf - start) / (1000 * 60 * 60 * 24 * 365.25);
  return Math.floor(years);
}

const years = yearsOfExperience(CAREER_START);

module.exports = {
  name: "Navin Kumar",
  givenName: "Navin",
  familyName: "Kumar",
  jobTitle: "Lead Application Engineer",
  tagline: "Ruby on Rails, Distributed Systems & AI/LLM Engineering",
  careerStart: CAREER_START,
  yearsOfExperience: years,
  yearsLabel: `${years}+`,

  email: "navinkumar2508@gmail.com",
  phone: "+91 97386 77711",
  phoneHref: "+919738677711",

  location: {
    locality: "Pune",
    region: "Maharashtra",
    country: "IN",
    geoRegion: "IN-MH",
    display: "Pune, Maharashtra, India",
  },
  openToRelocate: true,
  availability: "Full-Time · Remote / Hybrid / Onsite (India)",

  social: {
    linkedin: "https://linkedin.com/in/dynamicnavin",
    linkedinHandle: "linkedin.com/in/dynamicnavin",
    github: "https://github.com/Navin-Baliyase",
    githubHandle: "github.com/Navin-Baliyase",
    twitter: "@dynamicnavin",
  },

  siblingSite: {
    url: "https://rubyonrails.info/",
    label: "Portfolio & Blog",
  },

  stats: {
    usersServed: "10K+",
    uptime: "99.9%",
    efficiencyGain: "~40%",
  },

  education: {
    degree: "Bachelor of Engineering in Computer Science",
    school: "Visvesvaraya Technological University",
    period: "2012 — 2016",
    location: "Bangalore, India",
  },

  currentEmployer: {
    name: "CloudBolt Software",
    url: "https://www.cloudbolt.io",
  },

  experience: [
    {
      company: "CloudBolt Software",
      companyUrl: "https://www.cloudbolt.io",
      title: "Lead Software Engineer",
      start: "2022-06",
      end: null,
      current: true,
      badge: "Current",
      bullets: [
        "Led a team of 5+ engineers delivering enterprise SaaS solutions serving 10K+ users",
        "Spearheaded monolith-to-microservices migration, improving scalability and reducing technical debt",
        "Integrated LLM, RAG, and AI-agent workflows with application data, APIs, and deterministic backend services",
        "Improved deployment frequency from bi-weekly to weekly releases via CI/CD optimisation",
        "Enhanced system performance through caching and DB tuning, cutting response time by ~30%",
        "Maintained 99.9%+ system uptime through resilient architecture and monitoring improvements",
        "Partnered with product and leadership to align engineering roadmap with business objectives",
      ],
    },
    {
      company: "CloudBolt Software",
      companyUrl: "https://www.cloudbolt.io",
      title: "Senior Software Engineer",
      start: "2020-10",
      end: "2022-06",
      badge: "1.5 yrs",
      bullets: [
        "Designed scalable REST APIs and backend services handling high-volume enterprise workloads",
        "Automated infrastructure provisioning using AWS CloudFormation",
        "Mentored junior engineers, reducing onboarding time by ~30%",
      ],
    },
    {
      company: "MyUpchar.com",
      title: "Senior Software Development Engineer",
      start: "2019-09",
      end: "2020-10",
      badge: "1 yr",
      bullets: [
        "Architected backend systems supporting e-commerce operations and warehouse automation",
        "Improved operational efficiency by ~40% through backend workflow automation",
        "Reduced API latency and improved service reliability across distributed systems",
      ],
    },
    {
      company: "Pyramid IT Consulting Pvt Ltd",
      title: "Software Engineer, Ruby on Rails",
      start: "2019-03",
      end: "2019-08",
      badge: "6 mos",
      bullets: [
        "Upgraded a legacy Rails application from an older major version to a current release for an insurance and healthcare client",
        "Implemented Sidekiq-based background job processing as part of the migration",
        "Coordinated directly with client stakeholders to de-risk the upgrade in a compliance-sensitive domain",
      ],
    },
    {
      company: "Kreatio Software Pvt Ltd",
      title: "Software Engineer",
      start: "2016-08",
      end: "2019-03",
      badge: "2.5 yrs",
      bullets: [
        "Developed scalable Ruby on Rails applications and RESTful services",
        "Improved test coverage and reduced production defects",
        "Supported AWS/Azure deployments and performance optimisation initiatives",
      ],
    },
  ],

  skills: [
    {
      name: "Backend & Languages",
      tags: ["Ruby", "Ruby on Rails", "Rails 7", "Hotwire / Turbo", "REST APIs", "Microservices"],
    },
    {
      name: "Cloud & Infrastructure",
      tags: ["AWS", "Azure", "CloudFormation", "CI/CD", "Docker"],
    },
    {
      name: "Databases & Data",
      tags: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch", "ETL / ELT", "AWS Glue"],
    },
    {
      name: "Leadership & Process",
      tags: ["Engineering Leadership", "Mentorship", "Agile / Scrum", "System Design", "Git"],
    },
    {
      name: "AI & LLM Engineering",
      tags: ["LLMs", "RAG", "AI Agents", "Prompt Engineering", "LLM APIs"],
    },
  ],

  testimonials: [
    {
      quote:
        "Navin is a great guy to have in your team. His command over different technology domains makes him stand out. He single-handedly managed some very critical projects during the time I got an opportunity to work with him.",
      name: "Himanshu Goyal",
      role: "Tech @ Yabx · Direct Manager",
    },
    {
      quote:
        "Navin is a very knowledgeable and intelligent person and it is a joy working with him. Not only is he sharp with his programming skills, but is also very sensible to brainstorm business ideas and come up with a market-ready solution. I absolutely loved working with him and will definitely work again.",
      name: "Rohit Lalit Kapur",
      role: "Client",
    },
    {
      quote:
        "Navin is a professional well versed in ROR. He promptly replies to any queries and provides suggestions during the course of a project to make the process smoother.",
      name: "Mandeep Sandhu",
      role: "Developer, E-commerce",
    },
    {
      quote:
        "Navin is a fantastic person to work with — a diligent and intelligent professional. As a product manager you can count on him to get the job done. He thoroughly understands the product requirements and consistently delivers high-quality work.",
      name: "Pankaj Parihar",
      role: "Director, CX at Jar",
    },
  ],

  faq: [
    {
      q: "Are you open to full-time Ruby on Rails roles?",
      a: "Yes — I'm actively open to full-time Ruby on Rails engineering roles, remote, hybrid, or onsite, anywhere in India.",
    },
    {
      q: "What do you bring to a full-time Ruby on Rails team?",
      a: "Full-stack and backend Ruby on Rails development including REST API design, microservices architecture, SaaS platform development, performance optimisation, AWS and Azure cloud infrastructure, CI/CD pipeline setup, LLM/RAG/AI-agent integration, and engineering/tech-lead experience.",
    },
    {
      q: "Do you have experience with LLMs, RAG, or AI agents?",
      a: "Yes. Alongside Ruby on Rails backend engineering, I have hands-on experience integrating LLMs, retrieval-augmented generation (RAG), and AI-agent workflows into production application data, APIs, and deterministic backend services — including at CloudBolt Software and in my own RAG-based side projects.",
    },
    {
      q: "Which Rails versions and technologies do you work with?",
      a: "I work with Rails 5, 6, and 7 including Hotwire/Turbo. My stack includes Ruby on Rails, PostgreSQL, MySQL, Redis, Sidekiq, RSpec, Devise, AWS, Azure, Docker, and GitHub Actions.",
    },
    {
      q: "Would you join a startup or only a large enterprise?",
      a: "Both. I'm open to full-time roles at early-stage SaaS startups building their first Rails product, scale-ups migrating off a monolith, and larger enterprises needing a senior Rails engineer or engineering manager.",
    },
    {
      q: "Are you open to remote, hybrid, or onsite roles?",
      a: "Yes — I'm open to remote roles, hybrid arrangements, or relocating for an onsite role, anywhere in India.",
    },
    {
      q: 'Is a "RoR developer" different from a "Ruby on Rails developer"?',
      a: "No — RoR is simply shorthand for Ruby on Rails. Whether you search for a RoR developer or a Ruby on Rails developer, you're looking for the same skill set, and I fit both.",
    },
    {
      q: "Are you also available for freelance or contract Ruby on Rails work?",
      a: "Yes, on a secondary basis. A full-time role is my primary goal, but I'm also open to select freelance or contract Ruby on Rails engagements — API builds, performance audits, migrations, or fractional tech-lead work — on a part-time or project basis.",
    },
    {
      q: "How do I reach you about a full-time Ruby on Rails role?",
      a: "Email navinkumar2508@gmail.com or call +91 97386 77711 with a brief description of the role. I'll respond within 24 hours with questions, availability, and next steps.",
    },
  ],
};
