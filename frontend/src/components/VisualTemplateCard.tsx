import React, { useState } from 'react'
import { Eye, Sparkles, Check, Maximize2 } from 'lucide-react'
import TemplatePreview from './TemplatePreview'

interface Template {
  id: string
  name: string
  category: string
  description: string
  colors: string[]
  demoData: {
    name: string
    title: string
    summary: string
    experience: Array<{ company: string; role: string; dates: string; description: string[] }>
    skills: string[]
    education: string[]
  }
}

interface VisualTemplateCardProps {
  template: Template
  onSelect: (id: string) => void
  onPreview: (template: Template) => void
  isSelected?: boolean
}

const VisualTemplateCard: React.FC<VisualTemplateCardProps> = ({ template, onSelect, onPreview, isSelected }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div 
      className={`group relative bg-white rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer ${
        isSelected ? 'ring-4 ring-blue-500 shadow-xl scale-[1.02]' : 'hover:shadow-2xl hover:scale-[1.02]'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(template.id)}
    >
      {/* Visual Template Preview */}
      <div className="h-72 overflow-hidden bg-gray-100">
        <div className="transform scale-90 origin-top">
          <TemplatePreview template={template} />
        </div>
      </div>
      
      {/* Template Info */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-semibold text-gray-900">{template.name}</h3>
            <p className="text-xs text-gray-500 capitalize mt-0.5">{template.category}</p>
          </div>
          {isSelected && (
            <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
              <Check className="w-3 h-3 text-white" />
            </div>
          )}
        </div>
        
        <p className="text-xs text-gray-500 line-clamp-2 mb-3">{template.description}</p>
        
        {/* Color Palette */}
        <div className="flex gap-1 mb-3">
          {template.colors.map((color, i) => (
            <div key={i} className="w-4 h-4 rounded-full border border-gray-200" style={{ backgroundColor: color }} />
          ))}
        </div>
        
        {/* Action Buttons */}
        <div className={`flex gap-2 transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <button
            onClick={(e) => { e.stopPropagation(); onPreview(template) }}
            className="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition text-xs flex items-center justify-center gap-1"
          >
            <Eye className="w-3 h-3" />
            Preview
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onSelect(template.id) }}
            className="flex-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-xs flex items-center justify-center gap-1"
          >
            <Sparkles className="w-3 h-3" />
            Use Template
          </button>
        </div>
      </div>
    </div>
  )
}

export default VisualTemplateCard
