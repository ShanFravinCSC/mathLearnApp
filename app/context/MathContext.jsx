import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';
import { translate } from '../services/translation';
import { courses as defaultCourses } from '../data/courses';
import { lessons as defaultLessons } from '../data/lessons';

const MathContext = createContext();

export const MathProvider = ({ children }) => {
  const { language } = useAuth();
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastPracticeDate, setLastPracticeDate] = useState(null);
  const [courses, setCourses] = useState(null);
  const [lessons, setLessons] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load data from storage on app start
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const data = await AsyncStorage.getItem('@math_user_data');
        if (data) {
          const { 
            xp: savedXp, 
            streak: savedStreak, 
            lastPracticeDate: savedDate, 
            courses: savedCourses,
            lessons: savedLessons 
          } = JSON.parse(data);
          
          setXp(savedXp || 0);
          setStreak(savedStreak || 0);
          setLastPracticeDate(savedDate || null);
          setCourses(savedCourses || defaultCourses);
          setLessons(savedLessons || defaultLessons);
        } else {
          setCourses(defaultCourses);
          setLessons(defaultLessons);
        }
      } catch (error) {
        console.error('Error loading user data:', error);
        setCourses(defaultCourses);
        setLessons(defaultLessons);
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, []);

  // Save data to storage whenever it changes
  useEffect(() => {
    const saveUserData = async () => {
      try {
        const data = JSON.stringify({ 
          xp, 
          streak, 
          lastPracticeDate, 
          courses, 
          lessons, 
          language 
        });
        await AsyncStorage.setItem('@math_user_data', data);
      } catch (error) {
        console.error('Error saving user data:', error);
      }
    };

    if (courses !== null && lessons !== null) {
      saveUserData();
    }
  }, [xp, streak, lastPracticeDate, courses, lessons, language]);

  const addXp = (amount) => {
    setXp(prev => prev + amount);
    updateStreak();
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    if (lastPracticeDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (lastPracticeDate === yesterday.toDateString()) {
        setStreak(prev => prev + 1);
      } else if (!lastPracticeDate || lastPracticeDate !== today) {
        setStreak(1);
      }
      setLastPracticeDate(today);
    }
  };

  const markLessonCompleted = (courseId, lessonId) => {
    if (!courses || !courses[courseId]) return;
    
    setCourses(prev => ({
      ...prev,
      [courseId]: {
        ...prev[courseId],
        lessons: prev[courseId].lessons.map(lesson =>
          lesson.id === parseInt(lessonId)
            ? { ...lesson, completed: true }
            : lesson
        )
      }
    }));
    
    // Award XP for completing a lesson
    addXp(10);
  };

  // Helper function to get a course with translated values
  const getTranslatedCourse = (courseId) => {
    if (!courses || !courses[courseId]) return null;
    
    const course = courses[courseId];
    return {
      ...course,
      title: translate(course.titleKey, language),
      description: translate(course.descriptionKey, language),
      lessons: course.lessons.map(lesson => ({
        ...lesson,
        title: translate(lesson.titleKey, language),
        durationUnit: translate(lesson.durationUnitKey, language)
      }))
    };
  };

  // Helper function to get a lesson with translated values
  const getTranslatedLesson = (lessonId) => {
    if (!lessons || !lessons[lessonId]) return null;
    
    const lesson = lessons[lessonId];
    return {
      ...lesson,
      title: translate(lesson.titleKey, language),
      content: translate(lesson.contentKey, language)
    };
  };

  const value = {
    xp,
    streak,
    addXp,
    updateStreak,
    courses,
    lessons,
    loading,
    markLessonCompleted,
    getTranslatedCourse,
    getTranslatedLesson
  };

  return (
    <MathContext.Provider value={value}>
      {children}
    </MathContext.Provider>
  );
};

export const useMath = () => {
  const context = useContext(MathContext);
  if (!context) {
    throw new Error('useMath must be used within a MathProvider');
  }
  return context;
};