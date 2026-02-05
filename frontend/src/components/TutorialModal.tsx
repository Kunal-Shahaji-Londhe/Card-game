import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

interface TutorialModalProps {
  visible: boolean;
  onClose: () => void;
}

const tutorialSteps = [
  {
    icon: 'list-circle',
    title: 'Select Categories',
    description: 'Choose from Surface, Deep, or Wild questions. Mix and match for the perfect vibe!',
  },
  {
    icon: 'hand-left',
    title: 'Tap to Draw',
    description: 'Tap the card to reveal a question. Flip it to discover what awaits you.',
  },
  {
    icon: 'people',
    title: 'Discuss & Pass',
    description: 'Answer the question, discuss with friends, then pass the phone to the next person.',
  },
];

const { width } = Dimensions.get('window');

export const TutorialModal: React.FC<TutorialModalProps> = ({ visible, onClose }) => {
  const { colors } = useTheme();
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const step = tutorialSteps[currentStep];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={[styles.overlay, { backgroundColor: colors.overlay }]}>
        <View style={[styles.modal, { backgroundColor: colors.card }]}>
          <View style={styles.header}>
            <Text style={[styles.welcomeText, { color: colors.textSecondary }]}>
              Welcome to
            </Text>
            <Text style={[styles.appName, { color: colors.primary }]}>
              Conversation Cards
            </Text>
          </View>

          <View style={[styles.iconCircle, { backgroundColor: colors.primary }]}>
            <Ionicons name={step.icon as any} size={48} color="#FFFFFF" />
          </View>

          <Text style={[styles.stepTitle, { color: colors.text }]}>
            {step.title}
          </Text>
          <Text style={[styles.stepDescription, { color: colors.textSecondary }]}>
            {step.description}
          </Text>

          <View style={styles.dotsContainer}>
            {tutorialSteps.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  {
                    backgroundColor:
                      index === currentStep ? colors.primary : colors.cardBorder,
                  },
                ]}
              />
            ))}
          </View>

          <View style={styles.buttonsContainer}>
            {currentStep > 0 ? (
              <TouchableOpacity
                style={[styles.button, styles.secondaryButton, { borderColor: colors.primary }]}
                onPress={handlePrev}
              >
                <Text style={[styles.secondaryButtonText, { color: colors.primary }]}>
                  Back
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={[styles.button, styles.secondaryButton, { borderColor: colors.textSecondary }]}
                onPress={onClose}
              >
                <Text style={[styles.secondaryButtonText, { color: colors.textSecondary }]}>
                  Skip
                </Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.button, styles.primaryButton, { backgroundColor: colors.primary }]}
              onPress={handleNext}
            >
              <Text style={styles.primaryButtonText}>
                {currentStep === tutorialSteps.length - 1 ? "Let's Go!" : 'Next'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modal: {
    width: Math.min(width - 48, 360),
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeText: {
    fontSize: 14,
    marginBottom: 4,
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  stepTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  stepDescription: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButton: {
    elevation: 2,
  },
  secondaryButton: {
    borderWidth: 2,
    backgroundColor: 'transparent',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  secondaryButtonText: {
    fontWeight: '600',
    fontSize: 16,
  },
});
