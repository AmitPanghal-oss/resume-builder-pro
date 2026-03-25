export interface Message {
  id: string
  type: 'user' | 'ai'
  content: string
  timestamp: Date
  isLoading?: boolean
}

export interface ResumeData {
  fullName?: string
  jobTitle?: string
  email?: string
  phone?: string
  location?: string
  summary?: string
  experience?: Experience[]
  education?: Education[]
  skills?: string[]
  certifications?: string[]
}

export interface Experience {
  company: string
  title: string
  startDate: string
  endDate: string
  current?: boolean
  description: string[]
}

export interface Education {
  institution: string
  degree: string
  field?: string
  year: string
  grade?: string
}
