export interface Social {
  label: string;
  url: string;
}

export interface Personal {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  photo: string;
  cv: string;
  social: Social[];
}

export interface About {
  greeting: string;
  paragraphs: string[];
}

export interface Experience {
  role: string;
  company: string;
  companyUrl: string | null;
  period: string;
  duration: string;
  highlights: string[];
}

export interface Project {
  name: string;
  description: string;
  problem: string;
  impact: string;
  tags: string[];
  url: string | null;
}

export interface Education {
  degree: string;
  focus?: string;
  institution: string;
  year: string;
}

export interface Certification {
  name: string;
  url: string;
}

export interface AdditionalWork {
  name: string;
  description: string;
  url: string | null;
}

export interface Profile {
  personal: Personal;
  about: About;
  experience: Experience[];
  projects: Project[];
  additionalWork: AdditionalWork[];
  skills: Record<string, string>;
  education: Education[];
  certifications: Certification[];
}
