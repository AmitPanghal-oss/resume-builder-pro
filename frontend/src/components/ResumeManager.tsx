import React, { useState, useEffect } from 'react'
import { X, Save, FolderOpen, Trash2, Download, FileText, Calendar, GitBranch } from 'lucide-react'
import resumeStorage from '../services/resumeStorage'
import type { StoredResume } from '../services/resumeStorage'

interface ResumeManagerProps {
  onClose: () => void
  currentResume: string
  onLoadResume: (content: string, id: string) => void
  onSaveCurrent: (name: string) => void
}

const ResumeManager: React.FC<ResumeManagerProps> = ({ 
  onClose, 
  currentResume, 
  onLoadResume,
  onSaveCurrent 
}) => {
  const [resumes, setResumes] = useState<StoredResume[]>([])
  const [saveName, setSaveName] = useState('')
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [exportFormat, setExportFormat] = useState('txt')

  useEffect(() => {
    loadResumes()
  }, [])

  const loadResumes = () => {
    setResumes(resumeStorage.getAllResumes())
  }

  const handleSave = () => {
    if (!saveName.trim()) return
    onSaveCurrent(saveName)
    setSaveName('')
    setShowSaveModal(false)
    setTimeout(loadResumes, 500)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this resume?')) {
      resumeStorage.deleteResume(id)
      loadResumes()
    }
  }

  const handleExport = (content: string, format: string) => {
    let data: string
    let mimeType: string
    let extension: string

    switch(format) {
      case 'json':
        data = resumeStorage.exportAsJSON(content)
        mimeType = 'application/json'
        extension = 'json'
        break
      case 'html':
        data = resumeStorage.generateHTML(content)
        mimeType = 'text/html'
        extension = 'html'
        break
      default:
        data = resumeStorage.exportAsText(content)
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

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-3xl w-full max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-xl flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <FolderOpen className="w-5 h-5" />
              Resume Manager
            </h2>
            <p className="text-xs text-white/80">Save, load, and export your resumes</p>
          </div>
          <button onClick={onClose} className="text-white hover:text-gray-200 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(80vh-120px)]">
          {/* Save Current Resume */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <Save className="w-4 h-4" />
              Save Current Resume
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={saveName}
                onChange={(e) => setSaveName(e.target.value)}
                placeholder="Resume name (e.g., Full Stack Developer)"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => setShowSaveModal(true)}
                disabled={!saveName.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                Save
              </button>
            </div>
          </div>

          {/* Export Options */}
          <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
            <h3 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Resume
            </h3>
            <div className="flex gap-2">
              <select
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="txt">Plain Text (.txt)</option>
                <option value="json">JSON (.json)</option>
                <option value="html">HTML (.html)</option>
              </select>
              <button
                onClick={() => handleExport(currentResume, exportFormat)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Export Current
              </button>
            </div>
          </div>

          {/* Saved Resumes List */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Saved Resumes ({resumes.length})
            </h3>
            {resumes.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No saved resumes yet. Save your first resume above!</p>
            ) : (
              <div className="space-y-3">
                {resumes.map(resume => (
                  <div key={resume.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{resume.name}</h4>
                        {resume.jobTitle && (
                          <p className="text-sm text-gray-600 mt-1">{resume.jobTitle}</p>
                        )}
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(resume.updatedAt)}
                          </span>
                          <span className="flex items-center gap-1">
                            <GitBranch className="w-3 h-3" />
                            v{resume.version}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            onLoadResume(resume.content, resume.id)
                            onClose()
                          }}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                          title="Load"
                        >
                          <FolderOpen className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleExport(resume.content, 'txt')}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                          title="Export"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(resume.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-gray-500 truncate">
                      {resume.content.substring(0, 100)}...
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Save Modal */}
        {showSaveModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-96">
              <h3 className="text-lg font-semibold mb-4">Save Current Resume</h3>
              <input
                type="text"
                value={saveName}
                onChange={(e) => setSaveName(e.target.value)}
                placeholder="Resume name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <div className="flex justify-end gap-3">
                <button onClick={() => setShowSaveModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Cancel
                </button>
                <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ResumeManager
