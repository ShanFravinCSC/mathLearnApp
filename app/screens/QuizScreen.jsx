import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView,
  Animated,
  Easing
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import QuizComponent from '../components/QuizComponent';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { translate } from '../services/translation';

const QuizScreen = () => {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { courseId, lessonId } = params;
  const { user, language, updateProgress } = useAuth();
  const [quiz, setQuiz] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(30)).current;

  // Convert IDs to numbers
  const numCourseId = Number(courseId);
  const numLessonId = Number(lessonId);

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

    // Fetch quiz from API
    const mockQuiz = {
      id: numLessonId,
      title: `${translate('quiz', language)} ${numLessonId}`,
      questions: [
        {
          id: 1,
          question: translate('quiz_q1', language),
          options: [
            translate('quiz_q1_o1', language),
            translate('quiz_q1_o2', language),
            translate('quiz_q1_o3', language),
            translate('quiz_q1_o4', language)
          ],
          correctAnswer: 1 // index 1 is '4'
        },
        {
          id: 2,
          question: translate('quiz_q2', language),
          options: [
            translate('quiz_q2_o1', language),
            translate('quiz_q2_o2', language),
            translate('quiz_q2_o3', language),
            translate('quiz_q2_o4', language)
          ],
          correctAnswer: 2 // index 2 is 'Paris'
        },
        {
          id: 3,
          question: translate('quiz_q3', language),
          options: [
            translate('quiz_q3_o1', language),
            translate('quiz_q3_o2', language),
            translate('quiz_q3_o3', language),
            translate('quiz_q3_o4', language)
          ],
          correctAnswer: 1 // index 1 is 'Mars'
        }
      ],
      completed: user?.progress?.[numCourseId]?.[numLessonId] || false
    };
    
    setQuiz(mockQuiz);
    setCompleted(mockQuiz.completed);
  }, [numCourseId, numLessonId, user, language]);

  const handleQuizComplete = async (correctAnswers) => {
    const newScore = Math.round((correctAnswers / quiz.questions.length) * 100);
    setScore(newScore);
    
    if (newScore >= 70) { // Passing score threshold
      await updateProgress(numCourseId, numLessonId, true);
      setCompleted(true);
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
        
        <Text style={styles.headerText}>
          {quiz ? quiz.title : translate('quiz', language)}
        </Text>
      </LinearGradient>

      {/* Quiz Content */}
      <View style={styles.content}>
        {quiz && (
          renderAnimatedView(
            completed ? (
              <View style={styles.resultCard}>
                <View style={styles.successIcon}>
                  <MaterialCommunityIcons 
                    name="check-circle" 
                    size={60} 
                    color="#4CAF50" 
                  />
                </View>
                <Text style={styles.resultTitle}>
                  {translate('quiz_passed', language)}
                </Text>
                <Text style={styles.resultText}>
                  {translate('quiz_score', language)}: {score}%
                </Text>
                
                <View style={styles.progressContainer}>
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${score}%` }]} />
                  </View>
                  <Text style={styles.progressText}>
                    {score >= 70 ? translate('quiz_passed_desc', language) : translate('quiz_failed_desc', language)}
                  </Text>
                </View>
                
                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => router.push(`/course/${courseId}`)}
                >
                  <Text style={styles.actionButtonText}>
                    {translate('back_to_course', language)}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <View style={styles.infoCard}>
                  <MaterialCommunityIcons 
                    name="information" 
                    size={24} 
                    color="#3A86FF" 
                  />
                  <Text style={styles.instructions}>
                    {translate('quiz_instructions', language)}
                  </Text>
                </View>
                
                <QuizComponent 
                  questions={quiz.questions} 
                  onComplete={handleQuizComplete}
                />
              </>
            )
          )
        )}
      </View>
    </ScrollView>
  );
};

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
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  headerText: {
    fontSize: 24,
    fontWeight: '800',
    color: 'white',
    textAlign: 'center',
    marginTop: 20,
  },
  content: {
    padding: 20,
  },
  infoCard: {
    backgroundColor: '#E8F0FE',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  instructions: {
    fontSize: 16,
    color: '#3A86FF',
    marginLeft: 12,
    flex: 1,
  },
  resultCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  successIcon: {
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  resultText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 20,
  },
  progressContainer: {
    width: '100%',
    marginBottom: 30,
  },
  progressBar: {
    height: 12,
    backgroundColor: '#E9ECEF',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 6,
  },
  progressText: {
    fontSize: 16,
    color: '#6C757D',
    textAlign: 'center',
  },
  actionButton: {
    backgroundColor: '#3A86FF',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 14,
    marginTop: 10,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default QuizScreen;