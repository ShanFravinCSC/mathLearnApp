import { Stack } from 'expo-router';
import { MathProvider } from '../context/MathContext';
import { AuthProvider } from '../context/AuthContext';
import { useAuth } from '../context/AuthContext'; // Import useAuth hook
import { translate } from '../services/translation'; // Import your translation function

export default function PracticeLayout() {
  const { language } = useAuth(); // Get current language from context
  return (
    <AuthProvider>
      <MathProvider>
        <Stack
          screenOptions={{
            headerShown: true,
            headerStyle: { backgroundColor: '#3A86FF' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
            headerBackTitle: translate('back', language), // Translated back button
          }}
        >
        <Stack.Screen 
        name="[categoryId]" 
        options={({ route }) => {
          const categoryId = route.params.categoryId;
          
          if (categoryId === 'daily-challenge') {
            return { title: translate('daily_challenge', language) };
          } else {
            // Translate the category name if available, otherwise use the ID
            const categoryName = translate(categoryId, language) || categoryId;
            return { 
              title: `${translate('practice', language)}: ${categoryName}` 
            };
          }
        }}
      />
      <Stack.Screen 
        name="daily-challenge" 
        options={{ 
          title: translate('daily_challenge', language)
        }}
      />
    </Stack>
      </MathProvider>
    </AuthProvider>
  );
}