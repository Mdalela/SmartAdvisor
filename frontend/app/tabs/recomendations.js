import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Recommendations() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const recommendationHistory = [
    {
      id: 1,
      type: 'course',
      title: 'CS 101: Intro to Programming',
      subtitle: 'Computer Science Course',
      date: '2025-10-26',
      status: 'Accepted'
    },
    {
      id: 2,
      type: 'internship',
      title: 'Software Dev Intern at TechCorp',
      subtitle: 'Summer Internship, Remote',
      date: '2025-09-15',
      status: 'Rejected'
    },
    {
      id: 3,
      type: 'specialization',
      title: 'AI & Machine Learning',
      subtitle: 'Engineering Specialization',
      date: '2025-08-01',
      status: 'Viewed'
    },
    {
      id: 4,
      type: 'course',
      title: 'DATA 201: Data Structures',
      subtitle: 'Data Science Course',
      date: '2025-07-20',
      status: 'Pending'
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      'Accepted': '#34C759',
      'Rejected': '#FF3B30',
      'Viewed': '#007AFF',
      'Pending': '#FF9500'
    };
    return colors[status] || '#666';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recommendation History</Text>
      
      <TextInput
        style={styles.searchBar}
        placeholder="Search by name or keyword..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {['All', 'Courses', 'Internships', 'Specializations'].map((filter) => (
          <Text
            key={filter}
            style={[styles.filter, activeFilter === filter && styles.activeFilter]}
            onPress={() => setActiveFilter(filter)}
          >
            {filter}
          </Text>
        ))}
      </ScrollView>

      <ScrollView style={styles.list}>
        {recommendationHistory.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={[styles.status, { color: getStatusColor(item.status) }]}>
                {item.status}
              </Text>
            </View>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
            <View style={styles.cardFooter}>
              <Text style={styles.date}>Recommended: {item.date}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  searchBar: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  filterContainer: {
    marginBottom: 16,
  },
  filter: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: 'white',
    borderRadius: 20,
    fontSize: 14,
    color: '#666',
  },
  activeFilter: {
    backgroundColor: '#007AFF',
    color: 'white',
  },
  list: {
    flex: 1,
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 12,
    color: '#999',
  },
});