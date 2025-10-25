import { View } from 'react-native';
import HomeScreen from '../screens/HomeScreen'; // Import the component

// Rename the function to avoid conflict
export default function CoursesTab() {
  return (
    <View style={{ flex: 1 }}>
      <HomeScreen />
    </View>
  );
}