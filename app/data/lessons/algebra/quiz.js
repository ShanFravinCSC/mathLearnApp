export const algebraQuiz = {
  id: 4,
  courseId: 1,
  titleKey: 'equations_quiz',
  contentKey: 'quiz_instructions',
  videoUrl: null,
  nextLesson: null,
  duration: '10 questions',
  type: 'quiz',
  questions: [
    {
      id: 1,
      questionKey: 'algebra_q1',
      options: [
        { key: 'algebra_q1_o1', value: '5' },
        { key: 'algebra_q1_o2', value: '7' },
        { key: 'algebra_q1_o3', value: '10' },
        { key: 'algebra_q1_o4', value: '12' }
      ],
      correctAnswer: 0,
      explanationKey: 'algebra_q1_exp'
    },
    {
      id: 2,
      questionKey: 'algebra_q2',
      options: [
        { key: 'algebra_q2_o1', value: '5' },
        { key: 'algebra_q2_o2', value: '7' },
        { key: 'algebra_q2_o3', value: '9' },
        { key: 'algebra_q2_o4', value: '11' }
      ],
      correctAnswer: 1,
      explanationKey: 'algebra_q2_exp'
    },
    {
      id: 3,
      questionKey: 'algebra_q3',
      options: [
        { key: 'algebra_q3_o1', value: '5' },
        { key: 'algebra_q3_o2', value: '6' },
        { key: 'algebra_q3_o3', value: '7' },
        { key: 'algebra_q3_o4', value: '8' }
      ],
      correctAnswer: 0,
      explanationKey: 'algebra_q3_exp'
    }
  ]
};