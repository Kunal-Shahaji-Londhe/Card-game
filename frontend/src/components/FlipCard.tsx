import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { Question, categoryInfo } from '../data/questions';

interface FlipCardProps {
  question: Question | null;
  isRevealed: boolean;
  onFlip: () => void;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = Math.min(width - 48, 350);
const CARD_HEIGHT = CARD_WIDTH * 1.4;

export const FlipCard: React.FC<FlipCardProps> = ({ question, isRevealed, onFlip }) => {
  const { colors } = useTheme();
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withTiming(isRevealed ? 180 : 0, {
      duration: 600,
      easing: Easing.out(Easing.cubic),
    });
  }, [isRevealed]);

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(rotation.value, [0, 180], [0, 180]);
    return {
      transform: [{ perspective: 1000 }, { rotateY: `${rotateY}deg` }],
      backfaceVisibility: 'hidden',
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(rotation.value, [0, 180], [180, 360]);
    return {
      transform: [{ perspective: 1000 }, { rotateY: `${rotateY}deg` }],
      backfaceVisibility: 'hidden',
    };
  });

  const getCategoryColor = () => {
    if (!question) return colors.primary;
    return categoryInfo[question.category].color;
  };

  const getCategoryIcon = () => {
    if (!question) return 'help-circle';
    return categoryInfo[question.category].icon as any;
  };

  return (
    <TouchableOpacity onPress={onFlip} activeOpacity={0.95}>
      <View style={[styles.container, { width: CARD_WIDTH, height: CARD_HEIGHT }]}>
        {/* Front of card */}
        <Animated.View
          style={[
            styles.card,
            frontAnimatedStyle,
            {
              backgroundColor: colors.card,
              borderColor: getCategoryColor(),
              width: CARD_WIDTH,
              height: CARD_HEIGHT,
            },
          ]}
        >
          <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor() }]}>
            <Ionicons name={getCategoryIcon()} size={20} color="#FFFFFF" />
            <Text style={styles.categoryText}>
              {question ? categoryInfo[question.category].name : 'Ready'}
            </Text>
          </View>
          <View style={styles.frontContent}>
            <Ionicons name="hand-left" size={48} color={getCategoryColor()} />
            <Text style={[styles.tapText, { color: colors.text }]}>Tap to Reveal</Text>
            <Text style={[styles.tapSubtext, { color: colors.textSecondary }]}>
              Get ready for a great conversation
            </Text>
          </View>
          <View style={[styles.cardDecoration, { backgroundColor: getCategoryColor() }]} />
        </Animated.View>

        {/* Back of card */}
        <Animated.View
          style={[
            styles.card,
            styles.cardBack,
            backAnimatedStyle,
            {
              backgroundColor: colors.card,
              borderColor: getCategoryColor(),
              width: CARD_WIDTH,
              height: CARD_HEIGHT,
            },
          ]}
        >
          <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor() }]}>
            <Ionicons name={getCategoryIcon()} size={20} color="#FFFFFF" />
            <Text style={styles.categoryText}>
              {question ? categoryInfo[question.category].name : ''}
            </Text>
          </View>
          <View style={styles.backContent}>
            <Text style={[styles.questionText, { color: colors.text }]}>
              {question?.text || ''}
            </Text>
          </View>
          <View style={[styles.cardDecoration, { backgroundColor: getCategoryColor() }]} />
        </Animated.View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  card: {
    position: 'absolute',
    borderRadius: 24,
    borderWidth: 3,
    padding: 24,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  cardBack: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  categoryText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
    textTransform: 'uppercase',
  },
  frontContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  tapText: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  tapSubtext: {
    fontSize: 14,
    textAlign: 'center',
  },
  backContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  questionText: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 32,
  },
  cardDecoration: {
    height: 4,
    borderRadius: 2,
    marginTop: 16,
  },
});
