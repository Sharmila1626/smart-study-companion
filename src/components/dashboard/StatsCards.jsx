import React from 'react';

const StatsCards = ({ studyStats }) => {
  return (
    <div>
      <h3>Study Statistics</h3>
      <p>Summaries: {studyStats.summariesGenerated}</p>
      <p>Quizzes: {studyStats.quizzesTaken}</p>
      <p>Flashcards: {studyStats.flashcardsCreated}</p>
    </div>
  );
};

export default StatsCards;
