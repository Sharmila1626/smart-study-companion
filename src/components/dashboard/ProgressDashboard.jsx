import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const ProgressDashboard = ({ stats }) => {
  const quizHistoryData = stats.quizHistory.map((quiz, index) => ({
    name: `Quiz ${index + 1}`,
    score: quiz.score,
    date: new Date(quiz.date).toLocaleDateString()
  }));

  return (
    <div className="tab-content active">
      <div className="card">
        <h2><i className="fas fa-chart-line"></i> Progress Dashboard</h2>
        <p>Track your study progress and performance over time.</p>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3><i className="fas fa-layer-group"></i> Flashcards Created</h3>
            <div className="stat-value">{stats.flashcardsCreated}</div>
          </div>
          <div className="stat-card">
            <h3><i className="fas fa-question-circle"></i> Quizzes Attempted</h3>
            <div className="stat-value">{stats.quizzesAttempted}</div>
          </div>
          <div className="stat-card">
            <h3><i className="fas fa-chart-bar"></i> Average Score</h3>
            <div className="stat-value">{stats.averageScore}%</div>
          </div>
        </div>
        
        {stats.quizHistory.length > 0 && (
          <>
            <div className="chart-container">
              <h3><i className="fas fa-chart-line"></i> Quiz Performance Over Time</h3>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={quizHistoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="score" stroke="#4361ee" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-container">
              <h3><i className="fas fa-chart-bar"></i> Score Distribution</h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={quizHistoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="score" fill="#4cc9f0" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
        
        {stats.quizHistory.length === 0 && (
          <div className="empty-state">
            <i className="fas fa-chart-bar"></i>
            <p>Complete some quizzes to see your progress data here!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressDashboard;