export const algebraCourse = {
  id: 1,
  titleKey: 'algebra_basics',
  descriptionKey: 'algebra_description',
  icon: 'x',
  lessons: [
    { 
      id: 1, 
      titleKey: 'intro_to_algebra', 
      type: 'video', 
      durationValue: 8, 
      durationUnitKey: 'min',
      completed: false 
    },
    { 
      id: 2, 
      titleKey: 'solving_equations', 
      type: 'video', 
      durationValue: 12, 
      durationUnitKey: 'min',
      completed: false 
    },
    { 
      id: 3, 
      titleKey: 'linear_equations', 
      type: 'video', 
      durationValue: 15, 
      durationUnitKey: 'min',
      completed: false 
    },
    { 
      id: 4, 
      titleKey: 'equations_quiz', 
      type: 'quiz', 
      durationValue: 10, 
      durationUnitKey: 'questions',
      completed: false 
    },
  ]
};