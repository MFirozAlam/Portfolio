export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  technologies: string[];
  category: 'Full Stack' | 'Frontend' | 'Mobile' | 'Backend / SQL';
  liveDemoUrl?: string;
  githubUrl?: string;
  descriptionBullets: string[];
  interactiveDemoType?: 'swiggy' | 'sports' | 'instagram' | 'pizza' | 'academic' | 'bloodbank' | 'generic';
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  details: string;
}

export interface CandidateInfo {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  leetcode: string;
  leetcodeCount: string;
  cvLink?: string;
  profileSummary: string;
  coreTechnologies: {
    Languages: string[];
    Backend: string[];
    Frontend: string[];
    DataAndTools: string[];
    WorkStyle: string[];
  };
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: Project[];
  problemSolvingHighlights: string[];
}
