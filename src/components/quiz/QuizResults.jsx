// src/components/quiz/QuizResults.jsx
import React from 'react';
import './QuizResults.css';

const QuizResults = ({ score, totalQuestions, onRetakeQuiz }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getPerformanceMessage = () => {
    if (percentage >= 90) return "Excellent! 🎉";
    if (percentage >= 70) return "Great job! 👍";
    if (percentage >= 50) return "Good effort! 😊";
    return "Keep practicing! 💪";
  };

  return (
    <div className="quiz-results">
      <div className="results-card">
        <h2>Quiz Completed! 🎯</h2>
        <div className="score-circle">
          <span className="score-percentage">{percentage}%</span>
        </div>
        <p className="performance-message">{getPerformanceMessage()}</p>
        <p className="score-text">
          You got <strong>{score}</strong> out of <strong>{totalQuestions}</strong> questions correct
        </p>
        
        {/* FIX: Updated button text to indicate new quiz */}
        <button onClick={onRetakeQuiz} className="retake-quiz-btn">
          🔄 Take New Quiz
        </button>
        
        <div className="results-info">
          <small>📍 Your progress is automatically saved in browser storage</small>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;