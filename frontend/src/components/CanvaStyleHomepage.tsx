import React, { useState } from 'react'
import { Search, Filter, Sparkles, TrendingUp, Clock, Award, ChevronRight, Play, X } from 'lucide-react'
import TemplateCard from './TemplateCard'

interface Template {
  id: string
  name: string
  category: string
  description: string
  colors: string[]
  previewData: {
    name: string
    title: string
    experience: string
    skills: string[]
  }
}

const templates: Template[] = [
  {
    id: 'professional',
    name: 'Professional Classic',
    category: 'Corporate',
    description: 'Clean, traditional layout perfect for business professionals',
    colors: ['#1e3c72', '#2a5298'],
    previewData: {
      name: 'Sarah Johnson',
      title: 'Senior Marketing Manager',
      experience: 'Led marketing campaigns generating $5M+ revenue • Managed team of 12 • Increased ROI by 45%',
      skills: ['Strategic Planning', 'Team Leadership', 'Digital Marketing', 'Analytics', 'Brand Management']
    }
  },
  {
    id: 'modern',
    name: 'Modern Dynamic',
    category: 'Creative',
    description: 'Contemporary design with bold colors and modern layout',
    colors: ['#7c3aed', '#ec489a'],
    previewData: {
      name: 'Alex Chen',
      title: 'UI/UX Designer',
      experience: 'Designed 50+ user interfaces • Increased user engagement by 65% • Led design sprints for 10+ products',
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Adobe XD']
    }
  },
  {
    id: 'executive',
    name: 'Executive Elegant',
    category: 'Executive',
    description: 'Sophisticated design for senior leadership roles',
    colors: ['#0f172a', '#ca8a04'],
    previewData: {
      name: 'Michael Rodriguez',
      title: 'Chief Technology Officer',
      experience: 'Led digital transformation across 15+ countries • Managed $50M technology budget • Grew engineering team from 20 to 200',
      skills: ['Strategic Planning', 'Digital Transformation', 'Team Building', 'Cloud Architecture']
    }
  },
  {
    id: 'creative',
    name: 'Creative Bold',
    category: 'Creative',
    description: 'Unique, eye-catching design for creative professionals',
    colors: ['#ec489a', '#f97316'],
    previewData: {
      name: 'Emma Watson',
      title: 'Art Director',
      experience: 'Directed campaigns for Nike, Apple, Google • Won 12 design awards • Managed creative team of 25',
      skills: ['Creative Direction', 'Brand Strategy', 'Adobe Creative Suite', 'Typography', 'Illustration']
    }
  },
  {
    id: 'technical',
    name: 'Technical Clean',
    category: 'Tech',
    description: 'Skills-focused design ideal for developers and engineers',
    colors: ['#10b981', '#374151'],
    previewData: {
      name: 'David Kumar',
      title: 'Senior Software Engineer',
      experience: 'Built scalable microservices serving 10M+ users • Reduced API latency by 60% • Led 5 major product launches',
      skills: ['React', 'Python', 'AWS', 'Node.js', 'TypeScript', 'System Design']
    }
  },
  {
    id: 'minimal',
    name: 'Minimal Light',
    category: 'Simple',
    description: 'Clean, distraction-free design with maximum readability',
    colors: ['#000000', '#4b5563'],
    previewData: {
      name: 'Lisa Zhang',
      title: 'Research Scientist',
      experience: 'Published 15+ research papers • Patented 3 AI algorithms • Presented at 20+ international conferences',
      skills: ['Machine Learning', 'Data Analysis', 'Python', 'Research', 'Academic Writing']
    }
  },
  {
    id: 'two-column',
    name: 'Two Column Modern',
    category: 'Creative',
    description: 'Sidebar layout perfect for highlighting personal brand',
    colors: ['#0891b2', '#0284c7'],
    previewData: {
      name: 'James Wilson',
      title: 'Product Manager',
      experience: 'Launched 8 successful products • Grew user base by 200% • Managed cross-functional teams of 30+',
      skills: ['Product Strategy', 'Agile Methodology', 'User Research', 'Data Analysis', 'Roadmap Planning']
    }
  },
  {
    id: 'academic',
    name: 'Academic Research',
    category: 'Academic',
    description: 'Formal design for academic and research positions',
    colors: ['#7f1a1a', '#fef3c7'],
    previewData: {
      name: 'Dr. Maria Garcia',
      title: 'Assistant Professor',
      experience: 'Published in Nature, Science • Secured $2M in research grants • Mentored 12 PhD students',
      skills: ['Research Methodology', 'Academic Writing', 'Grant Writing', 'Teaching', 'Statistical Analysis']
    }
  }
]

interface CanvaStyleHomepageProps {
  onSelectTemplate: (templateId: string) => void
  onOpenChat: () => void
}

const CanvaStyleHomepage: React.FC<CanvaStyleHomepageProps> = ({ onSelectTemplate, onOpenChat }) => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null)
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null)

  const categories = ['all', 'Corporate', 'Creative', 'Executive', 'Tech', 'Simple', 'Academic']

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          template.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleSelectTemplate = (id: string) => {
    setSelectedTemplateId(id)
    onSelectTemplate(id)
    setTimeout(() => {
      onOpenChat()
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Create Your Professional Resume
              <span className="block text-blue-200 mt-2">With AI-Powered Templates</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Choose from 8+ professionally designed templates, then let AI help you build the perfect resume
            </p>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={onOpenChat}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition text-lg"
              >
                Start Building
              </button>
              <button 
                onClick={() => document.getElementById('templates-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition text-lg"
              >
                Browse Templates
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Templates Section */}
      <div id="templates-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Browse Templates</h2>
          <p className="text-gray-600">Choose a template and let AI fill it with your information</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTemplates.map(template => (
            <TemplateCard
              key={template.id}
              template={template}
              onSelect={handleSelectTemplate}
              onPreview={(id) => {
                const template = templates.find(t => t.id === id)
                if (template) setPreviewTemplate(template)
              }}
              isSelected={selectedTemplateId === template.id}
            />
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No templates found. Try a different search term.</p>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">AI-Powered Content</h3>
            <p className="text-sm text-gray-600">Let AI generate professional content based on your experience</p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">ATS Optimized</h3>
            <p className="text-sm text-gray-600">All templates are designed to pass applicant tracking systems</p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Save Hours of Work</h3>
            <p className="text-sm text-gray-600">Create a professional resume in minutes, not hours</p>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {previewTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
              <h3 className="text-xl font-semibold">{previewTemplate.name}</h3>
              <button onClick={() => setPreviewTemplate(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6">
              {/* Full Preview */}
              <div 
                className="rounded-xl overflow-hidden mb-6"
                style={{
                  background: `linear-gradient(135deg, ${previewTemplate.colors[0]}, ${previewTemplate.colors[1] || previewTemplate.colors[0]})`
                }}
              >
                <div className="p-8 text-white">
                  <h2 className="text-3xl font-bold mb-2">{previewTemplate.previewData.name}</h2>
                  <p className="text-xl mb-6">{previewTemplate.previewData.title}</p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold uppercase tracking-wider mb-2 opacity-80">Experience</h4>
                    <p className="text-white/90">{previewTemplate.previewData.experience}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider mb-2 opacity-80">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {previewTemplate.previewData.skills.map((skill, i) => (
                        <span key={i} className="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    handleSelectTemplate(previewTemplate.id)
                    setPreviewTemplate(null)
                  }}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  Use This Template
                </button>
                <button
                  onClick={() => setPreviewTemplate(null)}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CanvaStyleHomepage
