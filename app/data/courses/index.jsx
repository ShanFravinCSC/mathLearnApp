import { algebraCourse } from './algebra';
import { geometryCourse } from './geometry';
import { calculusCourse } from './calculus';

// Combine all courses into a single object
export const courses = {
  [algebraCourse.id]: algebraCourse,
  [geometryCourse.id]: geometryCourse,
  [calculusCourse.id]: calculusCourse,
};

// Helper function to get a course by ID
export const getCourseById = (id) => {
  return courses[id] || null;
};

// Get all courses as an array
export const getAllCourses = () => {
  return Object.values(courses);
};