import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const templates = [
  { id: 'professional', name: 'Professional', icon: '💼', colors: ['#1e3c72', '#2a5298'] },
  { id: 'modern', name: 'Modern', icon: '✨', colors: ['#7c3aed', '#ec489a'] },
  { id: 'executive', name: 'Executive', icon: '👔', colors: ['#0f172a', '#ca8a04'] },
  { id: 'creative', name: 'Creative', icon: '🎨', colors: ['#ec489a', '#f97316'] },
];

export default function HomeScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <LinearGradient
        colors={['#2563eb', '#7c3aed']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <Text style={styles.heroTitle}>Create Your Professional Resume</Text>
        <Text style={styles.heroSubtitle}>
          Powered by AI • ATS Optimized • Get Hired Faster
        </Text>
        <TouchableOpacity
          style={styles.chatButton}
          onPress={() => navigation.navigate('Chat')}
        >
          <Text style={styles.chatButtonText}>Start Building →</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Templates')}
        >
          <View style={styles.actionIcon}>
            <Ionicons name="grid-outline" size={28} color="#2563eb" />
          </View>
          <Text style={styles.actionTitle}>Templates</Text>
          <Text style={styles.actionDesc}>8+ Professional Designs</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('JobAnalyzer')}
        >
          <View style={styles.actionIcon}>
            <MaterialIcons name="analytics" size={28} color="#7c3aed" />
          </View>
          <Text style={styles.actionTitle}>Job Analyzer</Text>
          <Text style={styles.actionDesc}>Optimize for ATS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('CoverLetter')}
        >
          <View style={styles.actionIcon}>
            <FontAwesome5 name="file-alt" size={24} color="#10b981" />
          </View>
          <Text style={styles.actionTitle}>Cover Letter</Text>
          <Text style={styles.actionDesc}>AI-Powered Letters</Text>
        </TouchableOpacity>
      </View>

      {/* Featured Templates */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Templates</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {templates.map((template) => (
            <TouchableOpacity
              key={template.id}
              style={styles.templateCard}
              onPress={() => navigation.navigate('Chat', { template: template.id })}
            >
              <LinearGradient
                colors={template.colors}
                style={styles.templatePreview}
              >
                <Text style={styles.templateIcon}>{template.icon}</Text>
                <Text style={styles.templateName}>{template.name}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Features */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Why Choose ResumePro AI</Text>
        <View style={styles.featuresGrid}>
          <View style={styles.featureItem}>
            <Ionicons name="chatbubbles" size={24} color="#2563eb" />
            <Text style={styles.featureTitle}>AI Chat Assistant</Text>
            <Text style={styles.featureDesc}>Natural conversation to build your resume</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="document-text" size={24} color="#7c3aed" />
            <Text style={styles.featureTitle}>ATS Optimized</Text>
            <Text style={styles.featureDesc}>Get past automated systems</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="download" size={24} color="#10b981" />
            <Text style={styles.featureTitle}>Instant PDF</Text>
            <Text style={styles.featureDesc}>Download and share easily</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  hero: {
    padding: 32,
    paddingTop: 48,
    paddingBottom: 48,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    opacity: 0.9,
    marginBottom: 24,
  },
  chatButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 30,
    alignSelf: 'center',
  },
  chatButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2563eb',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    marginTop: -30,
  },
  actionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    width: width / 3.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIcon: {
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  actionDesc: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  templateCard: {
    width: 120,
    marginRight: 12,
  },
  templatePreview: {
    height: 100,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  templateIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  templateName: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '500',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureItem: {
    width: width / 3 - 24,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  featureTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginTop: 8,
    marginBottom: 4,
    textAlign: 'center',
  },
  featureDesc: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
  },
});
