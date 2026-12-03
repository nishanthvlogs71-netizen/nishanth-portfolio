
export interface Project {
  title: string;
  semester: string;
  category: string;
  description: string;
  technologies: string[];
}

export interface Certification {
  title: string;
  description: string;
}

export interface ResumeData {
  name: string;
  role: string;
  college: string;
  department: string;
  phone: string;
  summary: string;
  skills: string[];
  projects: Project[];
  certifications: Certification[];
}
