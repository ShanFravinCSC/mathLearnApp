// app/screens/LessonScreen.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions, 
  ActivityIndicator,
  ScrollView,
  Animated,
  Easing
} from 'react-native';
import { Video } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { translate } from '../services/translation';
//import MathVisualizerScreen from './MathVisualizerScreen';

const LessonScreen = () => {
  const params = useLocalSearchParams();
  const { courseId, lessonId } = params;
  const { user, language, updateProgress } = useAuth();
  const [lesson, setLesson] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [videoStatus, setVideoStatus] = useState({});
  const videoRef = useRef(null);
  const router = useRouter();
  //const { lessonId } = useLocalSearchParams();

 /* const mathVisualizationLessons = ['graphing', 'integration', 'matrices', 'complex-numbers'];
  
  if (mathVisualizationLessons.includes(lessonId)) {
    return <MathVisualizerScreen />;
  }*/

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(30)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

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

    // Simulate API loading
    setIsLoading(true);
    
    const fetchData = () => {
      // Mock lesson data
      const mockLesson = {
        id: numLessonId,
        title: `Lesson ${numLessonId}`,
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        description: translate('lesson_description', language),
        duration: '10 min',
        completed: user?.progress?.[numCourseId]?.[numLessonId] || false
      };
      
      setLesson(mockLesson);
      setCompleted(mockLesson.completed);
      setIsLoading(false);
    };

    // Add timeout to simulate network request
    const timer = setTimeout(fetchData, 800);
    return () => clearTimeout(timer);
  }, [numCourseId, numLessonId, user, language]);

  const handleComplete = async () => {
    try {
      // Animate progress bar
      Animated.timing(progressAnim, {
        toValue: 100,
        duration: 800,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false,
      }).start();
      
      await updateProgress(numCourseId, numLessonId, true);
      setCompleted(true);
    } catch (error) {
      console.error('Failed to update progress:', error);
    }
  };

  const togglePlayback = () => {
    if (videoStatus.isPlaying) {
      videoRef.current.pauseAsync();
    } else {
      videoRef.current.playAsync();
    }
  };

  if (isLoading) {
    return (
      <LinearGradient colors={['#F8F9FA', '#E8F0FE']} style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3A86FF" />
        <Text style={styles.loadingText}>{translate('loading_lesson', language)}</Text>
      </LinearGradient>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header with gradient background */}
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
          <Text style={styles.courseTitle}>{translate(`course_${numCourseId}`, language)}</Text>
          <Text style={styles.lessonTitle}>{lesson.title}</Text>
        </Animated.View>
      </LinearGradient>

      {/* Video Player */}
      <Animated.View 
        style={[
          styles.card,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }] 
          }
        ]}
      >
        <View style={styles.videoContainer}>
          <Video
            ref={videoRef}
            source={{ uri: lesson.videoUrl }}
            style={styles.video}
            useNativeControls
            resizeMode="contain"
            shouldPlay={false}
            onPlaybackStatusUpdate={status => {
              setVideoStatus(status);
              if (status.didJustFinish && !completed) {
                handleComplete();
              }
            }}
            onError={(error) => console.error('Video Error:', error)}
          />
          
          {!videoStatus.isPlaying && (
            <TouchableOpacity 
              style={styles.playButton}
              onPress={togglePlayback}
            >
              <MaterialCommunityIcons name="play" size={48} color="white" />
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>

      {/* Progress & Stats */}
      <Animated.View 
        style={[
          styles.statsCard,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }] 
          }
        ]}
      >
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="clock" size={24} color="#3A86FF" />
            <Text style={styles.statValue}>{lesson.duration}</Text>
          </View>
          
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="star" size={24} color="#FFBE0B" />
            <Text style={styles.statValue}>+50 XP</Text>
          </View>
        </View>
        
        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>
            {translate('your_progress', language)}
          </Text>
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
            {completed ? '100%' : '0%'} {translate('complete', language)}
          </Text>
        </View>
      </Animated.View>

      {/* Lesson Content */}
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
          {translate('about_lesson', language)}
        </Text>
        <Text style={styles.description}>
          {lesson.description}
        </Text>
      </Animated.View>

      {/* Complete Button */}
      <Animated.View 
        style={[
          styles.buttonContainer,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }] 
          }
        ]}
      >
        {!completed ? (
          <TouchableOpacity 
            style={styles.completeButton}
            onPress={handleComplete}
          >
            <MaterialCommunityIcons 
              name="check-circle" 
              size={24} 
              color="white" 
              style={styles.buttonIcon} 
            />
            <Text style={styles.completeButtonText}>
              {translate('mark_completed', language)}
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.completedContainer}>
            <MaterialCommunityIcons name="check-circle" size={32} color="#4CAF50" />
            <Text style={styles.completedText}>
              {translate('completed', language)}
            </Text>
          </View>
        )}
      </Animated.View>
    </ScrollView>
  );
};

const { width } = Dimensions.get('window');
const videoHeight = width * (9 / 16);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6C757D',
  },
  header: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    paddingTop: 60,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  courseTitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 5,
  },
  lessonTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: 'white',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  videoContainer: {
    width: '100%',
    height: videoHeight,
    backgroundColor: 'black',
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  playButton: {
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 50,
    padding: 15,
  },
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginLeft: 10,
  },
  progressContainer: {
    marginTop: 10,
  },
  progressLabel: {
    fontSize: 16,
    color: '#6C757D',
    marginBottom: 8,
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: '#6C757D',
    lineHeight: 24,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  completeButton: {
    backgroundColor: '#3A86FF',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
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
  completedContainer: {
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  completedText: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
});

export default LessonScreen;