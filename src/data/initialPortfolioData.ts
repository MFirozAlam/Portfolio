import { CandidateInfo } from '../types';

export const INITIAL_CV_TEXT = `MOHAMMAD FIROZ ALAM
JAVA FULL STACK DEVELOPER
Hyderabad, Telangana   |   +91 91550 64260   |   mdfirozalam04@gmail.com
LinkedIn: http://www.linkedin.com/in/mohammad-firoz-alam-1551041b4
GitHub: https://github.com/mFirozAlam/
LeetCode: https://leetcode.com/u/firoz9155/
Live CV: https://classy-cassata-5d5317.netlify.app/

PROFILE
Java Full Stack Developer with hands-on experience in Java, Spring Boot, MySQL, REST APIs, JavaScript, and React. Experienced in backend development, JWT authentication, database optimization, and web application development. Strong problem-solving skills with 240+ LeetCode problems solved and practical experience building full-stack applications.

CORE TECHNOLOGIES
Languages	Java, JavaScript, SQL, C	Backend	Spring Boot, REST APIs, JWT, Microservices
Frontend	React, HTML, CSS	Data & Tools	MySQL, MongoDB, Git, GitHub, Docker, JUnit, VS Code, CI/CD

EXPERIENCE
Software Engineer Intern | Athira Technology | Hyderabad | May 2024 – Apr 2025
• Engineered RESTful APIs for blog and comment management supporting 5,000+ daily requests.
• Reduced database query latency by 65% through query optimization.
• Implemented JWT-based authentication and authorization.

Project Trainee | Infotrixs | Oct 2023 – Jan 2024
• Built an admin dashboard to improve project tracking and team productivity.
• Resolved 90% of reported real-time system issues.

EDUCATION
Master of Computer Applications (MCA) | Vinoba Bhave University | 2022 – 2024 | CGPA: 7.24

PROJECTS
Food Ordering System — Swiggy Clone  |  React, JavaScript, Vite
• Live Demo: https://food-orderg-systm.netlify.app/
• Built a responsive food-ordering application with menu browsing, categories, cart, checkout, delivery addresses, and order tracking.
• Implemented Promise-based order processing with getMenu(), TakeOrder(), orderPrep(), payOrder(), and thankyouFnc() using sequential asynchronous flows.
• Added simulated OTP login/signup, resend and verification flow, plus browser GPS-based delivery location and reverse geocoding.
• GitHub: https://github.com/mFirozAlam/

Sports Day Event Simulator  |  JavaScript, React, Vite
• Live Demo: https://sports-day-callback.netlify.app/
• Implemented callback-based event sequencing for Opening Ceremony, 100M Race, Long Jump, High Jump, and Award Ceremony.
• Used setTimeout() delays, randomized race results, dynamic scoring, user input validation, and interactive event logs.

Instagram Clone  |  React, JavaScript, CSS
• Live Demo: https://sprightly-empanada-c08004.netlify.app/
• Built a responsive Instagram-inspired social media interface focused on modern feed and profile experiences.

Pizza Restaurant UI  |  HTML, CSS, JavaScript
• Live Demo: https://distinguished-harlequin-dixgn0z3ag.edgeone.app/
• Designed and developed a responsive restaurant interface for browsing pizza offerings with a polished, user-friendly layout.

Academic Tracker App  |  Kotlin, Firebase, Android Studio
• Developed a role-based academic management system for managing academic information.

Blood Bank Management System  |  HTML, CSS, Python, MySQL
• Built a web platform for blood donation and inventory management.

PROBLEM SOLVING
240+ LeetCode problems	DEVELOPMENT
Java • Spring Boot • React	WORK STYLE
Teamwork • Adaptability • Quick Learning`;

export const INITIAL_PORTFOLIO_DATA: CandidateInfo = {
  name: "Mohammad Firoz Alam",
  title: "Java Full Stack Developer",
  location: "Hyderabad, Telangana",
  phone: "+91 91550 64260",
  email: "mdfirozalam04@gmail.com",
  linkedin: "http://www.linkedin.com/in/mohammad-firoz-alam-1551041b4",
  github: "https://github.com/mFirozAlam/",
  leetcode: "https://leetcode.com/u/firoz9155/",
  leetcodeCount: "240+",
  cvLink: "https://classy-cassata-5d5317.netlify.app/",
  profileSummary: "Java Full Stack Developer with hands-on experience in Java, Spring Boot, MySQL, REST APIs, JavaScript, and React. Experienced in backend development, JWT authentication, database optimization, and web application development. Strong problem-solving skills with 240+ LeetCode problems solved and practical experience building full-stack applications.",
  coreTechnologies: {
    Languages: ["Java", "JavaScript", "SQL", "C"],
    Backend: ["Spring Boot", "REST APIs", "JWT", "Microservices"],
    Frontend: ["React", "HTML", "CSS"],
    DataAndTools: ["MySQL", "MongoDB", "Git", "GitHub", "Docker", "JUnit", "VS Code", "CI/CD"],
    WorkStyle: ["Teamwork", "Adaptability", "Quick Learning"]
  },
  experience: [
    {
      id: "exp-1",
      role: "Software Engineer Intern",
      company: "Athira Technology",
      location: "Hyderabad",
      duration: "May 2024 – Apr 2025",
      highlights: [
        "Engineered RESTful APIs for blog and comment management supporting 5,000+ daily requests.",
        "Reduced database query latency by 65% through query optimization.",
        "Implemented JWT-based authentication and authorization."
      ]
    },
    {
      id: "exp-2",
      role: "Project Trainee",
      company: "Infotrixs",
      location: "Remote / Onsite",
      duration: "Oct 2023 – Jan 2024",
      highlights: [
        "Built an admin dashboard to improve project tracking and team productivity.",
        "Resolved 90% of reported real-time system issues."
      ]
    }
  ],
  education: [
    {
      id: "edu-1",
      degree: "Master of Computer Applications (MCA)",
      institution: "Vinoba Bhave University",
      duration: "2022 – 2024",
      details: "CGPA: 7.24 / 10.0 — Specialized in Full Stack Software Development, Data Structures, Algorithms, & Relational Databases."
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Food Ordering System — Swiggy Clone",
      subtitle: "Asynchronous Order Pipeline & Cart Workflow",
      category: "Frontend",
      technologies: ["React", "JavaScript", "Vite", "REST APIs", "GPS / Geocoding"],
      githubUrl: "https://github.com/mFirozAlam/",
      liveDemoUrl: "https://food-orderg-systm.netlify.app/",
      interactiveDemoType: "swiggy",
      featured: true,
      descriptionBullets: [
        "Built a responsive food-ordering application with menu browsing, categories, cart, checkout, delivery addresses, and order tracking.",
        "Implemented Promise-based order processing with getMenu(), TakeOrder(), orderPrep(), payOrder(), and thankyouFnc() using sequential asynchronous flows.",
        "Added simulated OTP login/signup, resend and verification flow, plus browser GPS-based delivery location and reverse geocoding."
      ]
    },
    {
      id: "proj-2",
      title: "Sports Day Event Simulator",
      subtitle: "Callback-based Event Sequencing Engine",
      category: "Frontend",
      technologies: ["JavaScript", "React", "Vite", "Async Loops"],
      githubUrl: "https://github.com/mFirozAlam/",
      liveDemoUrl: "https://sports-day-callback.netlify.app/",
      interactiveDemoType: "sports",
      featured: true,
      descriptionBullets: [
        "Implemented callback-based event sequencing for Opening Ceremony, 100M Race, Long Jump, High Jump, and Award Ceremony.",
        "Used setTimeout() delays, randomized race results, dynamic scoring, user input validation, and interactive event logs."
      ]
    },
    {
      id: "proj-3",
      title: "Instagram Clone",
      subtitle: "Modern Feed & Social Media UI",
      category: "Frontend",
      technologies: ["React", "JavaScript", "CSS"],
      githubUrl: "https://github.com/mFirozAlam/",
      liveDemoUrl: "https://sprightly-empanada-c08004.netlify.app/",
      interactiveDemoType: "instagram",
      featured: true,
      descriptionBullets: [
        "Built a responsive Instagram-inspired social media interface focused on modern feed and profile experiences.",
        "Features interactive post likes, comments, story carousel, and responsive grid layouts."
      ]
    },
    {
      id: "proj-4",
      title: "Pizza Restaurant UI",
      subtitle: "Responsive Culinary Showcase & Custom Builder",
      category: "Frontend",
      technologies: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/mFirozAlam/",
      liveDemoUrl: "https://distinguished-harlequin-dixgn0z3ag.edgeone.app/",
      interactiveDemoType: "pizza",
      featured: false,
      descriptionBullets: [
        "Designed and developed a responsive restaurant interface for browsing pizza offerings with a polished, user-friendly layout."
      ]
    },
    {
      id: "proj-5",
      title: "Academic Tracker App",
      subtitle: "Role-based Android Education Portal",
      category: "Mobile",
      technologies: ["Kotlin", "Firebase", "Android Studio"],
      githubUrl: "https://github.com/mFirozAlam/",
      liveDemoUrl: "#demo-academic",
      interactiveDemoType: "academic",
      featured: false,
      descriptionBullets: [
        "Developed a role-based academic management system for managing student and instructor academic information."
      ]
    },
    {
      id: "proj-6",
      title: "Blood Bank Management System",
      subtitle: "Donation Registry & Inventory Tracking Platform",
      category: "Backend / SQL",
      technologies: ["HTML", "CSS", "Python", "MySQL"],
      githubUrl: "https://github.com/mFirozAlam/",
      liveDemoUrl: "#demo-bloodbank",
      interactiveDemoType: "bloodbank",
      featured: false,
      descriptionBullets: [
        "Built a web platform for blood donation and inventory management with real-time stock availability and donor matching queries."
      ]
    }
  ],
  problemSolvingHighlights: [
    "240+ LeetCode problems solved focusing on Arrays, Strings, HashMap, Trees, Dynamic Programming, and Two Pointers.",
    "Engineered low-latency database queries reducing query times by 65%.",
    "Solid grounding in Java OOPs principles, collections framework, and clean REST architecture."
  ]
};
