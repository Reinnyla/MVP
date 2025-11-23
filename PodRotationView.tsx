import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePodRotationWithVacation, RotationSlot, VacationBlock } from '@/hooks/usePodRotationWithVacation';

interface PodRotationViewProps {
  podName: string;
  members: Array<{ id: string; name: string; familyId: string }>;
  vacationBlocks: VacationBlock[];
  rotationDates: Date[];
  onSlotPress?: (slot: RotationSlot) => void;
}

export default function PodRotationView({
  podName,
  members,
  vacationBlocks,
  rotationDates,
  onSlotPress,
}: PodRotationViewProps) {
  const {
    rotationSlots,
    stats,
    getVacationFamiliesForDate,
  } = usePodRotationWithVacation(members, vacationBlocks, rotationDates);

  const getStatusColor = (slot: RotationSlot) => {
    if (slot.vacationFamilies.length > 0) return '#F7F3FF'; // Vacation: light purple
    if (slot.assignedFamilyId) return '#E9F6EC'; // Filled: soft mint
    return '#FFEDE5'; // Empty: soft peach
  };

  const getStatusAccent = (slot: RotationSlot) => {
    if (slot.vacationFamilies.length > 0) return '#7E57C2'; // Vacation: purple
    if (slot.assignedFamilyId) return '#4CAF93'; // Filled: mint
    return '#FF7043'; // Empty: coral
  };

  const getStatusIcon = (slot: RotationSlot) => {
    if (slot.vacationFamilies.length > 0) return 'airplane';
    if (slot.assignedFamilyId) return 'checkmark-circle';
    return 'alert-circle';
  };

  const getAssignedFamilyName = (familyId: string | null) => {
    if (!familyId) return 'Unassigned';
    return members.find(m => m.familyId === familyId)?.name || 'Unknown';
  };

  return (
    <View style={styles.container}>
      {/* Header with Stats */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{podName} Rotations</Text>
          <Text style={styles.subtitle}>Vacation-aware hosting schedule</Text>
        </View>
        <View style={styles.statsBadge}>
          <Text style={styles.statsText}>{stats.filledSlots}/{stats.totalSlots}</Text>
        </View>
      </View>

      {/* Stats Cards */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.statsScroll}
      >
        <View style={[styles.statCard, { backgroundColor: '#E9F6EC' }]}>
          <Text style={styles.statLabel}>Filled Slots</Text>
          <Text style={[styles.statValue, { color: '#4CAF93' }]}>{stats.filledSlots}</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#FFEDE5' }]}>
          <Text style={styles.statLabel}>Unfilled</Text>
          <Text style={[styles.statValue, { color: '#FF7043' }]}>{stats.unfilled}</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#F7F3FF' }]}>
          <Text style={styles.statLabel}>On Vacation</Text>
          <Text style={[styles.statValue, { color: '#7E57C2' }]}>{stats.slotsWithVacations}</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#F7F3FF' }]}>
          <Text style={styles.statLabel}>Occupancy</Text>
          <Text style={[styles.statValue, { color: '#7E57C2' }]}>
            {Math.round(stats.occupancyRate)}%
          </Text>
        </View>
      </ScrollView>

      {/* Rotation Slots */}
      <ScrollView style={styles.slotsContainer}>
        {rotationSlots.map((slot, index) => {
          const vacationFamilies = getVacationFamiliesForDate(slot.date);
          const isVacationDay = vacationFamilies.length > 0;
          const isFilled = slot.assignedFamilyId !== null;

          return (
            <TouchableOpacity
              key={index}
              onPress={() => onSlotPress?.(slot)}
              style={[
                styles.slotCard,
                {
                  backgroundColor: getStatusColor(slot),
                  borderTopColor: getStatusAccent(slot),
                },
              ]}
              activeOpacity={0.7}
            >
              <View style={styles.slotContent}>
                {/* Date */}
                <View style={styles.slotDate}>
                  <Text style={styles.slotDateDay}>
                    {slot.date.toLocaleDateString('en-US', { weekday: 'short' })}
                  </Text>
                  <Text style={styles.slotDateNum}>{slot.date.getDate()}</Text>
                </View>

                {/* Info */}
                <View style={styles.slotInfo}>
                  <Text style={styles.slotLabel}>
                    {isVacationDay ? '🏖️ Vacation Day' : 'Hosting Slot'}
                  </Text>
                  <Text
                    style={[
                      styles.slotValue,
                      {
                        color: isVacationDay ? '#7E57C2' : (isFilled ? '#4CAF93' : '#FF7043'),
                      },
                    ]}
                  >
                    {isVacationDay
                      ? `${vacationFamilies.length} family/families away`
                      : getAssignedFamilyName(slot.assignedFamilyId)}
                  </Text>
                  {slot.reason && (
                    <Text style={styles.slotReason}>💡 {slot.reason}</Text>
                  )}
                </View>

                {/* Status Icon */}
                <View style={styles.slotIcon}>
                  <Ionicons
                    name={getStatusIcon(slot) as any}
                    size={24}
                    color={
                      isVacationDay ? '#7E57C2' : (isFilled ? '#4CAF93' : '#FF7043')
                    }
                  />
                </View>
              </View>

              {/* Available Families */}
              {slot.availableFamilies.length > 0 && !isVacationDay && (
                <View style={styles.availableFamilies}>
                  <Text style={styles.availableLabel}>
                    Available: {slot.availableFamilies.map(f => f.name).join(', ')}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDFB',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#666666',
  },
  statsBadge: {
    backgroundColor: '#E6D9F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statsText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#7E57C2',
  },
  statsScroll: {
    marginBottom: 16,
  },
  statCard: {
    borderRadius: 14,
    padding: 14,
    marginRight: 10,
    minWidth: 120,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  slotsContainer: {
    flex: 1,
  },
  slotCard: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 0,
    borderTopWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  slotContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  slotDate: {
    alignItems: 'center',
    marginRight: 12,
    paddingVertical: 4,
  },
  slotDateDay: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
  },
  slotDateNum: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  slotInfo: {
    flex: 1,
  },
  slotLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666666',
    marginBottom: 2,
  },
  slotValue: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    color: '#222222',
  },
  slotReason: {
    fontSize: 11,
    fontStyle: 'italic',
    color: '#999999',
  },
  slotIcon: {
    marginLeft: 8,
  },
  availableFamilies: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  availableLabel: {
    fontSize: 11,
    color: '#6B7280',
    fontStyle: 'italic',
  },
});