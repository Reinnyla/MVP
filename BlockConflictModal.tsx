import { View, Text, TouchableOpacity, Modal, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlockConflict, RhythmBlock } from '@/lib/block-system';
import { CATEGORY_ICONS, formatBlockTime } from '@/lib/block-design-tokens';

interface BlockConflictModalProps {
  visible: boolean;
  conflict: BlockConflict | null;
  childName: string;
  onDismiss: () => void;
  onViewDay: () => void;
  onEditBlock: (blockId: string) => void;
}

export default function BlockConflictModal({
  visible,
  conflict,
  childName,
  onDismiss,
  onViewDay,
  onEditBlock,
}: BlockConflictModalProps) {
  if (!conflict) return null;

  const conflictingBlocks = conflict.conflictingBlocks;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onDismiss}
    >
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onDismiss} style={styles.closeButton}>
            <Ionicons name="chevron-down" size={24} color="#6B7280" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Schedule Conflict</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Alert Section */}
          <View style={styles.alertBox}>
            <View style={styles.alertIcon}>
              <Ionicons name="alert-circle" size={32} color="#DC2626" />
            </View>
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>
                Schedule Conflict for {childName}
              </Text>
              <Text style={styles.alertDescription}>
                These blocks overlap at the same time. Please resolve by rescheduling one of them.
              </Text>
            </View>
          </View>

          {/* Conflicting Blocks */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Overlapping Activities</Text>
            <View style={styles.blocksList}>
              {conflictingBlocks.map((block, index) => (
                <TouchableOpacity
                  key={block.id}
                  onPress={() => onEditBlock(block.id)}
                  activeOpacity={0.7}
                  style={[
                    styles.conflictBlockCard,
                    index > 0 && styles.conflictBlockCardBorder,
                  ]}
                >
                  <View
                    style={[
                      styles.blockIconContainer,
                      { backgroundColor: `${block.colorHex}20` },
                    ]}
                  >
                    <Ionicons
                      name={CATEGORY_ICONS[block.category] as any}
                      size={18}
                      color={block.colorHex}
                    />
                  </View>

                  <View style={styles.blockInfo}>
                    <Text style={styles.blockTitle}>{block.title}</Text>
                    <View style={styles.blockMeta}>
                      <Ionicons name="time" size={12} color="#6B7280" style={{ marginRight: 4 }} />
                      <Text style={styles.blockTime}>
                        {formatBlockTime(block.start, block.end)}
                      </Text>
                    </View>
                    {block.locationLabel && (
                      <View style={styles.blockMeta}>
                        <Ionicons name="location" size={12} color="#6B7280" style={{ marginRight: 4 }} />
                        <Text style={styles.blockLocation} numberOfLines={1}>
                          {block.locationLabel}
                        </Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.editArrow}>
                    <Ionicons name="chevron-forward" size={18} color="#D1D5DB" />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Suggestions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Suggestions</Text>
            <View style={styles.suggestionBox}>
              <Ionicons name="bulb" size={18} color="#F59E0B" />
              <View style={styles.suggestionContent}>
                <Text style={styles.suggestionTitle}>Reschedule one activity</Text>
                <Text style={styles.suggestionText}>
                  Try moving one to a different day or time to avoid overlap.
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            onPress={onViewDay}
            style={styles.buttonPrimary}
          >
            <Ionicons name="calendar" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.buttonPrimaryText}>View Day</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onDismiss}
            style={styles.buttonSecondary}
          >
            <Text style={styles.buttonSecondaryText}>Dismiss</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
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
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  closeButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  placeholder: {
    width: 36,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  alertBox: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#DC2626',
    flexDirection: 'row',
    gap: 12,
  },
  alertIcon: {
    marginTop: 2,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#7F1D1D',
    marginBottom: 4,
  },
  alertDescription: {
    fontSize: 13,
    color: '#991B1B',
    lineHeight: 18,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  blocksList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  conflictBlockCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  conflictBlockCardBorder: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  blockIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blockInfo: {
    flex: 1,
  },
  blockTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  blockMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  blockTime: {
    fontSize: 11,
    color: '#6B7280',
  },
  blockLocation: {
    fontSize: 11,
    color: '#6B7280',
  },
  editArrow: {
    marginLeft: 8,
  },
  suggestionBox: {
    backgroundColor: '#FFFBEB',
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
    flexDirection: 'row',
    gap: 12,
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#92400E',
    marginBottom: 2,
  },
  suggestionText: {
    fontSize: 12,
    color: '#B45309',
    lineHeight: 16,
  },
  actions: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  buttonPrimary: {
    backgroundColor: '#3B82F6',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPrimaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  buttonSecondary: {
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonSecondaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
});
