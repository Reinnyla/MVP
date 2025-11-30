import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import BlockCategoriesGrid from '@/components/blocks/BlockCategoriesGrid';
import { BLOCK_CATEGORIES, BlockCategory } from '@/lib/block-system';

export default function BlockCategoriesScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<BlockCategory | null>(null);
  const [showInfoBox, setShowInfoBox] = useState(false);

  const handleSelectCategory = (category: BlockCategory) => {
    setSelectedCategory(category);
    // Navigate to templates screen and pass the selected category
    router.push({
      pathname: '/family/blocks/templates',
      params: { categoryId: category.id, categoryName: category.name },
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 16,
          paddingVertical: 16,
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: '#111827' }}>
              Rhythm Blocks
            </Text>
            <TouchableOpacity
              onPress={() => setShowInfoBox(!showInfoBox)}
              style={{
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: '#E5E7EB',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="information-circle" size={16} color="#6B7280" />
            </TouchableOpacity>
          </View>
          <Text style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>
            Choose a category to get started
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: '#F3F4F6',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="close" size={20} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* Expandable Info Box */}
      {showInfoBox && (
        <View style={{ paddingHorizontal: 16, paddingTop: 12 }}>
          <View
            style={{
              backgroundColor: '#F0FDF4',
              borderRadius: 12,
              padding: 12,
              borderLeftWidth: 3,
              borderLeftColor: '#10B981',
              marginBottom: 12,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
              <Ionicons name="information-circle" size={18} color="#10B981" />
              <Text style={{ flex: 1, fontSize: 12, color: '#065F46', lineHeight: 16 }}>
                Rhythm Blocks are the building blocks of your family's day. They represent anything your child needs to be at, do, or prepare for - whether it happens once or on a recurring schedule.
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Categories Grid */}
      <BlockCategoriesGrid
        categories={BLOCK_CATEGORIES}
        onSelectCategory={handleSelectCategory}
        selectedId={selectedCategory?.id}
      />

      {/* Bottom Action */}
      <View
        style={{
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
          paddingHorizontal: 16,
          paddingVertical: 16,
          gap: 12,
        }}
      >
        <TouchableOpacity
          disabled={!selectedCategory}
          onPress={() => selectedCategory && handleSelectCategory(selectedCategory)}
          style={{
            backgroundColor: selectedCategory ? '#3B82F6' : '#E5E7EB',
            borderRadius: 10,
            paddingVertical: 12,
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: '600',
              color: selectedCategory ? '#FFFFFF' : '#9CA3AF',
            }}
          >
            Continue with {selectedCategory?.name || 'Category'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            borderRadius: 10,
            paddingVertical: 12,
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#6B7280' }}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}