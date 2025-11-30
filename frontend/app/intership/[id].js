import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function InternshipDetail() {
  const { id } = useLocalSearchParams();

  const internship = {
    id: 1,
    title: 'Software Engineering Intern',
    company: 'Innovatech Solutions',
    location: 'Remote',
    type: 'Full-time',
    period: 'Summer 2024',
    description: `Join our dynamic team as a Software Engineering Intern and work on real-world projects that impact thousands of users. You will collaborate with experienced engineers to design, develop, and test new features for our flagship product. This is an excellent opportunity to enhance your coding skills and learn about the software development lifecycle in a fast-paced environment.`,
    prerequisites: [
      "Currently enrolled in a Bachelor's or Master's degree in Computer Science or a related field.",
      "Solid understanding of data structures and algorithms.",
      "Experience with one or more programming languages such as Python, Java, or JavaScript.",
      "Familiarity with version control systems like Git. (Preferred)"
    ]
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{internship.title}</Text>
        <Text style={styles.company}>{internship.company}</Text>
        <View style={styles.meta}>
          <Text style={styles.metaItem}>{internship.location}</Text>
          <Text style={styles.metaItem}>{internship.type}</Text>
        </View>
        <View style={styles.period}>
          <Text style={styles.periodText}>☐ {internship.period}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{internship.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Prerequisites</Text>
        {internship.prerequisites.map((prereq, index) => (
          <View key={index} style={styles.prereqItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.prereqText}>{prereq}</Text>
          </View>
        ))}
      </View>

      <View style={styles.separator} />

      <TouchableOpacity style={styles.interestButton}>
        <Text style={styles.interestButtonText}>Express Interest</Text>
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
  company: {
    fontSize: 18,
    color: '#007AFF',
    marginBottom: 12,
  },
  meta: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  metaItem: {
    marginRight: 16,
    color: '#666',
  },
  period: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  periodText: {
    fontSize: 16,
    color: '#333',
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
  prereqItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  bullet: {
    marginRight: 8,
    color: '#333',
  },
  prereqText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
    color: '#333',
  },
  separator: {
    height: 1,
    backgroundColor: '#e1e5e9',
    marginVertical: 20,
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