import React, { useState } from 'react';
import QuizQuestion from './QuizQuestion.jsx';
import QuizResults from './QuizResults.jsx';
import { useAIService } from '../../hooks/useAIService.jsx';

const QuizMode = ({ flashcards, onUpdateStats }) => {
  const [quizState, setQuizState] = useState('setup');
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const { generateQuiz } = useAIService();

  const startQuiz = async () => {
    if (flashcards.length === 0) {
      alert('No flashcards available. Please generate flashcards first.');
      return;
    }

    try {
      const quizQuestions = await generateQuiz(flashcards);
      setQuestions(quizQuestions);
      setQuizState('in-progress');
      setCurrentQuestionIndex(0);
      setUserAnswers([]);
      setScore(0);
    } catch (error) {
      console.error('Error generating quiz:', error);
      alert('Failed to generate quiz. Please try again.');
    }
  };

  const submitAnswer = (answer) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);

    // Check if correct
    const currentQuestion = questions[currentQuestionIndex];
    if (answer === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    const finalScore = Math.round((score / questions.length) * 100);
    setQuizState('results');
    
    // Update stats
    onUpdateStats({
      type: 'QUIZ_COMPLETED',
      score: finalScore,
      totalQuestions: questions.length
    });
  };

  const retakeQuiz = () => {
    setQuizState('in-progress');
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setScore(0);
  };

  const generateNewQuiz = () => {
    setQuizState('setup');
    setQuestions([]);
  };

  if (quizState === 'setup') {
    return (
      <div className="tab-content active">
        <div className="card">
          <h2><i className="fas fa-question-circle"></i> Quiz Mode</h2>
          <p>Test your knowledge with questions generated from your flashcards.</p>
          
          {flashcards.length > 0 ? (
            <div>
              <p><strong>Available:</strong> {flashcards.length} flashcards ready for quiz generation</p>
              <button onClick={startQuiz}>
                <i className="fas fa-play"></i>
                Start 5-Question Quiz
              </button>
            </div>
          ) : (
            <div className="empty-state">
              <i className="fas fa-layer-group"></i>
              <p>No flashcards available. Generate flashcards first to create a quiz.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (quizState === 'in-progress' && questions.length > 0) {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    const currentQuestion = questions[currentQuestionIndex];

    return (
      <div className="tab-content active">
        <div className="card">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          
          <QuizQuestion
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
            userAnswer={userAnswers[currentQuestionIndex]}
            onAnswerSelect={submitAnswer}
            onNext={nextQuestion}
          />
        </div>
      </div>
    );
  }

  if (quizState === 'results') {
    return (
      <div className="tab-content active">
        <QuizResults
          score={score}
          totalQuestions={questions.length}
          questions={questions}
          userAnswers={userAnswers}
          onRetake={retakeQuiz}
          onNewQuiz={generateNewQuiz}
        />
      </div>
    );
  }

  return null;
};

export default QuizMode;
