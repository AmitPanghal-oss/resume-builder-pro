import Groq from 'groq-sdk'

const API_KEY = import.meta.env.VITE_GROQ_API_KEY

console.log('🔑 Groq API Key loaded:', API_KEY ? 'Yes ✓' : 'No ✗')

// Initialize Groq client
const groq = API_KEY ? new Groq({ 
  apiKey: API_KEY, 
  dangerouslyAllowBrowser: true 
}) : null

class GroqService {
  private conversationHistory: any[] = []
  private requestCount: number = 0
  private lastRequestTime: number = 0

  async sendMessage(userMessage: string): Promise<string> {
    // Check if we have an API key
    if (!API_KEY || !groq) {
      console.error('No Groq API key found')
      return this.getFallbackResponse(userMessage)
    }

    // Rate limiting (Groq gives 30 requests/minute)
    const now = Date.now()
    if (now - this.lastRequestTime > 60000) {
      this.requestCount = 0
      this.lastRequestTime = now
    }

    if (this.requestCount >= 25) {
      return "⚠️ Approaching rate limit (30/min). Please wait a moment."
    }

    try {
      this.requestCount++

      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        content: userMessage
      })

      // Build messages array with context
      const messages = [
        {
          role: 'system',
          content: `You are an expert resume builder assistant. Help users create professional, ATS-optimized resumes.

RULES:
1. Ask ONE question at a time
2. Be friendly, helpful, and conversational
3. Collect information in order:
   - Full name and job title
   - Years of experience
   - Key achievements (use numbers!)
   - Technical skills
   - Education
4. Keep responses concise (2-3 sentences)
5. Acknowledge what the user shares before asking the next question

Current conversation progress: ${this.conversationHistory.length} messages exchanged.`
        },
        ...this.conversationHistory
      ]

      // Use Llama 3.3 70B (free, fast, powerful)
      const completion = await groq.chat.completions.create({
        messages: messages,
        model: 'llama-3.3-70b-versatile',
        temperature: 0.7,
        max_tokens: 500,
      })

      const response = completion.choices[0]?.message?.content || ''
      
      // Add to history
      this.conversationHistory.push({
        role: 'assistant',
        content: response
      })
      
      console.log('🤖 AI Response received:', response.substring(0, 100) + '...')
      return response
    } catch (error: any) {
      console.error('Groq API Error:', error)
      
      if (error.message?.includes('429') || error.status === 429) {
        return "⚠️ Rate limit reached. Please wait a moment (30 requests/minute free)."
      }
      
      if (error.message?.includes('API key')) {
        return "⚠️ API key issue. Please check your Groq API key in the .env file."
      }
      
      return this.getFallbackResponse(userMessage)
    }
  }

  private getFallbackResponse(userMessage: string): string {
    const input = userMessage.toLowerCase()
    const history = this.conversationHistory.map(m => m.content).join(' ').toLowerCase()
    
    // Smart fallback responses
    if (!history.includes('my name is') && !history.includes('i am')) {
      return "Please tell me your name and job title. Example: 'My name is Amit, CNC Operator with 4 years experience'"
    }
    
    if (!history.includes('years') && !history.includes('experience')) {
      return "How many years of experience do you have in your field?"
    }
    
    if (!history.includes('downtime') && !history.includes('quality') && !history.includes('achievement')) {
      return "Great! Tell me about your key achievements. Example: 'Reduced downtime by 20%' or 'Maintained 99.5% quality'"
    }
    
    if (!history.includes('skills')) {
      return "Perfect! What are your top skills? List them separated by commas."
    }
    
    if (!history.includes('education') && !history.includes('degree')) {
      return "Awesome! Finally, tell me about your education (degree, institution, year)."
    }
    
    return "✅ Ready! Click 'Generate Resume' to create your professional resume!"
  }

  getConversationHistory(): any[] {
    return this.conversationHistory
  }

  resetConversation(): void {
    this.conversationHistory = []
    this.requestCount = 0
    this.lastRequestTime = 0
    console.log('🔄 Conversation reset')
  }
}

export default new GroqService()
