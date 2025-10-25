import React, { useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet,
  Animated,
  Easing,
  ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useMath } from '../context/MathContext';
import { translate } from '../services/translation';
import { getLessonsByCourseId } from '../data/lessons'; // Import the new function

export default function CourseScreen() {
  const { courseId } = useLocalSearchParams();
  const router = useRouter();
  const { language } = useAuth();
  const { courses, loading, getTranslatedCourse, markLessonCompleted } = useMath();
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(30)).current;
  
  // Start animations when component mounts
  useEffect(() => {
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
  }, [fadeAnim, slideUpAnim]);

  // Show loading indicator while courses are being loaded
  if (loading || !courses) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3A86FF" />
        <Text style={styles.loadingText}>{translate('loading', language)}</Text>
      </View>
    );
  }
  
  const course = getTranslatedCourse(courseId);
  
  // Handle case where course is not found
  if (!course) {
    return (
      <View style={styles.errorContainer}>
        <MaterialCommunityIcons name="alert-circle" size={64} color="#FF6B6B" />
        <Text style={styles.errorText}>{translate('course_not_found', language)}</Text>
        <TouchableOpacity 
          style={styles.backButtonErr}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>{translate('go_back', language)}</Text>
        </TouchableOpacity>
      </View>
    );
  }
  
  // Get lessons for this course from the separate data file
  const courseLessons = getLessonsByCourseId(courseId);
  
  // Calculate progress - add safety check for lessons
  const completedLessons = course.lessons ? 
    course.lessons.filter(lesson => lesson.completed).length : 0;
  const progress = course.lessons ? 
    Math.round((completedLessons / course.lessons.length) * 100) : 0;
  
  const renderAnimatedLesson = (lesson, index) => {
    const delay = index * 100;
    const opacity = fadeAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1]
    });
    
    const translateY = slideUpAnim.interpolate({
      inputRange: [0, 30],
      outputRange: [0, 30 - (index * 3)]
    });
    
    // Find the lesson details from our separate data
    const lessonDetails = courseLessons.find(l => l.id === lesson.id);
    
    return (
      <Animated.View 
        key={lesson.id}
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
          onPress={() => router.push(`/lesson/${lesson.id}?courseId=${courseId}`)}
        >
          <View style={styles.lessonIcon}>
            <MaterialCommunityIcons 
              name={lesson.type === 'video' ? 'play-circle' : 'clipboard-text'} 
              size={28} 
              color={lesson.completed ? '#4CAF50' : '#3A86FF'} 
            />
          </View>
          
          <View style={styles.lessonInfo}>
            <Text style={styles.lessonTitle}>
              {lessonDetails ? lessonDetails.title : translate(lesson.titleKey, language)}
            </Text>
            <Text style={styles.lessonDuration}>
              {lesson.durationValue} {translate(lesson.durationUnitKey, language)}
            </Text>
          </View>
          
          {lesson.completed ? (
            <MaterialCommunityIcons name="check-circle" size={24} color="#4CAF50" />
          ) : (
            <MaterialCommunityIcons name="circle-outline" size={24} color="#E9ECEF" />
          )}
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Gradient Header */}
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
        
        <Animated.View style={{ 
          opacity: fadeAnim,
          transform: [{ translateY: slideUpAnim }] 
        }}>
          <View style={styles.courseHeader}>
            <View style={styles.courseIcon}>
              <MaterialCommunityIcons name={course.icon} size={32} color="white" />
            </View>
            <Text style={styles.courseTitle}>{course.title}</Text>
            <Text style={styles.courseDescription}>{course.description}</Text>
          </View>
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
        <View style={styles.progressHeader}>
          <MaterialCommunityIcons name="chart-line" size={24} color="#3A86FF" />
          <Text style={styles.progressTitle}>{translate('course_progress', language)}</Text>
        </View>
        
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>
            {progress}% {translate('complete', language)}
          </Text>
        </View>
        
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="book" size={20} color="#8338EC" />
            <Text style={styles.statValue}>
              {course.lessons.length} {translate('lessons', language)}
            </Text>
          </View>
          
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="check" size={20} color="#4CAF50" />
            <Text style={styles.statValue}>
              {completedLessons} {translate('completed', language)}
            </Text>
          </View>
        </View>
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
            {translate('lessons', language)} ({course.lessons.length})
          </Text>
        </View>
        
        <View style={styles.lessonsContainer}>
          {course.lessons.map((lesson, index) => renderAnimatedLesson(lesson, index))}
        </View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6C757D',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 20,
  },
  backButtonErr: {
    backgroundColor: '#3A86FF',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    marginVertical: 16,
  },
  header: {
    padding: 30,
    paddingTop: 60,
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  courseHeader: {
    alignItems: 'center',
    marginTop: 20,
  },
  courseIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  courseTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  courseDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  progressCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    margin: 20,
    marginTop: -30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  progressTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginLeft: 10,
  },
  progressContainer: {
    marginBottom: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E9ECEF',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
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