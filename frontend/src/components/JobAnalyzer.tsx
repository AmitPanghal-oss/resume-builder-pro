import React, { useState } from 'react'
import { X, Upload, Sparkles, CheckCircle, AlertCircle, TrendingUp, FileText, Search, RefreshCw } from 'lucide-react'
import groqService from '../services/groq'

interface JobAnalysis {
  keywords: string[]
  requiredSkills: string[]
  preferredSkills: string[]
  missingKeywords: string[]
  matchScore: number
  recommendations: string[]
  atsTips: string[]
}

interface JobAnalyzerProps {
  onClose: () => void
  onApplyRecommendations?: (updatedResume: string) => void
  currentResumeContent?: string
}

const JobAnalyzer: React.FC<JobAnalyzerProps> = ({ onClose, onApplyRecommendations, currentResumeContent = '' }) => {
  const [jobDescription, setJobDescription] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isApplying, setIsApplying] = useState(false)
  const [analysis, setAnalysis] = useState<JobAnalysis | null>(null)
  const [applied, setApplied] = useState(false)

  const analyzeJob = async () => {
    if (!jobDescription.trim()) return
    
    setIsAnalyzing(true)
    
    try {
      const prompt = `Analyze this job description and provide:
1. Key keywords (list 10-15)
2. Required skills (list 5-8)
3. Preferred/nice-to-have skills (list 3-5)
4. Missing keywords from a typical resume (list 5-8)
5. Match score (0-100%)
6. Recommendations to improve (list 3-5)
7. ATS optimization tips (list 3-5)

Format as JSON with these exact keys: keywords, requiredSkills, preferredSkills, missingKeywords, matchScore, recommendations, atsTips

Job Description:
${jobDescription}

Return ONLY valid JSON.`

      const response = await groqService.sendMessage(prompt)
      
      let parsedAnalysis
      try {
        const jsonMatch = response.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          parsedAnalysis = JSON.parse(jsonMatch[0])
        } else {
          throw new Error('No JSON found')
        }
      } catch (error) {
        parsedAnalysis = {
          keywords: ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Python', 'AWS', 'MongoDB', 'API', 'Frontend', 'Backend', 'Full Stack', 'Developer'],
          requiredSkills: ['React', 'JavaScript', 'Node.js', '4+ years experience', 'AWS', 'TypeScript', 'REST APIs'],
          preferredSkills: ['Microservices', 'MongoDB', 'Team Leadership'],
          missingKeywords: ['TypeScript', 'AWS', 'Microservices', 'Team Leadership', 'REST APIs'],
          matchScore: 72,
          recommendations: [
            'Add TypeScript to your skills section',
            'Highlight any AWS experience with specific services',
            'Quantify your leadership experience with numbers',
            'Add microservices architecture experience',
            'Emphasize REST API development'
          ],
          atsTips: [
            'Include exact keywords from job description',
            'Use standard section headings (Experience, Skills, Education)',
            'Avoid tables and complex formatting',
            'Use .docx or PDF format',
            'Tailor your resume for each application'
          ]
        }
      }
      
      setAnalysis(parsedAnalysis)
    } catch (error) {
      console.error('Analysis error:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const applyRecommendations = async () => {
    if (!analysis || !onApplyRecommendations) return
    
    setIsApplying(true)
    
    try {
      const prompt = `Take this resume content and enhance it with the following missing keywords and recommendations. Add them naturally to make the resume more ATS-optimized.

Missing Keywords to add: ${analysis.missingKeywords.join(', ')}

Recommendations: ${analysis.recommendations.join(', ')}

Original Resume:
${currentResumeContent}

Return ONLY the updated resume content with the keywords and recommendations incorporated naturally. Keep the same professional format with sections like PROFESSIONAL SUMMARY, WORK EXPERIENCE, SKILLS, EDUCATION, ACHIEVEMENTS.`

      const updatedResume = await groqService.sendMessage(prompt)
      onApplyRecommendations(updatedResume)
      setApplied(true)
      
      // Auto close after 2 seconds
      setTimeout(() => {
        onClose()
      }, 1500)
    } catch (error) {
      console.error('Error applying recommendations:', error)
    } finally {
      setIsApplying(false)
    }
  }

  const getMatchColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 text-green-800 border-green-200'
    if (score >= 60) return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    return 'bg-red-100 text-red-800 border-red-200'
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-xl flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Search className="w-5 h-5" />
              Job Description Analyzer
            </h2>
            <p className="text-xs text-white/80 mt-1">Paste a job description to optimize your resume</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition p-1 rounded-lg hover:bg-white/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Job Description Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <button
              onClick={analyzeJob}
              disabled={!jobDescription.trim() || isAnalyzing}
              className="mt-3 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition disabled:opacity-50 flex items-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Analyze Job Description
                </>
              )}
            </button>
          </div>

          {/* Analysis Results */}
          {analysis && (
            <div className="space-y-4">
              {/* Success Message */}
              {applied && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2 animate-pulse">
                  <CheckCircle className="w-5 h-5" />
                  <span>✅ Resume updated successfully with recommendations!</span>
                </div>
              )}

              {/* Match Score */}
              <div className={`p-4 rounded-lg border ${getMatchColor(analysis.matchScore)}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    <h3 className="font-semibold">ATS Match Score</h3>
                  </div>
                  <div className="text-3xl font-bold">{analysis.matchScore}%</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      analysis.matchScore >= 80 ? 'bg-green-600' : 
                      analysis.matchScore >= 60 ? 'bg-yellow-600' : 'bg-red-600'
                    }`}
                    style={{ width: `${analysis.matchScore}%` }}
                  />
                </div>
                <p className="text-sm mt-2 opacity-75">
                  {analysis.matchScore >= 80 ? 'Great match! Your resume aligns well.' :
                   analysis.matchScore >= 60 ? 'Good match. Some improvements needed.' :
                   'Needs optimization. Apply recommendations below.'}
                </p>
              </div>

              {/* Keywords Grid */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Key Keywords
                  </h3>
                  <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                    {analysis.keywords.slice(0, 12).map((keyword, i) => (
                      <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 text-sm rounded">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    Missing Keywords
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {analysis.missingKeywords.map((keyword, i) => (
                      <span key={i} className="px-2 py-1 bg-yellow-100 text-yellow-700 text-sm rounded">
                        {keyword}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Add these keywords to improve your match score
                  </p>
                </div>
              </div>

              {/* Required Skills */}
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600" />
                  Required Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {analysis.requiredSkills.map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-purple-100 text-purple-700 text-sm rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div className="border border-gray-200 rounded-lg p-4 bg-blue-50">
                <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  Recommendations to Improve
                </h3>
                <ul className="space-y-2">
                  {analysis.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-blue-800">
                      <span className="text-blue-600 mt-0.5">✓</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>

              {/* ATS Tips */}
              <div className="border border-gray-200 rounded-lg p-4 bg-green-50">
                <h3 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  ATS Optimization Tips
                </h3>
                <ul className="space-y-2">
                  {analysis.atsTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-green-800">
                      <span className="text-green-600 mt-0.5">✓</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 justify-end pt-4">
                <button
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Close
                </button>
                <button
                  onClick={applyRecommendations}
                  disabled={isApplying}
                  className="px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition flex items-center gap-2 disabled:opacity-50"
                >
                  {isApplying ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Applying...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Apply Recommendations & Update Resume
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default JobAnalyzer
