export interface AcademicMilestone {
  institution: string;
  degree: string;
  duration: string;
  logoUrl: string;
  details: string[];
}

export interface WorkExperience {
  company: string;
  role: string;
  location: string;
  duration: string;
  bullets: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  techStack: string[];
  bullets: string[];
}

export interface LeadershipRole {
  organization: string;
  role: string;
  duration: string;
  bullets: string[];
}

export interface CareerPursuit {
  targetRoles: string[];
  focusAreas: string[];
  coreSkills: string[];
  frameworksTools: string[];
}

export interface PortfolioData {
  name: string;
  headline: string;
  bio: string;
  profilePictureUrl: string;
  resumeDownloads: {
    pdf: string;
    docx: string;
  };
  socials: {
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
  };
  academicHistory: AcademicMilestone[];
  workExperience: WorkExperience[];
  projects: ProjectItem[];
  awards: string[];
  leadership: LeadershipRole[];
  careerPursuits: CareerPursuit;
}