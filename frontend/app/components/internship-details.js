import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function InternshipDetails() {
  const params = useLocalSearchParams();
  
  // Données des stages (peut venir de la navigation)
  const internshipData = {
    'software-engineer': {
      title: "Software Engineering Intern",
      company: "Google",
      location: "Mountain View, CA",
      type: "Full-time",
      season: "Summer 2024",
      description: "Join Google's engineering team and work on cutting-edge technology that impacts billions of users worldwide. You'll collaborate with experienced engineers on real projects using technologies like Java, Python, and Google's internal frameworks.",
      requirements: [
        "Currently pursuing BS/MS in Computer Science",
        "Experience with data structures and algorithms",
        "Proficiency in one or more programming languages",
        "Strong problem-solving skills"
      ],
      responsibilities: [
        "Develop and test new features for Google products",
        "Collaborate with cross-functional teams",
        "Participate in code reviews and design discussions",
        "Contribute to open-source projects"
      ]
    },
    'frontend-developer': {
      title: "Frontend Developer Intern",
      company: "Meta",
      location: "Remote",
      type: "Full-time",
      season: "Summer 2024",
      description: "Work on Meta's frontend infrastructure and help build responsive, accessible user interfaces for billions of users. You'll use modern technologies like React, TypeScript, and GraphQL.",
      requirements: [
        "Experience with React, Angular, or Vue.js",
        "Knowledge of HTML5, CSS3, and JavaScript",
        "Understanding of responsive design principles",
        "Familiarity with version control (Git)"
      ],
      responsibilities: [
        "Implement new UI components and features",
        "Optimize web performance and accessibility",
        "Write clean, maintainable code",
        "Collaborate with UX designers"
      ]
    },
    'data-scientist': {
      title: "Data Science Intern",
      company: "Amazon",
      location: "Seattle, WA",
      type: "Full-time",
      season: "Summer 2024",
      description: "Join Amazon's data science team to work on machine learning projects that drive business decisions. You'll analyze large datasets and build predictive models.",
      requirements: [
        "Strong background in statistics and mathematics",
        "Experience with Python and ML libraries",
        "Knowledge of SQL and database systems",
        "Understanding of machine learning algorithms"
      ],
      responsibilities: [
        "Analyze and interpret complex datasets",
        "Build and validate machine learning models",
        "Create data visualizations and reports",
        "Collaborate with product teams"
      ]
    },
    'software-dev-techcorp': {
      title: "Software Dev Intern at TechCorp",
      company: "TechCorp",
      location: "Remote",
      type: "Summer Internship",
      season: "Summer 2024",
      description: "Join our dynamic team as a Software Engineering Intern and work on real-world projects that impact thousands of users. You will collaborate with experienced engineers to design, develop, and test new features for our flagship product.",
      requirements: [
        "Currently enrolled in Bachelor's or Master's in Computer Science",
        "Solid understanding of data structures and algorithms",
        "Experience with programming languages like Python, Java, or JavaScript",
        "Familiarity with version control systems like Git"
      ],
      responsibilities: [
        "Develop user interfaces and backend services",
        "Write unit tests and documentation",
        "Participate in agile development process",
        "Learn and apply software engineering best practices"
      ]
    }
  };

  // Récupérer le stage spécifique ou utiliser software-engineer par défaut
  const internshipId = params.id || 'software-dev-techcorp';
  const internship = internshipData[internshipId] || internshipData['software-dev-techcorp'];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Internship Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Internship Header */}
        <View style={styles.internshipHeader}>
          <Text style={styles.title}>{internship.title}</Text>
          <Text style={styles.company}>{internship.company}</Text>
          
          <View style={styles.metaContainer}>
            <Text style={styles.meta}>• {internship.location}</Text>
            <Text style={styles.meta}>• {internship.type}</Text>
          </View>
          
          <Text style={styles.season}>☐ {internship.season}</Text>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.sectionText}>{internship.description}</Text>
        </View>

        {/* Requirements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Requirements</Text>
          {internship.requirements.map((requirement, index) => (
            <Text key={index} style={styles.bulletPoint}>• {requirement}</Text>
          ))}
        </View>

        {/* Responsibilities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Responsibilities</Text>
          {internship.responsibilities.map((responsibility, index) => (
            <Text key={index} style={styles.bulletPoint}>• {responsibility}</Text>
          ))}
        </View>

        {/* Application Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Application Information</Text>
          <Text style={styles.bulletPoint}>• Application Deadline: March 15, 2024</Text>
          <Text style={styles.bulletPoint}>• Duration: 12 weeks</Text>
          <Text style={styles.bulletPoint}>• Stipend: $7,000/month</Text>
          <Text style={styles.bulletPoint}>• Start Date: June 3, 2024</Text>
        </View>

        {/* Action Button */}
        <TouchableOpacity style={styles.interestButton}>
          <Text style={styles.interestButtonText}>Apply Now</Text>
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
  internshipHeader: {
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  company: {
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
  season: {
    color: '#666666',
    fontSize: 16,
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
  interestButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  interestButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
};