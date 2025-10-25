import { View } from 'react-native';
import CoursesScreen from '../screens/CourseScreen'; // Import the component

// Rename the function to avoid conflict
export default function CoursesTab() {
  return (
    <View style={{ flex: 1 }}>
      <CoursesScreen />
    </View>
  );
}