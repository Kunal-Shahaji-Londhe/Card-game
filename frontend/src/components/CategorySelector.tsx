import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { categoryInfo, Category } from '../data/questions';

interface CategorySelectorProps {
  selectedCategories: Category[];
  onToggle: (category: Category) => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategories,
  onToggle,
}) => {
  const { colors } = useTheme();

  const categories: Category[] = ['surface', 'deep', 'wild'];

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Choose Categories</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Select the types of questions you want to explore
      </Text>
      <View style={styles.categoriesContainer}>
        {categories.map((category) => {
          const info = categoryInfo[category];
          const isSelected = selectedCategories.includes(category);
          
          return (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryCard,
                {
                  backgroundColor: isSelected ? info.color : colors.card,
                  borderColor: info.color,
                },
              ]}
              onPress={() => onToggle(category)}
              activeOpacity={0.7}
            >
              <View style={styles.checkboxContainer}>
                <View
                  style={[
                    styles.checkbox,
                    {
                      backgroundColor: isSelected ? '#FFFFFF' : 'transparent',
                      borderColor: isSelected ? '#FFFFFF' : info.color,
                    },
                  ]}
                >
                  {isSelected && (
                    <Ionicons name="checkmark" size={16} color={info.color} />
                  )}
                </View>
              </View>
              <View style={styles.iconContainer}>
                <Ionicons
                  name={info.icon as any}
                  size={32}
                  color={isSelected ? '#FFFFFF' : info.color}
                />
              </View>
              <Text
                style={[
                  styles.categoryName,
                  { color: isSelected ? '#FFFFFF' : colors.text },
                ]}
              >
                {info.name}
              </Text>
              <Text
                style={[
                  styles.categoryDescription,
                  { color: isSelected ? 'rgba(255,255,255,0.8)' : colors.textSecondary },
                ]}
              >
                {info.description}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 20,
  },
  categoriesContainer: {
    gap: 12,
  },
  categoryCard: {
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    position: 'relative',
  },
  checkboxContainer: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 13,
  },
});
