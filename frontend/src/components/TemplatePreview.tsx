import React from 'react'

interface TemplatePreviewProps {
  template: {
    id: string
    name: string
    category: string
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
}

const TemplatePreview: React.FC<TemplatePreviewProps> = ({ template }) => {
  const getStyles = () => {
    const styles: Record<string, any> = {
      professional: {
        headerBg: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        nameColor: '#ffffff',
        titleColor: '#e0e7ff',
        sectionColor: '#1e3c72',
        borderColor: '#2a5298',
        font: "'Segoe UI', 'Roboto', system-ui"
      },
      modern: {
        headerBg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        nameColor: '#ffffff',
        titleColor: '#e9d8fd',
        sectionColor: '#5a67d8',
        borderColor: '#9f7aea',
        font: "'Inter', 'Segoe UI', system-ui"
      },
      executive: {
        headerBg: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        nameColor: '#f1f5f9',
        titleColor: '#cbd5e1',
        sectionColor: '#334155',
        borderColor: '#475569',
        font: "'Georgia', 'Times New Roman', serif"
      },
      creative: {
        headerBg: 'linear-gradient(135deg, #ec489a 0%, #f97316 100%)',
        nameColor: '#ffffff',
        titleColor: '#fef3c7',
        sectionColor: '#db2777',
        borderColor: '#f9a8d4',
        font: "'Poppins', 'Segoe UI', system-ui"
      },
      technical: {
        headerBg: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
        nameColor: '#ffffff',
        titleColor: '#d1fae5',
        sectionColor: '#065f46',
        borderColor: '#10b981',
        font: "'Fira Code', 'Courier New', monospace"
      },
      minimal: {
        headerBg: '#ffffff',
        nameColor: '#111827',
        titleColor: '#6b7280',
        sectionColor: '#374151',
        borderColor: '#e5e7eb',
        font: "'Inter', system-ui"
      },
      'two-column': {
        headerBg: 'linear-gradient(135deg, #0891b2 0%, #0284c7 100%)',
        nameColor: '#ffffff',
        titleColor: '#cffafe',
        sectionColor: '#0e7490',
        borderColor: '#06b6d4',
        font: "'Inter', 'Segoe UI', system-ui"
      },
      academic: {
        headerBg: 'linear-gradient(135deg, #7f1a1a 0%, #991b1b 100%)',
        nameColor: '#ffffff',
        titleColor: '#fef3c7',
        sectionColor: '#7f1a1a',
        borderColor: '#b91c1c',
        font: "'Georgia', 'Times New Roman', serif"
      }
    }
    return styles[template.id as keyof typeof styles] || styles.professional
  }

  const style = getStyles()

  return (
    <div 
      className="bg-white rounded-xl overflow-hidden shadow-lg"
      style={{ fontFamily: style.font }}
    >
      {/* Header */}
      <div 
        className="p-5 text-white"
        style={{ background: style.headerBg }}
      >
        <h3 className="text-xl font-bold mb-1" style={{ color: style.nameColor }}>
          {template.demoData.name}
        </h3>
        <p className="text-sm opacity-90" style={{ color: style.titleColor }}>
          {template.demoData.title}
        </p>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Summary */}
        <div>
          <h4 
            className="text-xs font-semibold uppercase tracking-wider mb-2"
            style={{ color: style.sectionColor, borderBottom: `2px solid ${style.borderColor}` }}
          >
            Professional Summary
          </h4>
          <p className="text-xs text-gray-600 line-clamp-2">{template.demoData.summary}</p>
        </div>

        {/* Experience */}
        <div>
          <h4 
            className="text-xs font-semibold uppercase tracking-wider mb-2"
            style={{ color: style.sectionColor, borderBottom: `1px solid ${style.borderColor}` }}
          >
            Experience
          </h4>
          {template.demoData.experience.slice(0, 1).map((exp, i) => (
            <div key={i} className="mb-2">
              <p className="text-xs font-semibold text-gray-800">{exp.role}</p>
              <p className="text-xs text-gray-500">{exp.company} | {exp.dates}</p>
              <p className="text-xs text-gray-600 mt-1 line-clamp-1">{exp.description[0]}</p>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div>
          <h4 
            className="text-xs font-semibold uppercase tracking-wider mb-2"
            style={{ color: style.sectionColor, borderBottom: `1px solid ${style.borderColor}` }}
          >
            Skills
          </h4>
          <div className="flex flex-wrap gap-1">
            {template.demoData.skills.slice(0, 4).map((skill, i) => (
              <span 
                key={i} 
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: `${style.borderColor}20`, color: style.sectionColor }}
              >
                {skill}
              </span>
            ))}
            {template.demoData.skills.length > 4 && (
              <span className="text-xs text-gray-500">+{template.demoData.skills.length - 4}</span>
            )}
          </div>
        </div>

        {/* Education */}
        <div>
          <h4 
            className="text-xs font-semibold uppercase tracking-wider mb-2"
            style={{ color: style.sectionColor, borderBottom: `1px solid ${style.borderColor}` }}
          >
            Education
          </h4>
          <p className="text-xs text-gray-600">{template.demoData.education[0]}</p>
        </div>
      </div>
    </div>
  )
}

export default TemplatePreview
