import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SpecializationDetail() {
  const { id } = useLocalSearchParams();

  const specialization = {
    id: 1,
    title: 'AI & Machine Learning',
    field: 'Engineering Specialization',
    description: 'This specialization focuses on artificial intelligence, machine learning algorithms, neural networks, and data analysis. You will learn to build intelligent systems that can learn from data and make predictions.',
    courses: [
      'Machine Learning Fundamentals',
      'Deep Learning',
      'Natural Language Processing',
      'Computer Vision',
      'Reinforcement Learning'
    ],
    duration: '2 semesters',
    credits: 15,
    careerOpportunities: [
      'Machine Learning Engineer',
      'Data Scientist',
      'AI Researcher',
      'Computer Vision Engineer'
    ]
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{specialization.title}</Text>
        <Text style={styles.field}>{specialization.field}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{specialization.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Courses</Text>
        {specialization.courses.map((course, index) => (
          <View key={index} style={styles.courseItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.courseText}>{course}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Details</Text>
        <View style={styles.details}>
          <Text style={styles.detailItem}>Duration: {specialization.duration}</Text>
          <Text style={styles.detailItem}>Credits: {specialization.credits}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Career Opportunities</Text>
        {specialization.careerOpportunities.map((career, index) => (
          <View key={index} style={styles.careerItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.careerText}>{career}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.interestButton}>
        <Text style={styles.interestButtonText}>Add to My Plan</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  field: {
    fontSize: 18,
    color: '#666',
  },
  section: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  courseItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  careerItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  bullet: {
    marginRight: 8,
    color: '#333',
  },
  courseText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  careerText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    fontSize: 16,
    color: '#333',
  },
  interestButton: {
    backgroundColor: '#007AFF',
    margin: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  interestButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});