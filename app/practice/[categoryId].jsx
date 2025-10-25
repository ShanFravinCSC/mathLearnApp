import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { useMath } from '../context/MathContext';
import { useAuth } from '../context/AuthContext'; // Import auth context
import { translate } from '../services/translation'; // Import translation function

export default function PracticeCategoryScreen() {
  const { categoryId } = useLocalSearchParams();
  const router = useRouter();
  const { addXp, updateStreak } = useMath();
  const { language } = useAuth(); // Get current language
  const [currentProblem, setCurrentProblem] = useState(0);
  const [score, setScore] = useState(0);
  
  // Sample problems by category with translation keys
  const problemSets = {
    algebra: [
      {
        id: 1,
        questionKey: 'algebra_p1',
        options: [
          { key: 'algebra_p1_o1', value: '5' },
          { key: 'algebra_p1_o2', value: '7' },
          { key: 'algebra_p1_o3', value: '10' },
          { key: 'algebra_p1_o4', value: '12' }
        ],
        answer: 0,
        explanationKey: 'algebra_p1_exp'
      },
      {
        id: 2,
        questionKey: 'algebra_p2',
        options: [
          { key: 'algebra_p2_o1', value: 'x + 12' },
          { key: 'algebra_p2_o2', value: 'x + 4' },
          { key: 'algebra_p2_o3', value: '3x + 12' },
          { key: 'algebra_p2_o4', value: '5x' }
        ],
        answer: 0,
        explanationKey: 'algebra_p2_exp'
      },
      {
        id: 3,
        questionKey: 'algebra_p3',
        options: [
          { key: 'algebra_p3_o1', value: '-2' },
          { key: 'algebra_p3_o2', value: '2' },
          { key: 'algebra_p3_o3', value: '7' },
          { key: 'algebra_p3_o4', value: '-7' }
        ],
        answer: 0,
        explanationKey: 'algebra_p3_exp'
      }
    ],
    geometry: [
      {
        id: 1,
        questionKey: 'geometry_p1',
        options: [
          { key: 'geometry_p1_o1', value: '10π' },
          { key: 'geometry_p1_o2', value: '25π' },
          { key: 'geometry_p1_o3', value: '50π' },
          { key: 'geometry_p1_o4', value: '100π' }
        ],
        answer: 1,
        explanationKey: 'geometry_p1_exp'
      },
      {
        id: 2,
        questionKey: 'geometry_p2',
        options: [
          { key: 'geometry_p2_o1', value: '90' },
          { key: 'geometry_p2_o2', value: '180' },
          { key: 'geometry_p2_o3', value: '270' },
          { key: 'geometry_p2_o4', value: '360' }
        ],
        answer: 1,
        explanationKey: 'geometry_p2_exp'
      }
    ],
    calculus: [
      {
        id: 1,
        questionKey: 'calculus_p1',
        options: [
          { key: 'calculus_p1_o1', value: 'x²' },
          { key: 'calculus_p1_o2', value: '2x²' },
          { key: 'calculus_p1_o3', value: '3x²' },
          { key: 'calculus_p1_o4', value: '3x' }
        ],
        answer: 2,
        explanationKey: 'calculus_p1_exp'
      },
      {
        id: 2,
        questionKey: 'calculus_p2',
        options: [
          { key: 'calculus_p2_o1', value: 'x²' },
          { key: 'calculus_p2_o2', value: 'x² + C' },
          { key: 'calculus_p2_o3', value: '2x²' },
          { key: 'calculus_p2_o4', value: '2x² + C' }
        ],
        answer: 1,
        explanationKey: 'calculus_p2_exp'
      }
    ]
  };
  
  // Get problems for current category
  const problems = problemSets[categoryId] || problemSets.algebra;
  const problem = problems[currentProblem];
  
  const handleAnswer = (optionIndex) => {
    if (optionIndex === problem.answer) {
      setScore(prev => prev + 10);
      addXp(10);
    }
    
    if (currentProblem < problems.length - 1) {
      setCurrentProblem(prev => prev + 1);
    } else {
      updateStreak();
      router.push({
        pathname: '/practice/results',
        params: { 
          score, 
          total: problems.length * 10,
          category: categoryId 
        }
      });
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          {translate('problem', language)} {currentProblem + 1} {translate('of', language)} {problems.length}
        </Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { 
            width: `${((currentProblem + 1) / problems.length) * 100}%` 
          }]} />
        </View>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.category}>
          {translate(categoryId, language).toUpperCase()}
        </Text>
        <Text style={styles.question}>
          {translate(problem.questionKey, language)}
        </Text>
        
        {problem.options.map((option, index) => (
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
      
      <View style={styles.xpContainer}>
        <MaterialCommunityIcons name="star" size={20} color="#FFBE0B" />
        <Text style={styles.xpText}>
          {translate('xp_per_correct', language)}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F8F9FA',
    padding: 16,
  },
  progressContainer: {
    marginBottom: 24,
  },
  progressText: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E9ECEF',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3A86FF',
    borderRadius: 4,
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
  category: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3A86FF',
    marginBottom: 8,
    textAlign: 'center',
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
  xpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  xpText: {
    fontSize: 14,
    color: '#6C757D',
    marginLeft: 8,
  },
});