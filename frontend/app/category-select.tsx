import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/context/ThemeContext';
import { useGame } from '../src/context/GameContext';
import { CategorySelector } from '../src/components/CategorySelector';
import { Category } from '../src/data/questions';

export default function CategorySelectScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { setSelectedCategories, startGame } = useGame();
  const [selected, setSelected] = useState<Category[]>(['surface', 'deep', 'wild']);

  const toggleCategory = (category: Category) => {
    setSelected((prev) => {
      if (prev.includes(category)) {
        return prev.filter((c) => c !== category);
      }
      return [...prev, category];
    });
  };

  const handleStartGame = () => {
    if (selected.length === 0) {
      Alert.alert(
        'Select Categories',
        'Please select at least one category to start the game.',
        [{ text: 'OK' }]
      );
      return;
    }
    setSelectedCategories(selected);
    startGame();
    router.replace('/game');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: colors.card }]}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.icon} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>New Game</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <CategorySelector
          selectedCategories={selected}
          onToggle={toggleCategory}
        />

        <View style={styles.infoContainer}>
          <Ionicons name="information-circle" size={20} color={colors.textSecondary} />
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            {selected.length === 0
              ? 'Select at least one category'
              : `${selected.length} ${selected.length === 1 ? 'category' : 'categories'} selected`}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.startButton,
            {
              backgroundColor: selected.length > 0 ? colors.primary : colors.cardBorder,
            },
          ]}
          onPress={handleStartGame}
          disabled={selected.length === 0}
          activeOpacity={0.8}
        >
          <Ionicons name="play" size={24} color="#FFFFFF" />
          <Text style={styles.startButtonText}>Begin Journey</Text>
        </TouchableOpacity>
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
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  placeholder: {
    width: 44,
  },
  content: {
    flex: 1,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  infoText: {
    fontSize: 14,
  },
  footer: {
    padding: 16,
    paddingBottom: 32,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 16,
    gap: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
