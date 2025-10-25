import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext'; // Import auth context
import { translate } from '../services/translation'; // Import translation function

export default function PracticeResultsScreen() {
  const router = useRouter();
  const { score, total, category } = useLocalSearchParams();
  const { language } = useAuth(); // Get current language
  const percentage = Math.round((Number(score) / Number(total)) * 100);
  
  return (
    <View style={styles.container}>
      <View style={styles.resultContainer}>
        <MaterialCommunityIcons 
          name={percentage >= 70 ? "trophy" : "alert-circle"} 
          size={64} 
          color={percentage >= 70 ? "#FFBE0B" : "#FF6B6B"} 
        />
        
        <Text style={styles.title}>
          {percentage >= 70 
            ? translate('great_job', language) 
            : translate('practice_makes_perfect', language)}
        </Text>
        
        <Text style={styles.score}>
          {score} / {total} {translate('points', language)} ({percentage}%)
        </Text>
        
        <Text style={styles.message}>
          {percentage >= 70
            ? translate('mastered_category', language).replace('{category}', translate(category, language))
            : translate('keep_practicing_category', language).replace('{category}', translate(category, language))}
        </Text>
        
        <View style={styles.xpBadge}>
          <MaterialCommunityIcons name="star" size={20} color="#FFBE0B" />
          <Text style={styles.xpText}>
            +{score} {translate('xp_earned', language)}
          </Text>
        </View>
      </View>
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>
          {translate('continue_practicing', language)}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 24,
    justifyContent: 'center',
  },
  resultContainer: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
  },
  score: {
    fontSize: 24,
    fontWeight: '600',
    color: '#3A86FF',
    marginTop: 8,
  },
  message: {
    fontSize: 18,
    color: '#6C757D',
    marginTop: 16,
    textAlign: 'center',
    lineHeight: 26,
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8E1',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginTop: 24,
  },
  xpText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFB300',
    marginLeft: 8,
  },
  button: {
    backgroundColor: '#3A86FF',
    borderRadius: 12,
    padding: 18,
    marginTop: 32,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});