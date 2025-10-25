import React, { useRef } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet,
  Animated,
  Easing
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { translate } from '../services/translation';
import { Link } from 'expo-router';

export default function PracticeScreen() {
  const router = useRouter();
  const { language } = useAuth();
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(30)).current;
  
  // Start animations on mount
  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  const practiceCategories = [
    {
      id: 1,
      titleKey: 'daily_challenge',
      icon: 'calendar-star',
      descriptionKey: 'daily_challenge_desc',
      color: '#FFBE0B',
    },
    {
      id: 2,
      titleKey: 'algebra',
      icon: 'x',
      descriptionKey: 'algebra_desc',
      color: '#3A86FF',
    },
    {
      id: 3,
      titleKey: 'geometry',
      icon: 'shape',
      descriptionKey: 'geometry_desc',
      color: '#FF006E',
    },
    {
      id: 4,
      titleKey: 'calculus',
      icon: 'function',
      descriptionKey: 'calculus_desc',
      color: '#8338EC',
    },
  ];

  const renderCategoryCard = (category, index) => {
    const delay = 200 + (index * 100);
    const opacity = fadeAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1]
    });
    
    const translateY = slideUpAnim.interpolate({
      inputRange: [0, 30],
      outputRange: [0, 30 - (index * 5)]
    });
    
    return (
      <Animated.View 
        key={category.id}
        style={[
          styles.categoryCard, 
          { 
            opacity,
            transform: [{ translateY }] 
          }
        ]}
      >
        <TouchableOpacity
          style={styles.cardContent}
          onPress={() => router.push(`/practice/${category.id}`)}
        >
          <View style={[styles.iconContainer, { backgroundColor: `${category.color}20` }]}>
            <MaterialCommunityIcons 
              name={category.icon} 
              size={24} 
              color={category.color} 
            />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.categoryTitle}>{translate(category.titleKey, language)}</Text>
            <Text style={styles.categoryDescription}>{translate(category.descriptionKey, language)}</Text>
          </View>
           <View>
            {/* Other practice options */}
            <Link href="/lesson/math-visualization">
            {/*<Text>Math Visualization Practice</Text>*/}
            </Link>
          </View>
          <MaterialCommunityIcons 
            name="chevron-right" 
            size={24} 
            color="#8B8C89" 
          />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Gradient Header */}
      <LinearGradient 
        colors={['#3A86FF', '#4CC9F0']} 
        style={styles.header}
      >
        <Animated.View style={{ 
          opacity: fadeAnim,
          transform: [{ translateY: slideUpAnim }] 
        }}>
          <Text style={styles.headerText}>{translate('practice_header', language)}</Text>
          <Text style={styles.subHeaderText}>{translate('practice_subheader', language)}</Text>
        </Animated.View>
      </LinearGradient>

      {/* Practice Categories */}
      <View style={styles.categoriesContainer}>
        {practiceCategories.map((category, index) => renderCategoryCard(category, index))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  contentContainer: {
    paddingBottom: 30,
  },
  header: {
    padding: 30,
    paddingTop: 50,
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerText: {
    fontSize: 28,
    fontWeight: '800',
    color: 'white',
    marginBottom: 8,
  },
  subHeaderText: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  categoryCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#6C757D',
    lineHeight: 20,
  },
});