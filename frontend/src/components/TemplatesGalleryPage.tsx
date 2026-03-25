import React, { useState } from 'react'
import { X, Check, Eye, Download, Sparkles, Layout, Palette, Zap } from 'lucide-react'

interface Template {
  id: string
  name: string
  category: 'professional' | 'modern' | 'creative' | 'executive' | 'technical' | 'minimal'
  description: string
  preview: string
  colors: string[]
  features: string[]
  bestFor: string[]
  previewImage: string
}

const templates: Template[] = [
  {
    id: 'professional',
    name: 'Professional Classic',
    category: 'professional',
    description: 'Clean, corporate design ideal for business and corporate roles',
    preview: '📄 Professional • Navy Blue • Clean Layout',
    colors: ['#1e3c72', '#2a5298', '#ffffff'],
    features: ['Traditional layout', 'Clear hierarchy', 'Professional typography', 'ATS-friendly'],
    bestFor: ['Corporate Jobs', 'Management Roles', 'Finance', 'Law'],
    previewImage: '🏢'
  },
  {
    id: 'modern',
    name: 'Modern Dynamic',
    category: 'modern',
    description: 'Contemporary design with accent colors and modern layout',
    preview: '✨ Modern • Purple & Pink • Dynamic Layout',
    colors: ['#7c3aed', '#ec489a', '#ffffff'],
    features: ['Sidebar layout', 'Color accents', 'Skill highlights', 'Modern fonts'],
    bestFor: ['Tech Startups', 'Creative Agencies', 'Marketing', 'Design'],
    previewImage: '🚀'
  },
  {
    id: 'executive',
    name: 'Executive Elegant',
    category: 'executive',
    description: 'Sophisticated design for senior leadership and executive roles',
    preview: '👔 Executive • Navy & Gold • Elegant Style',
    colors: ['#0f172a', '#ca8a04', '#f8fafc'],
    features: ['Elegant serif fonts', 'Gold accents', 'Minimalist layout', 'Professional branding'],
    bestFor: ['Executive Positions', 'C-Suite', 'Directors', 'Consultants'],
    previewImage: '👑'
  },
  {
    id: 'creative',
    name: 'Creative Bold',
    category: 'creative',
    description: 'Bold, unique design for creative industries and portfolios',
    preview: '🎨 Creative • Pink & Orange • Unique Layout',
    colors: ['#ec489a', '#f97316', '#ffffff'],
    features: ['Unique layout', 'Bold colors', 'Portfolio ready', 'Visual elements'],
    bestFor: ['Graphic Design', 'Art Director', 'Photography', 'Creative Writing'],
    previewImage: '🎭'
  },
  {
    id: 'technical',
    name: 'Technical Clean',
    category: 'technical',
    description: 'Clean design focused on skills and technical expertise',
    preview: '💻 Technical • Green & Gray • Skills Focus',
    colors: ['#10b981', '#374151', '#ffffff'],
    features: ['Skills-focused', 'Monospace font', 'Clean typography', 'Project highlights'],
    bestFor: ['Software Engineer', 'Data Scientist', 'IT Professional', 'Developer'],
    previewImage: '⚙️'
  },
  {
    id: 'minimal',
    name: 'Minimal Light',
    category: 'minimal',
    description: 'Simple, elegant, distraction-free design',
    preview: '⬜ Minimal • Black & White • Clean Lines',
    colors: ['#000000', '#4b5563', '#ffffff'],
    features: ['Simple layout', 'High readability', 'White space', 'Print friendly'],
    bestFor: ['Academic', 'Research', 'Consulting', 'Any Industry'],
    previewImage: '✨'
  },
  {
    id: 'two-column',
    name: 'Two Column Modern',
    category: 'modern',
    description: 'Sidebar layout with personal branding and skills',
    preview: '📑 Two Column • Blue & Teal • Sidebar Design',
    colors: ['#0891b2', '#0284c7', '#f9fafb'],
    features: ['Sidebar for personal info', 'Main content area', 'Skills highlighted', 'Contact section'],
    bestFor: ['Freelancers', 'Creatives', 'Portfolio Professionals'],
    previewImage: '📊'
  },
  {
    id: 'academic',
    name: 'Academic Research',
    category: 'professional',
    description: 'Formal design for academic and research positions',
    preview: '📚 Academic • Burgundy & Cream • Formal Style',
    colors: ['#7f1a1a', '#fef3c7', '#1f2937'],
    features: ['Publications section', 'Research focus', 'Citations ready', 'Conference highlights'],
    bestFor: ['Academic Roles', 'Research Positions', 'Professor', 'Scientist'],
    previewImage: '🎓'
  }
]

interface TemplatesGalleryPageProps {
  onClose: () => void
  onSelectTemplate: (templateId: string) => void
  currentTemplate?: string
}

const TemplatesGalleryPage: React.FC<TemplatesGalleryPageProps> = ({ 
  onClose, 
  onSelectTemplate,
  currentTemplate = 'professional'
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedTemplate, setSelectedTemplate] = useState(currentTemplate)
  const [showPreview, setShowPreview] = useState<string | null>(null)

  const categories = ['all', 'professional', 'modern', 'creative', 'executive', 'technical', 'minimal']

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(t => t.category === selectedCategory)

  const handleSelect = (id: string) => {
    setSelectedTemplate(id)
    onSelectTemplate(id)
    setTimeout(() => onClose(), 500)
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      professional: 'bg-blue-100 text-blue-800',
      modern: 'bg-purple-100 text-purple-800',
      creative: 'bg-pink-100 text-pink-800',
      executive: 'bg-gray-100 text-gray-800',
      technical: 'bg-green-100 text-green-800',
      minimal: 'bg-gray-100 text-gray-800'
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-5 rounded-t-xl">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-semibold flex items-center gap-2">
                <Layout className="w-6 h-6" />
                Resume Templates Gallery
              </h2>
              <p className="text-sm text-white/80 mt-1">Choose from 8+ professional templates • AI-powered customization</p>
            </div>
            <button onClick={onClose} className="text-white hover:text-gray-200 transition p-2 hover:bg-white/20 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Category Filter */}
          <div className="mb-8">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Browse by Category</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full capitalize transition ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Templates Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map(template => (
              <div
                key={template.id}
                className={`border-2 rounded-xl overflow-hidden transition-all cursor-pointer group ${
                  selectedTemplate === template.id
                    ? 'border-blue-600 shadow-xl scale-[1.02]'
                    : 'border-gray-200 hover:border-blue-400 hover:shadow-lg'
                }`}
              >
                {/* Template Preview */}
                <div 
                  className="h-48 bg-gradient-to-br p-6 flex items-center justify-center relative"
                  style={{
                    background: `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1] || template.colors[0]})`
                  }}
                >
                  <div className="text-center">
                    <div className="text-6xl mb-3">{template.previewImage}</div>
                    <div className="text-white text-lg font-semibold">{template.name}</div>
                    <div className="text-white/80 text-sm mt-1">{template.preview}</div>
                  </div>
                  <button
                    onClick={() => setShowPreview(template.id)}
                    className="absolute top-3 right-3 bg-white/20 backdrop-blur p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
                  >
                    <Eye className="w-4 h-4 text-white" />
                  </button>
                </div>

                {/* Template Info */}
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{template.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${getCategoryColor(template.category)}`}>
                        {template.category}
                      </span>
                    </div>
                    {selectedTemplate === template.id && (
                      <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">{template.description}</p>
                  
                  {/* Color Palette */}
                  <div className="flex gap-1 mt-3">
                    {template.colors.map((color, i) => (
                      <div
                        key={i}
                        className="w-5 h-5 rounded-full border border-gray-200"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>

                  {/* Best For Tags */}
                  <div className="flex flex-wrap gap-1 mt-3">
                    {template.bestFor.slice(0, 2).map((role, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                        {role}
                      </span>
                    ))}
                    {template.bestFor.length > 2 && (
                      <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                        +{template.bestFor.length - 2} more
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => setShowPreview(template.id)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition text-sm flex items-center justify-center gap-1"
                    >
                      <Eye className="w-4 h-4" />
                      Preview
                    </button>
                    <button
                      onClick={() => handleSelect(template.id)}
                      className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm flex items-center justify-center gap-1"
                    >
                      <Sparkles className="w-4 h-4" />
                      Use Template
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Premium Templates Section */}
          <div className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-6 h-6 text-purple-600" />
              <h3 className="text-lg font-semibold text-gray-900">Premium Templates Coming Soon</h3>
            </div>
            <p className="text-gray-600 mb-4">More professional templates with advanced customization options are on the way!</p>
            <div className="flex gap-3">
              <div className="flex-1 p-3 bg-white rounded-lg border border-purple-200 text-center">
                <div className="text-2xl mb-1">🏆</div>
                <div className="text-sm font-medium">Executive Suite</div>
                <div className="text-xs text-gray-500">Coming next</div>
              </div>
              <div className="flex-1 p-3 bg-white rounded-lg border border-purple-200 text-center">
                <div className="text-2xl mb-1">🎯</div>
                <div className="text-sm font-medium">Portfolio Plus</div>
                <div className="text-xs text-gray-500">Coming soon</div>
              </div>
              <div className="flex-1 p-3 bg-white rounded-lg border border-purple-200 text-center">
                <div className="text-2xl mb-1">🌐</div>
                <div className="text-sm font-medium">International</div>
                <div className="text-xs text-gray-500">Coming soon</div>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Modal */}
        {showPreview && (
          <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-8">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
                <h3 className="text-lg font-semibold">Template Preview</h3>
                <button onClick={() => setShowPreview(null)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                {(() => {
                  const template = templates.find(t => t.id === showPreview)
                  if (!template) return null
                  return (
                    <div>
                      <div 
                        className="h-64 rounded-lg mb-6 flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1] || template.colors[0]})`
                        }}
                      >
                        <div className="text-center text-white">
                          <div className="text-8xl mb-4">{template.previewImage}</div>
                          <div className="text-2xl font-bold">{template.name}</div>
                          <div className="mt-2">{template.preview}</div>
                        </div>
                      </div>
                      
                      <h4 className="font-semibold text-gray-900 mb-2">Features</h4>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {template.features.map((feature, i) => (
                          <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded">
                            ✓ {feature}
                          </span>
                        ))}
                      </div>
                      
                      <h4 className="font-semibold text-gray-900 mb-2">Best For</h4>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {template.bestFor.map((role, i) => (
                          <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 text-sm rounded">
                            {role}
                          </span>
                        ))}
                      </div>
                      
                      <button
                        onClick={() => {
                          handleSelect(template.id)
                          setShowPreview(null)
                        }}
                        className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2"
                      >
                        <Sparkles className="w-4 h-4" />
                        Use This Template
                      </button>
                    </div>
                  )
                })()}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default TemplatesGalleryPage
