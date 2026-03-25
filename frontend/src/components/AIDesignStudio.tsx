import React, { useState } from 'react'
import { X, Sparkles, Palette, Layout, Type, Columns, Zap, RefreshCw, Download } from 'lucide-react'

interface AIDesignStudioProps {
  onClose: () => void
  resumeContent: string
  onApplyDesign: (css: string, html: string) => void
}

const styles = [
  { id: 'professional', name: 'Professional', icon: '💼', desc: 'Classic corporate style' },
  { id: 'modern', name: 'Modern', icon: '✨', desc: 'Contemporary design' },
  { id: 'creative', name: 'Creative', icon: '🎨', desc: 'Unique and bold' },
  { id: 'minimal', name: 'Minimal', icon: '⬜', desc: 'Clean and simple' },
  { id: 'executive', name: 'Executive', icon: '👔', desc: 'Elegant and refined' }
]

const colorSchemes = [
  { name: 'Professional Blue', colors: ['#2563eb', '#1e40af'] },
  { name: 'Modern Purple', colors: ['#7c3aed', '#5b21b6'] },
  { name: 'Creative Pink', colors: ['#ec489a', '#db2777'] },
  { name: 'Tech Green', colors: ['#10b981', '#047857'] },
  { name: 'Executive Navy', colors: ['#0f172a', '#334155'] },
  { name: 'Warm Orange', colors: ['#f97316', '#ea580c'] }
]

const layouts = [
  { id: 'single-column', name: 'Single Column', icon: '📄', desc: 'Traditional layout' },
  { id: 'two-column', name: 'Two Column', icon: '📑', desc: 'Modern split layout' },
  { id: 'sidebar', name: 'Sidebar', icon: '📋', desc: 'Accent sidebar' }
]

const AIDesignStudio: React.FC<AIDesignStudioProps> = ({ onClose, resumeContent, onApplyDesign }) => {
  const [preferences, setPreferences] = useState({
    style: 'professional',
    colorScheme: ['#2563eb', '#1e40af'],
    layout: 'single-column',
    fontSize: 'medium',
    spacing: 'comfortable',
    accentStyle: 'gradient',
    iconStyle: 'minimal'
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedDesign, setGeneratedDesign] = useState<any>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<'premade' | 'ai-generated'>('premade')

  const premadeTemplates = [
    {
      id: 'classic',
      name: 'Classic Professional',
      preview: '📄 Clean, traditional layout with blue accents',
      style: 'professional',
      colors: ['#2563eb', '#1e40af']
    },
    {
      id: 'modern-dark',
      name: 'Modern Dark',
      preview: '🌙 Dark theme with vibrant accents',
      style: 'modern',
      colors: ['#8b5cf6', '#6d28d9']
    },
    {
      id: 'minimal-light',
      name: 'Minimal Light',
      preview: '✨ Clean, airy design with subtle details',
      style: 'minimal',
      colors: ['#6b7280', '#9ca3af']
    },
    {
      id: 'creative-bold',
      name: 'Creative Bold',
      preview: '🎨 Unique layout with bold colors',
      style: 'creative',
      colors: ['#ec489a', '#f97316']
    },
    {
      id: 'executive-elegant',
      name: 'Executive Elegant',
      preview: '👔 Sophisticated design for senior roles',
      style: 'executive',
      colors: ['#1e293b', '#334155']
    }
  ]

  const generateAIDesign = async () => {
    setIsGenerating(true)
    setTimeout(() => {
      setGeneratedDesign({
        css: `
          .resume { font-family: 'Inter', system-ui; max-width: 900px; margin: 0 auto; background: white; border-radius: 16px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); overflow: hidden; }
          .header { background: linear-gradient(135deg, ${preferences.colorScheme[0]}, ${preferences.colorScheme[1]}); padding: 40px; color: white; }
          .section-title { color: ${preferences.colorScheme[0]}; border-bottom: 2px solid ${preferences.colorScheme[0]}; }
          .skill-tag { background: ${preferences.colorScheme[0]}20; color: ${preferences.colorScheme[0]}; }
        `,
        description: `${preferences.style} design with ${preferences.layout} layout using ${preferences.colorScheme[0]} colors`,
        preview: `🎨 ${preferences.style} template with ${preferences.accentStyle} accents`
      })
      setIsGenerating(false)
    }, 1500)
  }

  const applyPremadeTemplate = (template: any) => {
    const design = {
      css: `
        .resume { font-family: 'Inter', system-ui; max-width: 900px; margin: 0 auto; background: white; border-radius: 16px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); overflow: hidden; }
        .header { background: linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1]}); padding: 40px; color: white; }
        .section-title { color: ${template.colors[0]}; border-bottom: 2px solid ${template.colors[0]}; font-weight: 600; margin-bottom: 20px; padding-bottom: 8px; }
        .skill-tag { background: ${template.colors[0]}15; color: ${template.colors[0]}; padding: 6px 14px; border-radius: 20px; display: inline-block; margin: 4px; font-size: 13px; }
        .bullet { margin: 8px 0; padding-left: 20px; position: relative; }
        .bullet::before { content: "▹"; position: absolute; left: 0; color: ${template.colors[0]}; }
      `,
      description: `${template.name} template`
    }
    onApplyDesign(design.css, '')
  }

  const applyAIDesign = () => {
    if (generatedDesign) {
      onApplyDesign(generatedDesign.css, generatedDesign.html)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-t-xl flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Palette className="w-5 h-5" />
              AI Design Studio
            </h2>
            <p className="text-xs text-white/80">Choose a template or let AI create a custom design</p>
          </div>
          <button onClick={onClose} className="text-white hover:text-gray-200 transition">✕</button>
        </div>

        <div className="p-6">
          {/* Template Selection Tabs */}
          <div className="flex gap-3 mb-6 border-b border-gray-200 pb-3">
            <button
              onClick={() => setSelectedTemplate('premade')}
              className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${
                selectedTemplate === 'premade'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Layout className="w-4 h-4" />
              Premade Templates
            </button>
            <button
              onClick={() => setSelectedTemplate('ai-generated')}
              className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${
                selectedTemplate === 'ai-generated'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              AI Custom Design
            </button>
          </div>

          {selectedTemplate === 'premade' ? (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose a Template</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {premadeTemplates.map(template => (
                  <div
                    key={template.id}
                    onClick={() => applyPremadeTemplate(template)}
                    className="border-2 border-gray-200 rounded-xl p-4 cursor-pointer hover:border-purple-500 hover:shadow-lg transition group"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">{template.name}</h4>
                        <p className="text-sm text-gray-500 mt-1">{template.preview}</p>
                        <div className="flex gap-2 mt-3">
                          {template.colors.map((color, i) => (
                            <div
                              key={i}
                              className="w-6 h-6 rounded-full border border-gray-200"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>
                      <button className="px-3 py-1 bg-purple-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition text-sm">
                        Apply
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Custom Design</h3>
              
              {/* Style Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Style</label>
                <div className="flex flex-wrap gap-3">
                  {styles.map(style => (
                    <button
                      key={style.id}
                      onClick={() => setPreferences({...preferences, style: style.id as any})}
                      className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${
                        preferences.style === style.id
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <span>{style.icon}</span>
                      {style.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Scheme */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Color Scheme</label>
                <div className="flex flex-wrap gap-3">
                  {colorSchemes.map(scheme => (
                    <button
                      key={scheme.name}
                      onClick={() => setPreferences({...preferences, colorScheme: scheme.colors})}
                      className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${
                        preferences.colorScheme[0] === scheme.colors[0]
                          ? 'ring-2 ring-purple-600 bg-gray-50'
                          : 'bg-gray-100 hover:bg-gray-200'
                      }`}
                    >
                      <div className="flex gap-1">
                        {scheme.colors.map((color, i) => (
                          <div key={i} className="w-5 h-5 rounded-full" style={{ backgroundColor: color }} />
                        ))}
                      </div>
                      <span className="text-sm">{scheme.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Layout Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Layout</label>
                <div className="flex flex-wrap gap-3">
                  {layouts.map(layout => (
                    <button
                      key={layout.id}
                      onClick={() => setPreferences({...preferences, layout: layout.id as any})}
                      className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${
                        preferences.layout === layout.id
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <span>{layout.icon}</span>
                      {layout.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Spacing & Font Size */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Spacing</label>
                  <div className="flex gap-2">
                    {['compact', 'comfortable', 'relaxed'].map(spacing => (
                      <button
                        key={spacing}
                        onClick={() => setPreferences({...preferences, spacing: spacing as any})}
                        className={`flex-1 py-2 rounded-lg transition ${
                          preferences.spacing === spacing
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {spacing.charAt(0).toUpperCase() + spacing.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Font Size</label>
                  <div className="flex gap-2">
                    {['small', 'medium', 'large'].map(size => (
                      <button
                        key={size}
                        onClick={() => setPreferences({...preferences, fontSize: size as any})}
                        className={`flex-1 py-2 rounded-lg transition ${
                          preferences.fontSize === size
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {size.charAt(0).toUpperCase() + size.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={generateAIDesign}
                disabled={isGenerating}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-50 mb-6"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Generating Design...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate AI Design
                  </>
                )}
              </button>

              {/* Generated Design Preview */}
              {generatedDesign && (
                <div className="border border-purple-200 rounded-lg p-4 bg-purple-50">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-semibold text-purple-900">✨ AI Generated Design</h4>
                    <button
                      onClick={applyAIDesign}
                      className="px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm"
                    >
                      Apply Design
                    </button>
                  </div>
                  <p className="text-sm text-purple-800">{generatedDesign.description || 'Custom AI-generated design'}</p>
                  <div className="mt-3 text-xs text-purple-600">
                    <pre className="whitespace-pre-wrap">{generatedDesign.preview}</pre>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AIDesignStudio
