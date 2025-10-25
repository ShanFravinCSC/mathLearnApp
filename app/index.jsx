// app/index.jsx
import { Redirect } from 'expo-router';
import { useAuth } from './context/AuthContext';

export default function Index() {
  const { user, isLanguageSet } = useAuth();
  
  if (!user) {
    return <Redirect href="/login" />;
  }
  
  if (!isLanguageSet) {
    return <Redirect href="/language" />;
  }
  
  return <Redirect href="/(tabs)/home" />;
}