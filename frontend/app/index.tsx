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
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { useTheme } from '../src/context/ThemeContext';
import { TutorialModal } from '../src/components/TutorialModal';

const { width } = Dimensions.get('window');
const FIRST_LAUNCH_KEY = 'conversation_cards_first_launch';

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [showTutorial, setShowTutorial] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Animations
  const cardRotation = useSharedValue(0);
  const cardScale = useSharedValue(1);
  const logoOpacity = useSharedValue(0);

  useEffect(() => {
    checkFirstLaunch();
    startAnimations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const checkFirstLaunch = async () => {
    try {
      const hasLaunched = await AsyncStorage.getItem(FIRST_LAUNCH_KEY);
      if (!hasLaunched) {
        setShowTutorial(true);
        await AsyncStorage.setItem(FIRST_LAUNCH_KEY, 'true');
      }
    } catch (error) {
      console.log('Error checking first launch:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const startAnimations = () => {
    logoOpacity.value = withTiming(1, { duration: 800 });
    cardRotation.value = withRepeat(
      withSequence(
        withTiming(5, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(-5, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
    cardScale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  };

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${cardRotation.value}deg` },
      { scale: cardScale.value },
    ],
  }));

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
  }));

  const handleStartGame = () => {
    router.push('/category-select');
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Animated.View style={[styles.loadingCard, cardAnimatedStyle, { backgroundColor: colors.primary }]}>
          <Ionicons name="chatbubbles" size={48} color="#FFFFFF" />
        </Animated.View>
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <TutorialModal visible={showTutorial} onClose={() => setShowTutorial(false)} />

      <Animated.View style={[styles.header, logoAnimatedStyle]}>
        <Animated.View style={[styles.logoContainer, cardAnimatedStyle]}>
          <View style={[styles.cardStack, { backgroundColor: colors.surface }]}>
            <View style={[styles.cardStackInner, { backgroundColor: colors.deep }]}>
              <View style={[styles.cardStackCore, { backgroundColor: colors.wild }]}>
                <Ionicons name="chatbubbles" size={40} color="#FFFFFF" />
              </View>
            </View>
          </View>
        </Animated.View>
        <Text style={[styles.title, { color: colors.text }]}>Conversation</Text>
        <Text style={[styles.titleAccent, { color: colors.primary }]}>Cards</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Spark meaningful conversations with friends
        </Text>
      </Animated.View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: colors.primary }]}
          onPress={handleStartGame}
          activeOpacity={0.8}
        >
          <Ionicons name="play" size={24} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>Start Game</Text>
        </TouchableOpacity>

        <View style={styles.secondaryButtonsRow}>
          <TouchableOpacity
            style={[styles.secondaryButton, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            onPress={() => router.push('/favorites')}
            activeOpacity={0.7}
          >
            <Ionicons name="heart" size={22} color={colors.accent} />
            <Text style={[styles.secondaryButtonText, { color: colors.text }]}>Favorites</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.secondaryButton, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            onPress={() => router.push('/settings')}
            activeOpacity={0.7}
          >
            <Ionicons name="settings" size={22} color={colors.icon} />
            <Text style={[styles.secondaryButtonText, { color: colors.text }]}>Settings</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.tutorialButton}
          onPress={() => setShowTutorial(true)}
        >
          <Ionicons name="help-circle-outline" size={20} color={colors.textSecondary} />
          <Text style={[styles.tutorialButtonText, { color: colors.textSecondary }]}>
            How to Play
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          Pass the phone, spark conversations
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  loadingCard: {
    width: 100,
    height: 140,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoContainer: {
    marginBottom: 24,
  },
  cardStack: {
    width: 90,
    height: 120,
    borderRadius: 16,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 6,
  },
  cardStackInner: {
    width: 80,
    height: 110,
    borderRadius: 14,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 6,
  },
  cardStackCore: {
    width: 70,
    height: 100,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: '300',
    letterSpacing: 1,
  },
  titleAccent: {
    fontSize: 42,
    fontWeight: '800',
    marginTop: -4,
  },
  subtitle: {
    fontSize: 16,
    marginTop: 12,
    textAlign: 'center',
  },
  buttonsContainer: {
    width: '100%',
    maxWidth: 320,
    gap: 16,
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
    fontSize: 20,
    fontWeight: '700',
  },
  secondaryButtonsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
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
  tutorialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 6,
  },
  tutorialButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 32,
  },
  footerText: {
    fontSize: 13,
    fontStyle: 'italic',
  },
});
