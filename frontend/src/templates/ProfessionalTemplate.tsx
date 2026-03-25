import React from 'react'
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer'

const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: '#ffffff',
  },
  header: {
    marginBottom: 20,
    borderBottom: '2px solid #2563eb',
    paddingBottom: 15,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    color: '#2563eb',
    marginBottom: 8,
  },
  contactRow: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 8,
    flexWrap: 'wrap',
  },
  contactText: {
    fontSize: 10,
    color: '#64748b',
  },
  section: {
    marginTop: 15,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  jobTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  company: {
    fontSize: 11,
    color: '#2563eb',
    marginBottom: 4,
  },
  date: {
    fontSize: 10,
    color: '#64748b',
    marginBottom: 6,
  },
  bulletPoint: {
    fontSize: 10,
    marginBottom: 4,
    lineHeight: 1.4,
    marginLeft: 10,
  },
  skillItem: {
    fontSize: 10,
    backgroundColor: '#f1f5f9',
    padding: '4 8',
    borderRadius: 4,
    marginRight: 6,
    marginBottom: 6,
  },
  education: {
    marginBottom: 10,
  },
  degree: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  institution: {
    fontSize: 10,
    color: '#475569',
    marginTop: 2,
  },
})

interface ResumeData {
  fullName?: string
  jobTitle?: string
  email?: string
  phone?: string
  location?: string
  summary?: string
  skills?: string[]
  experience?: Array<{
    company: string
    title: string
    startDate: string
    endDate: string
    description: string[]
  }>
  education?: Array<{
    institution: string
    degree: string
    year: string
  }>
}

export const ProfessionalTemplate: React.FC<{ data: ResumeData }> = ({ data }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>{data.fullName || 'Your Name'}</Text>
        <Text style={styles.title}>{data.jobTitle || 'Professional Title'}</Text>
        <View style={styles.contactRow}>
          {data.email && <Text style={styles.contactText}>{data.email}</Text>}
          {data.phone && <Text style={styles.contactText}>{data.phone}</Text>}
          {data.location && <Text style={styles.contactText}>{data.location}</Text>}
        </View>
      </View>

      {data.summary && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Professional Summary</Text>
          <Text style={styles.bulletPoint}>{data.summary}</Text>
        </View>
      )}

      {data.experience && data.experience.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Work Experience</Text>
          {data.experience.map((exp, idx) => (
            <View key={idx} style={{ marginBottom: 12 }}>
              <Text style={styles.jobTitle}>{exp.title}</Text>
              <Text style={styles.company}>{exp.company}</Text>
              <Text style={styles.date}>
                {exp.startDate} - {exp.endDate || 'Present'}
              </Text>
              {exp.description.map((desc, i) => (
                <Text key={i} style={styles.bulletPoint}>• {desc}</Text>
              ))}
            </View>
          ))}
        </View>
      )}

      {data.skills && data.skills.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {data.skills.map((skill, idx) => (
              <Text key={idx} style={styles.skillItem}>{skill}</Text>
            ))}
          </View>
        </View>
      )}

      {data.education && data.education.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {data.education.map((edu, idx) => (
            <View key={idx} style={styles.education}>
              <Text style={styles.degree}>{edu.degree}</Text>
              <Text style={styles.institution}>{edu.institution}</Text>
              <Text style={styles.date}>{edu.year}</Text>
            </View>
          ))}
        </View>
      )}
    </Page>
  </Document>
)
