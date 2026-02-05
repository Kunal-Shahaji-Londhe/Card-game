import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../src/context/ThemeContext';
import { useEffect } from 'react';

export default function GameSummaryScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const params = useLocalSearchParams();
  const explored = parseInt(params.explored as string) || 0;

  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const numberScale = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 12 });
    opacity.value = withTiming(1, { duration: 500 });
    numberScale.value = withDelay(
      300,
      withSequence(
        withSpring(1.2, { damping: 8 }),
        withSpring(1, { damping: 12 })
      )
    );
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const numberStyle = useAnimatedStyle(() => ({
    transform: [{ scale: numberScale.value }],
  }));

  const handlePlayAgain = () => {
    router.replace('/category-select');
  };

  const handleGoHome = () => {
    router.replace('/');
  };

  const getMessage = () => {
    if (explored >= 20) return "Amazing session! You've explored so many questions!";
    if (explored >= 15) return 'Great conversations happening!';
    if (explored >= 10) return "You're getting into the deep stuff!";
    if (explored >= 5) return 'Nice start! Ready for more?';
    return 'Just warming up!';
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.View style={[styles.content, containerStyle]}>
        <View style={[styles.celebrationIcon, { backgroundColor: colors.primary }]}>
          <Ionicons name="trophy" size={64} color="#FFFFFF" />
        </View>

        <Text style={[styles.title, { color: colors.text }]}>Session Complete!</Text>

        <Animated.View style={numberStyle}>
          <Text style={[styles.number, { color: colors.primary }]}>{explored}</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            questions explored
          </Text>
        </Animated.View>

        <Text style={[styles.message, { color: colors.textSecondary }]}>
          {getMessage()}
        </Text>

        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <Ionicons name="chatbubbles" size={24} color={colors.surface} />
            <Text style={[styles.statValue, { color: colors.text }]}>
              {Math.round(explored * 2.5)}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Mins talking
            </Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <Ionicons name="heart" size={24} color={colors.accent} />
            <Text style={[styles.statValue, { color: colors.text }]}>
              {Math.round(explored * 0.3)}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Deep moments
            </Text>
          </View>
        </View>
      </Animated.View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: colors.primary }]}
          onPress={handlePlayAgain}
          activeOpacity={0.8}
        >
          <Ionicons name="refresh" size={24} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>Play Again</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryButton, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
          onPress={handleGoHome}
          activeOpacity={0.7}
        >
          <Ionicons name="home" size={22} color={colors.icon} />
          <Text style={[styles.secondaryButtonText, { color: colors.text }]}>Go Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  celebrationIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 24,
  },
  number: {
    fontSize: 72,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 4,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 24,
    fontStyle: 'italic',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 32,
  },
  statCard: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    minWidth: 100,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    marginTop: 2,
  },
  buttonsContainer: {
    gap: 12,
  },
  primaryButton: {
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
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
