import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { useMath } from '../context/MathContext';
import { useAuth } from '../context/AuthContext'; // Import auth context
import { translate } from '../services/translation'; // Import translation function

export default function DailyChallengeScreen() {
  const router = useRouter();
  const { addXp, streak, updateStreak } = useMath();
  const { language } = useAuth(); // Get current language
  const [completed, setCompleted] = useState(false);
  
  const dailyProblem = {
    questionKey: 'daily_challenge_question',
    options: [
      { key: 'daily_option1', value: '±1' },
      { key: 'daily_option2', value: '±2' },
      { key: 'daily_option3', value: '±3' },
      { key: 'daily_option4', value: '±4' }
    ],
    answer: 1,
    explanationKey: 'daily_challenge_explanation'
  };

  const handleAnswer = (optionIndex) => {
    if (optionIndex === dailyProblem.answer) {
      addXp(50);
      setCompleted(true);
      updateStreak();
    } else {
      alert(translate('incorrect_try_again', language));
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="trophy" size={48} color="#FFBE0B" />
        <Text style={styles.title}>{translate('daily_challenge', language)}</Text>
        <Text style={styles.streak}>
          {translate('current_streak', language)}: {streak} {translate('days', language)}
        </Text>
      </View>
      
      {!completed ? (
        <View style={styles.card}>
          <Text style={styles.question}>
            {translate(dailyProblem.questionKey, language)}
          </Text>
          
          {dailyProblem.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.option}
              onPress={() => handleAnswer(index)}
            >
              <Text style={styles.optionText}>
                {translate(option.key, language)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={styles.completedCard}>
          <MaterialCommunityIcons name="check-circle" size={64} color="#4CAF50" />
          <Text style={styles.congrats}>{translate('congratulations', language)}!</Text>
          <Text style={styles.reward}>
            {translate('you_earned', language)} 50 XP
          </Text>
          <Text style={styles.streakBonus}>
            +1 {translate('day_added_to_streak', language)}
          </Text>
          
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.back()}
          >
            <Text style={styles.buttonText}>
              {translate('back_to_practice', language)}
            </Text>
          </TouchableOpacity>
        </View>
      )}
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {translate('daily_challenge_tip', language)}
        </Text>
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F8F9FA',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
  },
  streak: {
    fontSize: 16,
    color: '#6C757D',
    marginTop: 8,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  question: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 28,
  },
  option: {
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#E9ECEF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  completedCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  congrats: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
  },
  reward: {
    fontSize: 20,
    color: '#3A86FF',
    marginTop: 8,
    fontWeight: '600',
  },
  streakBonus: {
    fontSize: 16,
    color: '#4CAF50',
    marginTop: 4,
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#3A86FF',
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
    minWidth: 200,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    marginTop: 32,
    padding: 16,
    backgroundColor: '#E8F0FE',
    borderRadius: 12,
  },
  footerText: {
    fontSize: 14,
    color: '#3A86FF',
    textAlign: 'center',
    lineHeight: 20,
  },
});