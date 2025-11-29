import React, { useState } from 'react';

const Flashcard = ({ card }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className={`flashcard ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
      <div className="flashcard-front">
        <p>{card.question}</p>
      </div>
      <div className="flashcard-back">
        <p>{card.answer}</p>
      </div>
    </div>
  );
};

export default Flashcard;