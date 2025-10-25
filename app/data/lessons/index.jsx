// Import all lessons
import { introToAlgebraLesson } from './algebra/intro';
import { solvingEquationsLesson } from './algebra/equations';
import { algebraQuiz } from './algebra/quiz';

// Combine all lessons into a single object
export const lessons = {
  // Algebra lessons
  [introToAlgebraLesson.id]: introToAlgebraLesson,
  [solvingEquationsLesson.id]: solvingEquationsLesson,
  [algebraQuiz.id]: algebraQuiz,
  
  // Add more lessons as you create them
};

// Helper function to get a lesson by ID
export const getLessonById = (id) => {
  return lessons[id] || null;
};

// Get all lessons for a specific course
export const getLessonsByCourseId = (courseId) => {
  return Object.values(lessons).filter(lesson => lesson.courseId === parseInt(courseId));
};