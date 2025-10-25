/*import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ProfileScreen from '../screens/ProfileScreen';
import { useAuth } from '../context/AuthContext';
import { Redirect } from 'expo-router';

export default function ProfilePage() {
    const { user } = useAuth();
    
    if (!user) {
      return <Redirect href="/login" />;
    }
    
    return <ProfileScreen />;
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F8F9FA',
    },
  });*/

  import { View } from 'react-native';
  import ProfileScreen from '../screens/ProfileScreen'; // Import the component
  
  // Rename the function to avoid conflict
  export default function CoursesTab() {
    return (
      <View style={{ flex: 1 }}>
        <ProfileScreen />
      </View>
    );
  }