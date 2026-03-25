import React, { useState } from 'react'
import { Eye, Sparkles, Check, ArrowRight } from 'lucide-react'

interface TemplateCardProps {
  template: {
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
  onSelect: (id: string) => void
  onPreview: (id: string) => void
  isSelected?: boolean
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, onSelect, onPreview, isSelected }) => {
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
      {/* Template Preview with Demo Data */}
      <div 
        className="h-80 p-6 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1] || template.colors[0]})`
        }}
      >
        {/* Preview Content - Shows Real Resume Layout */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Header Section */}
          <div className="mb-4">
            <h3 className="text-white text-xl font-bold truncate">{template.previewData.name}</h3>
            <p className="text-white/80 text-sm truncate">{template.previewData.title}</p>
          </div>
          
          {/* Experience Section */}
          <div className="mb-3">
            <div className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-1">Experience</div>
            <p className="text-white text-sm line-clamp-2">{template.previewData.experience}</p>
          </div>
          
          {/* Skills Section */}
          <div className="mb-3">
            <div className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-1">Skills</div>
            <div className="flex flex-wrap gap-1">
              {template.previewData.skills.slice(0, 3).map((skill, i) => (
                <span key={i} className="bg-white/20 backdrop-blur px-2 py-0.5 rounded text-white text-xs">
                  {skill}
                </span>
              ))}
              {template.previewData.skills.length > 3 && (
                <span className="bg-white/20 backdrop-blur px-2 py-0.5 rounded text-white text-xs">
                  +{template.previewData.skills.length - 3}
                </span>
              )}
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute bottom-3 right-3 opacity-20">
            <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 4h16v16H4z" />
            </svg>
          </div>
        </div>
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>
      
      {/* Template Info */}
      <div className="p-4 bg-white">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-semibold text-gray-900">{template.name}</h3>
            <p className="text-xs text-gray-500 capitalize">{template.category}</p>
          </div>
          {isSelected && (
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
              <Check className="w-4 h-4 text-white" />
            </div>
          )}
        </div>
        
        <p className="text-sm text-gray-600 line-clamp-2 mb-3">{template.description}</p>
        
        {/* Color Palette */}
        <div className="flex gap-1 mb-3">
          {template.colors.map((color, i) => (
            <div key={i} className="w-4 h-4 rounded-full border border-gray-200" style={{ backgroundColor: color }} />
          ))}
        </div>
        
        {/* Action Buttons - Show on Hover */}
        <div className={`flex gap-2 transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <button
            onClick={(e) => { e.stopPropagation(); onPreview(template.id) }}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition text-sm flex items-center justify-center gap-1"
          >
            <Eye className="w-4 h-4" />
            Preview
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onSelect(template.id) }}
            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm flex items-center justify-center gap-1"
          >
            <Sparkles className="w-4 h-4" />
            Use Template
          </button>
        </div>
      </div>
    </div>
  )
}

export default TemplateCard
