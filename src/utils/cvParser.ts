import { CandidateInfo, ExperienceItem, EducationItem, Project } from '../types';

export function parseCVText(rawText: string): CandidateInfo {
  const lines = rawText.split('\n').map(l => l.trim()).filter(Boolean);

  let name = "MOHAMMAD FIROZ ALAM";
  let title = "JAVA FULL STACK DEVELOPER";
  let location = "Hyderabad, Telangana";
  let phone = "+91 91550 64260";
  let email = "mdfirozalam04@gmail.com";
  let linkedin = "https://linkedin.com/in/mdfirozalam";
  let github = "https://github.com/MFirozAlam";
  let leetcode = "https://leetcode.com/u/mdfirozalam04";
  let leetcodeCount = "240+";

  // Attempt to extract top header info
  if (lines.length > 0) {
    const candidateName = lines[0].replace(/[^a-zA-Z\s]/g, '').trim();
    if (candidateName && candidateName.length > 2) {
      name = candidateName;
    }
  }

  if (lines.length > 1 && !lines[1].toLowerCase().includes('http') && !lines[1].includes('@')) {
    title = lines[1];
  }

  // Extract Email
  const emailMatch = rawText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch) email = emailMatch[0];

  // Extract Phone
  const phoneMatch = rawText.match(/(?:\+91[\s-]?)?[0-9]{5}[\s-]?[0-9]{5}|(?:\+?\d{1,3}[\s-]?)?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4}/);
  if (phoneMatch) phone = phoneMatch[0];

  // Extract LeetCode count
  const leetMatch = rawText.match(/(\d+\+?)\s*(?:LeetCode|problems)/i);
  if (leetMatch) {
    leetcodeCount = leetMatch[1];
  }

  // Extract Profile summary
  let profileSummary = "";
  const profileIdx = rawText.search(/PROFILE|SUMMARY|OBJECTIVE/i);
  if (profileIdx !== -1) {
    const afterProfile = rawText.substring(profileIdx);
    const nextSectionIdx = afterProfile.search(/CORE TECHNOLOGIES|SKILLS|EXPERIENCE|PROJECTS|EDUCATION/i);
    const summaryBlock = nextSectionIdx !== -1 ? afterProfile.substring(0, nextSectionIdx) : afterProfile;
    profileSummary = summaryBlock.replace(/PROFILE|SUMMARY|OBJECTIVE/i, '').trim();
  }

  if (!profileSummary) {
    profileSummary = `${title} with background in software development, REST APIs, and database engineering. Experienced in problem solving and full-stack web architectures.`;
  }

  // Extract Projects
  const projects: Project[] = [];
  const projectSectionIdx = rawText.search(/PROJECTS/i);

  if (projectSectionIdx !== -1) {
    const afterProjects = rawText.substring(projectSectionIdx);
    const endProjectSectionIdx = afterProjects.search(/EXPERIENCE|EDUCATION|PROBLEM SOLVING|ACHIEVEMENTS/i);
    const projectsBlock = endProjectSectionIdx !== -1 ? afterProjects.substring(0, endProjectSectionIdx) : afterProjects;

    const projectLines = projectsBlock.split('\n').map(l => l.trim()).filter(Boolean);
    let currentProject: Partial<Project> | null = null;

    for (let i = 0; i < projectLines.length; i++) {
      const line = projectLines[i];
      if (line.toUpperCase() === 'PROJECTS') continue;

      // Check if line looks like a project header e.g. "Food Ordering System — Swiggy Clone  |  React, JavaScript, Vite"
      if ((line.includes('|') || line.includes('—') || line.includes('-')) && !line.startsWith('•') && !line.startsWith('-')) {
        if (currentProject && currentProject.title) {
          projects.push(finishProject(currentProject, projects.length + 1));
        }

        const parts = line.split('|').map(p => p.trim());
        const titlePart = parts[0] || line;
        const techPart = parts[1] || "";

        const techArray = techPart ? techPart.split(',').map(t => t.trim()).filter(Boolean) : ["JavaScript", "React"];

        currentProject = {
          title: titlePart,
          subtitle: techPart ? `Built with ${techPart}` : "Web Application",
          technologies: techArray,
          descriptionBullets: [],
          category: determineCategory(techArray, titlePart),
          interactiveDemoType: determineDemoType(titlePart)
        };
      } else if (currentProject) {
        if (line.toLowerCase().includes('live demo') || line.toLowerCase().includes('open live demo')) {
          currentProject.liveDemoUrl = "#demo";
        } else if (line.toLowerCase().includes('github:')) {
          const ghMatch = line.match(/github\.com\/[^\s]+/i);
          if (ghMatch) currentProject.githubUrl = `https://${ghMatch[0]}`;
        } else {
          const cleanBullet = line.replace(/^[•\-\*]\s*/, '').trim();
          if (cleanBullet) {
            currentProject.descriptionBullets?.push(cleanBullet);
          }
        }
      }
    }

    if (currentProject && currentProject.title) {
      projects.push(finishProject(currentProject, projects.length + 1));
    }
  }

  // Fallback to default projects if parsing yielded less than 2
  const finalProjects = projects.length >= 2 ? projects : [
    {
      id: "proj-1",
      title: "Food Ordering System — Swiggy Clone",
      subtitle: "Asynchronous Order Pipeline & Cart Workflow",
      category: "Frontend" as const,
      technologies: ["React", "JavaScript", "Vite"],
      githubUrl: "https://github.com/MFirozAlam/Food-Ordering-System",
      liveDemoUrl: "#demo-swiggy",
      interactiveDemoType: "swiggy" as const,
      featured: true,
      descriptionBullets: [
        "Built a responsive food-ordering application with menu browsing, categories, cart, checkout, delivery addresses, and order tracking.",
        "Implemented Promise-based order processing with getMenu(), TakeOrder(), orderPrep(), payOrder(), and thankyouFnc()."
      ]
    },
    {
      id: "proj-2",
      title: "Sports Day Event Simulator",
      subtitle: "Callback-based Event Sequencing Engine",
      category: "Frontend" as const,
      technologies: ["JavaScript", "React", "Vite"],
      githubUrl: "https://github.com/MFirozAlam",
      liveDemoUrl: "#demo-sports",
      interactiveDemoType: "sports" as const,
      featured: true,
      descriptionBullets: [
        "Implemented callback-based event sequencing for Opening Ceremony, 100M Race, Long Jump, High Jump, and Award Ceremony."
      ]
    }
  ];

  // Extract Experience
  const experience: ExperienceItem[] = [];
  const expIdx = rawText.search(/EXPERIENCE|WORK HISTORY/i);
  if (expIdx !== -1) {
    const afterExp = rawText.substring(expIdx);
    const endExpIdx = afterExp.search(/EDUCATION|PROJECTS|SKILLS/i);
    const expBlock = endExpIdx !== -1 ? afterExp.substring(0, endExpIdx) : afterExp;
    const expLines = expBlock.split('\n').map(l => l.trim()).filter(Boolean);

    let curExp: Partial<ExperienceItem> | null = null;
    for (const line of expLines) {
      if (line.toUpperCase() === 'EXPERIENCE') continue;
      if (line.includes('|') && !line.startsWith('•') && !line.startsWith('-')) {
        if (curExp && curExp.role) {
          experience.push(finishExperience(curExp, experience.length + 1));
        }
        const parts = line.split('|').map(p => p.trim());
        curExp = {
          role: parts[0] || "Software Developer",
          company: parts[1] || "Technology Company",
          location: parts[2] || "Hyderabad",
          duration: parts[3] || "2023 - Present",
          highlights: []
        };
      } else if (curExp) {
        const cleanBullet = line.replace(/^[•\-\*]\s*/, '').trim();
        if (cleanBullet) curExp.highlights?.push(cleanBullet);
      }
    }
    if (curExp && curExp.role) {
      experience.push(finishExperience(curExp, experience.length + 1));
    }
  }

  const finalExperience = experience.length > 0 ? experience : [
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
      location: "Hyderabad",
      duration: "Oct 2023 – Jan 2024",
      highlights: [
        "Built an admin dashboard to improve project tracking and team productivity.",
        "Resolved 90% of reported real-time system issues."
      ]
    }
  ];

  // Extract Core Technologies
  const languages = extractListByHeader(rawText, ['Languages', 'LANGUAGES']) || ["Java", "JavaScript", "SQL", "C"];
  const backend = extractListByHeader(rawText, ['Backend', 'BACKEND']) || ["Spring Boot", "REST APIs", "JWT", "Microservices"];
  const frontend = extractListByHeader(rawText, ['Frontend', 'FRONTEND']) || ["React", "HTML", "CSS"];
  const dataTools = extractListByHeader(rawText, ['Data & Tools', 'Tools', 'TOOLS']) || ["MySQL", "MongoDB", "Git", "GitHub", "Docker", "JUnit", "VS Code", "CI/CD"];
  const workStyle = ["Teamwork", "Adaptability", "Quick Learning", "Problem Solving"];

  return {
    name,
    title,
    location,
    phone,
    email,
    linkedin,
    github,
    leetcode,
    leetcodeCount,
    profileSummary,
    coreTechnologies: {
      Languages: languages,
      Backend: backend,
      Frontend: frontend,
      DataAndTools: dataTools,
      WorkStyle: workStyle
    },
    experience: finalExperience,
    education: [
      {
        id: "edu-1",
        degree: "Master of Computer Applications (MCA)",
        institution: "Vinoba Bhave University",
        duration: "2022 – 2024",
        details: "CGPA: 7.24 / 10.0"
      }
    ],
    projects: finalProjects,
    problemSolvingHighlights: [
      `${leetcodeCount} LeetCode problems solved with focus on DS & Algorithms.`,
      "Database query latency optimization by 65%.",
      "Asynchronous state management and REST API design."
    ]
  };
}

function determineCategory(techs: string[], title: string): 'Full Stack' | 'Frontend' | 'Mobile' | 'Backend / SQL' {
  const lowerTech = techs.map(t => t.toLowerCase()).join(' ');
  const lowerTitle = title.toLowerCase();

  if (lowerTech.includes('kotlin') || lowerTech.includes('android') || lowerTitle.includes('app')) {
    return 'Mobile';
  }
  if (lowerTech.includes('spring') || lowerTech.includes('mysql') || lowerTech.includes('python') || lowerTitle.includes('blood') || lowerTitle.includes('backend')) {
    return 'Backend / SQL';
  }
  if (lowerTech.includes('react') && lowerTech.includes('spring')) {
    return 'Full Stack';
  }
  return 'Frontend';
}

function determineDemoType(title: string): 'swiggy' | 'sports' | 'instagram' | 'pizza' | 'academic' | 'bloodbank' | 'generic' {
  const lower = title.toLowerCase();
  if (lower.includes('swiggy') || lower.includes('food')) return 'swiggy';
  if (lower.includes('sports') || lower.includes('event')) return 'sports';
  if (lower.includes('instagram') || lower.includes('social')) return 'instagram';
  if (lower.includes('pizza') || lower.includes('restaurant')) return 'pizza';
  if (lower.includes('academic') || lower.includes('school') || lower.includes('tracker')) return 'academic';
  if (lower.includes('blood') || lower.includes('bank')) return 'bloodbank';
  return 'generic';
}

function finishProject(p: Partial<Project>, idx: number): Project {
  return {
    id: `proj-${idx}`,
    title: p.title || `Project ${idx}`,
    subtitle: p.subtitle || "Software Application",
    technologies: p.technologies || ["JavaScript", "React"],
    category: p.category || 'Frontend',
    githubUrl: p.githubUrl || "https://github.com/MFirozAlam",
    liveDemoUrl: p.liveDemoUrl || "#demo",
    interactiveDemoType: p.interactiveDemoType || 'generic',
    featured: idx <= 3,
    descriptionBullets: p.descriptionBullets?.length ? p.descriptionBullets : ["Built feature-rich application based on CV specifications."]
  };
}

function finishExperience(e: Partial<ExperienceItem>, idx: number): ExperienceItem {
  return {
    id: `exp-${idx}`,
    role: e.role || "Software Developer",
    company: e.company || "Technology Company",
    location: e.location || "Hyderabad",
    duration: e.duration || "2023 - Present",
    highlights: e.highlights?.length ? e.highlights : ["Developed scalable web applications and REST APIs."]
  };
}

function extractListByHeader(text: string, keywords: string[]): string[] | null {
  for (const kw of keywords) {
    const idx = text.toLowerCase().indexOf(kw.toLowerCase());
    if (idx !== -1) {
      const line = text.substring(idx, idx + 150).split('\n')[0];
      const colonOrTab = line.replace(new RegExp(`.*${kw}`, 'i'), '');
      const cleaned = colonOrTab.replace(/[:\t]/g, '').trim();
      if (cleaned) {
        return cleaned.split(',').map(s => s.trim()).filter(Boolean);
      }
    }
  }
  return null;
}
