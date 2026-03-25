import React, { useState } from 'react'
import { PDFDownloadLink } from '@react-pdf/renderer'
import { ProfessionalTemplate } from '../templates/ProfessionalTemplate'
import type { ResumeData } from '../services/openai'

interface ResumePreviewProps {
  data: ResumeData
  onClose: () => void
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data, onClose }) => {
  const [selectedTemplate, setSelectedTemplate] = useState('professional')

  const templates = [
    { id: 'professional', name: 'Professional', icon: '💼' },
    { id: 'modern', name: 'Modern', icon: '✨' },
    { id: 'executive', name: 'Executive', icon: '👔' },
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Resume Preview</h2>
            <p className="text-sm text-gray-600">Review and download your resume</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Template Selector */}
        <div className="p-4 border-b border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Template
          </label>
          <div className="flex gap-3">
            {templates.map(template => (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 transition ${
                  selectedTemplate === template.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{template.icon}</span>
                <span>{template.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Preview Area */}
        <div className="p-4">
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Preview</h3>
            <div className="bg-white rounded-lg shadow-sm p-6 max-h-[500px] overflow-y-auto">
              {/* Simple HTML Preview */}
              <div className="space-y-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {data.fullName || 'Your Name'}
                  </h1>
                  <p className="text-blue-600 text-lg mt-1">
                    {data.jobTitle || 'Professional Title'}
                  </p>
                  <div className="flex gap-4 mt-2 text-sm text-gray-600">
                    {data.email && <span>{data.email}</span>}
                    {data.phone && <span>{data.phone}</span>}
                    {data.location && <span>{data.location}</span>}
                  </div>
                </div>

                {data.summary && (
                  <div>
                    <h3 className="font-semibold text-gray-900 border-b pb-1">Professional Summary</h3>
                    <p className="text-sm text-gray-700 mt-2">{data.summary}</p>
                  </div>
                )}

                {data.experience && data.experience.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 border-b pb-1">Work Experience</h3>
                    {data.experience.map((exp, idx) => (
                      <div key={idx} className="mt-3">
                        <p className="font-medium text-gray-900">{exp.title}</p>
                        <p className="text-sm text-blue-600">{exp.company}</p>
                        <p className="text-xs text-gray-500">
                          {exp.startDate} - {exp.endDate || 'Present'}
                        </p>
                        {exp.description.map((desc, i) => (
                          <p key={i} className="text-sm text-gray-700 mt-1 ml-4">
                            • {desc}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                {data.skills && data.skills.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 border-b pb-1">Skills</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {data.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {data.education && data.education.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 border-b pb-1">Education</h3>
                    {data.education.map((edu, idx) => (
                      <div key={idx} className="mt-2">
                        <p className="font-medium text-gray-900">{edu.degree}</p>
                        <p className="text-sm text-gray-700">{edu.institution}</p>
                        <p className="text-xs text-gray-500">{edu.year}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Download Buttons */}
          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
            >
              Close
            </button>
            <PDFDownloadLink
              document={<ProfessionalTemplate data={data} />}
              fileName={`${data.fullName || 'resume'}_resume.pdf`}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              {({ loading }) => (loading ? 'Generating PDF...' : 'Download PDF')}
            </PDFDownloadLink>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumePreview
