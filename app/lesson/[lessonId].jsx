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
import { getLessonById } from '../data/lessons'; // Import the new function

export default function LessonScreen() {
  const { lessonId, courseId } = useLocalSearchParams();
  const router = useRouter();
  const { language } = useAuth();
  const { courses, loading, markLessonCompleted, getTranslatedCourse } = useMath();
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(30)).current;

  // Get lesson data from separate file
  const lessonData = getLessonById(parseInt(lessonId));
  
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
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>{translate('go_back', language)}</Text>
        </TouchableOpacity>
      </View>
    );
  }
  
  // Handle case where lesson is not found
  if (!lessonData) {
    return (
      <View style={styles.errorContainer}>
        <MaterialCommunityIcons name="alert-circle" size={64} color="#FF6B6B" />
        <Text style={styles.errorText}>{translate('lesson_not_found', language)}</Text>
        <TouchableOpacity 
          style={styles.backButtonErr}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>{translate('go_back', language)}</Text>
        </TouchableOpacity>
      </View>
    );
  }
  
  const isQuiz = lessonData.type === 'quiz';
  
  // Start animations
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
  }, []);

  const handleCompleteLesson = () => {
    markLessonCompleted(courseId, lessonId);
    
    // Navigate to next lesson if available
    if (lessonData.nextLesson) {
      router.push(`/lesson/${lessonData.nextLesson}?courseId=${courseId}`);
    } else {
      // If it's the last lesson, go back to course
      router.back();
    }
  };

  const renderAnimatedView = (children) => (
    <Animated.View style={{ 
      opacity: fadeAnim,
      transform: [{ translateY: slideUpAnim }] 
    }}>
      {children}
    </Animated.View>
  );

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
        
        {renderAnimatedView(
          <View style={styles.headerContent}>
            <Text style={styles.title}>{translate(lessonData.titleKey, language)}</Text>
            <Text style={styles.duration}>
              {translate('duration', language)}: {lessonData.duration}
            </Text>
          </View>
        )}
      </LinearGradient>

      {/* Video Content */}
      {!isQuiz && renderAnimatedView(
        <View style={styles.videoCard}>
          <View style={styles.videoContainer}>
            <View style={styles.videoPlaceholder}>
              <MaterialCommunityIcons 
                name="play-circle" 
                size={64} 
                color="#3A86FF" 
              />
              <Text style={styles.videoText}>{translate('video_placeholder', language)}</Text>
            </View>
          </View>
        </View>
      )}

      {/* Lesson Content */}
      {renderAnimatedView(
        <View style={styles.contentCard}>
          <Text style={styles.content}>
            {translate(lessonData.contentKey, language)}
          </Text>
        </View>
      )}

      {/* Complete Lesson Button (for non-quiz lessons) */}
      {!isQuiz && !lessonData.completed && renderAnimatedView(
        <TouchableOpacity 
          style={styles.completeButton}
          onPress={handleCompleteLesson}
        >
          <MaterialCommunityIcons 
            name="check" 
            size={24} 
            color="white" 
            style={styles.buttonIcon}
          />
          <Text style={styles.completeButtonText}>
            {translate('mark_completed', language)}
          </Text>
        </TouchableOpacity>
      )}

      {/* Quiz Button */}
      {isQuiz && renderAnimatedView(
        <TouchableOpacity 
          style={styles.quizButton}
          onPress={() => router.push(`/quiz/${lessonId}?courseId=${courseId}`)}
        >
          <MaterialCommunityIcons 
            name="clipboard-text" 
            size={24} 
            color="white" 
            style={styles.buttonIcon}
          />
          <Text style={styles.quizButtonText}>
            {translate('start_quiz', language)}
          </Text>
        </TouchableOpacity>
      )}

      {/* Navigation */}
      {renderAnimatedView(
        <View style={styles.navigation}>
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => router.back()}
          >
            <MaterialCommunityIcons 
              name="arrow-left" 
              size={24} 
              color="#3A86FF" 
            />
            <Text style={styles.navButtonText}>
              {translate('back_to_lessons', language)}
            </Text>
          </TouchableOpacity>

          {lessonData.nextLesson && (
            <TouchableOpacity 
              style={styles.nextButton}
              onPress={() => router.push(`/lesson/${lessonData.nextLesson}?courseId=${courseId}`)}
            >
              <Text style={styles.nextButtonText}>
                {translate('next_lesson', language)}
              </Text>
              <MaterialCommunityIcons 
                name="arrow-right" 
                size={24} 
                color="#3A86FF" 
              />
            </TouchableOpacity>
          )}
        </View>
      )}
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 30,
    paddingTop: 60,
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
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
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  headerContent: {
    marginTop: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  duration: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  videoCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    margin: 20,
    marginTop: -20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  videoContainer: {
    alignItems: 'center',
  },
  videoPlaceholder: {
    backgroundColor: '#E8F0FE',
    width: '100%',
    height: 200,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoText: {
    fontSize: 16,
    color: '#6C757D',
    marginTop: 12,
  },
  contentCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    margin: 20,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  content: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  completeButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  quizButton: {
    backgroundColor: '#3A86FF',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonIcon: {
    marginRight: 10,
  },
  completeButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  quizButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    marginTop: 10,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'rgba(58, 134, 255, 0.1)',
    borderRadius: 12,
  },
  navButtonText: {
    fontSize: 16,
    color: '#3A86FF',
    fontWeight: '600',
    marginLeft: 8,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'rgba(58, 134, 255, 0.1)',
    borderRadius: 12,
  },
  nextButtonText: {
    fontSize: 16,
    color: '#3A86FF',
    fontWeight: '600',
    marginRight: 8,
  },
});