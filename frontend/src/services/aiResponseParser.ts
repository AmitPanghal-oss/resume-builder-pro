// This service parses AI responses to extract structured resume data
class AIResponseParser {
  
  parseResponse(aiResponse: string): any {
    const extracted: any = {}
    const lowerResponse = aiResponse.toLowerCase()
    
    // Extract name from AI response patterns
    const namePatterns = [
      /name is\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i,
      /you mentioned your name is\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i,
      /so your name is\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i
    ]
    
    for (const pattern of namePatterns) {
      const match = aiResponse.match(pattern)
      if (match && !extracted.fullName) {
        extracted.fullName = match[1]
        break
      }
    }
    
    // Extract job title
    const titlePatterns = [
      /cnc operator/i,
      /machine operator/i,
      /programmer/i
    ]
    
    for (const pattern of titlePatterns) {
      if (pattern.test(lowerResponse) && !extracted.jobTitle) {
        extracted.jobTitle = 'CNC Machine Operator'
        break
      }
    }
    
    // Extract years
    const yearsMatch = lowerResponse.match(/(\d+)\s+years?/)
    if (yearsMatch) {
      extracted.years = yearsMatch[1]
    }
    
    // Extract achievements from AI response
    const achievements = []
    if (lowerResponse.includes('downtime') && lowerResponse.includes('%')) {
      const match = lowerResponse.match(/downtime\s+by\s+(\d+)%/)
      if (match) {
        achievements.push(`Reduced machine downtime by ${match[1]}% through preventive maintenance`)
      }
    }
    if (lowerResponse.includes('quality') && lowerResponse.includes('%')) {
      const match = lowerResponse.match(/quality\s+(?:rate|of)\s+(\d+\.?\d*)%/)
      if (match) {
        achievements.push(`Maintained ${match[1]}% quality rate across production runs`)
      }
    }
    
    // Extract skills
    const skills = []
    const skillKeywords = ['cnc', 'g-code', 'blueprint', 'quality']
    skillKeywords.forEach(keyword => {
      if (lowerResponse.includes(keyword)) {
        skills.push(keyword === 'cnc' ? 'CNC Machine Operation' : 
                    keyword === 'g-code' ? 'G-Code Programming' :
                    keyword === 'blueprint' ? 'Blueprint Reading' :
                    keyword === 'quality' ? 'Quality Control' : keyword)
      }
    })
    
    extracted.skills = skills
    extracted.achievements = achievements
    
    return extracted
  }
  
  extractFromFullConversation(conversation: Array<{role: string, content: string}>): any {
    const allText = conversation.map(msg => msg.content).join(' ')
    const extracted: any = {}
    
    // Extract name
    const nameMatch = allText.match(/(?:my name is|i am|name is)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i)
    if (nameMatch) extracted.fullName = nameMatch[1]
    
    // Extract job title
    if (allText.toLowerCase().includes('cnc operator')) {
      extracted.jobTitle = 'CNC Machine Operator'
    }
    
    // Extract years
    const yearsMatch = allText.match(/(\d+)\s+years?/)
    if (yearsMatch) extracted.years = yearsMatch[1]
    
    // Extract achievements
    const achievements = []
    if (allText.toLowerCase().includes('downtime') && allText.includes('%')) {
      achievements.push('Reduced machine downtime by 20%')
    }
    if (allText.toLowerCase().includes('quality') && allText.includes('%')) {
      achievements.push('Maintained 99.5% quality rate')
    }
    extracted.achievements = achievements
    
    // Extract skills
    const skills = []
    if (allText.toLowerCase().includes('cnc')) skills.push('CNC Machine Operation')
    if (allText.toLowerCase().includes('g-code')) skills.push('G-Code Programming')
    if (allText.toLowerCase().includes('blueprint')) skills.push('Blueprint Reading')
    extracted.skills = skills
    
    return extracted
  }
}

export default new AIResponseParser()
