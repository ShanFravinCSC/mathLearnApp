import { Stack } from 'expo-router';
import { AuthProvider } from '../context/AuthContext';
import { MathProvider } from '../context/MathContext';
import { useAuth } from '../context/AuthContext'; // Import auth context
import { translate } from '../services/translation';

export default function CourseLayout() {
  const { language } = useAuth(); // Get current language

  return (
    <AuthProvider>
      <MathProvider>
        <Stack screenOptions={{
          headerShown: true,
          headerStyle: { backgroundColor: '#3A86FF' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}>
          <Stack.Screen 
          name="[courseId]" 
          options={({ route }) => ({ 
          title: `${translate('course', language)} ${route.params.courseId}`
        })}
      />
      </Stack>
      </MathProvider>
    </AuthProvider>
  );
}

