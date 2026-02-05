import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/context/ThemeContext';
import { useGame } from '../src/context/GameContext';
import { useFavorites } from '../src/context/FavoritesContext';
import { FlipCard } from '../src/components/FlipCard';
import { categoryInfo } from '../src/data/questions';

const { width } = Dimensions.get('window');
const MAX_QUESTIONS = 20;

export default function GameScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { getCurrentCard, nextCard, questionsExplored, endGame, isGameActive } = useGame();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [isRevealed, setIsRevealed] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(getCurrentCard());

  useEffect(() => {
    if (!isGameActive) {
      router.replace('/');
    } else {
      const card = getCurrentCard();
      if (card) {
        setCurrentQuestion(card);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isGameActive]);

  const handleFlip = () => {
    if (!isRevealed) {
      setIsRevealed(true);
    } else {
      // Get next card
      handleNextCard();
    }
  };

  const handleNextCard = () => {
    if (questionsExplored >= MAX_QUESTIONS) {
      handleEndGame();
      return;
    }
    setIsRevealed(false);
    setTimeout(() => {
      const next = nextCard();
      setCurrentQuestion(next);
    }, 300);
  };

  const handleSkip = () => {
    handleNextCard();
  };

  const handleToggleFavorite = () => {
    if (!currentQuestion) return;
    if (isFavorite(currentQuestion.id)) {
      removeFavorite(currentQuestion.id);
    } else {
      addFavorite(currentQuestion);
    }
  };

  const handleEndGame = () => {
    endGame();
    router.replace({
      pathname: '/game-summary',
      params: { explored: questionsExplored.toString() },
    });
  };

  const handleBack = () => {
    endGame();
    router.replace('/');
  };

  const progress = Math.min(questionsExplored / MAX_QUESTIONS, 1);
  const isCurrentFavorite = currentQuestion ? isFavorite(currentQuestion.id) : false;
  const categoryColor = currentQuestion ? categoryInfo[currentQuestion.category].color : colors.primary;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity
          style={[styles.headerButton, { backgroundColor: colors.card }]}
          onPress={handleBack}
        >
          <Ionicons name="close" size={24} color={colors.icon} />
        </TouchableOpacity>

        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.cardBorder }]}>
            <View
              style={[
                styles.progressFill,
                { backgroundColor: categoryColor, width: `${progress * 100}%` },
              ]}
            />
          </View>
          <Text style={[styles.progressText, { color: colors.textSecondary }]}>
            {questionsExplored}/{MAX_QUESTIONS}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.headerButton, { backgroundColor: colors.card }]}
          onPress={handleEndGame}
        >
          <Ionicons name="flag" size={22} color={colors.icon} />
        </TouchableOpacity>
      </View>

      <View style={styles.cardContainer}>
        <FlipCard
          question={currentQuestion}
          isRevealed={isRevealed}
          onFlip={handleFlip}
        />
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: colors.card }]}
          onPress={handleSkip}
        >
          <Ionicons name="play-skip-forward" size={24} color={colors.icon} />
          <Text style={[styles.actionText, { color: colors.text }]}>Skip</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.favoriteButton,
            {
              backgroundColor: isCurrentFavorite ? colors.accent : colors.card,
            },
          ]}
          onPress={handleToggleFavorite}
        >
          <Ionicons
            name={isCurrentFavorite ? 'heart' : 'heart-outline'}
            size={28}
            color={isCurrentFavorite ? '#FFFFFF' : colors.accent}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: colors.card }]}
          onPress={handleFlip}
        >
          <Ionicons name="refresh" size={24} color={colors.icon} />
          <Text style={[styles.actionText, { color: colors.text }]}>
            {isRevealed ? 'Next' : 'Flip'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.hintContainer}>
        <Text style={[styles.hintText, { color: colors.textSecondary }]}>
          {isRevealed
            ? 'Discuss this question, then tap Next or the card'
            : 'Tap the card to reveal your question'}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    flex: 1,
    marginHorizontal: 16,
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: '600',
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600',
  },
  favoriteButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  hintContainer: {
    paddingBottom: 32,
    alignItems: 'center',
  },
  hintText: {
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
