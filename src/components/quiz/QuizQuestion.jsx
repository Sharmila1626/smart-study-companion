import React, { useState } from 'react';

const QuizQuestion = ({ question, questionNumber, totalQuestions, userAnswer, onAnswerSelect, onNext }) => {
  const [selectedOption, setSelectedOption] = useState(userAnswer || '');

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    onAnswerSelect(option);
  };

  return (
    <div>
      <div className="quiz-question">
        Question {questionNumber} of {totalQuestions}: {question.question}
      </div>
      
      <div className="quiz-options">
        {question.options.map((option, index) => (
          <div
            key={index}
            className={`quiz-option ${selectedOption === option ? 'selected' : ''}`}
            onClick={() => handleOptionSelect(option)}
          >
            {option}
          </div>
        ))}
      </div>
      
      <div className="action-buttons">
        <button onClick={onNext} disabled={!selectedOption}>
          {questionNumber === totalQuestions ? 'Finish Quiz' : 'Next Question'}
          <i className="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

export default QuizQuestion;