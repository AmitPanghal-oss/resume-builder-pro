import React, { useState } from 'react'
import { Download, Printer, Copy, Check, X } from 'lucide-react'

interface DirectResumeGeneratorProps {
  onClose: () => void
  userData?: {
    name: string
    role: string
    experience: string
    achievements: string[]
    skills: string[]
  }
}

const DirectResumeGenerator: React.FC<DirectResumeGeneratorProps> = ({ onClose, userData }) => {
  const [resumeData, setResumeData] = useState({
    fullName: 'John Smith',
    jobTitle: 'CNC Machine Operator',
    email: 'john.smith@email.com',
    phone: '(555) 123-4567',
    location: 'Your City, State',
    summary: 'Experienced CNC Machine Operator with 3+ years of experience in manufacturing. Skilled in CNC programming, G-code, and blueprint reading. Proven track record of reducing downtime by 20% and maintaining 99.5% quality standards.',
    experience: [
      {
        company: 'ABC Manufacturing',
        title: 'CNC Machine Operator',
        startDate: '2021',
        endDate: 'Present',
        current: true,
        description: [
          'Reduced machine downtime by 20% through preventive maintenance',
          'Maintained 99.5% quality rate across 500+ production runs',
          'Operated CNC mills and lathes to produce precision components',
          'Programmed G-code for custom parts and complex geometries',
          'Read and interpreted technical blueprints and engineering drawings'
        ]
      }
    ],
    skills: [
      'CNC Machine Operation (Mills, Lathes)',
      'G-Code Programming',
      'Blueprint Reading',
      'Quality Control',
      'Preventive Maintenance',
      'Precision Measurement'
    ],
    education: [
      {
        institution: 'Polytechnic College',
        degree: 'Diploma',
        year: '2022',
        field: 'Mechanical Engineering'
      }
    ],
    achievements: [
      'Reduced machine downtime by 20% through preventive maintenance',
      'Maintained 99.5% quality rate across 500+ production runs',
      'Trained 3 new operators on CNC programming'
    ]
  })

  const [editMode, setEditMode] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateResumeText())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const generateResumeText = () => {
    return `
${resumeData.fullName}
${resumeData.jobTitle}
${resumeData.email} | ${resumeData.phone} | ${resumeData.location}

================================================================================
PROFESSIONAL SUMMARY
================================================================================
${resumeData.summary}

================================================================================
WORK EXPERIENCE
================================================================================
${resumeData.experience.map(exp => `
${exp.title} | ${exp.company}
${exp.startDate} - ${exp.endDate}
${exp.description.map(d => `  • ${d}`).join('\n')}
`).join('\n')}

================================================================================
SKILLS
================================================================================
${resumeData.skills.map(s => `  • ${s}`).join('\n')}

================================================================================
EDUCATION
================================================================================
${resumeData.education.map(edu => `
${edu.degree} in ${edu.field}
${edu.institution}, ${edu.year}
`).join('\n')}

================================================================================
KEY ACHIEVEMENTS
================================================================================
${resumeData.achievements.map(a => `  • ${a}`).join('\n')}
    `
  }

  const generateResumeHTML = () => {
    return `
<!DOCTYPE html>
<html>
<head>
  <title>${resumeData.fullName} - Professional Resume</title>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      background: #f0f2f5;
      padding: 40px;
    }
    .resume {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      border-radius: 8px;
      overflow: hidden;
    }
    .header {
      background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
      color: white;
      padding: 35px 40px;
    }
    .name { font-size: 32px; font-weight: bold; margin-bottom: 8px; }
    .title { font-size: 18px; opacity: 0.9; margin-bottom: 15px; }
    .contact { font-size: 14px; opacity: 0.8; display: flex; gap: 20px; flex-wrap: wrap; }
    .content { padding: 40px; }
    .section { margin-bottom: 30px; }
    .section-title {
      font-size: 18px;
      font-weight: bold;
      color: #1e3c72;
      border-bottom: 2px solid #1e3c72;
      padding-bottom: 8px;
      margin-bottom: 15px;
    }
    .job { margin-bottom: 20px; }
    .job-title { font-weight: bold; font-size: 16px; color: #1f2937; }
    .company { color: #2a5298; margin: 5px 0; }
    .date { color: #6b7280; font-size: 12px; margin-bottom: 8px; }
    .description { margin-left: 20px; }
    .description li { margin-bottom: 5px; color: #4b5563; }
    .skills { display: flex; flex-wrap: wrap; gap: 10px; }
    .skill {
      background: #e8f0fe;
      padding: 6px 14px;
      border-radius: 20px;
      color: #1e3c72;
      font-size: 14px;
    }
    .achievement {
      margin-bottom: 8px;
      color: #4b5563;
    }
    @media print {
      body { padding: 0; }
      .resume { box-shadow: none; }
      button { display: none; }
    }
  </style>
</head>
<body>
  <div class="resume">
    <div class="header">
      <div class="name">${resumeData.fullName}</div>
      <div class="title">${resumeData.jobTitle}</div>
      <div class="contact">
        <span>📧 ${resumeData.email}</span>
        <span>📱 ${resumeData.phone}</span>
        <span>📍 ${resumeData.location}</span>
      </div>
    </div>
    <div class="content">
      <div class="section">
        <div class="section-title">Professional Summary</div>
        <p style="color: #4b5563; line-height: 1.6;">${resumeData.summary}</p>
      </div>
      
      <div class="section">
        <div class="section-title">Work Experience</div>
        ${resumeData.experience.map(exp => `
          <div class="job">
            <div class="job-title">${exp.title}</div>
            <div class="company">${exp.company}</div>
            <div class="date">${exp.startDate} - ${exp.endDate}</div>
            <ul class="description">
              ${exp.description.map(d => `<li>${d}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
      
      <div class="section">
        <div class="section-title">Skills</div>
        <div class="skills">
          ${resumeData.skills.map(skill => `<div class="skill">${skill}</div>`).join('')}
        </div>
      </div>
      
      <div class="section">
        <div class="section-title">Education</div>
        ${resumeData.education.map(edu => `
          <div style="margin-bottom: 12px;">
            <div style="font-weight: bold;">${edu.degree} in ${edu.field}</div>
            <div style="color: #4b5568;">${edu.institution}</div>
            <div style="color: #6b7280; font-size: 12px;">${edu.year}</div>
          </div>
        `).join('')}
      </div>
      
      <div class="section">
        <div class="section-title">Key Achievements</div>
        ${resumeData.achievements.map(achievement => `
          <div class="achievement">✓ ${achievement}</div>
        `).join('')}
      </div>
    </div>
  </div>
  <div style="text-align: center; margin-top: 20px;">
    <button onclick="window.print()" style="background: #1e3c72; color: white; padding: 10px 24px; border: none; border-radius: 5px; cursor: pointer; margin: 0 10px;">
      🖨️ Print / Save as PDF
    </button>
    <button onclick="window.close()" style="background: #6b7280; color: white; padding: 10px 24px; border: none; border-radius: 5px; cursor: pointer;">
      ✕ Close
    </button>
  </div>
</body>
</html>
    `
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">📄 Your Professional Resume</h2>
            <p className="text-sm text-gray-600">CNC Operator Resume - Ready to Download</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        {/* Actions */}
        <div className="bg-gray-50 p-4 border-b border-gray-200 flex gap-3">
          <button
            onClick={() => {
              const previewWindow = window.open('', '_blank')
              if (previewWindow) {
                previewWindow.document.write(generateResumeHTML())
                previewWindow.document.close()
              }
            }}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2"
          >
            <Printer size={18} />
            Preview & Print
          </button>
          <button
            onClick={copyToClipboard}
            className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition flex items-center justify-center gap-2"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? 'Copied!' : 'Copy Text'}
          </button>
          <button
            onClick={() => setEditMode(!editMode)}
            className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            ✏️ {editMode ? 'Cancel' : 'Edit'}
          </button>
        </div>

        {/* Preview */}
        <div className="p-6">
          {editMode ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={resumeData.fullName}
                  onChange={(e) => setResumeData({...resumeData, fullName: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                <input
                  type="text"
                  value={resumeData.jobTitle}
                  onChange={(e) => setResumeData({...resumeData, jobTitle: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={resumeData.email}
                  onChange={(e) => setResumeData({...resumeData, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="text"
                  value={resumeData.phone}
                  onChange={(e) => setResumeData({...resumeData, phone: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setEditMode(false)}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditMode(false)}
                  className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-6 max-h-[500px] overflow-y-auto">
              <pre className="whitespace-pre-wrap font-sans text-sm">
                {generateResumeText()}
              </pre>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Close
          </button>
          <button
            onClick={() => {
              const previewWindow = window.open('', '_blank')
              if (previewWindow) {
                previewWindow.document.write(generateResumeHTML())
                previewWindow.document.close()
              }
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Download size={18} />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  )
}

export default DirectResumeGenerator
