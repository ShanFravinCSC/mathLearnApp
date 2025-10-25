import { Stack } from 'expo-router';
import { MathProvider } from './context/MathContext';
import { AuthProvider } from './context/AuthContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <MathProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="course/[courseId]" />
          <Stack.Screen name="lesson/[lessonId]" />
          <Stack.Screen name="quiz/[quizId]" />
          <Stack.Screen name="login" />
          <Stack.Screen name="register" />
          <Stack.Screen name="practice/[categoryId]" />
          <Stack.Screen name="practice/daily-challenge" />
          <Stack.Screen name="practice/results" />
          <Stack.Screen name="language" />
        </Stack>
      </MathProvider>
    </AuthProvider>
  );
}