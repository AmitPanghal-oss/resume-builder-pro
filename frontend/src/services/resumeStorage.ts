export interface StoredResume {
  id: string
  name: string
  content: string
  createdAt: Date
  updatedAt: Date
  jobTitle: string
  version: number
}

class ResumeStorageService {
  private storageKey = 'resume_pro_resumes'

  // Save a resume
  saveResume(name: string, content: string, jobTitle: string = ''): StoredResume {
    const resumes = this.getAllResumes()
    
    const newResume: StoredResume = {
      id: Date.now().toString(),
      name,
      content,
      jobTitle,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1
    }
    
    resumes.push(newResume)
    localStorage.setItem(this.storageKey, JSON.stringify(resumes))
    return newResume
  }

  // Update existing resume
  updateResume(id: string, content: string, name?: string): StoredResume | null {
    const resumes = this.getAllResumes()
    const index = resumes.findIndex(r => r.id === id)
    
    if (index === -1) return null
    
    resumes[index].content = content
    resumes[index].updatedAt = new Date()
    resumes[index].version += 1
    if (name) resumes[index].name = name
    
    localStorage.setItem(this.storageKey, JSON.stringify(resumes))
    return resumes[index]
  }

  // Get all resumes
  getAllResumes(): StoredResume[] {
    const stored = localStorage.getItem(this.storageKey)
    if (!stored) return []
    
    try {
      const resumes = JSON.parse(stored)
      return resumes.map((r: any) => ({
        ...r,
        createdAt: new Date(r.createdAt),
        updatedAt: new Date(r.updatedAt)
      }))
    } catch {
      return []
    }
  }

  // Get single resume
  getResume(id: string): StoredResume | null {
    const resumes = this.getAllResumes()
    return resumes.find(r => r.id === id) || null
  }

  // Delete resume
  deleteResume(id: string): boolean {
    const resumes = this.getAllResumes()
    const filtered = resumes.filter(r => r.id !== id)
    localStorage.setItem(this.storageKey, JSON.stringify(filtered))
    return true
  }

  // Export as JSON
  exportAsJSON(content: string): string {
    return JSON.stringify({ content, exportedAt: new Date() }, null, 2)
  }

  // Export as plain text
  exportAsText(content: string): string {
    return content
  }

  // Generate HTML for download
  generateHTML(content: string): string {
    const escapedContent = content.replace(/</g, '&lt;').replace(/>/g, '&gt;')
    return `
<!DOCTYPE html>
<html>
<head>
  <title>Resume</title>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 40px;
      background: #f5f5f5;
    }
    .resume {
      background: white;
      padding: 40px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      border-radius: 8px;
    }
    pre {
      white-space: pre-wrap;
      font-family: inherit;
      line-height: 1.6;
    }
    button {
      margin-top: 20px;
      padding: 10px 24px;
      background: #2563eb;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }
    button:hover {
      background: #1d4ed8;
    }
  </style>
</head>
<body>
  <div class="resume">
    <pre>${escapedContent}</pre>
  </div>
  <div style="text-align: center;">
    <button onclick="window.print()">🖨️ Print / Save as PDF</button>
  </div>
</body>
</html>
    `
  }

  // Clear all resumes
  clearAll(): void {
    localStorage.removeItem(this.storageKey)
  }
}

// Create and export a single instance
const resumeStorage = new ResumeStorageService()
export default resumeStorage
export { type StoredResume }
