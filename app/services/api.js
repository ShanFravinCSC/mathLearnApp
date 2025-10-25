import axios from 'axios';

const API_BASE_URL = 'https://your-api-endpoint.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Add a request interceptor to include the auth token if available
api.interceptors.request.use(
  async (config) => {
    // In a real app, you would get the token from your auth system
    // const token = await AsyncStorage.getItem('authToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const getCourses = async () => {
  try {
    // const response = await api.get('/courses');
    // return response.data;
    
    // Mock data
    return [
      {
        id: 1,
        title: 'Mathematics Basics',
        description: 'Learn fundamental math concepts',
        thumbnail: 'https://via.placeholder.com/150',
        lessons: 10
      },
      {
        id: 2,
        title: 'Science Fundamentals',
        description: 'Introduction to physics, chemistry and biology',
        thumbnail: 'https://via.placeholder.com/150',
        lessons: 8
      },
      {
        id: 3,
        title: 'Programming with JavaScript',
        description: 'Learn to code with JavaScript',
        thumbnail: 'https://via.placeholder.com/150',
        lessons: 12
      }
    ];
  } catch (error) {
    console.error('Error fetching courses:', error);
    throw error;
  }
};

export const getCourseLessons = async (courseId) => {
  try {
    // const response = await api.get(`/courses/${courseId}/lessons`);
    // return response.data;
    
    // Mock data
    return Array.from({ length: courseId === 1 ? 10 : courseId === 2 ? 8 : 12 }, (_, i) => ({
      id: i + 1,
      title: `Lesson ${i + 1}`,
      duration: `${Math.floor(Math.random() * 10) + 5} min`,
      type: Math.random() > 0.3 ? 'video' : 'quiz'
    }));
  } catch (error) {
    console.error('Error fetching course lessons:', error);
    throw error;
  }
};

export const getLesson = async (courseId, lessonId) => {
  try {
    // const response = await api.get(`/courses/${courseId}/lessons/${lessonId}`);
    // return response.data;
    
    // Mock data
    return {
      id: lessonId,
      title: `Lesson ${lessonId}`,
      videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      description: 'This is a sample lesson description explaining the concepts covered in this lesson.',
      duration: '10 min'
    };
  } catch (error) {
    console.error('Error fetching lesson:', error);
    throw error;
  }
};

export const getQuiz = async (courseId, lessonId) => {
  try {
    // const response = await api.get(`/courses/${courseId}/quizzes/${lessonId}`);
    // return response.data;
    
    // Mock data
    return {
      id: lessonId,
      title: `Quiz ${lessonId}`,
      questions: [
        {
          id: 1,
          question: 'What is 2 + 2?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 1
        },
        {
          id: 2,
          question: 'What is the capital of France?',
          options: ['London', 'Berlin', 'Paris', 'Madrid'],
          correctAnswer: 2
        },
        {
          id: 3,
          question: 'Which planet is known as the Red Planet?',
          options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
          correctAnswer: 1
        }
      ]
    };
  } catch (error) {
    console.error('Error fetching quiz:', error);
    throw error;
  }
};

export default api;