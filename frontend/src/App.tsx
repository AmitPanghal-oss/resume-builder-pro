import React, { useState } from 'react'
import AIChat from './components/AIChat'
import VisualTemplatesGallery from './components/VisualTemplatesGallery'

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState('professional')
  const [showChat, setShowChat] = useState(false)
  const [showGallery, setShowGallery] = useState(false)

  // All 8 templates for homepage preview
  const allTemplates = [
    {
      id: 'professional',
      name: 'Professional Classic',
      category: 'Corporate',
      colors: ['#1e3c72', '#2a5298'],
      demoData: { name: 'Sarah Johnson', title: 'Marketing Manager', skills: ['Strategy', 'Leadership', 'Analytics'] }
    },
    {
      id: 'modern',
      name: 'Modern Dynamic',
      category: 'Creative',
      colors: ['#7c3aed', '#ec489a'],
      demoData: { name: 'Alex Chen', title: 'UI/UX Designer', skills: ['Figma', 'Prototyping', 'Research'] }
    },
    {
      id: 'executive',
      name: 'Executive Elegant',
      category: 'Executive',
      colors: ['#0f172a', '#ca8a04'],
      demoData: { name: 'Michael Rodriguez', title: 'CTO', skills: ['Strategy', 'Leadership', 'Innovation'] }
    },
    {
      id: 'creative',
      name: 'Creative Bold',
      category: 'Creative',
      colors: ['#ec489a', '#f97316'],
      demoData: { name: 'Emma Watson', title: 'Art Director', skills: ['Design', 'Branding', 'Typography'] }
    },
    {
      id: 'technical',
      name: 'Technical Clean',
      category: 'Tech',
      colors: ['#10b981', '#374151'],
      demoData: { name: 'David Kumar', title: 'Software Engineer', skills: ['React', 'Python', 'AWS'] }
    },
    {
      id: 'minimal',
      name: 'Minimal Light',
      category: 'Simple',
      colors: ['#000000', '#4b5563'],
      demoData: { name: 'Lisa Zhang', title: 'Research Scientist', skills: ['ML', 'Python', 'Research'] }
    },
    {
      id: 'two-column',
      name: 'Two Column Modern',
      category: 'Creative',
      colors: ['#0891b2', '#0284c7'],
      demoData: { name: 'James Wilson', title: 'Product Manager', skills: ['Strategy', 'Agile', 'Analytics'] }
    },
    {
      id: 'academic',
      name: 'Academic Research',
      category: 'Academic',
      colors: ['#7f1a1a', '#fef3c7'],
      demoData: { name: 'Dr. Maria Garcia', title: 'Professor', skills: ['Research', 'Teaching', 'Writing'] }
    }
  ]

  const handleSelectTemplate = (templateId: string) => {
    setSelectedTemplate(templateId)
    localStorage.setItem('selectedTemplate', templateId)
  }

  const handleStartBuilding = () => {
    setShowChat(true)
    setTimeout(() => {
      const chatButton = document.querySelector('.fixed.bottom-6.right-6') as HTMLElement
      if (chatButton) chatButton.click()
    }, 100)
  }

  if (showChat) {
    return (
      <>
        <button 
          onClick={() => setShowChat(false)}
          className="fixed top-4 left-4 z-50 bg-white shadow-lg px-4 py-2 rounded-lg hover:bg-gray-50 transition flex items-center gap-2 text-sm font-medium"
        >
          ← Back to Home
        </button>
        <AIChat />
      </>
    )
  }

  if (showGallery) {
    return (
      <VisualTemplatesGallery
        onClose={() => setShowGallery(false)}
        onSelectTemplate={(id) => {
          handleSelectTemplate(id)
          setShowGallery(false)
          handleStartBuilding()
        }}
        currentTemplate={selectedTemplate}
      />
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ResumePro AI
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-gray-600 hover:text-blue-600 transition">Home</a>
              <button onClick={() => setShowGallery(true)} className="text-gray-600 hover:text-blue-600 transition">Templates</button>
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition">Features</a>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setShowGallery(true)}
                className="hidden md:block border-2 border-purple-600 text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50 transition font-medium text-sm"
              >
                Browse All {allTemplates.length} Templates
              </button>
              <button 
                onClick={handleStartBuilding}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-lg hover:shadow-lg transition font-medium text-sm"
              >
                Start Building
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-medium">✨ AI-Powered Resume Builder</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Create a Professional Resume
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mt-2">
                That Gets You Hired
              </span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Choose from {allTemplates.length}+ professionally designed templates, then let AI help you build the perfect resume in minutes.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button 
                onClick={handleStartBuilding}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition font-semibold text-lg"
              >
                Start Building Free
              </button>
              <button 
                onClick={() => setShowGallery(true)}
                className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:border-purple-600 hover:text-purple-600 transition font-semibold text-lg"
              >
                Browse Templates
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Templates Section - Direct Preview */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Professional Templates</h2>
            <p className="text-gray-600 mt-2">Choose from {allTemplates.length} ATS-friendly designs</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {allTemplates.map((template) => (
              <div 
                key={template.id}
                onClick={() => {
                  handleSelectTemplate(template.id)
                  handleStartBuilding()
                }}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                {/* Direct Preview - Shows actual design */}
                <div 
                  className="h-36 p-3 relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1]})`
                  }}
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2">
                    <p className="text-white text-xs font-semibold truncate">{template.demoData.name}</p>
                    <p className="text-white/80 text-[10px] truncate">{template.demoData.title}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {template.demoData.skills.slice(0, 2).map((skill: string, i: number) => (
                        <span key={i} className="bg-white/20 text-white text-[9px] px-1 py-0.5 rounded">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="p-3">
                  <h3 className="font-semibold text-sm text-gray-900">{template.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{template.category}</p>
                  <button className="mt-2 w-full py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium group-hover:bg-blue-600 group-hover:text-white transition">
                    Use Template
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <button 
              onClick={() => setShowGallery(true)}
              className="text-blue-600 font-medium hover:text-blue-700 inline-flex items-center gap-1"
            >
              View All {allTemplates.length} Templates
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{allTemplates.length}+ Templates</h3>
              <p className="text-sm text-gray-600">Professionally designed, ATS-friendly layouts</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">AI-Powered</h3>
              <p className="text-sm text-gray-600">Intelligent content suggestions and optimization</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📄</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Instant PDF</h3>
              <p className="text-sm text-gray-600">Download your resume in professional PDF format</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">&copy; 2024 ResumePro AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
