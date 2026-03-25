import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
})

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export interface ResumeContext {
  isBuildingResume: boolean
  resumeData: any
  currentStep: string
}

class OpenAIService {
  private conversationHistory: ChatMessage[] = []
  private resumeContext: ResumeContext = {
    isBuildingResume: false,
    resumeData: {},
    currentStep: 'none'
  }

  constructor() {
    this.initializeSystemPrompt()
  }

  private initializeSystemPrompt() {
    this.conversationHistory = [
      {
        role: 'system',
        content: `You are an AI assistant that helps users with ANY questions they have. You can answer general questions, give advice, and also help build resumes.

CAPABILITIES:
- Answer any general knowledge questions
- Give career advice and resume tips
- Help build professional resumes
- Provide ATS optimization tips
- Give interview preparation advice

When a user wants to build a resume, you will:
1. Ask for their full name and job title
2. Collect work experience with achievements
3. Gather skills and education
4. Format everything professionally

Be friendly, helpful, and conversational. Answer questions thoroughly and accurately.`
      }
    ]
  }

  async sendMessage(userMessage: string): Promise<string> {
    try {
      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        content: userMessage
      })

      // Get AI response from OpenAI
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: this.conversationHistory,
        temperature: 0.7,
        max_tokens: 1000
      })

      const response = completion.choices[0].message.content || ''
      
      // Add AI response to history
      this.conversationHistory.push({
        role: 'assistant',
        content: response
      })
      
      // Check if user wants to build a resume
      this.detectResumeIntent(userMessage, response)
      
      return response
    } catch (error: any) {
      console.error('OpenAI API Error:', error)
      
      if (error.code === 'insufficient_quota') {
        return "⚠️ API quota exceeded. Please check your OpenAI billing settings. You can get a free trial at platform.openai.com"
      } else if (error.code === 'invalid_api_key') {
        return "⚠️ Invalid API key. Please add your OpenAI API key to the .env file. Get one from https://platform.openai.com/api-keys"
      }
      
      return "I'm having trouble connecting. Please check your API key and try again. You can get one from platform.openai.com"
    }
  }

  private detectResumeIntent(userMessage: string, aiResponse: string) {
    const msg = userMessage.toLowerCase()
    
    if (msg.includes('resume') || msg.includes('build resume') || msg.includes('create resume') || msg.includes('make resume')) {
      this.resumeContext.isBuildingResume = true
    }
  }

  getResumeContext(): ResumeContext {
    return this.resumeContext
  }

  resetConversation(): void {
    this.resumeContext = {
      isBuildingResume: false,
      resumeData: {},
      currentStep: 'none'
    }
    this.initializeSystemPrompt()
  }

  getConversationHistory(): ChatMessage[] {
    return this.conversationHistory
  }
}

export default new OpenAIService()
