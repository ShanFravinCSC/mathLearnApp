import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Easing, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useMath } from '../context/MathContext';
import { translate } from '../services/translation';
import { getLessonById } from '../data/lessons'; // Import the new function

export default function QuizScreen() {
  const { quizId, courseId } = useLocalSearchParams();
  const router = useRouter();
  const { language } = useAuth();
  const { markLessonCompleted, addXp, courses, loading } = useMath();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  
  // Get quiz data from separate file
  const quizData = getLessonById(parseInt(quizId));
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(30)).current;
  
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
  }, []);

  // Show loading indicator while courses are being loaded
  if (loading || !courses || !quizData) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3A86FF" />
        <Text style={styles.loadingText}>{translate('loading', language)}</Text>
      </View>
    );
  }

  const question = quizData.questions[currentQuestion];

  const handleOptionSelect = (questionId, optionIndex) => {
    if (!submitted) {
      setSelectedOptions({
        ...selectedOptions,
        [questionId]: optionIndex
      });
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
    
    // Calculate score
    let correct = 0;
    quizData.questions.forEach(q => {
      if (selectedOptions[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    
    const percentage = Math.round((correct / quizData.questions.length) * 100);
    setScore(percentage);
    
    if (percentage >= 70) {
      // Mark quiz as completed and award XP
      markLessonCompleted(courseId, quizId);
      addXp(correct * 10); // 10 XP per correct answer
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleRetry = () => {
    if (score < 70) {
      // Reset quiz for retry
      setCurrentQuestion(0);
      setSelectedOptions({});
      setSubmitted(false);
      setScore(0);
    } else {
      // Go back to course if passed
      router.back();
    }
  };

  // Render animated question cards
  const renderQuestionCard = () => {
    return (
      <Animated.View 
        style={[
          styles.questionCard,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }] 
          }
        ]}
      >
        <View style={styles.questionHeader}>
          <Text style={styles.questionNumber}>
            {translate('question', language)} {currentQuestion + 1} {translate('of', language)} {quizData.questions.length}
          </Text>
          <Text style={styles.questionText}>
            {translate(question.questionKey, language)}
          </Text>
        </View>
        
        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                selectedOptions[question.id] === index && styles.selectedOption,
              ]}
              onPress={() => handleOptionSelect(question.id, index)}
            >
              <View style={styles.optionIndicator}>
                {selectedOptions[question.id] === index && (
                  <View style={styles.selectedIndicator} />
                )}
              </View>
              <Text style={styles.optionText}>
                {translate(option.key, language)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>
    );
  };

  // Render animated navigation buttons
  const renderNavigation = () => {
    return (
      <Animated.View 
        style={[
          styles.navigation,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }] 
          }
        ]}
      >
        {currentQuestion > 0 && (
          <TouchableOpacity
            style={styles.navButton}
            onPress={handlePrevious}
          >
            <Text style={styles.navButtonText}>
              {translate('previous', language)}
            </Text>
          </TouchableOpacity>
        )}
        
        {currentQuestion < quizData.questions.length - 1 ? (
          <TouchableOpacity
            style={[styles.navButton, styles.nextButton]}
            onPress={handleNext}
          >
            <Text style={[styles.navButtonText, styles.nextButtonText]}>
              {translate('next', language)}
            </Text>
            <MaterialCommunityIcons name="chevron-right" size={20} color="white" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
          >
            <Text style={styles.submitButtonText}>
              {translate('submit_quiz', language)}
            </Text>
          </TouchableOpacity>
        )}
      </Animated.View>
    );
  };

  // Render animated results
  const renderResults = () => {
    return (
      <Animated.View 
        style={[
          styles.resultCard,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }] 
          }
        ]}
      >
        <View style={styles.resultHeader}>
          <MaterialCommunityIcons 
            name={score >= 70 ? "trophy" : "alert-circle"} 
            size={60} 
            color={score >= 70 ? "#FFBE0B" : "#FF6B6B"} 
          />
          <Text style={styles.resultText}>
            {score >= 70 
              ? translate('congratulations', language) 
              : translate('keep_practicing', language)}
          </Text>
        </View>
        
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreText}>
            {translate('you_scored', language)} <Text style={styles.scoreValue}>{score}%</Text>
          </Text>
          <Text style={styles.scoreDetail}>
            ({Math.round((score/100) * quizData.questions.length)}/{quizData.questions.length})
          </Text>
        </View>
        
        {score >= 70 ? (
          <Text style={styles.successText}>
            {translate('quiz_passed', language)}
          </Text>
        ) : (
          <Text style={styles.failureText}>
            {translate('quiz_failed', language)}
          </Text>
        )}
        
        <TouchableOpacity 
          style={[styles.retryButton, score >= 70 && styles.successButton]}
          onPress={handleRetry}
        >
          <Text style={styles.retryButtonText}>
            {score >= 70 
              ? translate('back_to_course', language) 
              : translate('retry_quiz', language)}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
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
        
        <Text style={styles.title}>{translate(quizData.titleKey, language)}</Text>
      </LinearGradient>
      
      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
      >
        {submitted ? renderResults() : (
          <>
            {renderQuestionCard()}
            {renderNavigation()}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 24,
    paddingTop: 50,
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
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: 'white',
    textAlign: 'center',
    marginTop: 10,
  },
  content: {
    flex: 1,
    marginTop: -30,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  questionCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  questionHeader: {
    marginBottom: 20,
  },
  questionNumber: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 8,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    lineHeight: 26,
  },
  optionsContainer: {
    marginTop: 10,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  selectedOption: {
    backgroundColor: '#E8F0FE',
    borderColor: '#3A86FF',
  },
  optionIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#CED4DA',
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedIndicator: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#3A86FF',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  navButton: {
    backgroundColor: '#E9ECEF',
    padding: 16,
    borderRadius: 14,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  nextButton: {
    backgroundColor: '#3A86FF',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButtonText: {
    color: 'white',
    marginRight: 8,
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  submitButton: {
    backgroundColor: '#3A86FF',
    padding: 16,
    borderRadius: 14,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  resultCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  resultHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  resultText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginTop: 16,
    textAlign: 'center',
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreText: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
  },
  scoreValue: {
    fontWeight: '700',
    color: '#3A86FF',
  },
  scoreDetail: {
    fontSize: 16,
    color: '#6C757D',
    marginTop: 4,
  },
  successText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4CAF50',
    marginVertical: 8,
    textAlign: 'center',
  },
  failureText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FF6B6B',
    marginVertical: 8,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#3A86FF',
    padding: 16,
    borderRadius: 14,
    marginTop: 24,
    width: '100%',
    alignItems: 'center',
  },
  successButton: {
    backgroundColor: '#4CAF50',
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
});