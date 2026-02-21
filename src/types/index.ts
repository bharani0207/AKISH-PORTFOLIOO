export interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  certificate_url: string
  icon: string
  color: string
  created_at?: string
  updated_at?: string
}

export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  project_url: string
  link?: string
  icon: string
  color: string
  created_at?: string
  updated_at?: string
}

export interface SkillLanguage {
  id: string
  name: string
  level: string
  created_at?: string
  updated_at?: string
}

export interface SkillTechnology {
  id: string
  name: string
  level: string
  created_at?: string
  updated_at?: string
}

export interface PortfolioData {
  name: string
  role: string
  email: string
  github: string
  linkedin: string
  resume_url: string
  profile_photo_url: string
  about: string
  skills: {
    languages: SkillLanguage[]
    technologies: SkillTechnology[]
  }
  certificates: Certificate[]
  projects: Project[]
}
