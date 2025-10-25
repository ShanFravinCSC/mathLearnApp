import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  //const { user } = useAuth();
  const { user, isLanguageSet } = useAuth();
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3A86FF" />
      </View>
    );
  }

  
  if (!user) {
    return <Redirect href="/login" />;
  }

  if (!isLanguageSet) {
    return <Redirect href="/language" />;
  }
  
  return children;
}