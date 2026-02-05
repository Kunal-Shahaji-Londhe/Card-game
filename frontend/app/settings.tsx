import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Switch,
  ScrollView,
  Linking,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/context/ThemeContext';
import { useFavorites } from '../src/context/FavoritesContext';

export default function SettingsScreen() {
  const router = useRouter();
  const { colors, isDark, toggleTheme } = useTheme();
  const { favorites, clearAllFavorites } = useFavorites();

  const handleClearData = () => {
    clearAllFavorites();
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
        <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            Appearance
          </Text>
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.primary }]}>
                  <Ionicons name={isDark ? 'moon' : 'sunny'} size={20} color="#FFFFFF" />
                </View>
                <View>
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Dark Mode
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    {isDark ? 'Dark theme enabled' : 'Light theme enabled'}
                  </Text>
                </View>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: colors.cardBorder, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </View>

        {/* Data Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            Data
          </Text>
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.accent }]}>
                  <Ionicons name="heart" size={20} color="#FFFFFF" />
                </View>
                <View>
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Saved Favorites
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    {favorites.length} {favorites.length === 1 ? 'question' : 'questions'} saved
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                style={[styles.viewButton, { backgroundColor: colors.background }]}
                onPress={() => router.push('/favorites')}
              >
                <Text style={[styles.viewButtonText, { color: colors.primary }]}>View</Text>
              </TouchableOpacity>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.cardBorder }]} />

            <TouchableOpacity
              style={styles.settingRow}
              onPress={handleClearData}
            >
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.wild }]}>
                  <Ionicons name="trash" size={20} color="#FFFFFF" />
                </View>
                <View>
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Clear All Data
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    Remove all favorites and preferences
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            About
          </Text>
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.surface }]}>
                  <Ionicons name="information" size={20} color="#FFFFFF" />
                </View>
                <View>
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Version
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    1.0.0
                  </Text>
                </View>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.cardBorder }]} />

            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.deep }]}>
                  <Ionicons name="chatbubbles" size={20} color="#FFFFFF" />
                </View>
                <View>
                  <Text style={[styles.settingLabel, { color: colors.text }]}>
                    Questions Available
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    105 unique conversation starters
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Credits */}
        <View style={styles.credits}>
          <Text style={[styles.creditsText, { color: colors.textSecondary }]}>
            Conversation Cards
          </Text>
          <Text style={[styles.creditsSubtext, { color: colors.textSecondary }]}>
            Spark meaningful conversations
          </Text>
        </View>
      </ScrollView>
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
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  settingDescription: {
    fontSize: 13,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginLeft: 68,
  },
  viewButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  viewButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  credits: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  creditsText: {
    fontSize: 16,
    fontWeight: '600',
  },
  creditsSubtext: {
    fontSize: 13,
    marginTop: 4,
  },
});
