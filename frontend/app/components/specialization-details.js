import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function SpecializationDetails() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Specialization Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>AI & Machine Learning</Text>
        <Text style={styles.institution}>Stanford University</Text>
        
        <View style={styles.metaContainer}>
          <Text style={styles.meta}>• Online</Text>
          <Text style={styles.meta}>• 6 months</Text>
        </View>
        
        <Text style={styles.level}>☐ Advanced Level</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About this Specialization</Text>
          <Text style={styles.sectionText}>
            Master Machine Learning and Deep Learning concepts through hands-on projects. This specialization covers neural networks, computer vision, natural language processing, and reinforcement learning.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What You'll Learn</Text>
          <Text style={styles.bulletPoint}>• Build and train deep neural networks</Text>
          <Text style={styles.bulletPoint}>• Implement computer vision applications</Text>
          <Text style={styles.bulletPoint}>• Work with NLP and transformer models</Text>
          <Text style={styles.bulletPoint}>• Deploy ML models to production</Text>
        </View>

        <TouchableOpacity style={styles.enrollButton}>
          <Text style={styles.enrollButtonText}>Enroll Now</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  institution: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: '600',
    marginBottom: 16,
  },
  metaContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  meta: {
    color: '#666666',
    marginRight: 16,
    fontSize: 16,
  },
  level: {
    color: '#666666',
    fontSize: 16,
    marginBottom: 32,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
  },
  bulletPoint: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
    marginBottom: 8,
  },
  enrollButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  enrollButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
};