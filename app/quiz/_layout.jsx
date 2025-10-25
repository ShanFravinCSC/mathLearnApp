import { Stack } from 'expo-router';
import { AuthProvider } from '../context/AuthContext';
import { useAuth } from '../context/AuthContext'; // Import useAuth hook
import { translate } from '../services/translation'; // Import your translation function

export default function QuizLayout() {
  const { language } = useAuth(); // Get current language from context

  return (
    <AuthProvider>
      <Stack screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#3A86FF' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}>
        <Stack.Screen 
        name="[quizId]" 
        options={({ route }) => ({ 
          title: `${translate('quiz', language)} ${route.params.quizId}`
        })}
      />
    </Stack>
    </AuthProvider>
  );
}