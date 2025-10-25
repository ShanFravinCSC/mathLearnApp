// app/screens/CourseScreen.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  TouchableOpacity, 
  Animated,
  Easing,
  ScrollView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { translate } from '../services/translation';

const CourseScreen = () => {
  const params = useLocalSearchParams();
  const { courseId } = params;
  const { user, language } = useAuth();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const router = useRouter();
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(30)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      })
    ]).start();

    const id = Number(courseId);
    
    // Mock course data
    const mockCourse = {
      id: id,
      title: id === 1 ? translate('course1_title', language) : 
            id === 2 ? translate('course2_title', language) : 
            translate('course3_title', language),
      description: id === 1 ? translate('course1_description', language) : 
                  id === 2 ? translate('course2_description', language) : 
                  translate('course3_description', language),
      instructor: translate('instructor', language),
      progress: user?.progress?.[id] ? 
                Math.round(Object.keys(user.progress[id]).length / 
                (id === 1 ? 8 : id === 2 ? 6 : 10) * 100) : 0
    };
    
    const mockLessons = Array.from({ length: id === 1 ? 8 : id === 2 ? 6 : 10 }, (_, i) => ({
      id: i + 1,
      title: `${translate('lesson', language)} ${i + 1}`,
      duration: `${Math.floor(Math.random() * 10) + 5} ${translate('min', language)}`,
      type: Math.random() > 0.3 ? 'video' : 'quiz',
      completed: user?.progress?.[id]?.[i + 1] || false
    }));
    
    setCourse(mockCourse);
    setLessons(mockLessons);
    
    // Animate progress bar
    Animated.timing(progressAnim, {
      toValue: mockCourse.progress,
      duration: 1000,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();
  }, [courseId, user, language]);

  const handleLessonPress = (item) => {
    if (item.type === 'video') {
      router.push(`/lesson/${item.id}?courseId=${courseId}`);
    } else {
      router.push(`/quiz/${item.id}?courseId=${courseId}`);
    }
  };

  const renderLessonCard = ({ item, index }) => {
    const delay = index * 100;
    const opacity = fadeAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1]
    });
    
    const translateY = slideUpAnim.interpolate({
      inputRange: [0, 30],
      outputRange: [0, 30 - (index * 3)]
    });
    
    return (
      <Animated.View 
        style={[
          styles.lessonCard, 
          { 
            opacity,
            transform: [{ translateY }] 
          }
        ]}
      >
        <TouchableOpacity 
          style={styles.lessonContent}
          onPress={() => handleLessonPress(item)}
        >
          <View style={styles.lessonIcon}>
            <MaterialCommunityIcons 
              name={item.type === 'video' ? 'play-circle' : 'quiz'} 
              size={28} 
              color="#3A86FF" 
            />
          </View>
          
          <View style={styles.lessonInfo}>
            <Text style={styles.lessonTitle}>{item.title}</Text>
            <Text style={styles.lessonDuration}>{item.duration}</Text>
          </View>
          
          {item.completed ? (
            <MaterialCommunityIcons 
              name="check-circle" 
              size={24} 
              color="#4CAF50" 
            />
          ) : (
            <MaterialCommunityIcons 
              name="circle-outline" 
              size={24} 
              color="#E9ECEF" 
            />
          )}
        </TouchableOpacity>
      </Animated.View>
    );
  };

  if (!course) return null;

  return (
    <ScrollView style={styles.container}>
      {/* Header with fixed back arrow spacing */}
      <LinearGradient 
        colors={['#3A86FF', '#4CC9F0']} 
        style={styles.header}
      >
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <MaterialCommunityIcons name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        
        <Animated.View style={styles.headerTextContainer}>
          <Text style={styles.title}>{course.title}</Text>
          <Text style={styles.instructor}>
            {translate('instructor_label', language)}: {course.instructor}
          </Text>
        </Animated.View>
      </LinearGradient>

      {/* Progress Card */}
      <Animated.View 
        style={[
          styles.progressCard,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }] 
          }
        ]}
      >
        <Text style={styles.progressTitle}>
          {translate('course_progress', language)}
        </Text>
        
        <View style={styles.progressContainer}>
          <View style={styles.progressBarBackground}>
            <Animated.View style={[
              styles.progressBarFill, 
              { width: progressAnim.interpolate({
                inputRange: [0, 100],
                outputRange: ['0%', '100%']
              })}
            ]} />
          </View>
          <Text style={styles.progressText}>
            {course.progress}% {translate('complete', language)}
          </Text>
        </View>
        
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="book" size={20} color="#8338EC" />
            <Text style={styles.statValue}>
              {lessons.length} {translate('lessons', language)}
            </Text>
          </View>
          
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="clock" size={20} color="#3A86FF" />
            <Text style={styles.statValue}>
              {lessons.reduce((sum, lesson) => sum + parseInt(lesson.duration), 0)} {translate('min', language)}
            </Text>
          </View>
        </View>
      </Animated.View>

      {/* Description Card */}
      <Animated.View 
        style={[
          styles.card,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }] 
          }
        ]}
      >
        <Text style={styles.sectionTitle}>
          {translate('about_course', language)}
        </Text>
        <Text style={styles.description}>
          {course.description}
        </Text>
      </Animated.View>

      {/* Lessons Section */}
      <Animated.View 
        style={[
          styles.section,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }] 
          }
        ]}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {translate('lessons', language)} ({lessons.length})
          </Text>
        </View>
        
        <FlatList
          data={lessons}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderLessonCard}
          scrollEnabled={false}
          contentContainerStyle={styles.lessonsContainer}
        />
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    paddingTop: 60,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
    flexDirection: 'row', // Added for proper layout
    alignItems: 'center', // Center items vertically
  },
  backButton: {
    marginRight: 15, // Added spacing between arrow and text
  },
  headerTextContainer: {
    flex: 1, // Take remaining space
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: 'white',
    marginBottom: 5,
  },
  instructor: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  progressCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  progressTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 15,
  },
  progressContainer: {
    marginBottom: 20,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#E9ECEF',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#3A86FF',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#6C757D',
    textAlign: 'right',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },
  description: {
    fontSize: 16,
    color: '#6C757D',
    lineHeight: 24,
  },
  lessonsContainer: {
    paddingBottom: 10,
  },
  lessonCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  lessonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  lessonIcon: {
    backgroundColor: '#E8F0FE',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  lessonDuration: {
    fontSize: 14,
    color: '#6C757D',
  },
});

export default CourseScreen;