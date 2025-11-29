import React from "react";

const NavigationTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: "notes", label: "Notes Summarizer" },
    { id: "quiz", label: "Quiz" },
    { id: "flashcards", label: "Flashcards" },
    { id: "progress", label: "Progress" }
  ];

  return (
    <nav>
      <div>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default NavigationTabs;
