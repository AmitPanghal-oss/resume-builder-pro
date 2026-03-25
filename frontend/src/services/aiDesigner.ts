import groqService from './groq'

export interface DesignPreferences {
  style: 'professional' | 'modern' | 'creative' | 'minimal' | 'executive'
  colorScheme: string[]
  layout: 'single-column' | 'two-column' | 'sidebar'
  fontSize: 'small' | 'medium' | 'large'
  spacing: 'compact' | 'comfortable' | 'relaxed'
  accentStyle: 'solid' | 'gradient' | 'border'
  iconStyle: 'minimal' | 'detailed' | 'none'
}

export interface CustomDesign {
  css: string
  html: string
  description: string
  preview: string
}

class AIDesigner {
  
  // Generate custom design based on user preferences
  async generateCustomDesign(preferences: DesignPreferences, content: string): Promise<CustomDesign> {
    const prompt = `Create a professional resume design based on these preferences:
    
Style: ${preferences.style}
Color Scheme: ${preferences.colorScheme.join(', ')}
Layout: ${preferences.layout}
Font Size: ${preferences.fontSize}
Spacing: ${preferences.spacing}
Accent Style: ${preferences.accentStyle}
Icon Style: ${preferences.iconStyle}

Resume Content:
${content.substring(0, 1500)}

Generate:
1. CSS styles for the resume
2. HTML structure
3. A brief description of the design
4. A preview description

Return as JSON with keys: css, html, description, preview`

    try {
      const response = await groqService.sendMessage(prompt)
      const jsonMatch = response.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    } catch (error) {
      console.error('AI Design generation error:', error)
    }
    
    return this.getDefaultDesign(preferences)
  }
  
  // Suggest design based on job role
  async suggestDesign(jobTitle: string, industry: string): Promise<DesignPreferences> {
    const prompt = `Suggest a professional resume design for:
Job Title: ${jobTitle}
Industry: ${industry}

Return a design preference object with:
- style (professional/modern/creative/minimal/executive)
- colorScheme (array of 2-3 colors)
- layout (single-column/two-column/sidebar)
- fontSize (small/medium/large)
- spacing (compact/comfortable/relaxed)
- accentStyle (solid/gradient/border)
- iconStyle (minimal/detailed/none)

Return ONLY valid JSON.`

    try {
      const response = await groqService.sendMessage(prompt)
      const jsonMatch = response.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    } catch (error) {
      console.error('AI suggestion error:', error)
    }
    
    return this.getDefaultPreferences()
  }
  
  private getDefaultDesign(preferences: DesignPreferences): CustomDesign {
    const colors = preferences.colorScheme
    const primaryColor = colors[0] || '#2563eb'
    const secondaryColor = colors[1] || '#1e40af'
    
    return {
      css: `
        .resume {
          font-family: 'Inter', system-ui;
          max-width: 900px;
          margin: 0 auto;
          background: white;
          border-radius: 16px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, ${primaryColor}, ${secondaryColor});
          padding: 40px;
          color: white;
        }
        .section-title {
          color: ${primaryColor};
          border-bottom: 2px solid ${primaryColor};
        }
        .skill-tag {
          background: ${primaryColor}20;
          color: ${primaryColor};
        }
      `,
      html: '',
      description: `${preferences.style} design with ${preferences.layout} layout using ${preferences.colorScheme.join(', ')} colors`,
      preview: `🎨 ${preferences.style} template with ${preferences.accentStyle} accents`
    }
  }
  
  private getDefaultPreferences(): DesignPreferences {
    return {
      style: 'professional',
      colorScheme: ['#2563eb', '#1e40af'],
      layout: 'single-column',
      fontSize: 'medium',
      spacing: 'comfortable',
      accentStyle: 'gradient',
      iconStyle: 'minimal'
    }
  }
}

export default new AIDesigner()
