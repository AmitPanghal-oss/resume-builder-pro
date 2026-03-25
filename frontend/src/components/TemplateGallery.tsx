import React, { useState } from 'react'
import { X, Check, Eye, Download } from 'lucide-react'

interface Template {
  id: string
  name: string
  description: string
  preview: string
  colors: string[]
}

const templates: Template[] = [
  {
    id: 'professional',
    name: 'Professional',
    description: 'Clean, corporate design ideal for business roles',
    preview: '📄 Professional • Blue & White • Clean Layout',
    colors: ['#2563eb', '#1e40af', '#ffffff']
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Contemporary design with accent colors',
    preview: '📄 Modern • Purple & Gray • Sidebar Layout',
    colors: ['#7c3aed', '#6d28d9', '#f9fafb']
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Sophisticated design for senior roles',
    preview: '📄 Executive • Navy & Gold • Elegant Style',
    colors: ['#0f172a', '#ca8a04', '#f8fafc']
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold design for creative industries',
    preview: '📄 Creative • Pink & Teal • Unique Layout',
    colors: ['#ec489a', '#14b8a6', '#fff']
  },
  {
    id: 'technical',
    name: 'Technical',
    description: 'Clean design focused on skills and experience',
    preview: '📄 Technical • Green & Gray • Skills Focus',
    colors: ['#10b981', '#374151', '#ffffff']
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple, elegant, distraction-free',
    preview: '📄 Minimal • Black & White • Clean Lines',
    colors: ['#000000', '#4b5563', '#ffffff']
  }
]

interface TemplateGalleryProps {
  onClose: () => void
  onSelectTemplate: (templateId: string) => void
  currentTemplate?: string
}

const TemplateGallery: React.FC<TemplateGalleryProps> = ({ 
  onClose, 
  onSelectTemplate,
  currentTemplate = 'professional'
}) => {
  const [selected, setSelected] = useState(currentTemplate)

  const handleSelect = (id: string) => {
    setSelected(id)
    onSelectTemplate(id)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-5xl w-full max-h-[85vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-xl flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              🎨 Resume Templates
            </h2>
            <p className="text-xs text-white/80">Choose a template that matches your style</p>
          </div>
          <button onClick={onClose} className="text-white hover:text-gray-200 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(85vh-80px)]">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map(template => (
              <div
                key={template.id}
                onClick={() => handleSelect(template.id)}
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                  selected === template.id
                    ? 'border-blue-600 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                }`}
              >
                {/* Template Preview */}
                <div className="mb-3">
                  <div className="h-32 bg-gradient-to-r rounded-lg p-3 flex items-center justify-center text-center"
                    style={{
                      background: `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1] || template.colors[0]})`
                    }}
                  >
                    <span className="text-white text-sm font-medium">{template.preview}</span>
                  </div>
                </div>

                {/* Template Info */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{template.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{template.description}</p>
                  </div>
                  {selected === template.id && (
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>

                {/* Color Indicators */}
                <div className="flex gap-1 mt-3">
                  {template.colors.map((color, i) => (
                    <div
                      key={i}
                      className="w-4 h-4 rounded-full border border-gray-200"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">
                  <strong>Current Template:</strong> {templates.find(t => t.id === selected)?.name}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Template will be applied when you generate your next resume
                </p>
              </div>
              <button
                onClick={() => onSelectTemplate(selected)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Apply Template
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TemplateGallery
