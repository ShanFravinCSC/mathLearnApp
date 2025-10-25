// app/(tabs)/home.jsx
import React, { useEffect, useState, useRef } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet, 
  Animated,
  Easing
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import { translate } from '../services/translation';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const { user, language } = useAuth();
  const router = useRouter();
  const [greeting, setGreeting] = useState('');
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(30)).current;
  
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting(translate('good_morning', language));
    } else if (hour < 18) {
      setGreeting(translate('good_afternoon', language));
    } else {
      setGreeting(translate('good_evening', language));
    }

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
  }, [language]);

  const courses = [
    { id: 1, title: translate('algebra', language), icon: 'x', progress: 65 },
    { id: 2, title: translate('geometry', language), icon: 'shape', progress: 40 },
    { id: 3, title: translate('calculus', language), icon: 'function', progress: 20 },
  ];

  // Create staggered animations for cards
  const renderAnimatedCard = (course, index) => {
    const delay = 200 + (index * 100);
    const opacity = fadeAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1]
    });
    
    const translateY = slideUpAnim.interpolate({
      inputRange: [0, 30],
      outputRange: [0, 30 - (index * 5)]
    });
    
    return (
      <Animated.View 
        key={course.id}
        style={[
          styles.courseCard, 
          { 
            opacity,
            transform: [{ translateY }] 
          }
        ]}
      >
        <View style={styles.courseIcon}>
          <MaterialCommunityIcons name={course.icon} size={24} color="#3A86FF" />
        </View>
        <Text style={styles.courseTitle}>{course.title}</Text>
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${course.progress}%` }]} />
        </View>
        <Text style={styles.progressText}>{course.progress}% {translate('complete', language)}</Text>
      </Animated.View>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <LinearGradient colors={['#3A86FF', '#4CC9F0']} style={styles.header}>
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.greeting}>{greeting}, {user?.name || translate('math_learner', language)}!</Text>
          <Text style={styles.subtitle}>{translate('continue_journey', language)}</Text>
        </Animated.View>
      </LinearGradient>

      {/* Daily Challenge Card */}
      <Animated.View 
        style={[
          styles.challengeCard,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }] 
          }
        ]}
      >
        <View style={styles.challengeHeader}>
          <MaterialCommunityIcons name="trophy" size={24} color="#FFBE0B" />
          <Text style={styles.challengeTitle}>{translate('daily_challenge', language)}</Text>
        </View>
        <Text style={styles.challengeText}>
          {translate('complete_challenge', language)}
        </Text>
        <TouchableOpacity 
          style={styles.challengeButton}
          onPress={() => router.push('/daily-challenge')}
        >
          <Text style={styles.challengeButtonText}>{translate('start_challenge', language)}</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Continue Learning */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{translate('continue_learning', language)}</Text>
        
        <View style={styles.coursesContainer}>
          {courses.map((course, index) => renderAnimatedCard(course, index))}
        </View>
      </View>

      {/* All Courses */}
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
          <Text style={styles.sectionTitle}>{translate('all_courses', language)}</Text>
          <TouchableOpacity onPress={() => router.push('/courses')}>
            <Text style={styles.viewAll}>{translate('view_all', language)}</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.courseList}>
          {courses.map((course) => (
            <TouchableOpacity 
              key={course.id}
              style={styles.listItem}
              onPress={() => router.push(`/course/${course.id}`)}
            >
              <View style={styles.listIcon}>
                <MaterialCommunityIcons name={course.icon} size={20} color="#3A86FF" />
              </View>
              <Text style={styles.listText}>{course.title}</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#8B8C89" />
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      {/* Stats Banner */}
      <Animated.View 
        style={[
          styles.statsBanner,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }] 
          }
        ]}
      >
        <View style={styles.statItem}>
          <MaterialCommunityIcons name="star" size={24} color="#FFBE0B" />
          <Text style={styles.statValue}>850 XP</Text>
          <Text style={styles.statLabel}>{translate('experience', language)}</Text>
        </View>
        <View style={styles.statItem}>
          <MaterialCommunityIcons name="fire" size={24} color="#FF6B6B" />
          <Text style={styles.statValue}>7 {translate('days', language)}</Text>
          <Text style={styles.statLabel}>{translate('streak', language)}</Text>
        </View>
        <View style={styles.statItem}>
          <MaterialCommunityIcons name="book" size={24} color="#8338EC" />
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>{translate('lessons', language)}</Text>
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
  contentContainer: {
    paddingBottom: 30,
  },
  header: {
    padding: 30,
    paddingTop: 50,
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '800',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  challengeCard: {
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
  challengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  challengeTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginLeft: 10,
  },
  challengeText: {
    fontSize: 16,
    color: '#6C757D',
    marginBottom: 20,
    lineHeight: 24,
  },
  challengeButton: {
    backgroundColor: '#3A86FF',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  challengeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    marginTop: 10,
    paddingHorizontal: 20,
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
  viewAll: {
    fontSize: 16,
    color: '#3A86FF',
    fontWeight: '600',
  },
  coursesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  courseCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    width: '48%',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  courseIcon: {
    backgroundColor: '#E8F0FE',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  progressContainer: {
    height: 6,
    backgroundColor: '#E9ECEF',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#3A86FF',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#6C757D',
  },
  courseList: {
    backgroundColor: 'white',
    borderRadius: 16,
    overflow: 'hidden',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F5',
  },
  listIcon: {
    backgroundColor: '#E8F0FE',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  listText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  statsBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    margin: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginVertical: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#6C757D',
  },
});