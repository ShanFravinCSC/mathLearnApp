import React, { useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ActivityIndicator, 
  ScrollView,
  Animated,
  Easing
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'expo-router';
import { translate } from '../services/translation';

const ProfileScreen = () => {
  const router = useRouter();
  const { user, logout, language, progress } = useAuth();
  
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

  // Calculate XP from progress
  const calculateXP = () => {
    if (!progress) return 0;
    
    let totalXP = 0;
    Object.values(progress).forEach(course => {
      Object.values(course).forEach(completed => {
        if (completed) totalXP += 10; // 10 XP per completed lesson
      });
    });
    return totalXP;
  };

  const xp = calculateXP();
  const currentLevel = Math.floor(xp / 100) + 1;
  const xpForCurrentLevel = xp % 100;
  const xpForNextLevel = 100 - xpForCurrentLevel;
  const streak = 7; // Example streak value

  if (!user) {
    return (
      <LinearGradient colors={['#F8F9FA', '#E8F0FE']} style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3A86FF" />
        <Text style={styles.loadingText}>{translate('loading_profile', language)}</Text>
      </LinearGradient>
    );
  }

  const renderAnimatedView = (children) => (
    <Animated.View style={{ 
      opacity: fadeAnim,
      transform: [{ translateY: slideUpAnim }] 
    }}>
      {children}
    </Animated.View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Gradient Header */}
      <LinearGradient 
        colors={['#3A86FF', '#4CC9F0']} 
        style={styles.header}
      >
        {renderAnimatedView(
          <>
            <View style={styles.avatar}>
              <MaterialCommunityIcons 
                name="account-circle" 
                size={80} 
                color="white" 
              />
            </View>
            <Text style={styles.name}>{user.name || translate('math_learner', language)}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </>
        )}
      </LinearGradient>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        {renderAnimatedView(
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <MaterialCommunityIcons name="star" size={24} color="#FFBE0B" />
              <View>
                <Text style={styles.statValue}>{xp} {translate('xp', language)}</Text>
                <Text style={styles.statLabel}>{translate('experience', language)}</Text>
              </View>
            </View>
            
            <View style={styles.statDivider} />
            
            <View style={styles.statItem}>
              <MaterialCommunityIcons name="fire" size={24} color="#FF6B6B" />
              <View>
                <Text style={styles.statValue}>{streak} {translate('days', language)}</Text>
                <Text style={styles.statLabel}>{translate('streak', language)}</Text>
              </View>
            </View>
            
            <View style={styles.statDivider} />
            
            <View style={styles.statItem}>
              <MaterialCommunityIcons name="crown" size={24} color="#8338EC" />
              <View>
                <Text style={styles.statValue}>{currentLevel}</Text>
                <Text style={styles.statLabel}>{translate('level', language)}</Text>
              </View>
            </View>
          </View>
        )}
      </View>

      {/* XP Progress */}
      {renderAnimatedView(
        <View style={styles.xpCard}>
          <View style={styles.xpHeader}>
            <MaterialCommunityIcons name="chart-line" size={24} color="#3A86FF" />
            <Text style={styles.xpTitle}>{translate('progress', language)}</Text>
          </View>
          
          <View style={styles.xpContainer}>
            <View style={styles.levelInfo}>
              <Text style={styles.levelText}>{translate('Lvl', language)} {currentLevel}</Text>
              <Text style={styles.levelText}>{translate('Lvl', language)} {currentLevel + 1}</Text>
            </View>
            
            <View style={styles.xpBar}>
              <View style={[styles.xpProgress, { width: `${Math.min(100, (xpForCurrentLevel / 100) * 100)}%` }]} />
            </View>
            
            <Text style={styles.xpText}>
              {xpForCurrentLevel}/100 XP • {xpForNextLevel} {translate('xp_needed', language)}
            </Text>
          </View>
        </View>
      )}

      {/* Language Card */}
      {renderAnimatedView(
        <TouchableOpacity 
          style={styles.languageCard}
          onPress={() => router.push('/language')}
        >
          <MaterialCommunityIcons name="earth" size={24} color="#3A86FF" />
          <View style={styles.languageInfo}>
            <Text style={styles.languageLabel}>{translate('language', language)}</Text>
            <Text style={styles.languageText}>
              {language === 'en' ? translate('english', language) : translate('tamil', language)}
            </Text>
          </View>
          <MaterialCommunityIcons 
            name="chevron-right" 
            size={24} 
            color="#8B8C89" 
          />
        </TouchableOpacity>
      )}

      {/* Menu */}
      <View style={styles.menuContainer}>
        {renderAnimatedView(
          <>
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => router.push('/history')}
            >
              <MaterialCommunityIcons name="history" size={24} color="#6C757D" />
              <Text style={styles.menuText}>{translate('learning_history', language)}</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#8B8C89" />
            </TouchableOpacity>
            
            <View style={styles.divider} />
            
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => router.push('/settings')}
            >
              <MaterialCommunityIcons name="cog" size={24} color="#6C757D" />
              <Text style={styles.menuText}>{translate('account_settings', language)}</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#8B8C89" />
            </TouchableOpacity>
            
            <View style={styles.divider} />
            
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => router.push('/achievements')}
            >
              <MaterialCommunityIcons name="trophy" size={24} color="#6C757D" />
              <Text style={styles.menuText}>{translate('achievements', language)}</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#8B8C89" />
            </TouchableOpacity>
            
            <View style={styles.divider} />
            
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => router.push('/support')}
            >
              <MaterialCommunityIcons name="help-circle" size={24} color="#6C757D" />
              <Text style={styles.menuText}>{translate('help_support', language)}</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#8B8C89" />
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Logout Button */}
      {renderAnimatedView(
        <TouchableOpacity 
          style={styles.logoutButton}
          onPress={() => {
            logout();
            router.replace('/login');
          }}
        >
          <MaterialCommunityIcons name="logout" size={24} color="#FF6B6B" />
          <Text style={styles.logoutText}>
            {translate('logout', language)}
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  contentContainer: {
    paddingBottom: 30,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6C757D',
  },
  header: {
    padding: 30,
    paddingTop: 60,
    paddingBottom: 80,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
  },
  avatar: {
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: 'white',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  statsContainer: {
    paddingHorizontal: 20,
    marginTop: -30,
    marginBottom: 20,
  },
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#6C757D',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E9ECEF',
    marginVertical: 10,
  },
  xpCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  xpHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  xpTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginLeft: 10,
  },
  xpContainer: {
    marginTop: 10,
  },
  levelInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  levelText: {
    fontSize: 14,
    color: '#6C757D',
    fontWeight: '600',
  },
  xpBar: {
    height: 10,
    backgroundColor: '#E9ECEF',
    borderRadius: 5,
    overflow: 'hidden',
  },
  xpProgress: {
    height: '100%',
    backgroundColor: '#3A86FF',
    borderRadius: 5,
  },
  xpText: {
    fontSize: 14,
    color: '#6C757D',
    marginTop: 8,
    textAlign: 'center',
  },
  languageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  languageInfo: {
    flex: 1,
    marginLeft: 15,
  },
  languageLabel: {
    fontSize: 14,
    color: '#6C757D',
  },
  languageText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 2,
  },
  menuContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    marginLeft: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F3F5',
    marginHorizontal: 20,
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  logoutText: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
});

export default ProfileScreen;