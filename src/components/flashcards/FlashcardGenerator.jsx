import React, { useState, useEffect } from 'react';
import Flashcard from './Flashcard.jsx';
import { useAIService } from '../../hooks/useAIService.jsx';

const FlashcardGenerator = ({ flashcards, setFlashcards, summary, notes, onStartQuiz, onUpdateStats, onAddToFavorites }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const { generateFlashcards } = useAIService();

  // Reset current index when flashcards change
  useEffect(() => {
    if (flashcards.length > 0) {
      setCurrentIndex(0);
    }
  }, [flashcards]);

  const handleGenerateFlashcards = async () => {
    const content = summary || notes;
    if (!content) {
      alert('Please generate a summary first or enter notes.');
      return;
    }

    setIsGenerating(true);
    try {
      const newFlashcards = await generateFlashcards(content);
      setFlashcards(newFlashcards);
      onUpdateStats({ type: 'FLASHCARDS_CREATED', count: newFlashcards.length });
    } catch (error) {
      console.error('Error generating flashcards:', error);
      alert('Failed to generate flashcards. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrevious = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => Math.min(flashcards.length - 1, prev + 1));
  };

  const handleSaveFlashcards = () => {
    if (flashcards.length === 0) {
      alert('No flashcards to save.');
      return;
    }
    const flashcardContent = JSON.stringify(flashcards, null, 2);
    onAddToFavorites(flashcardContent, 'flashcards', `Flashcard Set (${flashcards.length} cards)`);
    alert('Flashcards saved to favorites!');
  };

  const currentCard = flashcards[currentIndex];

  return (
    <div className="tab-content active">
      <div className="card">
        <h2><i className="fas fa-layer-group"></i> Flashcards</h2>
        <p>Review your generated flashcards. Click on a card to flip it and reveal the answer.</p>
        
        <div className="flashcard-container">
          {flashcards.length > 0 ? (
            <Flashcard card={currentCard} />
          ) : (
            <div className="flashcard">
              <div className="flashcard-front">
                <p><i className="fas fa-lightbulb"></i> Click "Generate Flashcards" to create study cards from your content.</p>
              </div>
            </div>
          )}
        </div>
        
        {flashcards.length > 0 && (
          <div className="flashcard-nav">
            <button onClick={handlePrevious} className="secondary" disabled={currentIndex === 0}>
              <i className="fas fa-chevron-left"></i>
              Previous
            </button>
            <span>{currentIndex + 1} / {flashcards.length}</span>
            <button onClick={handleNext} className="secondary" disabled={currentIndex === flashcards.length - 1}>
              Next
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        )}
        
        <div className="action-buttons">
          <button 
            onClick={handleGenerateFlashcards}
            disabled={isGenerating || (!summary && !notes)}
            className="secondary"
          >
            <i className={`fas ${isGenerating ? 'fa-spinner fa-spin' : 'fa-sync'}`}></i>
            {isGenerating ? 'Generating...' : 'Generate Flashcards'}
          </button>
          
          {flashcards.length > 0 && (
            <>
              <button onClick={onStartQuiz}>
                <i className="fas fa-play-circle"></i>
                Start Quiz
              </button>
              <button onClick={handleSaveFlashcards} className="secondary">
                <i className="fas fa-bookmark"></i>
                Save Flashcards
              </button>
            </>
          )}
        </div>

        {/* Show content source */}
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: 'rgba(67, 97, 238, 0.05)', borderRadius: 'var(--border-radius)', fontSize: '14px' }}>
          <strong>Content Source:</strong> {summary ? 'Generated Summary' : 'Original Notes'}
          {flashcards.length > 0 && (
            <span> | <strong>Study Cards:</strong> {flashcards.length} cards available</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default FlashcardGenerator;
