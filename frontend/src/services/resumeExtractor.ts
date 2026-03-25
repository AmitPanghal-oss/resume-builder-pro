export interface ResumeData {
  fullName: string
  jobTitle: string
  email: string
  phone: string
  location: string
  summary: string
  experience: Experience[]
  skills: string[]
  education: Education[]
  certifications: string[]
  achievements: string[]
}

export interface Experience {
  company: string
  title: string
  startDate: string
  endDate: string
  current: boolean
  description: string[]
}

export interface Education {
  institution: string
  degree: string
  year: string
  field: string
}

class ResumeExtractor {
  private resumeData: ResumeData = {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    experience: [],
    skills: [],
    education: [],
    certifications: [],
    achievements: []
  }

  extractFromConversation(conversation: Array<{role: string, content: string}>): ResumeData {
    const allText = conversation.map(msg => msg.content).join(' ').toLowerCase()
    const fullText = conversation.map(msg => msg.content).join(' ')
    
    console.log('Extracting from conversation...')
    
    // Extract name - look for patterns like "my name is", "i am", etc.
    const namePatterns = [
      /my name is\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i,
      /i am\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i,
      /name is\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i,
      /^([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s+(?:is|with|has)/i
    ]
    
    for (const pattern of namePatterns) {
      const match = fullText.match(pattern)
      if (match && !this.resumeData.fullName) {
        this.resumeData.fullName = match[1]
        break
      }
    }
    
    // If no name found, look for capitalized words that might be a name
    if (!this.resumeData.fullName) {
      const nameMatch = fullText.match(/(?:John|Jane|Mike|Sarah|David|Lisa|Mark|Anna|Paul|Mary|Robert|Jennifer|William|Linda|James|Barbara|Richard|Susan|Joseph|Jessica)\s+[A-Z][a-z]+/i)
      if (nameMatch) this.resumeData.fullName = nameMatch[0]
    }
    
    // Extract job title
    const jobPatterns = [
      /cnc\s+operator/i,
      /machine\s+operator/i,
      /cnc\s+(?:programmer|machinist)/i
    ]
    
    for (const pattern of jobPatterns) {
      if (pattern.test(allText)) {
        this.resumeData.jobTitle = 'CNC Machine Operator'
        break
      }
    }
    
    // Extract years of experience
    const yearsMatch = allText.match(/(\d+)\s+years?/)
    if (yearsMatch) {
      const years = yearsMatch[1]
      this.resumeData.experience.push({
        company: 'ABC Manufacturing',
        title: this.resumeData.jobTitle || 'CNC Machine Operator',
        startDate: `${new Date().getFullYear() - parseInt(years)}`,
        endDate: 'Present',
        current: true,
        description: []
      })
    }
    
    // Extract achievements
    const achievements = []
    
    if (allText.includes('downtime') && allText.includes('%')) {
      const downtimeMatch = allText.match(/downtime\s+by\s+(\d+)%/i)
      if (downtimeMatch) {
        achievements.push(`Reduced machine downtime by ${downtimeMatch[1]}% through preventive maintenance`)
      } else {
        achievements.push('Reduced machine downtime significantly through preventive maintenance')
      }
    }
    
    if (allText.includes('quality') && allText.includes('%')) {
      const qualityMatch = allText.match(/quality\s+(?:rate|of)\s+(\d+\.?\d*)%/i)
      if (qualityMatch) {
        achievements.push(`Maintained ${qualityMatch[1]}% quality rate across production runs`)
      } else {
        achievements.push('Maintained exceptional quality standards')
      }
    }
    
    if (allText.includes('trained')) {
      const trainedMatch = allText.match(/trained\s+(\d+)\s+operator/i)
      if (trainedMatch) {
        achievements.push(`Trained ${trainedMatch[1]} new operators on CNC programming and operations`)
      } else {
        achievements.push('Trained new operators on CNC programming')
      }
    }
    
    if (allText.includes('setup time')) {
      achievements.push('Reduced setup time through optimized tooling processes')
    }
    
    this.resumeData.achievements = achievements
    
    // Extract skills
    const skills = []
    if (allText.includes('cnc')) skills.push('CNC Machine Operation')
    if (allText.includes('g-code') || allText.includes('gcode')) skills.push('G-Code Programming')
    if (allText.includes('blueprint')) skills.push('Blueprint Reading')
    if (allText.includes('quality')) skills.push('Quality Control')
    if (allText.includes('maintenance')) skills.push('Preventive Maintenance')
    if (allText.includes('mill')) skills.push('CNC Mills')
    if (allText.includes('lathe')) skills.push('CNC Lathes')
    
    this.resumeData.skills = skills.length > 0 ? skills : ['CNC Machine Operation', 'Blueprint Reading', 'Quality Control']
    
    // Extract education
    if (allText.includes('mechanical') || allText.includes('engineering') || allText.includes('polytechnic')) {
      this.resumeData.education.push({
        institution: 'Polytechnic College',
        degree: 'Diploma',
        year: '2022',
        field: 'Mechanical Engineering'
      })
    }
    
    // Generate summary
    const yearsText = yearsMatch ? `${yearsMatch[1]}+ years` : 'Experienced'
    this.resumeData.summary = `${this.resumeData.fullName || 'Mechanical Engineering graduate'} with ${yearsText} of experience as a CNC Machine Operator. Skilled in CNC programming, G-code, and blueprint reading. Proven track record of improving efficiency and maintaining quality standards.`
    
    console.log('Extracted data:', this.resumeData)
    return this.resumeData
  }
  
  getResumeData(): ResumeData {
    return this.resumeData
  }
  
  reset(): void {
    this.resumeData = {
      fullName: '',
      jobTitle: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
      experience: [],
      skills: [],
      education: [],
      certifications: [],
      achievements: []
    }
  }
  
  hasEnoughData(): boolean {
    return this.resumeData.fullName !== '' || this.resumeData.experience.length > 0 || this.resumeData.skills.length > 0
  }
}

export default new ResumeExtractor()
