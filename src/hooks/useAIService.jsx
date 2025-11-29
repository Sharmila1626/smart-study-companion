import { useCallback } from 'react';

export const useAIService = () => {
  const simulateAPICall = (data, delay = 1000) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data), delay);
    });
  };

  const generateSummary = useCallback(async (notes) => {
    if (!notes || notes.trim().length === 0) {
      return 'Please provide some text to summarize.';
    }

    const cleanText = notes.replace(/[^\w\s.,!?;:()-]/g, '');
    const sentences = cleanText.split(/[.!?]+/).filter(s => s.trim().length > 10);
    
    if (sentences.length === 0) {
      return 'Unable to generate summary from the provided text.';
    }

    // Create meaningful summary
    let summary = '';
    
    if (sentences.length <= 2) {
      summary = sentences[0].trim();
    } else if (sentences.length <= 5) {
      const keySentences = [
        sentences[0],
        sentences[Math.floor(sentences.length / 2)],
        sentences[sentences.length - 1]
      ].filter(Boolean);
      
      summary = keySentences.map(s => s.trim()).join(' ');
    } else {
      const firstPart = sentences[0];
      const middlePart = sentences[Math.floor(sentences.length / 2)];
      const lastPart = sentences[sentences.length - 1];
      
      summary = `${firstPart} Key aspects include ${middlePart.substring(0, 100)}... ${lastPart}`;
      
      if (summary.length > 300) {
        summary = summary.substring(0, 297) + '...';
      }
    }

    // Extract meaningful keywords
    const commonWords = [
      'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 
      'of', 'with', 'by', 'is', 'was', 'were', 'are', 'am', 'be', 'been', 
      'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 
      'could', 'should', 'may', 'might', 'must', 'can'
    ];

    const words = cleanText.toLowerCase()
      .split(/\s+/)
      .filter(word => 
        word.length >= 4 && 
        !commonWords.includes(word.toLowerCase()) &&
        !word.match(/^\d+$/) &&
        word.match(/[a-z]/i)
      );

    const keywordCounts = {};
    words.forEach(word => {
      const cleanWord = word.replace(/[^a-z]/g, '');
      if (cleanWord.length >= 4) {
        keywordCounts[cleanWord] = (keywordCounts[cleanWord] || 0) + 1;
      }
    });

    const keywords = Object.keys(keywordCounts)
      .sort((a, b) => keywordCounts[b] - keywordCounts[a])
      .slice(0, 6);

    // Highlight keywords in summary
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      summary = summary.replace(regex, `<span class="keyword">${keyword}</span>`);
    });

    // Format final output
    let finalOutput = `
      <div class="summary-header">
        <i class="fas fa-file-contract"></i>
        <strong>Generated Summary</strong>
      </div>
      <div class="summary-text">${summary}</div>
    `;

    if (keywords.length > 0) {
      finalOutput += `
        <div class="keywords-section">
          <div class="keywords-title">
            <i class="fas fa-key"></i>
            <strong>Key Terms</strong>
          </div>
          <div class="keywords-list">${keywords.map(kw => `<span class="keyword-tag">${kw}</span>`).join('')}</div>
        </div>
      `;
    }

    // Add text statistics
    const wordCount = notes.split(/\s+/).filter(word => word.length > 0).length;
    const sentenceCount = sentences.length;
    
    finalOutput += `
      <div class="text-stats">
        <div class="stat-item">
          <i class="fas fa-font"></i>
          <span>${wordCount} words</span>
        </div>
        <div class="stat-item">
          <i class="fas fa-sentence"></i>
          <span>${sentenceCount} sentences</span>
        </div>
      </div>
    `;

    return simulateAPICall(finalOutput);
  }, []);

  const generateFlashcards = useCallback(async (content) => {
    const cleanContent = content.replace(/<[^>]*>/g, '');
    const sentences = cleanContent.split(/[.!?]+/).filter(s => s.trim().length > 20);
    const flashcards = [];
    
    // Generate 6 meaningful flashcards
    for (let i = 0; i < Math.min(6, sentences.length); i++) {
      const sentence = sentences[i].trim();
      if (sentence.length < 25) continue;

      const words = sentence.split(' ');
      
      // Create different types of flashcards
      if (i % 3 === 0 && words.length > 8) {
        // Fill in the blank
        const blankIndex = Math.floor(words.length / 2);
        const answer = words[blankIndex];
        const questionWords = [...words];
        questionWords[blankIndex] = '__________';
        flashcards.push({
          id: i,
          question: `Complete: "${questionWords.join(' ')}"`,
          answer: answer
        });
      } else if (i % 3 === 1) {
        // Definition question
        const keyTerm = words.find(word => word.length > 5) || words[3];
        flashcards.push({
          id: i + 10,
          question: `What is the significance of "${keyTerm}"?`,
          answer: sentence
        });
      } else {
        // General comprehension
        const mainIdea = words.slice(0, 4).join(' ');
        flashcards.push({
          id: i + 20,
          question: `Explain: "${mainIdea}"`,
          answer: sentence
        });
      }
    }

    // Ensure we have at least 3 flashcards
    if (flashcards.length < 3 && sentences.length > 0) {
      flashcards.push({
        id: 1,
        question: 'What is the main topic discussed?',
        answer: sentences[0]
      });
      if (sentences.length > 1) {
        flashcards.push({
          id: 2,
          question: 'What additional information is provided?',
          answer: sentences[1]
        });
      }
    }

    return simulateAPICall(flashcards, 1500);
  }, []);

  const generateQuiz = useCallback(async (flashcards) => {
    // Always generate 5 questions
    const selectedFlashcards = [...flashcards]
      .sort(() => 0.5 - Math.random())
      .slice(0, Math.min(5, flashcards.length));
    
    const questions = selectedFlashcards.map((flashcard, index) => {
      // Create plausible wrong answers from other flashcards
      const otherAnswers = flashcards
        .filter(f => f.id !== flashcard.id)
        .map(f => {
          // Take first few words from other answers
          const words = f.answer.split(' ');
          return words.slice(0, Math.min(4, words.length)).join(' ') + '...';
        })
        .slice(0, 3);

      // If not enough other answers, add generic ones
      while (otherAnswers.length < 3) {
        otherAnswers.push('Not specified in the text');
        otherAnswers.push('The context suggests otherwise');
        otherAnswers.push('This requires additional information');
      }

      const allOptions = [flashcard.answer, ...otherAnswers.slice(0, 3)]
        .sort(() => 0.5 - Math.random());
      
      return {
        id: index,
        question: flashcard.question,
        options: allOptions,
        correctAnswer: flashcard.answer
      };
    });
    
    return simulateAPICall(questions, 1000);
  }, []);

  return {
    generateSummary,
    generateFlashcards,
    generateQuiz
  };
};
