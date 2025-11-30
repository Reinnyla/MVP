import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import BlockTemplateList from '@/components/blocks/BlockTemplateList';
import { getCategoryById, BlockTemplate } from '@/lib/block-system';

export default function BlockTemplatesScreen() {
  const router = useRouter();
  const { categoryId, categoryName } = useLocalSearchParams();
  const [selectedTemplate, setSelectedTemplate] = useState<BlockTemplate | null>(null);

  const category = getCategoryById(categoryId as string);

  if (!category) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F7', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 16, color: '#6B7280' }}>Category not found</Text>
      </SafeAreaView>
    );
  }

  const handleSelectTemplate = (template: BlockTemplate) => {
    setSelectedTemplate(template);
    // Navigate to details screen with template info
    router.push({
      pathname: '/family/blocks/details',
      params: {
        categoryId: category.id,
        templateId: template.id,
        isCustom: 'false',
      },
    });
  };

  const handleSelectCustom = () => {
    // Navigate to details screen without a template (custom block)
    router.push({
      pathname: '/family/blocks/details',
      params: {
        categoryId: category.id,
        isCustom: 'true',
      },
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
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
          <Ionicons name="chevron-back" size={20} color="#6B7280" />
        </TouchableOpacity>
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827', flex: 1, marginLeft: 12 }}>
          {categoryName || category.name}
        </Text>
        <TouchableOpacity
          onPress={() => router.push('/family/blocks/categories')}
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

      {/* Template List */}
      <BlockTemplateList
        templates={category.templates}
        categoryName={category.name}
        categoryColor={category.color}
        onSelectTemplate={handleSelectTemplate}
        onSelectCustom={handleSelectCustom}
        selectedId={selectedTemplate?.id}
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
          disabled={!selectedTemplate}
          onPress={() => selectedTemplate && handleSelectTemplate(selectedTemplate)}
          style={{
            backgroundColor: selectedTemplate ? category.color : '#E5E7EB',
            borderRadius: 10,
            paddingVertical: 12,
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: '600',
              color: selectedTemplate ? '#FFFFFF' : '#9CA3AF',
            }}
          >
            Continue with {selectedTemplate?.name || 'Template'}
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
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#6B7280' }}>Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
