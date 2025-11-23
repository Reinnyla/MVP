import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlockTemplate } from '@/lib/block-system';
import { useState, useMemo } from 'react';

interface BlockTemplateListProps {
  templates: BlockTemplate[];
  categoryName: string;
  categoryColor: string;
  onSelectTemplate: (template: BlockTemplate) => void;
  onSelectCustom: () => void;
  selectedId?: string;
}

export default function BlockTemplateList({
  templates,
  categoryName,
  categoryColor,
  onSelectTemplate,
  onSelectCustom,
  selectedId,
}: BlockTemplateListProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = useMemo(() => {
    if (!searchQuery.trim()) return templates;
    const query = searchQuery.toLowerCase();
    return templates.filter(t =>
      t.name.toLowerCase().includes(query) ||
      t.id.toLowerCase().includes(query)
    );
  }, [templates, searchQuery]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{categoryName}</Text>
        <Text style={styles.headerSubtitle}>Select a template or create custom</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color="#9CA3AF" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search templates..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close" size={18} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Templates */}
        {filteredTemplates.map((template) => {
          const isSelected = selectedId === template.id;
          return (
            <TouchableOpacity
              key={template.id}
              onPress={() => onSelectTemplate(template)}
              activeOpacity={0.7}
              style={[
                styles.templateCard,
                isSelected && styles.templateCardSelected,
              ]}
            >
              {/* Left Side: Icon */}
              <View
                style={[
                  styles.templateIcon,
                  { backgroundColor: `${template.color}20` },
                ]}
              >
                <Ionicons
                  name={template.icon as any}
                  size={24}
                  color={template.color}
                />
              </View>

              {/* Middle: Content */}
              <View style={styles.templateContent}>
                <Text style={styles.templateName}>{template.name}</Text>

                {/* Feature Chips */}
                <View style={styles.features}>
                  {template.requiresLocation && (
                    <View style={[styles.chip, { backgroundColor: `${template.color}15` }]}>
                      <Ionicons name="location" size={12} color={template.color} style={{ marginRight: 4 }} />
                      <Text style={[styles.chipText, { color: template.color }]}>Location</Text>
                    </View>
                  )}
                  {template.requiresTransportation && (
                    <View style={[styles.chip, { backgroundColor: `${template.color}15` }]}>
                      <Ionicons name="car" size={12} color={template.color} style={{ marginRight: 4 }} />
                      <Text style={[styles.chipText, { color: template.color }]}>Transport</Text>
                    </View>
                  )}
                  {template.requiresSupervision && (
                    <View style={[styles.chip, { backgroundColor: `${template.color}15` }]}>
                      <Ionicons name="eye" size={12} color={template.color} style={{ marginRight: 4 }} />
                      <Text style={[styles.chipText, { color: template.color }]}>Supervision</Text>
                    </View>
                  )}
                </View>
              </View>

              {/* Right: Selection Indicator */}
              {isSelected && (
                <View style={[styles.templateCheckmark, { backgroundColor: categoryColor }]}>
                  <Ionicons name="checkmark" size={18} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>
          );
        })}

        {/* Custom Block Tile */}
        <TouchableOpacity
          onPress={onSelectCustom}
          activeOpacity={0.7}
          style={styles.customBlockCard}
        >
          <View style={styles.customBlockIcon}>
            <Ionicons name="add-circle" size={32} color="#6B7280" />
          </View>
          <View style={styles.customBlockContent}>
            <Text style={styles.customBlockTitle}>Custom Block</Text>
            <Text style={styles.customBlockSubtitle}>Create your own from scratch</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
        </TouchableOpacity>

        {/* Empty State */}
        {filteredTemplates.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="search" size={48} color="#D1D5DB" />
            <Text style={styles.emptyStateText}>No templates found</Text>
            <Text style={styles.emptyStateSubtext}>Try a different search term</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 12,
    height: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchInput: {
    flex: 1,
    marginHorizontal: 8,
    fontSize: 14,
    color: '#111827',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  templateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  templateCardSelected: {
    backgroundColor: '#F0F9FF',
    borderColor: '#3B82F6',
    borderWidth: 2,
  },
  templateIcon: {
    width: 48,
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  templateContent: {
    flex: 1,
  },
  templateName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 6,
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  chipText: {
    fontSize: 10,
    fontWeight: '500',
  },
  templateCheckmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  customBlockCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
  },
  customBlockIcon: {
    marginRight: 12,
    marginLeft: 4,
  },
  customBlockContent: {
    flex: 1,
  },
  customBlockTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  customBlockSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 4,
  },
});
