import React, { useState } from 'react'
import { Search, X, Eye, Sparkles, Check, ChevronLeft, ChevronRight } from 'lucide-react'

// All 8 templates with complete demo data
const allTemplates = [
  {
    id: 'professional',
    name: 'Professional Classic',
    category: 'Corporate',
    description: 'Clean, traditional layout perfect for business professionals',
    colors: ['#1e3c72', '#2a5298', '#ffffff'],
    demoData: {
      name: 'Sarah Johnson',
      title: 'Senior Marketing Manager',
      summary: 'Results-driven marketing professional with 8+ years of experience in digital strategy and brand management.',
      experience: [{ company: 'TechCorp Inc.', role: 'Senior Marketing Manager', dates: '2021 - Present', description: ['Led campaigns generating $5M+ revenue', 'Managed team of 12 professionals', 'Increased ROI by 45%'] }],
      skills: ['Strategic Planning', 'Team Leadership', 'Digital Marketing', 'Analytics', 'Brand Management'],
      education: ['MBA in Marketing, Stanford University']
    }
  },
  {
    id: 'modern',
    name: 'Modern Dynamic',
    category: 'Creative',
    description: 'Contemporary design with bold colors and modern layout',
    colors: ['#7c3aed', '#ec489a', '#ffffff'],
    demoData: {
      name: 'Alex Chen',
      title: 'UI/UX Designer',
      summary: 'Creative UI/UX designer with 5+ years of experience creating user-centered digital experiences.',
      experience: [{ company: 'Design Studio', role: 'Lead UI/UX Designer', dates: '2022 - Present', description: ['Designed 50+ user interfaces', 'Increased user engagement by 65%', 'Led design sprints for 10+ products'] }],
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Adobe XD'],
      education: ['BFA in Interaction Design, Pratt Institute']
    }
  },
  {
    id: 'executive',
    name: 'Executive Elegant',
    category: 'Executive',
    description: 'Sophisticated design for senior leadership roles',
    colors: ['#0f172a', '#ca8a04', '#f8fafc'],
    demoData: {
      name: 'Michael Rodriguez',
      title: 'Chief Technology Officer',
      summary: 'Visionary technology leader with 15+ years of experience driving digital transformation.',
      experience: [{ company: 'Global Tech', role: 'Chief Technology Officer', dates: '2019 - Present', description: ['Led digital transformation across 15+ countries', 'Managed $50M technology budget', 'Grew team from 20 to 200'] }],
      skills: ['Strategic Planning', 'Digital Transformation', 'Team Building', 'Cloud Architecture'],
      education: ['MS in Computer Science, MIT', 'MBA, Harvard']
    }
  },
  {
    id: 'creative',
    name: 'Creative Bold',
    category: 'Creative',
    description: 'Unique, eye-catching design for creative professionals',
    colors: ['#ec489a', '#f97316', '#ffffff'],
    demoData: {
      name: 'Emma Watson',
      title: 'Art Director',
      summary: 'Award-winning art director with 10+ years of experience in brand identity.',
      experience: [{ company: 'Creative Agency', role: 'Art Director', dates: '2020 - Present', description: ['Directed campaigns for Nike, Apple', 'Won 12 design awards', 'Managed creative team of 25'] }],
      skills: ['Creative Direction', 'Brand Strategy', 'Adobe Creative Suite', 'Typography'],
      education: ['BFA in Graphic Design, RISD']
    }
  },
  {
    id: 'technical',
    name: 'Technical Clean',
    category: 'Tech',
    description: 'Skills-focused design ideal for developers and engineers',
    colors: ['#10b981', '#374151', '#ffffff'],
    demoData: {
      name: 'David Kumar',
      title: 'Senior Software Engineer',
      summary: 'Full-stack engineer with 7+ years of experience building scalable web applications.',
      experience: [{ company: 'Tech Startup', role: 'Senior Software Engineer', dates: '2021 - Present', description: ['Built microservices serving 10M+ users', 'Reduced API latency by 60%', 'Led 5 product launches'] }],
      skills: ['React', 'Python', 'AWS', 'Node.js', 'TypeScript', 'System Design'],
      education: ['BS in Computer Science, University of Washington']
    }
  },
  {
    id: 'minimal',
    name: 'Minimal Light',
    category: 'Simple',
    description: 'Clean, distraction-free design with maximum readability',
    colors: ['#000000', '#4b5563', '#ffffff'],
    demoData: {
      name: 'Lisa Zhang',
      title: 'Research Scientist',
      summary: 'AI researcher with PhD in Machine Learning and 5+ years of experience.',
      experience: [{ company: 'AI Lab', role: 'Research Scientist', dates: '2022 - Present', description: ['Published 15+ research papers', 'Patented 3 AI algorithms', 'Presented at 20+ conferences'] }],
      skills: ['Machine Learning', 'Data Analysis', 'Python', 'Research', 'Academic Writing'],
      education: ['PhD in Computer Science, Stanford']
    }
  },
  {
    id: 'two-column',
    name: 'Two Column Modern',
    category: 'Creative',
    description: 'Sidebar layout perfect for highlighting personal brand',
    colors: ['#0891b2', '#0284c7', '#ffffff'],
    demoData: {
      name: 'James Wilson',
      title: 'Product Manager',
      summary: 'Product leader with 8+ years of experience launching successful digital products.',
      experience: [{ company: 'Product Co.', role: 'Senior Product Manager', dates: '2020 - Present', description: ['Launched 8 successful products', 'Grew user base by 200%', 'Managed teams of 30+'] }],
      skills: ['Product Strategy', 'Agile Methodology', 'User Research', 'Data Analysis'],
      education: ['MBA, UC Berkeley', 'BS in Computer Science, UCLA']
    }
  },
  {
    id: 'academic',
    name: 'Academic Research',
    category: 'Academic',
    description: 'Formal design for academic and research positions',
    colors: ['#7f1a1a', '#fef3c7', '#1f2937'],
    demoData: {
      name: 'Dr. Maria Garcia',
      title: 'Assistant Professor',
      summary: 'Molecular biologist with 10+ years of research experience. Published in Nature and Science.',
      experience: [{ company: 'University', role: 'Assistant Professor', dates: '2020 - Present', description: ['Published in Nature, Science', 'Secured $2M in grants', 'Mentored 12 PhD students'] }],
      skills: ['Research Methodology', 'Academic Writing', 'Grant Writing', 'Teaching'],
      education: ['PhD in Molecular Biology, Harvard', 'BS in Biology, UC Berkeley']
    }
  }
]

interface VisualTemplatesGalleryProps {
  onClose: () => void
  onSelectTemplate: (templateId: string) => void
  currentTemplate?: string
}

const VisualTemplatesGallery: React.FC<VisualTemplatesGalleryProps> = ({ 
  onClose, 
  onSelectTemplate,
  currentTemplate = 'professional'
}) => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [previewTemplate, setPreviewTemplate] = useState<any>(null)
  const [selectedTemplateId, setSelectedTemplateId] = useState(currentTemplate)

  const categories = ['all', 'Corporate', 'Creative', 'Executive', 'Tech', 'Simple', 'Academic']

  const filteredTemplates = allTemplates.filter(template => {
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          template.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-5 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold">Browse All Templates</h2>
              <p className="text-sm text-blue-100 mt-1">{allTemplates.length} professional designs to choose from</p>
            </div>
            <button onClick={onClose} className="text-white hover:text-gray-200 transition p-2 hover:bg-white/20 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-1 overflow-x-auto">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Templates Grid - Shows ALL templates */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredTemplates.map(template => (
              <div
                key={template.id}
                className={`group bg-white rounded-xl border-2 transition-all cursor-pointer ${
                  selectedTemplateId === template.id
                    ? 'border-blue-500 shadow-lg'
                    : 'border-gray-200 hover:border-blue-400 hover:shadow-lg'
                }`}
              >
                {/* Visual Preview - Shows actual resume look */}
                <div 
                  className="h-44 rounded-t-xl p-4 relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1]})`
                  }}
                >
                  <div className="bg-white/15 backdrop-blur-sm rounded-lg p-3 h-full">
                    <p className="text-white font-semibold text-sm truncate">{template.demoData.name}</p>
                    <p className="text-white/80 text-xs truncate mt-0.5">{template.demoData.title}</p>
                    <p className="text-white/70 text-[11px] mt-2 line-clamp-2">{template.demoData.summary.substring(0, 80)}...</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {template.demoData.skills.slice(0, 2).map((skill: string, i: number) => (
                        <span key={i} className="bg-white/20 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Template Details */}
                <div className="p-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-sm text-gray-900">{template.name}</h3>
                    <div className="flex gap-0.5">
                      {template.colors.slice(0, 2).map((color, i) => (
                        <div key={i} className="w-2.5 h-2.5 rounded-full border" style={{ backgroundColor: color }} />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-2">{template.description}</p>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={(e) => { e.stopPropagation(); setPreviewTemplate(template) }}
                      className="flex-1 py-1.5 text-xs border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center justify-center gap-1"
                    >
                      <Eye className="w-3 h-3" /> Preview
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); onSelectTemplate(template.id) }}
                      className="flex-1 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-1"
                    >
                      <Sparkles className="w-3 h-3" /> Use
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredTemplates.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No templates found. Try a different search term.</p>
            </div>
          )}
        </div>

        {/* Full Preview Modal with Details */}
        {previewTemplate && (
          <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-8">
            <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">{previewTemplate.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{previewTemplate.category} • Full Preview</p>
                </div>
                <button onClick={() => setPreviewTemplate(null)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                {/* Full Template Preview */}
                <div 
                  className="rounded-xl overflow-hidden mb-6"
                  style={{
                    background: `linear-gradient(135deg, ${previewTemplate.colors[0]}, ${previewTemplate.colors[1]})`
                  }}
                >
                  <div className="p-6 text-white">
                    <h2 className="text-2xl font-bold mb-1">{previewTemplate.demoData.name}</h2>
                    <p className="text-lg opacity-90 mb-4">{previewTemplate.demoData.title}</p>
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold uppercase tracking-wider mb-2 opacity-80">Professional Summary</h4>
                      <p className="text-white/90 text-sm">{previewTemplate.demoData.summary}</p>
                    </div>
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold uppercase tracking-wider mb-2 opacity-80">Experience</h4>
                      {previewTemplate.demoData.experience.map((exp: any, i: number) => (
                        <div key={i} className="mb-3">
                          <p className="font-semibold">{exp.role}</p>
                          <p className="text-sm opacity-80">{exp.company} | {exp.dates}</p>
                          <ul className="text-sm opacity-80 mt-1 ml-4">
                            {exp.description.map((desc: string, j: number) => (
                              <li key={j}>• {desc}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold uppercase tracking-wider mb-2 opacity-80">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {previewTemplate.demoData.skills.map((skill: string, i: number) => (
                          <span key={i} className="bg-white/20 px-3 py-1 rounded-full text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wider mb-2 opacity-80">Education</h4>
                      {previewTemplate.demoData.education.map((edu: string, i: number) => (
                        <p key={i} className="text-sm opacity-90">• {edu}</p>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      onSelectTemplate(previewTemplate.id)
                      setPreviewTemplate(null)
                    }}
                    className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                  >
                    Use This Template
                  </button>
                  <button
                    onClick={() => setPreviewTemplate(null)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default VisualTemplatesGallery
