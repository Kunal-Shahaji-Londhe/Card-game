import React, { createContext, useContext, useState, ReactNode } from 'react';
import { shuffle } from 'lodash';
import { questions, Question, Category } from '../data/questions';

interface GameContextType {
  selectedCategories: Category[];
  setSelectedCategories: (categories: Category[]) => void;
  currentDeck: Question[];
  currentIndex: number;
  initializeGame: () => void;
  nextCard: () => Question | null;
  skipCard: () => Question | null;
  isGameActive: boolean;
  startGame: () => void;
  endGame: () => void;
  questionsExplored: number;
  getCurrentCard: () => Question | null;
  resetGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>(['surface', 'deep', 'wild']);
  const [currentDeck, setCurrentDeck] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isGameActive, setIsGameActive] = useState(false);
  const [questionsExplored, setQuestionsExplored] = useState(0);

  const initializeGame = () => {
    const filteredQuestions = questions.filter(q => selectedCategories.includes(q.category));
    const shuffledDeck = shuffle(filteredQuestions);
    setCurrentDeck(shuffledDeck);
    setCurrentIndex(-1);
    setQuestionsExplored(0);
  };

  const startGame = () => {
    initializeGame();
    setIsGameActive(true);
    setCurrentIndex(0);
  };

  const getCurrentCard = (): Question | null => {
    if (currentIndex >= 0 && currentIndex < currentDeck.length) {
      return currentDeck[currentIndex];
    }
    return null;
  };

  const nextCard = (): Question | null => {
    let newIndex = currentIndex + 1;
    
    // If we've gone through all cards, reshuffle
    if (newIndex >= currentDeck.length) {
      const reshuffled = shuffle(currentDeck);
      setCurrentDeck(reshuffled);
      newIndex = 0;
    }
    
    setCurrentIndex(newIndex);
    setQuestionsExplored(prev => prev + 1);
    
    return currentDeck[newIndex] || null;
  };

  const skipCard = (): Question | null => {
    return nextCard();
  };

  const endGame = () => {
    setIsGameActive(false);
  };

  const resetGame = () => {
    setCurrentDeck([]);
    setCurrentIndex(-1);
    setIsGameActive(false);
    setQuestionsExplored(0);
  };

  return (
    <GameContext.Provider value={{
      selectedCategories,
      setSelectedCategories,
      currentDeck,
      currentIndex,
      initializeGame,
      nextCard,
      skipCard,
      isGameActive,
      startGame,
      endGame,
      questionsExplored,
      getCurrentCard,
      resetGame,
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
