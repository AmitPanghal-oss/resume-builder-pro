import React, { useState } from 'react'
import { X, Sparkles, Copy, Check, Download, Printer, FileText, RefreshCw } from 'lucide-react'
import groqService from '../services/groq'

interface CoverLetterGeneratorProps {
  onClose: () => void
  resumeContent?: string
  jobDescription?: string
}

const CoverLetterGenerator: React.FC<CoverLetterGeneratorProps> = ({ 
  onClose, 
  resumeContent = '', 
  jobDescription = '' 
}) => {
  const [coverLetter, setCoverLetter] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [jobDesc, setJobDesc] = useState(jobDescription)
  const [resume, setResume] = useState(resumeContent)
  const [copied, setCopied] = useState(false)
  const [selectedStyle, setSelectedStyle] = useState('professional')

  const generateCoverLetter = async () => {
    if (!resume && !jobDesc) {
      alert('Please provide either resume content or job description')
      return
    }

    setIsGenerating(true)

    const stylePrompts = {
      professional: 'Use a professional, formal tone suitable for corporate environments.',
      enthusiastic: 'Show enthusiasm and passion for the role and company.',
      concise: 'Keep it short, impactful, and to the point.',
      detailed: 'Provide detailed examples and elaborate on achievements.',
      creative: 'Use creative language while maintaining professionalism.'
    }

    const prompt = `Generate a professional cover letter based on the following information:

${resume ? `RESUME/CANDIDATE INFO:
${resume}` : ''}

${jobDesc ? `JOB DESCRIPTION:
${jobDesc}` : ''}

STYLE: ${stylePrompts[selectedStyle as keyof typeof stylePrompts]}

Requirements:
1. Use proper business letter format with date, company address, salutation
2. Include a strong opening paragraph expressing interest
3. Highlight 2-3 key qualifications from the resume that match the job
4. Show enthusiasm for the role and company
5. Include a call to action for interview
6. Professional closing with signature

Generate a complete, ready-to-use cover letter.`

    try {
      const response = await groqService.sendMessage(prompt)
      setCoverLetter(response)
    } catch (error) {
      console.error('Error generating cover letter:', error)
      setCoverLetter('Error generating cover letter. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(coverLetter)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const generateHTML = () => {
    return `
<!DOCTYPE html>
<html>
<head>
  <title>Cover Letter</title>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', 'Arial', sans-serif;
      background: #f0f2f5;
      padding: 40px;
    }
    .letter-container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      border-radius: 8px;
      overflow: hidden;
    }
    .letter-content {
      padding: 50px;
      line-height: 1.6;
    }
    .letter-content p {
      margin-bottom: 16px;
      color: #374151;
    }
    .signature {
      margin-top: 30px;
    }
    @media print {
      body { padding: 0; }
      .letter-container { box-shadow: none; }
      button { display: none; }
    }
  </style>
</head>
<body>
  <div class="letter-container">
    <div class="letter-content">
      ${coverLetter.replace(/\n/g, '<br/>')}
    </div>
  </div>
  <div style="text-align: center; margin-top: 20px;">
    <button onclick="window.print()" style="background: #2563eb; color: white; padding: 10px 24px; border: none; border-radius: 5px; cursor: pointer;">
      🖨️ Print / Save as PDF
    </button>
  </div>
</body>
</html>
    `
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-green-600 to-blue-600 text-white p-4 rounded-t-xl flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Cover Letter Generator
            </h2>
            <p className="text-xs text-white/80 mt-1">Create a personalized cover letter for your job application</p>
          </div>
          <button onClick={onClose} className="text-white hover:text-gray-200 transition p-1 rounded-lg hover:bg-white/20">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Input Section */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Resume / Candidate Info
              </label>
              <textarea
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                placeholder="Paste your resume or key information about yourself..."
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Description (Optional)
              </label>
              <textarea
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
                placeholder="Paste the job description to tailor your cover letter..."
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              />
            </div>
          </div>

          {/* Style Selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cover Letter Style
            </label>
            <div className="flex flex-wrap gap-3">
              {[
                { id: 'professional', name: 'Professional', desc: 'Formal, corporate tone' },
                { id: 'enthusiastic', name: 'Enthusiastic', desc: 'Passionate and engaging' },
                { id: 'concise', name: 'Concise', desc: 'Short and impactful' },
                { id: 'detailed', name: 'Detailed', desc: 'Comprehensive examples' },
                { id: 'creative', name: 'Creative', desc: 'Unique and memorable' }
              ].map(style => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`px-4 py-2 rounded-lg transition ${
                    selectedStyle === style.id
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="font-medium">{style.name}</div>
                  <div className="text-xs opacity-75">{style.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={generateCoverLetter}
            disabled={isGenerating || (!resume && !jobDesc)}
            className="w-full mb-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Generating Cover Letter...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Cover Letter
              </>
            )}
          </button>

          {/* Cover Letter Output */}
          {coverLetter && (
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-50 p-3 border-b border-gray-200 flex justify-between items-center">
                <h3 className="font-semibold text-gray-700">Your Cover Letter</h3>
                <div className="flex gap-2">
                  <button
                    onClick={copyToClipboard}
                    className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-1"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                  <button
                    onClick={() => {
                      const previewWindow = window.open('', '_blank')
                      if (previewWindow) {
                        previewWindow.document.write(generateHTML())
                        previewWindow.document.close()
                      }
                    }}
                    className="px-3 py-1 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-1"
                  >
                    <Printer className="w-4 h-4" />
                    Print/PDF
                  </button>
                </div>
              </div>
              <div className="p-6 max-h-[400px] overflow-y-auto bg-white">
                <pre className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed">
                  {coverLetter}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CoverLetterGenerator
