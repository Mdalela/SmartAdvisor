import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Profile() {
  // Données mock pour remplacer AuthContext
  const user = {
    name: 'Alexandra Chen',
    studentId: '8127490'
  };

  const logout = () => {
    router.replace('/login');
  };

  const academicInfo = {
    academicYear: 'Year 3',
    major: 'Computer Science',
    gpa: '3.8 / 4.0'
  };

  const interests = ['Machine Learning', 'Data Science', 'UX Design', 'Cybersecurity', 'Mobile Development'];

  const courses = [
    { name: 'Algorithms & Data Structures', credits: 3 },
    { name: 'Database Management', credits: 3 },
    { name: 'Software Engineering', credits: 4 },
    { name: 'Operating Systems', credits: 3 }
  ];

  const handleViewRecommendations = () => {
    // Naviguer vers la page d'accueil des recommandations
    router.push('/tabs');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name?.split(' ').map(n => n[0]).join('') || 'AC'}
          </Text>
        </View>
        <Text style={styles.name}>{user?.name || 'Alexandra Chen'}</Text>
        <Text style={styles.studentId}>Student ID: {user?.studentId || '8127490'}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Academic Standing</Text>
        
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Academic Year</Text>
            <Text style={styles.infoValue}>{academicInfo.academicYear}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Major</Text>
            <Text style={styles.infoValue}>{academicInfo.major}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Cumulative GPA</Text>
            <Text style={styles.infoValue}>{academicInfo.gpa}</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Interests & Preferences</Text>
          <TouchableOpacity>
            <Text style={styles.editButton}>Edit</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.interestsContainer}>
          {interests.map((interest, index) => (
            <View key={index} style={styles.interestTag}>
              <Text style={styles.interestText}>{interest}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Academic Results</Text>
        
        {courses.map((course, index) => (
          <View key={index} style={styles.courseItem}>
            <View style={styles.courseInfo}>
              <Text style={styles.courseName}>{course.name}</Text>
              <Text style={styles.courseCredits}>{course.credits} Credits</Text>
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.recommendationsButton} onPress={handleViewRecommendations}>
        <Text style={styles.recommendationsButtonText}>View Recommendations</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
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
    alignItems: 'center',
    padding: 24,
    backgroundColor: 'white',
    marginBottom: 8,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  studentId: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  editButton: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  infoItem: {
    width: '48%',
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestTag: {
    backgroundColor: '#f1f3f4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  interestText: {
    fontSize: 14,
    color: '#333',
  },
  courseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  courseInfo: {
    flex: 1,
  },
  courseName: {
    fontSize: 16,
    marginBottom: 4,
  },
  courseCredits: {
    fontSize: 14,
    color: '#666',
  },
  recommendationsButton: {
    backgroundColor: '#007AFF',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  recommendationsButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#FF3B30',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});  