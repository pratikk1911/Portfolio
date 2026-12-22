export const profile = {
  name: "Pratik Kulkarni",
  title: "Senior Full-Stack Developer",
  email: "pratikk1916@gmail.com",
  linkedin: "https://www.linkedin.com/in/pratikk19",
};

export const navigation = [
  ["Work", "#work"],
  ["Leadership", "#leadership"],
  ["Toolkit", "#toolkit"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export const projects = [
  {
    id: "01",
    name: "GIntiAI",
    category: "RETAIL ANALYTICS / IOT",
    kind: "Professional · IAM",
    summary: "A real-time retail analytics platform for customer footfall, gender demographics and group counts.",
    contribution: "Managed major delivery across backend APIs, frontend integration and production deployment. Integrated two custom IoT devices, coordinated with OEMs, implemented MQTT data ingestion and device configuration through CMS Admin.",
    stack: ["React", "Redux", "Python", "FastAPI", "PostgreSQL", "RabbitMQ", "MQTT", "InfluxDB", "Docker"],
    mark: "01",
  },
  {
    id: "02",
    name: "NetraAI",
    category: "CAMERA MONITORING",
    kind: "Professional · IAM",
    summary: "A platform for managing connected surveillance camera image feeds and monitoring workflows.",
    contribution: "Contributed camera OEM integrations, monitoring interfaces, backend APIs, reporting, ticket management and time-lapse features. Worked across frontend, backend, storage and deployment.",
    stack: ["React", "Redux", "Python", "FastAPI", "RabbitMQ", "MongoDB", "MinIO / S3", "PostgreSQL", "Docker"],
    mark: "02",
  },
  {
    id: "03",
    name: "SentrixAI",
    category: "REAL-TIME ALERT MONITORING",
    kind: "Professional · IAM",
    summary: "An alert monitoring system for intrusion panels connected and configured through CMS Admin.",
    contribution: "Contributed to security event processing, real-time alert interfaces and backend services. Built alert acknowledgement and reset workflows, with SMS and email notifications to support response.",
    stack: ["React", "Redux", "Python", "FastAPI", "WebSocket", "PostgreSQL", "RabbitMQ", "Docker"],
    mark: "03",
  },
  {
    id: "04",
    name: "CMS Admin",
    category: "CENTRAL DEVICE CONFIGURATION",
    kind: "Professional · IAM",
    summary: "A centralized administration portal to configure cameras, intrusion panels and people-counting devices.",
    contribution: "Developed device configuration interfaces, dashboards, reports and management workflows. The portal provides the administration layer for connected products, including panels monitored by SentrixAI.",
    stack: ["React", "Redux", "Python", "FastAPI", "PostgreSQL", "RabbitMQ", "Docker", "MongoDB"],
    mark: "04",
  },
  {
    id: "05",
    name: "YourHelp",
    category: "COMMUNITY SUPPORT PLATFORM",
    kind: "Academic project",
    summary: "A web-based donation and social-help platform connecting donors with NGOs, orphanages, old-age homes and other social-service organisations through a shared system.",
    contribution: "Designed around accessible community support and donor–organisation connectivity. Organisations can communicate their needs, while donors can discover causes and review donation history.",
    details: [
      "Donor registration, login, profiles, organisation discovery and donation history",
      "Central admin for donors, organisations, social-service records and donations",
      "Organisation records and needs, with supporting documents",
      "Donation requests, records and reports",
      "Organisation information and contact details to help donors choose causes",
    ],
    stack: ["React", "Node.js", "MongoDB"],
    mark: "05",
  },
  {
    id: "06",
    name: "Online Blood Bank Management System",
    category: "HEALTHCARE INFORMATION SYSTEM",
    kind: "Academic project · Published work, 2019",
    summary: "A centralized web platform concept to improve coordination between donors, blood banks, hospitals and recipients in Aurangabad.",
    contribution: "Focused on making blood availability easier to find and simplifying donor and blood bank information management. The project was also co-authored as “Online Blood Bank Information System in Aurangabad.” Vol. 8, Issue 3, pp. 75–80 · ISSN 2278-1323.",
    details: [
      "Donor registration, login and profile management",
      "Blood bank registration and information management",
      "Blood stock updates and blood availability search",
      "Donor information to help connect potential donors with people in need",
      "Donation camp information",
      "Centralized donor, blood bank and hospital-related information",
    ],
    stack: ["HTML", "CSS", "JavaScript", "MySQL", "PHP"],
    mark: "06",
  },
  {
    id: "07",
    name: "Impact of Social Media on Student",
    category: "MACHINE LEARNING / EDUCATIONAL RESEARCH",
    kind: "Academic project",
    summary: "A machine learning-based study of social media use and its relationship to students’ personal lives, behaviour and academic performance.",
    contribution: "Collected survey responses through Google Forms (274 records, 13 attributes), then explored supervised classification to identify usage patterns and predict potential effects. Examined positive outcomes such as learning and communication alongside distraction, excessive use and behavioural changes.",
    details: [
      "Analysed platform preferences, time spent and communication habits",
      "Preprocessed survey data and examined patterns and relationships",
      "Considered Logistic Regression as the primary proposed classifier",
      "Explored Random Forest as an alternative classification approach",
      "Studied possible effects on personal life and academic performance",
    ],
    stack: ["Machine Learning", "Data analysis", "Logistic Regression", "Random Forest", "Google Forms"],
    mark: "07",
  },
];

export const skillGroups = [
  ["01", "Frontend", "React.js · Redux · JavaScript · HTML · CSS · Bootstrap"],
  ["02", "Backend & APIs", "Python · FastAPI · Node.js · REST APIs · PHP"],
  ["03", "Data & storage", "PostgreSQL · MySQL · MongoDB · InfluxDB · MinIO / S3"],
  ["04", "Messaging & integrations", "RabbitMQ · MQTT · API and service integrations · device integrations · OEM coordination"],
  ["05", "Delivery", "Docker · Git · GitHub · Postman · Production support"],
  ["06", "Engineering leadership", "Technical planning · Solution design · Team coordination · Mentoring · Cross-functional collaboration"],
];

export const roles = [
  {
    title: "Senior Full-Stack Developer",
    dates: "NOV 2026 — PRESENT",
    work: "Technical ownership, architecture and engineering decisions, production reliability, OEM coordination, planning and guidance for junior developers.",
  },
  {
    title: "Full-Stack Developer",
    dates: "JUN 2025 — OCT 2026",
    work: "End-to-end product features, FastAPI services, database-backed workflows, third-party API and service integrations, Docker deployments and production support.",
  },
  {
    title: "Junior UI Developer",
    dates: "NOV 2023 — MAY 2025",
    work: "Responsive React and Redux interfaces, dashboards, reusable components, REST API integration and product workflows.",
  },
  {
    title: "Trainee UI Developer",
    dates: "JUN 2023 — OCT 2023",
    work: "Started in the R&D team, contributing React interfaces, reusable UI components and API integrations.",
  },
];

export const education = [
  {
    dates: "2019 — 2022",
    title: "B.Tech, Computer Science & Engineering",
    detail: "Deogiri Institute of Engineering and Management Studies · 8.23/10 CGPA",
  },
  {
    dates: "2016 — 2019",
    title: "Diploma, Computer Engineering",
    detail: "MGM’s Polytechnic · 80.50%",
  },
  {
    dates: "2024 — 2025",
    title: "Employee of the Year",
    detail: "Integrated Active Monitoring · Recognized for performance and contribution.",
  },
  {
    dates: "LANGUAGES",
    title: "English · Hindi · Marathi",
    detail: "Marathi: native · Hindi and English: full professional proficiency.",
  },
];

export const certifications =
  "Front-end Web Development with React · Blockchain Essentials · Build Your Own Chatbot — Level 1 · Cybersecurity Fundamentals · Java & Python Full-stack Development and Manual Testing";
