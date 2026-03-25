import { GoogleGenerativeAI } from '@google/generative-ai'

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY

// Initialize Gemini AI
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null

class GeminiService {
  private conversationHistory: any[] = []
  private requestCount: number = 0
  private resetTime: number = Date.now()

  async sendMessage(userMessage: string): Promise<string> {
    // Check if we have an API key
    if (!API_KEY || !genAI) {
      return this.getFallbackResponse(userMessage)
    }

    // Rate limiting - track requests per minute
    const now = Date.now()
    if (now - this.resetTime > 60000) {
      this.requestCount = 0
      this.resetTime = now
    }

    if (this.requestCount >= 55) {
      return "⚠️ Approaching rate limit. Please wait a moment. Your information is being saved!"
    }

    try {
      this.requestCount++

      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        content: userMessage
      })

      // Use gemini-2.0-flash (good free tier)
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' })
      
      // Build prompt with context
      const prompt = this.buildPrompt(userMessage)
      
      // Generate response
      const result = await model.generateContent(prompt)
      const response = await result.response
      const text = response.text()
      
      // Add to history
      this.conversationHistory.push({
        role: 'model',
        content: text
      })
      
      return text
    } catch (error: any) {
      console.error('Gemini API Error:', error)
      
      // Check if it's a quota error
      if (error.message?.includes('429') || error.message?.includes('quota') || error.status === 429) {
        return "⚠️ Daily quota reached. Please try again later or continue chatting - your resume will still work!"
      }
      
      // Fallback to intelligent responses
      return this.getFallbackResponse(userMessage)
    }
  }

  private buildPrompt(userMessage: string): string {
    // Get recent conversation (last 10 messages for context)
    const recentHistory = this.conversationHistory.slice(-10)
    let historyText = ''
    
    if (recentHistory.length > 0) {
      historyText = recentHistory.map(m => 
        `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`
      ).join('\n') + '\n\n'
    }
    
    return `You are an expert resume builder assistant. Help users create professional, ATS-optimized resumes.

IMPORTANT RULES:
1. Ask ONE question at a time
2. Be friendly, helpful, and conversational
3. Collect information in this order:
   - Full name and job title
   - Years of experience
   - Key achievements (with numbers if possible)
   - Technical skills
   - Education
4. Keep responses concise (2-3 sentences max)
5. Acknowledge what the user shares before asking the next question

${historyText}User: ${userMessage}

Assistant:`
  }

  private getFallbackResponse(userMessage: string): string {
    const input = userMessage.toLowerCase()
    
    // Check conversation progress
    const history = this.conversationHistory.map(m => m.content).join(' ').toLowerCase()
    
    // Step 1: Get name
    if (!history.includes('my name is') && !history.includes('i am')) {
      if (input.includes('name')) {
        return "Great! What's your current job title and how many years of experience do you have?"
      }
      return "Please tell me your name and job title. For example: 'My name is Amit Panghal, CNC Operator with 4 years experience'"
    }
    
    // Step 2: Get job and experience
    if (!history.includes('cnc') && !history.includes('operator')) {
      if (input.includes('year')) {
        const yearsMatch = input.match(/(\d+)\s+years?/)
        if (yearsMatch) {
          return `Great! ${yearsMatch[1]} years of experience is valuable. Tell me about your key achievements - any numbers like downtime reduction or quality improvement?`
        }
      }
      return "What's your job title and how many years of experience do you have?"
    }
    
    // Step 3: Get achievements
    if (!history.includes('downtime') && !history.includes('quality') && !history.includes('reduced')) {
      return "Excellent! What are your key achievements? For example: 'Reduced machine downtime by 20%' or 'Maintained 99.5% quality rate'"
    }
    
    // Step 4: Get skills
    if (!history.includes('skills') && !history.includes('programming') && !history.includes('g-code')) {
      return "Perfect! What technical skills do you have? (e.g., CNC programming, G-code, Blueprint reading)"
    }
    
    // Step 5: Get education
    if (!history.includes('diploma') && !history.includes('degree') && !history.includes('engineering')) {
      return "Awesome! Finally, tell me about your educational background (e.g., Mechanical Engineering diploma)"
    }
    
    // Ready to generate resume
    return "✅ Perfect! You've shared all the key information. When you're ready, type 'CREATE RESUME' or click the button below to generate your professional resume!"
  }

  getConversationHistory(): any[] {
    return this.conversationHistory
  }

  resetConversation(): void {
    this.conversationHistory = []
    this.requestCount = 0
    this.resetTime = Date.now()
  }
}

export default new GeminiService()
