export const profile = {
  name: "Pratik Kulkarni",
  title: "Senior Full-Stack Developer",
  email: "pratikk1916@gmail.com",
  mailto: "mailto:pratikk1916@gmail.com?subject=Let%E2%80%99s%20talk%20about%20a%20project",
  linkedin: "https://www.linkedin.com/in/pratikk19",
};

export const navigation = [
  ["Work", "#work"],
  ["Experience", "#leadership"],
  ["Award", "#award"],
  ["Toolkit", "#toolkit"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export const projects = [
  {
    name: "GIntiAI",
    signal: "people",
    does: "counts people",
    category: "Retail analytics and IoT",
    kind: "Professional",
    summary: "A real-time retail analytics platform for customer footfall, gender demographics and group counts.",
    contribution: "Managed major delivery across backend APIs, frontend integration and production deployment. Integrated two custom IoT devices, coordinated with OEMs, implemented MQTT data ingestion and device configuration through CMS Admin.",
    stack: ["React", "Redux", "Python", "FastAPI", "PostgreSQL", "RabbitMQ", "MQTT", "InfluxDB", "Docker", "Device integrations", "OEM coordination", "Git", "GitHub", "Postman", "Production support", "Technical planning", "Solution design", "Team coordination", "Mentoring", "Cross-functional collaboration"],
  },
  {
    name: "NetraAI",
    signal: "camera",
    does: "monitors cameras",
    category: "Camera monitoring",
    kind: "Professional",
    summary: "A platform for managing connected surveillance camera image feeds and monitoring workflows.",
    contribution: "Contributed camera OEM integrations, monitoring interfaces, backend APIs, reporting, ticket management and time-lapse features. Worked across frontend, backend, storage and deployment.",
    stack: ["React", "Redux", "Python", "FastAPI", "RabbitMQ", "MongoDB", "MinIO / S3", "PostgreSQL", "Docker", "Camera integration", "OEM coordination", "Git", "GitHub", "Postman", "Production support", "Technical planning", "Solution design", "Team coordination", "Mentoring", "Cross-functional collaboration"],
  },
  {
    name: "SentrixAI",
    signal: "alarm",
    does: "raises alarms",
    category: "Real-time alert monitoring",
    kind: "Professional",
    summary: "An alert monitoring system for intrusion panels connected and configured through CMS Admin.",
    contribution: "Contributed to security event processing, real-time alert interfaces and backend services. Built alert acknowledgement and reset workflows, with SMS and email notifications to support response.",
    stack: ["React", "Redux", "Python", "FastAPI", "WebSocket", "PostgreSQL", "RabbitMQ", "Docker", "Intrusion panel integration", "Git", "GitHub", "Postman", "Production support", "Technical planning", "Solution design", "Team coordination", "Mentoring", "Cross-functional collaboration"],
  },
  {
    name: "CMS Admin",
    signal: "config",
    does: "configures them all",
    category: "Central device configuration",
    kind: "Professional",
    summary: "A centralized administration portal to configure cameras, intrusion panels and people-counting devices.",
    contribution: "Developed device configuration interfaces, dashboards, reports and management workflows. The portal provides the administration layer for connected products, including panels monitored by SentrixAI.",
    stack: ["React", "Redux", "Python", "FastAPI", "PostgreSQL", "RabbitMQ", "Docker", "MongoDB", "Device integrations", "Git", "GitHub", "Postman", "Production support", "Technical planning", "Solution design", "Team coordination", "Mentoring", "Cross-functional collaboration"],
  },
  {
    name: "YourHelp",
    category: "Community support platform",
    kind: "Final year project, 2022",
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
  },
  {
    name: "Online Blood Bank Management System",
    category: "Healthcare information system",
    kind: "Final year project, 2019",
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
  },
  {
    name: "Impact of Social Media on Student",
    category: "Machine learning and educational research",
    kind: "Academic project, 2021",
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
  },
];

export const products = projects.filter(({ signal }) => signal);
export const academicProjects = projects.filter(({ signal }) => !signal);

// Skill names match the names used in each project's `stack`, so the toolkit can highlight them.
export const skillGroups = [
  ["Frontend", ["React", "Redux", "JavaScript", "HTML", "CSS", "Bootstrap"]],
  ["Backend and APIs", ["Python", "FastAPI", "Node.js", "REST APIs", "PHP"]],
  ["Data and storage", ["PostgreSQL", "MySQL", "MongoDB", "InfluxDB", "MinIO / S3"]],
  ["Messaging and integrations", ["RabbitMQ", "MQTT", "WebSocket", "Device integrations", "Camera integration", "Intrusion panel integration", "OEM coordination"]],
  ["Delivery", ["Docker", "Git", "GitHub", "Postman", "Production support"]],
  ["Engineering leadership", ["Technical planning", "Solution design", "Team coordination", "Mentoring", "Cross-functional collaboration"]],
  ["Machine learning and data", ["Machine Learning", "Data analysis", "Logistic Regression", "Random Forest", "Google Forms"]],
];

export const roles = [
  {
    title: "Senior Full-Stack Developer",
    dates: "Nov 2026 to now",
    work: "Technical ownership, architecture and engineering decisions, production reliability, OEM coordination, planning and guidance for junior developers.",
  },
  {
    title: "Full-Stack Developer",
    dates: "Jun 2025 to Oct 2026",
    work: "End-to-end product features, FastAPI services, database-backed workflows, third-party API and service integrations, Docker deployments and production support.",
  },
  {
    title: "Junior UI Developer",
    dates: "Nov 2023 to May 2025",
    work: "Responsive React and Redux interfaces, dashboards, reusable components, REST API integration and product workflows.",
  },
  {
    title: "Trainee UI Developer",
    dates: "Jun 2023 to Oct 2023",
    work: "Started in the R&D team, contributing React interfaces, reusable UI components and API integrations.",
  },
];

export const education = [
  {
    dates: "2019 to 2022",
    title: "B.Tech, Computer Science & Engineering",
    detail: "Deogiri Institute of Engineering and Management Studies · 8.23/10 CGPA",
  },
  {
    dates: "2016 to 2019",
    title: "Diploma, Computer Engineering",
    detail: "MGM’s Polytechnic · 80.50%",
  },
];

export const award = {
  year: "2024–2025",
  company: "Integrated Active Monitoring Pvt. Ltd., Pune",
  detail: "Recognized for professional contributions, performance and commitment to organizational objectives.",
};

export const certifications = [
  "Front-end Web Development with React",
  "Blockchain Essentials",
  "Build Your Own Chatbot, Level 1",
  "Cybersecurity Fundamentals",
  "Java and Python Full-stack Development and Manual Testing",
];
