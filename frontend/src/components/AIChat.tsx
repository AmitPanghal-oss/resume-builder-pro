import React, { useState, useRef, useEffect } from 'react'
import groqService from '../services/groq'
import ResumeGenerator from './ResumeGenerator'
import JobAnalyzer from './JobAnalyzer'
import CoverLetterGenerator from './CoverLetterGenerator'
import ResumeManager from './ResumeManager'
import TemplateGallery from './TemplateGallery'
import AIDesignStudio from './AIDesignStudio'
import VisualTemplatesGallery from './VisualTemplatesGallery'
import resumeStorage from '../services/resumeStorage'

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
}

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "👋 Hi! I'm your AI resume assistant. Tell me about your experience, skills, and achievements.\n\nCommands:\n• CREATE RESUME - Generate your resume\n• ANALYZE JOB - Optimize for a job\n• COVER LETTER - Generate a cover letter\n• MANAGE RESUMES - Save, load, export resumes\n• TEMPLATES - Browse visual templates\n• AI DESIGN - Create custom designs\n• HELP - Show commands\n\nWhen you're ready, type 'CREATE RESUME' to generate your professional resume!",
      isUser: false,
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showResume, setShowResume] = useState(false)
  const [showJobAnalyzer, setShowJobAnalyzer] = useState(false)
  const [showCoverLetter, setShowCoverLetter] = useState(false)
  const [showResumeManager, setShowResumeManager] = useState(false)
  const [showTemplateGallery, setShowTemplateGallery] = useState(false)
  const [showVisualGallery, setShowVisualGallery] = useState(false)
  const [showDesignStudio, setShowDesignStudio] = useState(false)
  const [resumeContent, setResumeContent] = useState('')
  const [currentResume, setCurrentResume] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('professional')
  const [isBuildingResume, setIsBuildingResume] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Load selected template from localStorage
  useEffect(() => {
    const savedTemplate = localStorage.getItem('selectedTemplate')
    if (savedTemplate) {
      setSelectedTemplate(savedTemplate)
    }
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const generateResume = async () => {
    console.log('📄 Generating resume content...')
    setIsBuildingResume(true)

    const conversation = messages.map(m => `${m.isUser ? 'User' : 'Assistant'}: ${m.text}`).join('\n')
    
    const resumePrompt = `Based on the following conversation, create a professional resume. Format it nicely with clear sections. Use proper formatting with section headers like "PROFESSIONAL SUMMARY", "WORK EXPERIENCE", "SKILLS", "EDUCATION", etc. Make it look professional and clean.

Conversation:
${conversation}

Generate a complete, formatted resume.`

    try {
      const aiResponse = await groqService.sendMessage(resumePrompt)
      setResumeContent(aiResponse)
      setCurrentResume(aiResponse)
      setShowResume(true)
    } catch (error) {
      console.error('Failed to generate resume:', error)
      setResumeContent('Error generating resume. Please try again.')
      setShowResume(true)
    } finally {
      setIsBuildingResume(false)
    }
  }

  const updateResumeWithRecommendations = (updatedResume: string) => {
    setCurrentResume(updatedResume)
    setResumeContent(updatedResume)
    const updateMessage: Message = {
      id: Date.now().toString(),
      text: "✅ Your resume has been updated with the job description recommendations! The missing keywords and improvements have been added.",
      isUser: false,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, updateMessage])
  }

  const handleSaveCurrentResume = (name: string) => {
    if (currentResume) {
      resumeStorage.saveResume(name, currentResume)
      const saveMessage: Message = {
        id: Date.now().toString(),
        text: `✅ Resume saved as "${name}"! You can access it from Resume Manager.`,
        isUser: false,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, saveMessage])
    }
  }

  const handleLoadResume = (content: string, id: string) => {
    setCurrentResume(content)
    setResumeContent(content)
    const loadMessage: Message = {
      id: Date.now().toString(),
      text: "✅ Resume loaded successfully! You can view it by typing 'CREATE RESUME' again.",
      isUser: false,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, loadMessage])
  }

  const handleSelectTemplate = (templateId: string) => {
    setSelectedTemplate(templateId)
    localStorage.setItem('selectedTemplate', templateId)
    const templateMessage: Message = {
      id: Date.now().toString(),
      text: `🎨 Template changed to "${templateId}"! Your next resume will use this style.`,
      isUser: false,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, templateMessage])
  }

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isUser: true,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    const upperInput = input.toUpperCase()
    
    if (upperInput.includes('CREATE RESUME') || upperInput.includes('BUILD RESUME') || upperInput.includes('MAKE RESUME')) {
      await generateResume()
      setIsLoading(false)
      return
    }
    
    if (upperInput.includes('ANALYZE JOB') || upperInput.includes('JOB ANALYSIS') || upperInput.includes('OPTIMIZE')) {
      setShowJobAnalyzer(true)
      setIsLoading(false)
      return
    }
    
    if (upperInput.includes('COVER LETTER') || upperInput.includes('LETTER')) {
      setShowCoverLetter(true)
      setIsLoading(false)
      return
    }
    
    if (upperInput.includes('MANAGE RESUMES') || upperInput.includes('MANAGE')) {
      setShowResumeManager(true)
      setIsLoading(false)
      return
    }
    
    if (upperInput.includes('TEMPLATES') || upperInput.includes('TEMPLATE')) {
      setShowVisualGallery(true)
      setIsLoading(false)
      return
    }
    
    if (upperInput.includes('AI DESIGN') || upperInput.includes('DESIGN')) {
      setShowDesignStudio(true)
      setIsLoading(false)
      return
    }
    
    if (upperInput.includes('HELP')) {
      const helpMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "📋 **Available Commands:**\n\n• **CREATE RESUME** - Generate your professional resume\n• **ANALYZE JOB** - Optimize your resume for a job description\n• **COVER LETTER** - Generate a personalized cover letter\n• **MANAGE RESUMES** - Save, load, and export your resumes\n• **TEMPLATES** - Browse visual templates with real previews\n• **AI DESIGN** - Create custom AI-generated designs\n• **HELP** - Show this help menu\n• **RESET** - Start a new conversation\n\nCurrent template: **" + selectedTemplate + "**\n\nJust type 'CREATE RESUME' when you're ready!",
        isUser: false,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, helpMessage])
      setIsLoading(false)
      return
    }
    
    if (upperInput.includes('RESET')) {
      resetConversation()
      setIsLoading(false)
      return
    }

    try {
      const aiResponse = await groqService.sendMessage(input)
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        isUser: false,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Failed to send message:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const resetConversation = () => {
    groqService.resetConversation()
    setMessages([
      {
        id: Date.now().toString(),
        text: "👋 Hi! I'm your AI resume assistant. Tell me about your experience, skills, and achievements.\n\nCommands:\n• CREATE RESUME - Generate your resume\n• ANALYZE JOB - Optimize for a job\n• COVER LETTER - Generate a cover letter\n• MANAGE RESUMES - Save, load, export resumes\n• TEMPLATES - Browse visual templates\n• AI DESIGN - Create custom designs\n• HELP - Show commands\n\nWhen you're ready, type 'CREATE RESUME' to generate your professional resume!",
        isUser: false,
        timestamp: new Date()
      }
    ])
    setShowResume(false)
    setShowJobAnalyzer(false)
    setShowCoverLetter(false)
    setShowResumeManager(false)
    setShowTemplateGallery(false)
    setShowVisualGallery(false)
    setShowDesignStudio(false)
    setCurrentResume('')
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition z-50 group"
        >
          <svg className="w-6 h-6 group-hover:scale-110 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[550px] h-[700px] bg-white rounded-xl shadow-2xl z-50 flex flex-col">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-xl flex justify-between items-center">
            <div>
              <h3 className="font-semibold flex items-center gap-2">
                <span>🤖</span>
                AI Resume Assistant
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded">Powered by Groq</span>
              </h3>
              <p className="text-xs text-white/80">CREATE RESUME • ANALYZE JOB • COVER LETTER • MANAGE • TEMPLATES</p>
            </div>
            <div className="flex gap-2">
              <button onClick={resetConversation} className="text-white hover:text-blue-200 transition" title="New conversation">
                🔄
              </button>
              <button onClick={() => setIsOpen(false)} className="text-white hover:text-blue-200 transition">
                ✕
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg whitespace-pre-wrap ${
                  message.isUser
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-white text-gray-800 border border-gray-200 shadow-sm'
                }`}>
                  {message.text}
                  <span className={`text-xs mt-2 block ${message.isUser ? 'text-blue-100' : 'text-gray-400'}`}>
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-200"></div>
                    </div>
                    <span className="text-xs text-gray-500">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
            {isBuildingResume && (
              <div className="flex justify-center">
                <div className="bg-green-100 p-3 rounded-lg">
                  <span className="text-sm text-green-700">✨ Generating your professional resume...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-4 py-2 border-t border-gray-200 bg-blue-50">
            <p className="text-xs text-blue-700 font-medium mb-2">⚡ Quick Actions:</p>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setInput("CREATE RESUME")} className="text-xs px-3 py-1 bg-green-600 text-white rounded-full hover:bg-green-700">
                📄 CREATE RESUME
              </button>
              <button onClick={() => setShowJobAnalyzer(true)} className="text-xs px-3 py-1 bg-purple-600 text-white rounded-full hover:bg-purple-700">
                🔍 ANALYZE JOB
              </button>
              <button onClick={() => setShowCoverLetter(true)} className="text-xs px-3 py-1 bg-blue-600 text-white rounded-full hover:bg-blue-700">
                ✉️ COVER LETTER
              </button>
              <button onClick={() => setShowResumeManager(true)} className="text-xs px-3 py-1 bg-orange-600 text-white rounded-full hover:bg-orange-700">
                📁 MANAGE
              </button>
              <button onClick={() => setShowVisualGallery(true)} className="text-xs px-3 py-1 bg-indigo-600 text-white rounded-full hover:bg-indigo-700">
                🎨 TEMPLATES
              </button>
              <button onClick={() => setShowDesignStudio(true)} className="text-xs px-3 py-1 bg-pink-600 text-white rounded-full hover:bg-pink-700">
                ✨ AI DESIGN
              </button>
              <button onClick={() => setInput("HELP")} className="text-xs px-3 py-1 bg-gray-600 text-white rounded-full hover:bg-gray-700">
                ❓ HELP
              </button>
              <button onClick={resetConversation} className="text-xs px-3 py-1 bg-gray-600 text-white rounded-full hover:bg-gray-700">
                🔄 RESET
              </button>
            </div>
          </div>

          {/* Template Info */}
          <div className="px-4 py-1 border-t border-gray-200 bg-gray-50 text-center">
            <p className="text-xs text-gray-500">
              Current Template: <span className="font-semibold text-blue-600">{selectedTemplate}</span>
            </p>
          </div>

          <div className="p-4 border-t border-gray-200 bg-white rounded-b-xl">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Tell me about your experience... or type 'CREATE RESUME'"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isLoading || isBuildingResume}
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim() || isBuildingResume}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition disabled:opacity-50"
              >
                Send
              </button>
            </div>
            <p className="text-xs text-gray-400 text-center mt-2">
              💡 Try: "CREATE RESUME" | "ANALYZE JOB" | "COVER LETTER" | "TEMPLATES" | "AI DESIGN"
            </p>
          </div>
        </div>
      )}

      {showResume && (
        <ResumeGenerator 
          content={resumeContent} 
          onClose={() => setShowResume(false)}
          onSave={handleSaveCurrentResume}
          template={selectedTemplate}
        />
      )}

      {showJobAnalyzer && (
        <JobAnalyzer 
          onClose={() => setShowJobAnalyzer(false)} 
          onApplyRecommendations={updateResumeWithRecommendations}
          currentResumeContent={currentResume}
        />
      )}

      {showCoverLetter && (
        <CoverLetterGenerator 
          onClose={() => setShowCoverLetter(false)}
          resumeContent={currentResume}
        />
      )}

      {showResumeManager && (
        <ResumeManager
          onClose={() => setShowResumeManager(false)}
          currentResume={currentResume}
          onLoadResume={handleLoadResume}
          onSaveCurrent={handleSaveCurrentResume}
        />
      )}

      {showVisualGallery && (
        <VisualTemplatesGallery
          onClose={() => setShowVisualGallery(false)}
          onSelectTemplate={handleSelectTemplate}
          currentTemplate={selectedTemplate}
        />
      )}

      {showDesignStudio && (
        <AIDesignStudio
          onClose={() => setShowDesignStudio(false)}
          resumeContent={currentResume}
          onApplyDesign={(css, html) => {
            console.log('Design applied:', css)
            setShowDesignStudio(false)
            alert('✅ Design applied! Generate a new resume to see the changes.')
          }}
        />
      )}
    </>
  )
}

export default AIChat