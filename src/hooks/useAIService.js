import { useCallback } from 'react';

export const useAIService = () => {
  const simulateAPICall = (data, delay = 1500) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data), delay);
    });
  };

  const generateSummary = useCallback(async (notes) => {
    if (!notes || notes.trim().length === 0) {
      return 'Please provide some text to summarize.';
    }

    // Clean and prepare the text
    const cleanText = notes.replace(/[^\w\s.,!?;:]/g, '');
    const sentences = cleanText.split(/[.!?]+/).filter(s => s.trim().length > 5);
    
    if (sentences.length === 0) {
      return 'Unable to generate summary from the provided text.';
    }

    // UNIVERSAL SUMMARIZATION LOGIC - works for any text
    let summary = '';
    
    // Strategy 1: For short texts (1-3 sentences), use the first sentence as base
    if (sentences.length <= 3) {
      summary = sentences[0].trim();
      if (!summary.endsWith('.') && !summary.endsWith('!') && !summary.endsWith('?')) {
        summary += '.';
      }
    } 
    // Strategy 2: For medium texts, combine key sentences
    else if (sentences.length <= 6) {
      const keySentences = [
        sentences[0], // First sentence (usually introduction)
        sentences[Math.floor(sentences.length / 2)], // Middle sentence
        sentences[sentences.length - 1] // Last sentence (often conclusion)
      ].filter(s => s && s.trim().length > 0);
      
      summary = keySentences.map(s => {
        let sentence = s.trim();
        if (!sentence.endsWith('.') && !sentence.endsWith('!') && !sentence.endsWith('?')) {
          sentence += '.';
        }
        return sentence;
      }).join(' ');
    }
    // Strategy 3: For long texts, create a true summary
    else {
      const firstSentence = sentences[0].trim();
      const lastSentence = sentences[sentences.length - 1].trim();
      
      // Extract main topic from first sentence
      const topicWords = firstSentence.split(' ').slice(0, 5).join(' ');
      
      // Create condensed summary
      summary = `The text discusses ${topicWords.toLowerCase()}. ${lastSentence}`;
      
      // Limit summary length
      if (summary.length > 200) {
        summary = summary.substring(0, 197) + '...';
      }
    }

    // UNIVERSAL KEYWORD EXTRACTION - works for any text
    const commonWords = [
      'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 
      'of', 'with', 'by', 'is', 'was', 'were', 'are', 'am', 'be', 'been', 
      'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 
      'could', 'should', 'may', 'might', 'must', 'can', 'it', 'she', 'he', 
      'they', 'we', 'you', 'i', 'me', 'my', 'your', 'his', 'her', 'their', 
      'our', 'its', 'that', 'this', 'these', 'those', 'what', 'which', 'who', 
      'whom', 'whose', 'when', 'where', 'why', 'how', 'all', 'any', 'both', 
      'each', 'few', 'more', 'most', 'other', 'some', 'such', 'no', 'nor', 
      'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very'
    ];

    const words = cleanText.toLowerCase()
      .split(/\s+/)
      .filter(word => 
        word.length > 3 && 
        !commonWords.includes(word.toLowerCase()) &&
        !word.match(/^\d+$/) &&
        word.match(/[a-z]/i) // Only words with letters
      );

    const keywordCounts = {};
    words.forEach(word => {
      const cleanWord = word.replace(/[^a-z]/g, '');
      if (cleanWord.length > 3) {
        keywordCounts[cleanWord] = (keywordCounts[cleanWord] || 0) + 1;
      }
    });

    const keywords = Object.keys(keywordCounts)
      .sort((a, b) => keywordCounts[b] - keywordCounts[a])
      .slice(0, 8)
      .filter(word => word.length > 3);

    // Highlight keywords in summary
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      summary = summary.replace(regex, `<span class="keyword">${keyword}</span>`);
    });

    // Format final output
    let finalOutput = `<strong>Summary:</strong> ${summary}`;

    if (keywords.length > 0) {
      finalOutput += `<br><br><strong>Key Terms:</strong> ${keywords.map(kw => `<span class="keyword">${kw}</span>`).join(', ')}`;
    }

    return simulateAPICall(finalOutput);
  }, []);

  const generateFlashcards = useCallback(async (content) => {
    const cleanContent = content.replace(/<[^>]*>/g, '');
    const sentences = cleanContent.split(/[.!?]+/).filter(s => s.trim().length > 10);
    const flashcards = [];
    
    // UNIVERSAL FLASHCARD GENERATION - works for any text
    for (let i = 0; i < Math.min(8, sentences.length); i++) {
      const sentence = sentences[i].trim();
      if (sentence.length < 15) continue;

      const words = sentence.split(' ');
      
      // Different flashcard types for variety
      if (words.length > 8) {
        // Type 1: Fill in the blank
        const blankIndex = Math.floor(words.length / 2);
        const answer = words[blankIndex];
        const questionWords = [...words];
        questionWords[blankIndex] = '__________';
        const question = `Complete: "${questionWords.join(' ')}"`;
        
        flashcards.push({
          id: i * 3,
          question: question,
          answer: answer
        });

        // Type 2: Main idea question
        const keyTerm = words.find(word => word.length > 5) || words[3];
        flashcards.push({
          id: i * 3 + 1,
          question: `What is mentioned about "${keyTerm}"?`,
          answer: sentence
        });

        // Type 3: Context question
        if (i > 0) {
          flashcards.push({
            id: i * 3 + 2,
            question: `What precedes the mention of "${words[0]}"?`,
            answer: sentences[i - 1] || 'Beginning of text'
          });
        }
      }
    }

    // Remove duplicates and ensure we have flashcards
    const uniqueFlashcards = [];
    const seenQuestions = new Set();
    
    flashcards.forEach(card => {
      if (!seenQuestions.has(card.question) && card.answer && card.question) {
        seenQuestions.add(card.question);
        uniqueFlashcards.push(card);
      }
    });

    // If no flashcards generated, create basic ones
    if (uniqueFlashcards.length === 0 && sentences.length > 0) {
      uniqueFlashcards.push({
        id: 1,
        question: 'What is the main topic of the text?',
        answer: sentences[0]
      });
      
      if (sentences.length > 1) {
        uniqueFlashcards.push({
          id: 2,
          question: 'What additional information is provided?',
          answer: sentences[1]
        });
      }
    }

    return simulateAPICall(uniqueFlashcards.slice(0, 6), 2000);
  }, []);

  const generateQuiz = useCallback(async (flashcards, count, difficulty) => {
    const selectedFlashcards = [...flashcards]
      .sort(() => 0.5 - Math.random())
      .slice(0, Math.min(count, flashcards.length));
    
    const questions = selectedFlashcards.map((flashcard, index) => {
      const otherAnswers = flashcards
        .filter(f => f.id !== flashcard.id)
        .map(f => f.answer.length > 50 ? f.answer.substring(0, 47) + '...' : f.answer)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
      
      const allOptions = [flashcard.answer, ...otherAnswers]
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
