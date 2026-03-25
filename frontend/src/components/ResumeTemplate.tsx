import React, { useState } from 'react'
import { Download, Printer, Copy, Check, Edit2, X } from 'lucide-react'

interface ResumeTemplateProps {
  content: string
  onClose: () => void
}

const ResumeTemplate: React.FC<ResumeTemplateProps> = ({ content, onClose }) => {
  const [copied, setCopied] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [editedContent, setEditedContent] = useState(content)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(editedContent)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Parse AI content and format as HTML
  const formatToHTML = (text: string) => {
    const lines = text.split('\n')
    let html = ''
    let inList = false
    
    for (let line of lines) {
      line = line.trim()
      
      if (line === '') {
        if (inList) {
          html += '</ul>'
          inList = false
        }
        html += '<br/>'
        continue
      }
      
      // Check for section headers (all caps or with **)
      if (line.match(/^[A-Z][A-Z\s]+$/) || line.match(/^\*\*[^*]+\*\*$/)) {
        if (inList) {
          html += '</ul>'
          inList = false
        }
        const cleanTitle = line.replace(/\*\*/g, '')
        html += `<h2 class="text-xl font-bold text-blue-700 mt-6 mb-3 border-b-2 border-blue-200 pb-2">${cleanTitle}</h2>`
        continue
      }
      
      // Check for bullet points
      if (line.startsWith('-') || line.startsWith('•') || line.match(/^\d+\./)) {
        if (!inList) {
          html += '<ul class="list-disc ml-6 mb-4 space-y-1">'
          inList = true
        }
        const bulletText = line.replace(/^[-•]\s*/, '').replace(/^\d+\.\s*/, '')
        html += `<li class="text-gray-700">${bulletText}</li>`
        continue
      }
      
      // Close list if open
      if (inList) {
        html += '</ul>'
        inList = false
      }
      
      // Check for name (first line, all caps or bold)
      if (line.match(/^[A-Z][A-Z\s]+$/) && !line.includes('SUMMARY') && !line.includes('EXPERIENCE')) {
        html += `<h1 class="text-3xl font-bold text-blue-800 mt-2 mb-1">${line}</h1>`
        continue
      }
      
      // Check for job title
      if (line.match(/^\*\*.*\*\*$/) && line.includes('DEVELOPER') || line.includes('ENGINEER') || line.includes('MANAGER')) {
        const title = line.replace(/\*\*/g, '')
        html += `<h3 class="text-lg font-semibold text-gray-700 mb-3">${title}</h3>`
        continue
      }
      
      // Regular paragraph
      html += `<p class="text-gray-700 mb-2 leading-relaxed">${line}</p>`
    }
    
    if (inList) {
      html += '</ul>'
    }
    
    return html
  }

  const generateFullHTML = () => {
    return `
<!DOCTYPE html>
<html>
<head>
  <title>Professional Resume</title>
  <meta charset="UTF-8">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Segoe UI', 'Arial', sans-serif;
      background: linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%);
      padding: 40px;
      min-height: 100vh;
    }
    
    .resume-container {
      max-width: 850px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
      overflow: hidden;
      animation: fadeIn 0.5s ease-out;
    }
    
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .resume-content {
      padding: 50px;
    }
    
    h1 {
      font-size: 36px;
      color: #1e3c72;
      margin-bottom: 8px;
      font-weight: 700;
      letter-spacing: -0.5px;
    }
    
    h2 {
      font-size: 20px;
      color: #2a5298;
      margin-top: 24px;
      margin-bottom: 12px;
      border-bottom: 3px solid #2a5298;
      padding-bottom: 6px;
      font-weight: 600;
    }
    
    h3 {
      font-size: 18px;
      color: #2563eb;
      margin-top: 16px;
      margin-bottom: 8px;
      font-weight: 600;
    }
    
    p {
      color: #374151;
      line-height: 1.6;
      margin-bottom: 12px;
    }
    
    ul {
      margin: 12px 0 16px 24px;
    }
    
    li {
      color: #4b5563;
      line-height: 1.6;
      margin-bottom: 6px;
    }
    
    .print-button {
      text-align: center;
      padding: 20px;
      background: white;
      border-top: 1px solid #e5e7eb;
    }
    
    button {
      background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
      color: white;
      border: none;
      padding: 12px 28px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    
    button:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(37,99,235,0.3);
    }
    
    @media print {
      body {
        background: white;
        padding: 0;
      }
      .print-button {
        display: none;
      }
      .resume-container {
        box-shadow: none;
        border-radius: 0;
      }
      .resume-content {
        padding: 40px;
      }
    }
  </style>
</head>
<body>
  <div class="resume-container">
    <div class="resume-content">
      ${formatToHTML(editedContent)}
    </div>
    <div class="print-button">
      <button onclick="window.print()">📄 Save as PDF / Print</button>
    </div>
  </div>
</body>
</html>
    `
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-xl flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <span>📄</span>
              Your Professional Resume
            </h2>
            <p className="text-xs text-white/80 mt-1">AI-generated content - fully customizable</p>
          </div>
          <button 
            onClick={onClose} 
            className="text-white hover:text-gray-200 transition p-1 rounded-lg hover:bg-white/20"
          >
            <X size={20} />
          </button>
        </div>

        {/* Actions */}
        <div className="bg-gray-50 p-4 border-b border-gray-200 flex gap-3">
          <button
            onClick={() => {
              const previewWindow = window.open('', '_blank')
              if (previewWindow) {
                previewWindow.document.write(generateFullHTML())
                previewWindow.document.close()
              }
            }}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2 font-medium"
          >
            <Printer size={18} />
            Preview & Print
          </button>
          <button
            onClick={copyToClipboard}
            className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition flex items-center justify-center gap-2 font-medium"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? 'Copied!' : 'Copy Text'}
          </button>
          <button
            onClick={() => setEditMode(!editMode)}
            className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition flex items-center justify-center gap-2 font-medium"
          >
            <Edit2 size={18} />
            {editMode ? 'Cancel' : 'Edit'}
          </button>
        </div>

        {/* Content */}
        <div className="p-6 bg-white">
          {editMode ? (
            <div>
              <textarea
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                className="w-full h-96 p-4 border border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Edit your resume content here..."
              />
              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => setEditMode(false)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Save Changes
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-6 max-h-[500px] overflow-y-auto">
              <div className="prose prose-sm max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                  {editedContent}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 flex justify-end gap-3 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition"
          >
            Close
          </button>
          <button
            onClick={() => {
              const previewWindow = window.open('', '_blank')
              if (previewWindow) {
                previewWindow.document.write(generateFullHTML())
                previewWindow.document.close()
              }
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2 font-medium"
          >
            <Download size={18} />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResumeTemplate
