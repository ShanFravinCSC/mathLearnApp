import { Stack } from 'expo-router';
import { AuthProvider } from '../context/AuthContext';
import { useAuth } from '../context/AuthContext'; // Import auth context
import { translate } from '../services/translation';

export default function LessonLayout() {
  const { language } = useAuth(); // Get current language
  return (
    <AuthProvider>
      <Stack screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#3A86FF' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}>
        <Stack.Screen 
          name="[lessonId]" 
          options={({ route }) => ({ 
          title: `${translate('lesson', language)} ${route.params.lessonId}`
        })}
      />
      </Stack>
    </AuthProvider>
  );
}


