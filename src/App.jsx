import React, { useState, useEffect } from 'react';
import NotesSummarizer from './components/notes/NotesSummarizer.jsx';
import FlashcardGenerator from './components/flashcards/FlashcardGenerator.jsx';
import QuizMode from './components/quiz/QuizMode.jsx';
import ProgressDashboard from './components/dashboard/ProgressDashboard.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.jsx';
import { useStudyStats } from './hooks/useStudyStats.jsx';

function App() {
  const [activeTab, setActiveTab] = useState('notes');
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
  const [notes, setNotes] = useLocalStorage('notes', '');
  const [summary, setSummary] = useLocalStorage('summary', '');
  const [flashcards, setFlashcards] = useLocalStorage('flashcards', []);
  const [favorites, setFavorites] = useLocalStorage('favorites', []);
  const { studyStats, updateStats } = useStudyStats();

  // Track words processed
  useEffect(() => {
    if (notes) {
      const wordCount = notes.split(/\s+/).filter(word => word.length > 0).length;
      updateStats({ type: 'WORDS_PROCESSED', count: wordCount });
    }
  }, [notes]);

  useEffect(() => {
    document.body.className = darkMode ? 'dark-mode' : '';
  }, [darkMode]);

  // Handle adding to favorites
  const handleAddToFavorites = (content, type, title) => {
    const newFavorite = {
      id: Date.now(),
      type,
      content,
      title: title || content.substring(0, 50) + '...',
      date: new Date().toISOString()
    };
    setFavorites(prev => [...prev, newFavorite]);
  };

  // Reset flashcards when new content is added
  const handleNewContent = () => {
    setFlashcards([]);
  };

  const tabs = [
    { id: 'notes', label: 'Notes Summarizer', icon: 'file-alt' },
    { id: 'flashcards', label: 'Flashcards', icon: 'layer-group' },
    { id: 'quiz', label: 'Quiz Mode', icon: 'question-circle' },
    { id: 'dashboard', label: 'Progress Dashboard', icon: 'chart-line' }
  ];

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'notes':
        return (
          <NotesSummarizer
            notes={notes}
            setNotes={setNotes}
            summary={summary}
            setSummary={setSummary}
            onGenerateFlashcards={() => setActiveTab('flashcards')}
            onAddToFavorites={handleAddToFavorites}
            favorites={favorites}
            onNewContent={handleNewContent}
          />
        );
      case 'flashcards':
        return (
          <FlashcardGenerator
            flashcards={flashcards}
            setFlashcards={setFlashcards}
            summary={summary}
            notes={notes}
            onStartQuiz={() => setActiveTab('quiz')}
            onUpdateStats={updateStats}
            onAddToFavorites={handleAddToFavorites}
          />
        );
      case 'quiz':
        return (
          <QuizMode
            flashcards={flashcards}
            onUpdateStats={updateStats}
          />
        );
      case 'dashboard':
        return <ProgressDashboard stats={studyStats} favorites={favorites} />;
      default:
        return null;
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <div className="container">
        <header>
          <div className="logo">
            <i className="fas fa-graduation-cap"></i>
            <div>
              <span>Smart Study Companion</span>
              <small>Academic Study Assistant</small>
            </div>
          </div>
          <div className="settings-panel">
            <div className="setting-group">
              <label className="toggle-switch">
                <input 
                  type="checkbox" 
                  checked={darkMode}
                  onChange={(e) => setDarkMode(e.target.checked)}
                />
                <span className="slider"></span>
              </label>
              <span>
                <i className="fas fa-moon"></i>
                Dark Mode
              </span>
            </div>
          </div>
        </header>
        
        <div className="nav-tabs">
          {tabs.map(tab => (
            <div
              key={tab.id}
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <i className={`fas fa-${tab.icon}`}></i>
              {tab.label}
            </div>
          ))}
        </div>
        
        <main className="main-content">
          {renderActiveTab()}
        </main>

        <footer className="app-footer">
          <div className="footer-content">
            <p>
              <i className="fas fa-book"></i>
              Smart Study Companion - Academic Tool
            </p>
            <div className="footer-stats">
              <span>Content Processed: {studyStats.wordsProcessed || 0} words</span>
              <span>Study Sets: {studyStats.flashcardsCreated || 0}</span>
              <span>Quizzes Completed: {studyStats.quizzesAttempted || 0}</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
