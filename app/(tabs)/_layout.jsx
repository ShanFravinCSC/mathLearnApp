import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { translate } from '../services/translation';
import { StyleSheet, View } from 'react-native';

export default function TabLayout() {
  const { language } = useAuth();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#3A86FF',
        tabBarInactiveTintColor: '#6C757D',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E9ECEF',
          elevation: 8,
          shadowOpacity: 0.1,
          shadowRadius: 6,
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4,
        },
        headerStyle: {
          backgroundColor: '#3A86FF',
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 0,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 20,
        },
        headerTitleAlign: 'center',
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: translate('home_tab', language),
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.tabIconContainer, focused && styles.activeTab]}>
              <MaterialCommunityIcons 
                name="home" 
                size={28} 
                color={color} 
              />
              {focused && <View style={styles.activeIndicator} />}
            </View>
          ),
          headerTitle: translate('welcome', language),
          headerShown: true,
        }}
      />
      <Tabs.Screen
        name="courses"
        options={{
          title: translate('courses_tab', language),
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.tabIconContainer, focused && styles.activeTab]}>
              <MaterialCommunityIcons 
                name="book" 
                size={28} 
                color={color} 
              />
              {focused && <View style={styles.activeIndicator} />}
            </View>
          ),
          headerTitle: translate('courses_tab', language),
          headerShown: true,
        }}
      />
      <Tabs.Screen
        name="practice"
        options={{
          title: translate('practice_tab', language),
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.tabIconContainer, focused && styles.activeTab]}>
              <MaterialCommunityIcons 
                name="calculator" 
                size={28} 
                color={color} 
              />
              {focused && <View style={styles.activeIndicator} />}
            </View>
          ),
          headerTitle: translate('practice_tab', language),
          headerShown: true,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: translate('profile_tab', language),
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.tabIconContainer, focused && styles.activeTab]}>
              <MaterialCommunityIcons 
                name="account" 
                size={28} 
                color={color} 
              />
              {focused && <View style={styles.activeIndicator} />}
            </View>
          ),
          headerTitle: translate('profile_tab', language),
          headerShown: true,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    padding: 4,
  },
  activeTab: {
    backgroundColor: 'rgba(58, 134, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  activeIndicator: {
    position: 'absolute',
    top: -6,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#3A86FF',
  },
});