import React, { useState } from 'react'
import { Download, Printer, Copy, Check, Edit2, Save, Layout } from 'lucide-react'
import resumeStorage from '../services/resumeStorage'

interface ResumeGeneratorProps {
  content: string
  onClose: () => void
  onSave?: (name: string) => void
  template?: string
}

// Template definitions with full styling
const templates: Record<string, any> = {
  professional: {
    name: 'Professional Classic',
    headerBg: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    nameColor: '#ffffff',
    titleColor: '#e0e7ff',
    sectionColor: '#1e3c72',
    borderColor: '#2a5298',
    accentBg: '#f8fafc',
    font: "'Segoe UI', 'Roboto', system-ui",
    headerTextColor: '#ffffff',
    spacing: '1.6',
    bulletStyle: '▹',
    iconStyle: '💼'
  },
  modern: {
    name: 'Modern Dynamic',
    headerBg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    nameColor: '#ffffff',
    titleColor: '#e9d8fd',
    sectionColor: '#5a67d8',
    borderColor: '#9f7aea',
    accentBg: '#faf5ff',
    font: "'Inter', 'Segoe UI', system-ui",
    headerTextColor: '#ffffff',
    spacing: '1.6',
    bulletStyle: '✦',
    iconStyle: '✨'
  },
  executive: {
    name: 'Executive Elegant',
    headerBg: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    nameColor: '#f1f5f9',
    titleColor: '#cbd5e1',
    sectionColor: '#334155',
    borderColor: '#475569',
    accentBg: '#f8fafc',
    font: "'Georgia', 'Times New Roman', serif",
    headerTextColor: '#f1f5f9',
    spacing: '1.5',
    bulletStyle: '◆',
    iconStyle: '👔'
  },
  creative: {
    name: 'Creative Bold',
    headerBg: 'linear-gradient(135deg, #ec489a 0%, #f97316 100%)',
    nameColor: '#ffffff',
    titleColor: '#fef3c7',
    sectionColor: '#db2777',
    borderColor: '#f9a8d4',
    accentBg: '#fdf2f8',
    font: "'Poppins', 'Segoe UI', system-ui",
    headerTextColor: '#ffffff',
    spacing: '1.8',
    bulletStyle: '★',
    iconStyle: '🎨'
  },
  technical: {
    name: 'Technical Clean',
    headerBg: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
    nameColor: '#ffffff',
    titleColor: '#d1fae5',
    sectionColor: '#065f46',
    borderColor: '#10b981',
    accentBg: '#ecfdf5',
    font: "'Fira Code', 'Courier New', monospace",
    headerTextColor: '#ffffff',
    spacing: '1.4',
    bulletStyle: '⚡',
    iconStyle: '💻'
  },
  minimal: {
    name: 'Minimal Light',
    headerBg: '#ffffff',
    nameColor: '#111827',
    titleColor: '#6b7280',
    sectionColor: '#374151',
    borderColor: '#e5e7eb',
    accentBg: '#f9fafb',
    font: "'Inter', system-ui",
    headerTextColor: '#111827',
    spacing: '1.6',
    bulletStyle: '—',
    iconStyle: '⬜'
  },
  'two-column': {
    name: 'Two Column Modern',
    headerBg: 'linear-gradient(135deg, #0891b2 0%, #0284c7 100%)',
    nameColor: '#ffffff',
    titleColor: '#cffafe',
    sectionColor: '#0e7490',
    borderColor: '#06b6d4',
    accentBg: '#ecfeff',
    font: "'Inter', 'Segoe UI', system-ui",
    headerTextColor: '#ffffff',
    spacing: '1.6',
    bulletStyle: '▹',
    iconStyle: '📑'
  },
  academic: {
    name: 'Academic Research',
    headerBg: 'linear-gradient(135deg, #7f1a1a 0%, #991b1b 100%)',
    nameColor: '#ffffff',
    titleColor: '#fef3c7',
    sectionColor: '#7f1a1a',
    borderColor: '#b91c1c',
    accentBg: '#fef9e8',
    font: "'Georgia', 'Times New Roman', serif",
    headerTextColor: '#ffffff',
    spacing: '1.6',
    bulletStyle: '📚',
    iconStyle: '🎓'
  }
}

// Clean text from markdown characters
const cleanText = (text: string): string => {
  return text
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/-/g, '•')
    .replace(/&/g, 'and')
    .replace(/_/g, ' ')
    .replace(/\|/g, '')
    .replace(/\[|\]/g, '')
    .trim()
}

const ResumeGenerator: React.FC<ResumeGeneratorProps> = ({ content, onClose, onSave, template = 'professional' }) => {
  const [copied, setCopied] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [editedContent, setEditedContent] = useState(content)
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [saveName, setSaveName] = useState('')
  
  const currentTemplate = templates[template] || templates.professional

  // Parse resume content into structured sections
  const parseResumeContent = (text: string) => {
    const lines = text.split('\n')
    let name = ''
    let title = ''
    let summary = ''
    let experience: any[] = []
    let skills: string[] = []
    let education: any[] = []
    let achievements: string[] = []
    let currentSection = ''
    let currentCompany = ''
    let currentRole = ''
    let currentDates = ''
    let currentDescription: string[] = []
    
    for (let line of lines) {
      let cleanLine = cleanText(line.trim())
      if (!cleanLine) continue
      
      // Detect name (first line that's not a section header)
      if (!name && !cleanLine.includes('SUMMARY') && !cleanLine.includes('EXPERIENCE') && 
          !cleanLine.includes('SKILLS') && !cleanLine.includes('EDUCATION') && 
          !cleanLine.includes('ACHIEVEMENTS') && cleanLine.length < 50) {
        name = cleanLine
        continue
      }
      
      // Detect job title
      if (!title && (cleanLine.includes('Developer') || cleanLine.includes('Engineer') || 
          cleanLine.includes('Manager') || cleanLine.includes('Specialist') || 
          cleanLine.includes('Teacher') || cleanLine.includes('Operator')) && 
          !cleanLine.includes('SUMMARY') && !cleanLine.includes('EXPERIENCE')) {
        title = cleanLine
        continue
      }
      
      // Detect sections
      if (cleanLine.includes('PROFESSIONAL SUMMARY') || cleanLine.includes('SUMMARY')) {
        if (currentSection === 'experience' && currentCompany) {
          experience.push({
            company: currentCompany,
            role: currentRole,
            dates: currentDates,
            description: currentDescription
          })
          currentCompany = ''
          currentRole = ''
          currentDates = ''
          currentDescription = []
        }
        currentSection = 'summary'
        continue
      }
      if (cleanLine.includes('WORK EXPERIENCE') || cleanLine.includes('EXPERIENCE')) {
        if (currentSection === 'experience' && currentCompany) {
          experience.push({
            company: currentCompany,
            role: currentRole,
            dates: currentDates,
            description: currentDescription
          })
        }
        currentSection = 'experience'
        continue
      }
      if (cleanLine.includes('SKILLS')) {
        currentSection = 'skills'
        continue
      }
      if (cleanLine.includes('EDUCATION')) {
        currentSection = 'education'
        continue
      }
      if (cleanLine.includes('ACHIEVEMENTS') || cleanLine.includes('KEY ACHIEVEMENTS')) {
        currentSection = 'achievements'
        continue
      }
      
      // Parse content based on section
      switch(currentSection) {
        case 'summary':
          summary += cleanLine + ' '
          break
        case 'experience':
          if (cleanLine.includes('|')) {
            if (currentCompany) {
              experience.push({
                company: currentCompany,
                role: currentRole,
                dates: currentDates,
                description: currentDescription
              })
            }
            const parts = cleanLine.split('|')
            currentRole = parts[0].trim()
            currentCompany = parts[1]?.trim() || ''
            currentDescription = []
          } else if (cleanLine.match(/\d{4}/) && cleanLine.includes('-')) {
            currentDates = cleanLine
          } else if (cleanLine.startsWith('•')) {
            currentDescription.push(cleanLine.substring(1).trim())
          } else if (cleanLine && !cleanLine.includes('EXPERIENCE')) {
            if (currentDescription.length === 0) {
              currentDescription.push(cleanLine)
            }
          }
          break
        case 'skills':
          if (cleanLine.includes(',')) {
            skills.push(...cleanLine.split(',').map(s => s.trim()))
          } else if (cleanLine.startsWith('•')) {
            skills.push(cleanLine.substring(1).trim())
          } else if (cleanLine && !cleanLine.includes('SKILLS')) {
            skills.push(cleanLine)
          }
          break
        case 'education':
          if (cleanLine && !cleanLine.includes('EDUCATION')) {
            education.push(cleanLine)
          }
          break
        case 'achievements':
          if (cleanLine.startsWith('•')) {
            achievements.push(cleanLine.substring(1).trim())
          } else if (cleanLine && !cleanLine.includes('ACHIEVEMENTS')) {
            achievements.push(cleanLine)
          }
          break
      }
    }
    
    // Push last experience
    if (currentCompany) {
      experience.push({
        company: currentCompany,
        role: currentRole,
        dates: currentDates,
        description: currentDescription
      })
    }
    
    return { name, title, summary: summary.trim(), experience, skills, education, achievements }
  }

  const parsed = parseResumeContent(editedContent)

  const generateFormattedHTML = () => {
    const bullet = currentTemplate.bulletStyle
    const spacing = currentTemplate.spacing
    
    return `
<!DOCTYPE html>
<html>
<head>
  <title>${parsed.name || 'Resume'} - Professional Resume</title>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: ${currentTemplate.font};
      background: #eef2f3;
      padding: 40px;
      line-height: ${spacing};
    }
    
    .resume-container {
      max-width: 900px;
      margin: 0 auto;
      background: white;
      border-radius: 20px;
      box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
      overflow: hidden;
      transition: transform 0.3s ease;
    }
    
    /* Header Section */
    .resume-header {
      background: ${currentTemplate.headerBg};
      padding: 45px 50px;
      position: relative;
    }
    
    .resume-header::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0.2) 100%);
    }
    
    .name {
      font-size: 42px;
      font-weight: 700;
      color: ${currentTemplate.nameColor};
      margin-bottom: 10px;
      letter-spacing: -0.5px;
    }
    
    .title {
      font-size: 18px;
      color: ${currentTemplate.titleColor};
      font-weight: 500;
      margin-bottom: 20px;
    }
    
    /* Content Section */
    .resume-content {
      padding: 45px 50px;
    }
    
    /* Section Styles */
    .section {
      margin-bottom: 35px;
    }
    
    .section-title {
      font-size: 20px;
      font-weight: 700;
      color: ${currentTemplate.sectionColor};
      border-left: 4px solid ${currentTemplate.borderColor};
      padding-left: 15px;
      margin-bottom: 20px;
      letter-spacing: -0.3px;
    }
    
    /* Summary */
    .summary-text {
      color: #4a5568;
      line-height: ${spacing};
      text-align: justify;
    }
    
    /* Experience */
    .experience-item {
      margin-bottom: 28px;
    }
    
    .experience-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      flex-wrap: wrap;
      margin-bottom: 10px;
    }
    
    .role {
      font-size: 18px;
      font-weight: 700;
      color: #2d3748;
    }
    
    .company {
      font-size: 16px;
      font-weight: 600;
      color: ${currentTemplate.borderColor};
      margin-top: 4px;
    }
    
    .dates {
      font-size: 13px;
      color: #718096;
      font-weight: 500;
    }
    
    .experience-description {
      margin-top: 12px;
      padding-left: 20px;
    }
    
    .bullet {
      margin-bottom: 8px;
      color: #4a5568;
      position: relative;
      padding-left: 20px;
    }
    
    .bullet::before {
      content: "${bullet}";
      position: absolute;
      left: 0;
      color: ${currentTemplate.borderColor};
      font-size: 12px;
    }
    
    /* Skills Grid */
    .skills-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    
    .skill-tag {
      background: ${currentTemplate.accentBg};
      padding: 8px 18px;
      border-radius: 30px;
      font-size: 14px;
      font-weight: 500;
      color: ${currentTemplate.sectionColor};
      border: 1px solid rgba(0,0,0,0.05);
      transition: all 0.2s;
    }
    
    .skill-tag:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.05);
    }
    
    /* Education */
    .education-item {
      margin-bottom: 16px;
    }
    
    .degree {
      font-weight: 700;
      color: #2d3748;
      font-size: 16px;
    }
    
    .institution {
      color: #4a5568;
      font-size: 14px;
      margin-top: 4px;
    }
    
    .year {
      color: #718096;
      font-size: 13px;
      margin-top: 4px;
    }
    
    /* Achievements */
    .achievement-item {
      margin-bottom: 12px;
      padding-left: 28px;
      position: relative;
      color: #4a5568;
    }
    
    .achievement-item::before {
      content: "${currentTemplate.iconStyle === '🏆' ? '🏆' : currentTemplate.iconStyle === '✨' ? '✨' : currentTemplate.iconStyle === '💼' ? '💼' : '✓'}";
      position: absolute;
      left: 0;
      font-size: 14px;
    }
    
    /* Divider */
    .divider {
      height: 1px;
      background: linear-gradient(90deg, transparent, ${currentTemplate.borderColor}, transparent);
      margin: 20px 0;
    }
    
    @media print {
      body {
        background: white;
        padding: 0;
      }
      .resume-container {
        box-shadow: none;
        border-radius: 0;
      }
      .skill-tag:hover {
        transform: none;
        box-shadow: none;
      }
      button {
        display: none;
      }
    }
    
    @media (max-width: 600px) {
      body {
        padding: 20px;
      }
      .resume-header, .resume-content {
        padding: 25px;
      }
      .name {
        font-size: 32px;
      }
      .experience-header {
        flex-direction: column;
      }
      .dates {
        margin-top: 5px;
      }
    }
  </style>
</head>
<body>
  <div class="resume-container">
    <div class="resume-header">
      <div class="name">${parsed.name || 'Your Name'}</div>
      <div class="title">${parsed.title || 'Professional Title'}</div>
    </div>
    
    <div class="resume-content">
      ${parsed.summary ? `
        <div class="section">
          <div class="section-title">Professional Summary</div>
          <div class="summary-text">${parsed.summary}</div>
        </div>
      ` : ''}
      
      ${parsed.experience.length > 0 ? `
        <div class="section">
          <div class="section-title">Work Experience</div>
          ${parsed.experience.map(exp => `
            <div class="experience-item">
              <div class="experience-header">
                <div>
                  <div class="role">${exp.role || 'Position'}</div>
                  ${exp.company ? `<div class="company">${exp.company}</div>` : ''}
                </div>
                ${exp.dates ? `<div class="dates">${exp.dates}</div>` : ''}
              </div>
              ${exp.description.length > 0 ? `
                <div class="experience-description">
                  ${exp.description.map(desc => `<div class="bullet">${desc}</div>`).join('')}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${parsed.skills.length > 0 ? `
        <div class="section">
          <div class="section-title">Skills & Expertise</div>
          <div class="skills-grid">
            ${parsed.skills.map(skill => `<div class="skill-tag">${skill}</div>`).join('')}
          </div>
        </div>
      ` : ''}
      
      ${parsed.education.length > 0 ? `
        <div class="section">
          <div class="section-title">Education</div>
          ${parsed.education.map(edu => `
            <div class="education-item">
              <div class="degree">${edu}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${parsed.achievements.length > 0 ? `
        <div class="section">
          <div class="section-title">Key Achievements</div>
          ${parsed.achievements.map(ach => `<div class="achievement-item">${ach}</div>`).join('')}
        </div>
      ` : ''}
    </div>
  </div>
  
  <div style="text-align: center; margin-top: 20px;">
    <button onclick="window.print()" style="background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); color: white; padding: 12px 28px; border: none; border-radius: 40px; cursor: pointer; font-size: 14px; font-weight: 600; margin: 0 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
      🖨️ Save as PDF
    </button>
    <button onclick="window.close()" style="background: #f3f4f6; color: #374151; padding: 12px 28px; border: none; border-radius: 40px; cursor: pointer; font-size: 14px; font-weight: 600; margin: 0 8px;">
      ✕ Close
    </button>
  </div>
</body>
</html>
    `
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(editedContent)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSave = () => {
    if (!saveName.trim()) return
    resumeStorage.saveResume(saveName, editedContent)
    setShowSaveDialog(false)
    setSaveName('')
    alert('✅ Resume saved successfully!')
  }

  const handleExport = (format: string) => {
    let data: string
    let mimeType: string
    let extension: string

    switch(format) {
      case 'json':
        data = JSON.stringify({ content: editedContent, exportedAt: new Date() }, null, 2)
        mimeType = 'application/json'
        extension = 'json'
        break
      case 'html':
        data = generateFormattedHTML()
        mimeType = 'text/html'
        extension = 'html'
        break
      default:
        data = editedContent
        mimeType = 'text/plain'
        extension = 'txt'
    }

    const blob = new Blob([data], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `resume_${new Date().toISOString().slice(0,19)}.${extension}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-xl flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Layout className="w-5 h-5" />
              Professional Resume
            </h2>
            <p className="text-xs text-white/80">Template: {currentTemplate.name} • Clean professional format</p>
          </div>
          <button onClick={onClose} className="text-white hover:text-gray-200 transition">✕</button>
        </div>

        <div className="bg-gray-50 p-4 border-b border-gray-200 flex flex-wrap gap-2">
          <button onClick={() => {
            const newWindow = window.open('', '_blank')
            if (newWindow) {
              newWindow.document.write(generateFormattedHTML())
              newWindow.document.close()
            }
          }} className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 text-sm">
            <Printer size={16} /> Preview Resume
          </button>
          <button onClick={() => handleExport('pdf')} className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2 text-sm">
            <Download size={16} /> PDF
          </button>
          <button onClick={() => handleExport('html')} className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2 text-sm">
            <Download size={16} /> HTML
          </button>
          <button onClick={copyToClipboard} className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 flex items-center gap-2 text-sm">
            {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Copied!' : 'Copy'}
          </button>
          <button onClick={() => setEditMode(!editMode)} className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 flex items-center gap-2 text-sm">
            <Edit2 size={16} /> {editMode ? 'Cancel' : 'Edit'}
          </button>
          <button onClick={() => setShowSaveDialog(true)} className="px-3 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 flex items-center gap-2 text-sm">
            <Save size={16} /> Save
          </button>
        </div>

        <div className="p-6">
          {editMode ? (
            <div>
              <textarea
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                className="w-full h-96 p-4 border border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex justify-end gap-3 mt-4">
                <button onClick={() => setEditMode(false)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Changes</button>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-6 max-h-[500px] overflow-y-auto">
              <pre className="whitespace-pre-wrap font-sans text-sm">{editedContent}</pre>
            </div>
          )}
        </div>

        <div className="border-t border-gray-200 p-4 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Close</button>
          <button onClick={() => {
            const newWindow = window.open('', '_blank')
            if (newWindow) {
              newWindow.document.write(generateFormattedHTML())
              newWindow.document.close()
            }
          }} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Download size={18} /> Download PDF
          </button>
        </div>

        {showSaveDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-96">
              <h3 className="text-lg font-semibold mb-4">Save Resume</h3>
              <input
                type="text"
                value={saveName}
                onChange={(e) => setSaveName(e.target.value)}
                placeholder="Resume name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <div className="flex justify-end gap-3">
                <button onClick={() => setShowSaveDialog(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
                <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ResumeGenerator