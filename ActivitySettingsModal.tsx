import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useActivitySettings, CompletionMode } from '@/hooks/useActivitySettings';

interface ActivitySettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

const completionModes = [
  {
    id: 'one_person' as CompletionMode,
    title: 'Any Person Can Complete',
    description: 'Only one person needs to mark activity complete',
    icon: 'person',
  },
  {
    id: 'extended_family_required' as CompletionMode,
    title: 'Extended Family Approval',
    description: 'Caregivers/family must mark as complete (less parent stress)',
    icon: 'people',
  },
  {
    id: 'parents_only' as CompletionMode,
    title: 'Parents Only',
    description: 'Only parents can mark activities as complete',
    icon: 'lock-closed',
  },
];

export default function ActivitySettingsModal({
  visible,
  onClose,
}: ActivitySettingsModalProps) {
  const {
    settings,
    updateSetting,
    resetToDefaults,
  } = useActivitySettings();

  const handleResetSettings = () => {
    Alert.alert(
      'Reset Settings',
      'Are you sure you want to reset all activity settings to defaults?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Reset',
          onPress: async () => {
            await resetToDefaults();
            Alert.alert('Success', 'Settings reset to defaults');
          },
          style: 'destructive',
        },
      ]
    );
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Activity Settings</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#111827" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          {/* Auto-Complete Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Auto-Complete Activities</Text>
                <Text style={styles.sectionDescription}>
                  Automatically mark activities complete at scheduled time
                </Text>
              </View>
              <Switch
                value={settings.autoComplete}
                onValueChange={(value) => updateSetting('autoComplete', value)}
                trackColor={{ false: '#E5E7EB', true: '#5856D620' }}
                thumbColor={settings.autoComplete ? '#5856D6' : '#D1D5DB'}
              />
            </View>

            {settings.autoComplete && (
              <View style={styles.infoBox}>
                <Ionicons name="information-circle" size={16} color="#3B82F6" />
                <Text style={styles.infoText}>
                  Activities will be automatically marked complete 5 minutes after their scheduled end time, if not already completed.
                </Text>
              </View>
            )}
          </View>

          {/* Completion Mode Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Who Can Mark Complete?</Text>
            <Text style={styles.sectionDescription}>
              Choose how activities need to be marked as complete
            </Text>

            <View style={styles.modesContainer}>
              {completionModes.map((mode) => (
                <TouchableOpacity
                  key={mode.id}
                  onPress={() => updateSetting('completionMode', mode.id)}
                  style={[
                    styles.modeCard,
                    settings.completionMode === mode.id && styles.modeCardActive,
                  ]}
                >
                  <View style={styles.modeContent}>
                    <View
                      style={[
                        styles.modeIcon,
                        settings.completionMode === mode.id && styles.modeIconActive,
                      ]}
                    >
                      <Ionicons
                        name={mode.icon as any}
                        size={20}
                        color={
                          settings.completionMode === mode.id ? '#FFFFFF' : '#5856D6'
                        }
                      />
                    </View>
                    <View style={styles.modeText}>
                      <Text style={styles.modeTitle}>{mode.title}</Text>
                      <Text style={styles.modeDescription}>{mode.description}</Text>
                    </View>
                  </View>
                  {settings.completionMode === mode.id && (
                    <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Notifications Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Notifications</Text>
                <Text style={styles.sectionDescription}>
                  Get notified when activities are completed
                </Text>
              </View>
              <Switch
                value={settings.notifyOnCompletion}
                onValueChange={(value) => updateSetting('notifyOnCompletion', value)}
                trackColor={{ false: '#E5E7EB', true: '#5856D620' }}
                thumbColor={settings.notifyOnCompletion ? '#5856D6' : '#D1D5DB'}
              />
            </View>
          </View>

          {/* Coverage Assignment Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Require Coverage Assignment</Text>
                <Text style={styles.sectionDescription}>
                  Require caregiver assignment before marking complete
                </Text>
              </View>
              <Switch
                value={settings.requireCoverageAssignment}
                onValueChange={(value) =>
                  updateSetting('requireCoverageAssignment', value)
                }
                trackColor={{ false: '#E5E7EB', true: '#5856D620' }}
                thumbColor={settings.requireCoverageAssignment ? '#5856D6' : '#D1D5DB'}
              />
            </View>

            {settings.requireCoverageAssignment && (
              <View style={styles.warningBox}>
                <Ionicons name="alert-circle" size={16} color="#F59E0B" />
                <Text style={styles.warningText}>
                  Activities without coverage assigned cannot be marked complete
                </Text>
              </View>
            )}
          </View>

          {/* Quick Presets */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Presets</Text>

            <TouchableOpacity
              style={styles.presetButton}
              onPress={() =>
                updateSetting('autoComplete', true)
                  .then(() => updateSetting('completionMode', 'one_person'))
                  .then(() =>
                    Alert.alert('Preset Applied', 'Settings optimized for relaxed mode')
                  )
              }
            >
              <View style={styles.presetIconContainer}>
                <Ionicons name="sunny" size={20} color="#F59E0B" />
              </View>
              <View style={styles.presetContent}>
                <Text style={styles.presetTitle}>Relaxed Mode</Text>
                <Text style={styles.presetDescription}>
                  Auto-complete on, anyone can mark complete
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.presetButton}
              onPress={() =>
                updateSetting('autoComplete', false)
                  .then(() => updateSetting('completionMode', 'extended_family_required'))
                  .then(() =>
                    Alert.alert('Preset Applied', 'Settings optimized for parent peace of mind')
                  )
              }
            >
              <View style={styles.presetIconContainer}>
                <Ionicons name="shield-checkmark" size={20} color="#10B981" />
              </View>
              <View style={styles.presetContent}>
                <Text style={styles.presetTitle}>Parent Peace of Mind</Text>
                <Text style={styles.presetDescription}>
                  Manual completion, caregivers must verify
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.presetButton}
              onPress={() =>
                updateSetting('autoComplete', true)
                  .then(() => updateSetting('completionMode', 'parents_only'))
                  .then(() =>
                    Alert.alert('Preset Applied', 'Settings optimized for parent control')
                  )
              }
            >
              <View style={styles.presetIconContainer}>
                <Ionicons name="lock-closed" size={20} color="#EF4444" />
              </View>
              <View style={styles.presetContent}>
                <Text style={styles.presetTitle}>Parent Control</Text>
                <Text style={styles.presetDescription}>
                  Auto-complete on, only parents can mark
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
            </TouchableOpacity>
          </View>

          {/* Reset Button */}
          <TouchableOpacity
            style={styles.resetButton}
            onPress={handleResetSettings}
          >
            <Ionicons name="refresh" size={16} color="#EF4444" />
            <Text style={styles.resetButtonText}>Reset to Defaults</Text>
          </TouchableOpacity>

          {/* Info Section */}
          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>ℹ️ How It Works</Text>
            <Text style={styles.infoContent}>
              <Text style={{ fontWeight: 'bold' }}>Auto-Complete:</Text> Automatically marks activities complete at their scheduled end time.
            </Text>
            <Text style={styles.infoContent}>
              <Text style={{ fontWeight: 'bold' }}>One Person:</Text> Any family member can mark activities complete.
            </Text>
            <Text style={styles.infoContent}>
              <Text style={{ fontWeight: 'bold' }}>Extended Family:</Text> Caregivers/family must verify completion (parents stay informed).
            </Text>
            <Text style={styles.infoContent}>
              <Text style={{ fontWeight: 'bold' }}>Parents Only:</Text> Only parent accounts can mark activities as complete.
            </Text>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.doneButton} onPress={onClose}>
            <Text style={styles.doneButtonText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  sectionDescription: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 12,
    gap: 10,
    marginTop: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: '#1E40AF',
    lineHeight: 16,
  },
  modesContainer: {
    gap: 12,
  },
  modeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  modeCardActive: {
    backgroundColor: '#F0F4FF',
    borderColor: '#5856D6',
  },
  modeContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  modeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeIconActive: {
    backgroundColor: '#5856D6',
  },
  modeText: {
    flex: 1,
  },
  modeTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  modeDescription: {
    fontSize: 11,
    color: '#6B7280',
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    padding: 12,
    gap: 10,
    marginTop: 12,
  },
  warningText: {
    flex: 1,
    fontSize: 12,
    color: '#92400E',
    lineHeight: 16,
  },
  presetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 12,
  },
  presetIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  presetContent: {
    flex: 1,
  },
  presetTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  presetDescription: {
    fontSize: 11,
    color: '#6B7280',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 8,
  },
  resetButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#EF4444',
  },
  infoSection: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  infoContent: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
    marginBottom: 8,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  doneButton: {
    backgroundColor: '#5856D6',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  doneButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
