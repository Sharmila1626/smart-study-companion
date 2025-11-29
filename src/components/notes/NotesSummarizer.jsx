import React, { useState, useRef } from 'react';
import FileUpload from './FileUpload.jsx';
import { useAIService } from '../../hooks/useAIService.jsx';

const NotesSummarizer = ({ notes, setNotes, summary, setSummary, onGenerateFlashcards, onAddToFavorites, onNewContent }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const { generateSummary } = useAIService();

  const handleGenerateSummary = async () => {
    if (!notes.trim()) {
      alert('Please enter or upload some notes first.');
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateSummary(notes);
      setSummary(result);
      onNewContent(); // Reset flashcards for new content
    } catch (error) {
      console.error('Error generating summary:', error);
      alert('Failed to generate summary. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileUpload = (content) => {
    setNotes(content);
    onNewContent(); // Reset flashcards for new content
  };

  const handleReset = () => {
    setNotes('');
    setSummary('');
    onNewContent();
  };

  const handleClearNotes = () => {
    setNotes('');
  };

  const handleGenerateFlashcardsClick = () => {
    const contentToUse = summary || notes;
    if (!contentToUse.trim()) {
      alert('Please generate a summary or enter notes first.');
      return;
    }
    onGenerateFlashcards();
  };

  const handleSaveToFavorites = () => {
    const contentToSave = summary || notes;
    if (!contentToSave.trim()) {
      alert('No content to save.');
      return;
    }
    onAddToFavorites(contentToSave, 'notes', 'Study Notes');
    alert('Added to favorites!');
  };

  return (
    <div className="tab-content active">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2><i className="fas fa-file-alt"></i> Notes Summarizer</h2>
          <button onClick={handleReset} className="secondary" style={{ fontSize: '14px', padding: '8px 16px' }}>
            <i className="fas fa-redo"></i>
            Reset All
          </button>
        </div>
        
        <p>Upload your notes or paste content to generate a concise summary with highlighted key terms.</p>
        
        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <label htmlFor="notesInput">
              <i className="fas fa-pencil-alt"></i>
              Paste your notes here:
            </label>
            {notes && (
              <button 
                onClick={handleClearNotes} 
                className="secondary" 
                style={{ fontSize: '12px', padding: '4px 8px' }}
                type="button"
              >
                <i className="fas fa-times"></i>
                Clear
              </button>
            )}
          </div>
          <textarea
            id="notesInput"
            rows="10"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Enter your study notes, textbook content, article, or any text you want to summarize..."
          />
          {notes && (
            <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
              Character count: {notes.length} | Word count: {notes.split(/\s+/).filter(word => word.length > 0).length}
            </div>
          )}
        </div>
        
        <FileUpload onFileUpload={handleFileUpload} />
        
        <div className="action-buttons">
          <button 
            onClick={handleGenerateSummary}
            disabled={isGenerating || !notes.trim()}
          >
            <i className={`fas ${isGenerating ? 'fa-spinner fa-spin' : 'fa-file-contract'}`}></i>
            {isGenerating ? 'Processing...' : 'Generate Summary'}
          </button>
          
          <button onClick={handleReset} className="secondary">
            <i className="fas fa-broom"></i>
            Clear All
          </button>
        </div>
      </div>
      
      {summary && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3><i className="fas fa-file-contract"></i> Generated Summary</h3>
            <button 
              onClick={() => setSummary('')} 
              className="secondary" 
              style={{ fontSize: '14px', padding: '8px 16px' }}
            >
              <i className="fas fa-times"></i>
              Close Summary
            </button>
          </div>
          <div 
            className="summary-content"
            dangerouslySetInnerHTML={{ __html: summary }}
          />
          <div className="action-buttons">
            <button onClick={handleGenerateFlashcardsClick} className="secondary">
              <i className="fas fa-layer-group"></i>
              Generate Flashcards
            </button>
            <button onClick={handleSaveToFavorites} className="secondary">
              <i className="fas fa-bookmark"></i>
              Save to Favorites
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesSummarizer;
