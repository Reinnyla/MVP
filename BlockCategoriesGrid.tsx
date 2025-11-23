import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlockCategory } from '@/lib/block-system';

interface BlockCategoriesGridProps {
  categories: BlockCategory[];
  onSelectCategory: (category: BlockCategory) => void;
  selectedId?: string;
}

export default function BlockCategoriesGrid({
  categories,
  onSelectCategory,
  selectedId,
}: BlockCategoriesGridProps) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.grid}>
        {categories.map((category) => {
          const isSelected = selectedId === category.id;
          return (
            <TouchableOpacity
              key={category.id}
              onPress={() => onSelectCategory(category)}
              activeOpacity={0.7}
              style={[
                styles.card,
                isSelected && styles.cardSelected,
                { borderColor: category.color, borderWidth: isSelected ? 2 : 1 },
              ]}
            >
              {/* Icon */}
              <View
                style={[
                  styles.iconContainer,
                  {
                    backgroundColor: `${category.color}20`,
                  },
                ]}
              >
                <Ionicons
                  name={category.icon as any}
                  size={28}
                  color={category.color}
                />
              </View>

              {/* Content */}
              <Text style={styles.categoryName} numberOfLines={1}>
                {category.name}
              </Text>
              <Text style={styles.description} numberOfLines={2}>
                {category.description}
              </Text>

              {/* Template Count */}
              <View
                style={[
                  styles.badge,
                  { backgroundColor: `${category.color}15` },
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    { color: category.color },
                  ]}
                >
                  {category.templates.length} templates
                </Text>
              </View>

              {/* Selection Indicator */}
              {isSelected && (
                <View style={[styles.checkmark, { backgroundColor: category.color }]}>
                  <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
    paddingVertical: 16,
    gap: 12,
  },
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  cardSelected: {
    backgroundColor: '#F9F5FF',
    shadowOpacity: 0.15,
    elevation: 5,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  description: {
    fontSize: 11,
    color: '#6B7280',
    lineHeight: 14,
    marginBottom: 10,
  },
  badge: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
