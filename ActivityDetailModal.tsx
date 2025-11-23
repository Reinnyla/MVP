import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Activity, CoverageAssignment } from '@/hooks/useFamilyActivities';
import { Avatar } from '@/components/ui/Avatar';

interface ActivityDetailModalProps {
  visible: boolean;
  activity: Activity | null;
  onClose: () => void;
  onMarkComplete?: (activityId: string) => void;
  onAddCoverage?: (activityId: string, coverage: CoverageAssignment) => void;
}

const mockCaregivers: CoverageAssignment[] = [
  {
    personId: 'p1',
    personName: 'Mom (Jessica)',
    personAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1e0?w=150&h=150&fit=crop&crop=face',
    relationship: 'parent',
  },
  {
    personId: 'p2',
    personName: 'Dad (Mike)',
    personAvatar: 'https://images.unsplash.com/photo-1507009073585-38f68d32b54b?w=150&h=150&fit=crop&crop=face',
    relationship: 'parent',
  },
  {
    personId: 'c1',
    personName: 'Sarah (Caregiver)',
    personAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    relationship: 'caregiver',
  },
  {
    personId: 'f1',
    personName: 'Grandma (Nancy)',
    personAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    relationship: 'family',
  },
];

export default function ActivityDetailModal({
  visible,
  activity,
  onClose,
  onMarkComplete,
  onAddCoverage,
}: ActivityDetailModalProps) {
  const [showCoverageOptions, setShowCoverageOptions] = useState(false);

  if (!activity) return null;

  const getCategoryIcon = (category: string) => {
    const iconMap: Record<string, string> = {
      school: 'book',
      activity: 'trophy',
      meal: 'restaurant',
      medical: 'medkit',
      other: 'help-circle',
    };
    return iconMap[category] || 'help-circle';
  };

  const getCategoryColor = (category: string) => {
    const colorMap: Record<string, string> = {
      school: '#3B82F6',
      activity: '#10B981',
      meal: '#F59E0B',
      medical: '#EF4444',
      other: '#8B5CF6',
    };
    return colorMap[category] || '#6B7280';
  };

  const handleMarkComplete = () => {
    if (onMarkComplete) {
      onMarkComplete(activity.id);
      Alert.alert('Success', `${activity.title} marked as complete!`);
      onClose();
    }
  };

  const handleSelectCoverage = (coverage: CoverageAssignment) => {
    if (onAddCoverage) {
      onAddCoverage(activity.id, coverage);
      setShowCoverageOptions(false);
      Alert.alert('Success', `Coverage assigned to ${coverage.personName}`);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View
              style={[
                styles.categoryIcon,
                { backgroundColor: getCategoryColor(activity.category) + '20' },
              ]}
            >
              <Ionicons
                name={getCategoryIcon(activity.category) as any}
                size={24}
                color={getCategoryColor(activity.category)}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.headerTitle}>{activity.title}</Text>
              <Text style={styles.headerSubtitle}>
                {activity.childName} • {activity.category.charAt(0).toUpperCase() + activity.category.slice(1)}
              </Text>
            </View>
          </View>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#111827" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          {/* Time Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Time</Text>
            <View style={styles.infoRow}>
              <Ionicons name="time" size={18} color="#3B82F6" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Start Time</Text>
                <Text style={styles.infoValue}>{activity.time}</Text>
              </View>
            </View>
            {activity.location && (
              <View style={styles.infoRow}>
                <Ionicons name="location" size={18} color="#3B82F6" />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Location</Text>
                  <Text style={styles.infoValue}>{activity.location}</Text>
                </View>
              </View>
            )}
          </View>

          {/* Description */}
          {activity.description && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.description}>{activity.description}</Text>
            </View>
          )}

          {/* Coverage Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Coverage</Text>
              {!showCoverageOptions && !activity.coverage && (
                <TouchableOpacity
                  onPress={() => setShowCoverageOptions(true)}
                  style={styles.addButton}
                >
                  <Ionicons name="add-circle" size={16} color="#5856D6" />
                  <Text style={styles.addButtonText}>Assign</Text>
                </TouchableOpacity>
              )}
            </View>

            {activity.coverage ? (
              <View style={styles.coverageCard}>
                <View style={styles.coverageHeader}>
                  <Avatar
                    uri={activity.coverage.personAvatar}
                    size={40}
                  />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.coverageName}>
                      {activity.coverage.personName}
                    </Text>
                    <Text style={styles.coverageRelation}>
                      {activity.coverage.relationship.charAt(0).toUpperCase() +
                        activity.coverage.relationship.slice(1)}
                    </Text>
                  </View>
                  <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                </View>
                <TouchableOpacity
                  onPress={() => setShowCoverageOptions(true)}
                  style={styles.changeButton}
                >
                  <Text style={styles.changeButtonText}>Change Coverage</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.noCoverageCard}>
                <Ionicons name="alert-circle" size={20} color="#F59E0B" />
                <Text style={styles.noCoverageText}>No coverage assigned</Text>
              </View>
            )}

            {showCoverageOptions && (
              <View style={styles.coverageOptions}>
                <Text style={styles.optionsTitle}>Select Coverage</Text>
                {mockCaregivers.map(caregiver => (
                  <TouchableOpacity
                    key={caregiver.personId}
                    onPress={() => handleSelectCoverage(caregiver)}
                    style={styles.coverageOption}
                  >
                    <Avatar
                      uri={caregiver.personAvatar}
                      size={36}
                    />
                    <View style={{ flex: 1, marginLeft: 10 }}>
                      <Text style={styles.optionName}>{caregiver.personName}</Text>
                      <Text style={styles.optionRelation}>
                        {caregiver.relationship.charAt(0).toUpperCase() +
                          caregiver.relationship.slice(1)}
                      </Text>
                    </View>
                    <Ionicons
                      name={
                        activity.coverage?.personId === caregiver.personId
                          ? 'checkmark-circle'
                          : 'ellipse-outline'
                      }
                      size={20}
                      color={
                        activity.coverage?.personId === caregiver.personId
                          ? '#10B981'
                          : '#D1D5DB'
                      }
                    />
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Priority Badge */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Priority</Text>
            <View
              style={[
                styles.priorityBadge,
                {
                  backgroundColor:
                    activity.priority === 'high'
                      ? '#FEE2E2'
                      : activity.priority === 'medium'
                        ? '#FEF3C7'
                        : '#DBEAFE',
                },
              ]}
            >
              <Text
                style={[
                  styles.priorityText,
                  {
                    color:
                      activity.priority === 'high'
                        ? '#DC2626'
                        : activity.priority === 'medium'
                          ? '#D97706'
                          : '#2563EB',
                  },
                ]}
              >
                {activity.priority.charAt(0).toUpperCase() + activity.priority.slice(1)}
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          {!activity.completed && (
            <TouchableOpacity
              style={styles.completeButton}
              onPress={handleMarkComplete}
            >
              <Ionicons name="checkmark" size={18} color="#FFFFFF" />
              <Text style={styles.completeButtonText}>Mark as Complete</Text>
            </TouchableOpacity>
          )}
          {activity.completed && (
            <View style={styles.completedBadge}>
              <Ionicons name="checkmark-circle" size={18} color="#10B981" />
              <Text style={styles.completedText}>Completed</Text>
            </View>
          )}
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
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  categoryIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#6B7280',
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
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
    textTransform: 'uppercase',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5856D6',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '600',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  coverageCard: {
    backgroundColor: '#F0F4FF',
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#5856D6',
  },
  coverageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  coverageName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  coverageRelation: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  changeButton: {
    paddingVertical: 8,
    alignItems: 'center',
  },
  changeButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5856D6',
  },
  noCoverageCard: {
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  noCoverageText: {
    fontSize: 13,
    color: '#D97706',
    fontWeight: '600',
  },
  coverageOptions: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
  },
  optionsTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  coverageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  optionName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
  },
  optionRelation: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  priorityBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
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
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10B981',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DBEAFE',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  completedText: {
    color: '#0284C7',
    fontSize: 14,
    fontWeight: '600',
  },
});
