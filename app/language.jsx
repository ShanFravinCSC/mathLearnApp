// app/language.jsx
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from './context/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const LanguageScreen = () => {
  const router = useRouter();
  const { setUserLanguage } = useAuth();

  const handleLanguageSelect = (lang) => {
    setUserLanguage(lang);
    router.replace('/(tabs)/home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Your Language</Text>
      <Text style={styles.subtitle}>தேர்ந்தெடுக்கவும்</Text>
      
      <TouchableOpacity 
        style={styles.languageCard}
        onPress={() => handleLanguageSelect('en')}
      >
        <MaterialCommunityIcons name="earth" size={40} color="#3A86FF" />
        <Text style={styles.languageText}>English</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.languageCard}
        onPress={() => handleLanguageSelect('ta')}
      >
        <MaterialCommunityIcons name="earth" size={40} color="#FF6B6B" />
        <Text style={styles.languageText}>தமிழ்</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F8F9FA',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    color: '#6C757D',
    marginBottom: 40,
    textAlign: 'center',
  },
  languageCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 32,
    marginVertical: 16,
    width: '80%',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  languageText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16,
    color: '#333',
  },
});

export default LanguageScreen;