import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Données mock
const user = { name: 'Alex' };

function RecommendationCard({ item }) {
  const getMatchColor = (match) => {
    if (match >= 90) return '#34C759';
    if (match >= 80) return '#FF9500';
    return '#FF3B30';
  };

  const handlePress = () => {
    if (item.type === 'internship') {
      router.push(`/internship/${item.id}`);
    } else if (item.type === 'specialization') {
      router.push(`/specialization/${item.id}`);
    } else {
      router.push(`/internship/${item.id}`); // Default to internship for courses
    }
  };

  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={handlePress}
    >
      <View style={[styles.matchBadge, { backgroundColor: getMatchColor(item.match) }]}>
        <Text style={styles.matchText}>{item.match}% Match</Text>
      </View>
      
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
      
      <TouchableOpacity style={styles.detailsButton}>
        <Text style={styles.detailsButtonText}>View Details</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Courses');

  const allRecommendations = {
    Courses: [
      {
        id: 1,
        type: 'course',
        match: 95,
        title: 'Advanced Machine Learning',
        description: "Based on your high marks in 'Intro to AI'",
        category: 'Computer Science'
      },
      {
        id: 2,
        type: 'course', 
        match: 88,
        title: 'Data Structures & Algorithms',
        description: 'A foundational course for your computer science track.',
        category: 'Computer Science'
      },
      {
        id: 3,
        type: 'course',
        match: 85,
        title: 'Human-Computer Interaction',
        description: 'Recommended based on your project work in UI/UX.',
        category: 'Design'
      }
    ],
    Internships: [
      {
        id: 4,
        type: 'internship',
        match: 92,
        title: 'Software Engineering Intern',
        description: 'Summer 2024 at Innovatech Solutions - Remote',
        category: 'Technology'
      },
      {
        id: 5,
        type: 'internship',
        match: 87,
        title: 'Data Science Intern',
        description: 'Fall 2024 at DataCorp - Hybrid',
        category: 'Data'
      },
      {
        id: 6,
        type: 'internship',
        match: 83,
        title: 'UX Design Intern',
        description: 'Summer 2024 at DesignStudio - On-site',
        category: 'Design'
      }
    ],
    Specializations: [
      {
        id: 7,
        type: 'specialization',
        match: 94,
        title: 'AI & Machine Learning',
        description: 'Engineering specialization focusing on AI technologies',
        category: 'Computer Science'
      },
      {
        id: 8,
        type: 'specialization',
        match: 89,
        title: 'Cybersecurity',
        description: 'Specialize in network security and ethical hacking',
        category: 'Security'
      },
      {
        id: 9,
        type: 'specialization',
        match: 86,
        title: 'Mobile Development',
        description: 'Focus on iOS and Android app development',
        category: 'Development'
      }
    ]
  };

  const recommendations = allRecommendations[activeTab] || [];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hi, {user?.name?.split(' ')[0] || 'Alex'}!</Text>
        <TextInput
          style={styles.searchBar}
          placeholder="Search for courses or internships"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.tabContainer}>
        {['Courses', 'Internships', 'Specializations'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content}>
        {recommendations.map((item) => (
          <RecommendationCard key={item.id} item={item} />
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
  header: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  searchBar: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e1e5e9',
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#007AFF',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: 'white',
  },
  content: {
    flex: 1,
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  matchBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  matchText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  detailsButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  detailsButtonText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },
});