import { useLocalStorage } from './useLocalStorage.jsx';

export const useStudyStats = () => {
  const [studyStats, setStudyStats] = useLocalStorage('studyStats', {
    flashcardsCreated: 0,
    quizzesAttempted: 0,
    averageScore: 0,
    quizHistory: [],
    wordsProcessed: 0,
    studyTime: {
      notes: 0,
      flashcards: 0,
      quiz: 0
    }
  });

  const updateStats = (action) => {
    setStudyStats(prev => {
      switch (action.type) {
        case 'QUIZ_COMPLETED':
          const newQuizHistory = [
            ...prev.quizHistory,
            {
              date: new Date().toISOString(),
              score: action.score,
              totalQuestions: action.totalQuestions,
              difficulty: action.difficulty
            }
          ];
          
          const totalScores = newQuizHistory.reduce((sum, quiz) => sum + quiz.score, 0);
          const newAverage = Math.round(totalScores / newQuizHistory.length);
          
          return {
            ...prev,
            quizzesAttempted: prev.quizzesAttempted + 1,
            averageScore: newAverage,
            quizHistory: newQuizHistory
          };
          
        case 'FLASHCARDS_CREATED':
          return {
            ...prev,
            flashcardsCreated: prev.flashcardsCreated + action.count
          };
          
        case 'WORDS_PROCESSED':
          return {
            ...prev,
            wordsProcessed: prev.wordsProcessed + action.count
          };
          
        default:
          return prev;
      }
    });
  };

  return {
    studyStats,
    updateStats
  };
};
