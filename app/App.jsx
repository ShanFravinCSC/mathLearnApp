import 'expo-router/entry';
import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider } from './context/AuthContext';

import HomeScreen from './screens/HomeScreen';
import CourseScreen from './screens/CourseScreen';
import LessonScreen from './screens/LessonScreen';
import QuizScreen from './screens/QuizScreen';
import ProfileScreen from './screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'Learning Hub' }} 
          />
          <Stack.Screen 
            name="Course" 
            component={CourseScreen} 
            options={{ title: 'Course Details' }}
          />
          <Stack.Screen 
            name="Lesson" 
            component={LessonScreen} 
            options={{ title: 'Lesson' }}
          />
          <Stack.Screen 
            name="Quiz" 
            component={QuizScreen} 
            options={{ title: 'Quiz' }}
          />
          <Stack.Screen 
            name="Profile" 
            component={ProfileScreen} 
            options={{ title: 'Your Profile' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}