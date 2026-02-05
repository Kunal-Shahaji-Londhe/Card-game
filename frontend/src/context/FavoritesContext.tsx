import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Question } from '../data/questions';

interface FavoritesContextType {
  favorites: Question[];
  addFavorite: (question: Question) => void;
  removeFavorite: (questionId: string) => void;
  isFavorite: (questionId: string) => boolean;
  clearAllFavorites: () => void;
}

const FAVORITES_KEY = 'conversation_cards_favorites';

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Question[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const stored = await AsyncStorage.getItem(FAVORITES_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.log('Error loading favorites:', error);
    }
  };

  const saveFavorites = async (newFavorites: Question[]) => {
    try {
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    } catch (error) {
      console.log('Error saving favorites:', error);
    }
  };

  const addFavorite = (question: Question) => {
    const newFavorites = [...favorites, question];
    setFavorites(newFavorites);
    saveFavorites(newFavorites);
  };

  const removeFavorite = (questionId: string) => {
    const newFavorites = favorites.filter(q => q.id !== questionId);
    setFavorites(newFavorites);
    saveFavorites(newFavorites);
  };

  const isFavorite = (questionId: string): boolean => {
    return favorites.some(q => q.id === questionId);
  };

  const clearAllFavorites = async () => {
    setFavorites([]);
    try {
      await AsyncStorage.removeItem(FAVORITES_KEY);
    } catch (error) {
      console.log('Error clearing favorites:', error);
    }
  };

  return (
    <FavoritesContext.Provider value={{
      favorites,
      addFavorite,
      removeFavorite,
      isFavorite,
      clearAllFavorites,
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
