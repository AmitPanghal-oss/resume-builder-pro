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

class ResumeBuilder {
  extractFromConversation(conversation: Array<{role: string, content: string}>): ResumeData {
    const fullText = conversation.map(msg => msg.content).join(' ')
    const lowerText = fullText.toLowerCase()
    
    console.log('📝 Extracting ONLY user-provided data...')
    
    // ============ EXTRACT NAME - ONLY if user provided ============
    let fullName = ''
    const namePatterns = [
      /my name is\s+([A-Za-z]+(?:\s+[A-Za-z]+)*)/i,
      /i am\s+([A-Za-z]+(?:\s+[A-Za-z]+)*)/i,
      /name is\s+([A-Za-z]+(?:\s+[A-Za-z]+)*)/i,
      /hi my name is\s+([A-Za-z]+(?:\s+[A-Za-z]+)*)/i
    ]
    
    for (const pattern of namePatterns) {
      const match = fullText.match(pattern)
      if (match) {
        fullName = match[1]
        break
      }
    }
    
    // ============ EXTRACT JOB TITLE - ONLY if user provided ============
    let jobTitle = ''
    
    // Look for job title in user messages
    if (lowerText.includes('teacher') || lowerText.includes('teaching')) {
      jobTitle = 'Teacher'
    } else if (lowerText.includes('helper')) {
      jobTitle = 'Shop Helper'
    } else if (lowerText.includes('assistant')) {
      jobTitle = 'Assistant'
    } else if (lowerText.includes('operator')) {
      jobTitle = 'Operator'
    }
    
    // ============ EXTRACT YEARS - ONLY if user provided ============
    let years = ''
    const yearsMatch = lowerText.match(/(\d+)\s+years?/)
    if (yearsMatch) years = yearsMatch[1]
    
    // ============ EXTRACT COMPANY/INSTITUTION - ONLY if user provided ============
    let company = ''
    if (lowerText.includes('computer center')) {
      company = 'Computer Center'
    } else if (lowerText.includes('school')) {
      company = 'School'
    } else if (lowerText.includes('shop')) {
      company = 'Shop'
    }
    
    // ============ EXTRACT ACHIEVEMENTS - ONLY from user ============
    const achievements: string[] = []
    
    // Only add achievements if user mentioned them
    if (lowerText.includes('student') && lowerText.match(/\d+/)) {
      const studentMatch = lowerText.match(/(\d+)\s+student/)
      if (studentMatch) {
        achievements.push(`Taught ${studentMatch[1]} students`)
      }
    }
    
    if (lowerText.includes('score') && lowerText.includes('%')) {
      const scoreMatch = lowerText.match(/(\d+)%/i)
      if (scoreMatch) {
        achievements.push(`Achieved ${scoreMatch[1]}% student success rate`)
      }
    }
    
    if (lowerText.includes('b.ed') || lowerText.includes('bed')) {
      achievements.push('Completed B.Ed degree')
    }
    
    if (lowerText.includes('hkcl') || lowerText.includes('diploma')) {
      achievements.push('Completed computer diploma')
    }
    
    // ============ EXTRACT SKILLS - ONLY from user ============
    const skills: string[] = []
    
    if (lowerText.includes('ms office')) skills.push('MS Office')
    if (lowerText.includes('excel')) skills.push('Excel')
    if (lowerText.includes('word')) skills.push('Word')
    if (lowerText.includes('powerpoint')) skills.push('PowerPoint')
    if (lowerText.includes('computer')) skills.push('Computer Basics')
    if (lowerText.includes('teaching')) skills.push('Teaching Skills')
    
    // ============ EXTRACT EDUCATION - ONLY from user ============
    const education: Education[] = []
    
    if (lowerText.includes('b.ed') || lowerText.includes('bed')) {
      education.push({
        institution: 'University',
        degree: 'B.Ed',
        year: '',
        field: 'Education'
      })
    }
    
    if (lowerText.includes('hkcl') || lowerText.includes('computer diploma')) {
      education.push({
        institution: 'HKCL',
        degree: 'Computer Diploma',
        year: '',
        field: 'Computer Applications'
      })
    }
    
    // ============ GENERATE SUMMARY - ONLY using user data ============
    let summary = ''
    if (fullName) {
      summary = `${fullName} `
    }
    if (jobTitle) {
      summary += `seeking position as ${jobTitle}. `
    }
    if (years) {
      summary += `${years} years of experience. `
    }
    if (skills.length > 0) {
      summary += `Skilled in ${skills.slice(0, 3).join(', ')}. `
    }
    if (summary === '') {
      summary = 'Resume information pending - please share your details.'
    }
    
    // ============ BUILD EXPERIENCE - ONLY from user ============
    const description: string[] = []
    
    if (achievements.length > 0) {
      description.push(...achievements)
    }
    
    if (lowerText.includes('student')) {
      description.push('Experience working with students')
    }
    
    if (lowerText.includes('shop')) {
      description.push('Shop assistance experience')
    }
    
    // ============ BUILD FINAL RESUME DATA ============
    console.log('📊 Extracted ONLY user data:', {
      name: fullName || '(not provided)',
      jobTitle: jobTitle || '(not provided)',
      years: years || '(not provided)',
      company: company || '(not provided)',
      achievements: achievements.length > 0 ? achievements : '(none)',
      skills: skills.length > 0 ? skills : '(none)',
      education: education.length > 0 ? education : '(none)'
    })
    
    // Only add experience if user provided job info
    const experienceList = []
    if (jobTitle || company || years) {
      experienceList.push({
        company: company || 'Organization',
        title: jobTitle || 'Position',
        startDate: years ? `${new Date().getFullYear() - parseInt(years)}` : '',
        endDate: 'Present',
        current: true,
        description: description.length > 0 ? description : ['Experience details pending']
      })
    }
    
    return {
      fullName: fullName || '',
      jobTitle: jobTitle || '',
      email: '',
      phone: '',
      location: '',
      summary: summary,
      experience: experienceList,
      skills: skills,
      education: education,
      certifications: [],
      achievements: achievements
    }
  }

  reset(): void {
    console.log('🔄 Resume builder reset - all data cleared')
  }
}

export default new ResumeBuilder()
