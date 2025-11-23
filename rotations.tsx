import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { usePods } from '@/hooks/usePods';
import { usePodRotationWithVacation } from '@/hooks/usePodRotationWithVacation';
import { useState, useEffect } from 'react';
import PodRotationView from '@/components/pods/PodRotationView';

export default function PodRotationsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { pods } = usePods();
  const [viewMode, setViewMode] = useState<'simple' | 'vacation-aware'>('vacation-aware');

  const pod = pods.find(p => p.id === id);

  // Mock vacation blocks for demonstration
  const vacationBlocks = [
    { familyId: '1', startDate: new Date('2024-12-20'), endDate: new Date('2024-12-25'), reason: 'Holiday trip' },
    { familyId: '3', startDate: new Date('2024-12-28'), endDate: new Date('2024-12-31'), reason: 'Family visit' },
  ];

  // Mock rotation dates (next 8 weeks)
  const rotationDates = Array.from({ length: 8 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i * 7 + (7 - date.getDay()));
    return date;
  });

  const [rotationOrder, setRotationOrder] = useState([
    { family: 'Your Family', date: 'Next Week (Dec 14)', status: 'upcoming', committed: 3, total: 3 },
    { family: 'Family A', date: 'Dec 21', status: 'upcoming', committed: 2, total: 3 },
    { family: 'Family B', date: 'Dec 28', status: 'upcoming', committed: 3, total: 3 },
    { family: 'Family C', date: 'Jan 4', status: 'upcoming', committed: 1, total: 3 },
  ]);

  const [userRole] = useState('host'); // 'host', 'co-host', 'member'
  const [showBalanceMessage, setShowBalanceMessage] = useState(true);

  // Define hosting stats for display
  const hostingStats = [
    { icon: 'calendar', value: '4', label: 'Upcoming' },
    { icon: 'checkmark-circle', value: '12', label: 'Hosted' },
    { icon: 'time', value: '24h', label: 'Total Hours' },
  ];

  useEffect(() => {
    if (showBalanceMessage) {
      const timer = setTimeout(() => {
        setShowBalanceMessage(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [showBalanceMessage]);

  if (!pod) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F7' }}>
        <Ionicons name="alert-circle" size={48} color="#EF4444" />
        <Text style={{ fontSize: 18, color: '#6B7280', marginTop: 16 }}>Pod not found</Text>
      </View>
    );
  }

  const isHostOrCohost = userRole === 'host' || userRole === 'co-host';

  const handleManageRotation = () => {
    Alert.alert(
      'Manage Rotation',
      'Rotation management features:',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reorder Families',
          onPress: () => Alert.alert('Drag to Reorder', 'In a full implementation, you could drag families to reorder the hosting rotation')
        },
        {
          text: 'Edit Dates',
          onPress: () => Alert.alert('Edit Dates', 'You can change the hosting dates for each family')
        },
        {
          text: 'Add/Remove Families',
          onPress: () => Alert.alert('Manage Members', 'Add new families or remove families from the rotation')
        }
      ]
    );
  };

  const handleMarkCommitment = (familyIndex: number) => {
    Alert.alert(
      `${rotationOrder[familyIndex].family} - Session ${familyIndex + 1}`,
      'Select which children are committed to this session:',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: '0 Children',
          onPress: () => {
            const updated = [...rotationOrder];
            updated[familyIndex].committed = Math.max(0, updated[familyIndex].committed - 1);
            setRotationOrder(updated);
            if (updated[familyIndex].committed === 0) {
              Alert.alert(
                'No Children Committed',
                `You have removed all children from ${updated[familyIndex].family}'s session. Do you want to leave the pod?`,
                [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Leave Pod',
                    style: 'destructive',
                    onPress: () => {
                      // Placeholder for leaving pod logic
                      Alert.alert('Left Pod', `You have left the pod for ${updated[familyIndex].family}.`);
                    }
                  }
                ]
              );
            } else {
              Alert.alert('Updated', `${updated[familyIndex].family} commitment updated`);
            }
          }
        },
        {
          text: 'All Children',
          onPress: () => {
            const updated = [...rotationOrder];
            updated[familyIndex].committed = updated[familyIndex].total;
            setRotationOrder(updated);
            Alert.alert('Updated', `${updated[familyIndex].family} - All children committed!`);
          }
        }
      ]
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      {/* Header with View Toggle */}
      <View style={{
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 12,
        }}>
          <View>
            <Text style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: '#111827',
            }}>
              {pod?.name || 'Pod'} Rotations
            </Text>
            <Text style={{
              fontSize: 12,
              color: '#6B7280',
              marginTop: 2,
            }}>
              Manage hosting schedule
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
            <Ionicons name="chevron-back" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* View Mode Toggle */}
        <View style={{
          flexDirection: 'row',
          backgroundColor: '#F3F4F6',
          borderRadius: 10,
          padding: 2,
        }}>
          <TouchableOpacity
            onPress={() => setViewMode('simple')}
            style={{
              flex: 1,
              paddingVertical: 8,
              borderRadius: 8,
              backgroundColor: viewMode === 'simple' ? '#FFFFFF' : 'transparent',
              alignItems: 'center',
            }}
          >
            <Text style={{
              fontSize: 12,
              fontWeight: viewMode === 'simple' ? '600' : '500',
              color: viewMode === 'simple' ? '#5856D6' : '#6B7280',
            }}>
              Simple
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setViewMode('vacation-aware')}
            style={{
              flex: 1,
              paddingVertical: 8,
              borderRadius: 8,
              backgroundColor: viewMode === 'vacation-aware' ? '#FFFFFF' : 'transparent',
              alignItems: 'center',
            }}
          >
            <Text style={{
              fontSize: 12,
              fontWeight: viewMode === 'vacation-aware' ? '600' : '500',
              color: viewMode === 'vacation-aware' ? '#5856D6' : '#6B7280',
            }}>
              Vacation-Aware
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {viewMode === 'vacation-aware' ? (
        <PodRotationView
          podName={pod?.name || 'Pod'}
          members={(pod?.members || []).map((m, i) => ({
            id: String(i),
            name: m.name || `Family ${i + 1}`,
            familyId: m.familyId || String(i),
          }))}
          vacationBlocks={vacationBlocks}
          rotationDates={rotationDates}
          onSlotPress={(slot) => {
            Alert.alert(
              `Slot - ${slot.date.toLocaleDateString()}`,
              slot.assignedFamilyId 
                ? `Assigned to: ${pod?.members?.find(m => m.familyId === slot.assignedFamilyId)?.name || 'Unknown'}`
                : 'Unassigned slot',
              [
                { text: 'Close', style: 'cancel' },
                { text: 'Edit', onPress: () => Alert.alert('Edit', 'Editing this slot') }
              ]
            );
          }}
        />
      ) : (
        <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
          <View style={{ padding: 16 }}>
        {/* Hosting Stats */}
        <View style={{ marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827' }}>
              Your Rotation Stats
            </Text>
            {isHostOrCohost && (
              <TouchableOpacity
                onPress={handleManageRotation}
                style={{
                  backgroundColor: '#5856D6',
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 6,
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#FFFFFF' }}>
                  Manage
                </Text>
              </TouchableOpacity>
            )}
          </View>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            {hostingStats.map((stat, idx) => (
              <View key={idx} style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                padding: 14,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 6,
                borderWidth: 1,
                borderColor: '#E5E7EB',
              }}>
                <Ionicons name={stat.icon as any} size={18} color="#5856D6" style={{ marginBottom: 6 }} />
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 2 }}>
                  {stat.value}
                </Text>
                <Text style={{ fontSize: 11, fontWeight: '500', color: '#9CA3AF' }}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Rotation Order */}
        <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 12 }}>
          Hosting Order
        </Text>

        {rotationOrder.map((item, idx) => (
          <TouchableOpacity 
            key={idx}
            onPress={() => handleMarkCommitment(idx)}
            activeOpacity={0.7}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              marginBottom: 12,
              flexDirection: 'row',
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.12,
              shadowRadius: 10,
              elevation: 8,
              borderWidth: 1,
              borderColor: '#D1D5DB',
            }}>
            {/* Rotation Number */}
            <View style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: item.status === 'upcoming' && idx === 0 ? '#5856D6' : '#F3F4F6',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '700',
                color: item.status === 'upcoming' && idx === 0 ? '#FFFFFF' : '#6B7280',
              }}>
                {idx + 1}
              </Text>
            </View>

            {/* Family & Date */}
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 2 }}>
                {item.family}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 6 }}>
                <Ionicons name="calendar" size={12} color="#9CA3AF" />
                <Text style={{ fontSize: 12, color: '#6B7280' }}>
                  {item.date}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <View style={{
                  backgroundColor: item.committed >= item.total ? '#ECFDF5' : '#FEF3C7',
                  paddingHorizontal: 8,
                  paddingVertical: 2,
                  borderRadius: 4,
                }}>
                  <Text style={{
                    fontSize: 11,
                    fontWeight: '600',
                    color: item.committed >= item.total ? '#047857' : '#92400E',
                  }}>
                    {item.committed}/{item.total} Committed
                  </Text>
                </View>
                <Ionicons name="hand-left" size={14} color="#9CA3AF" />
              </View>
            </View>

            {/* Badge */}
            {idx === 0 && (
              <View style={{
                backgroundColor: '#ECFDF5',
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 6,
              }}>
                <Text style={{ fontSize: 11, fontWeight: '600', color: '#047857' }}>
                  NEXT
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}

        {/* Balance Info */}
        {showBalanceMessage && (
          <View style={{
            backgroundColor: '#F0FDF4',
            borderRadius: 12,
            padding: 14,
            marginTop: 8,
            flexDirection: 'row',
            gap: 10,
          }}>
            <Ionicons name="checkmark-circle" size={16} color="#047857" style={{ marginTop: 2 }} />
            <Text style={{ fontSize: 12, color: '#047857', flex: 1, lineHeight: 16 }}>
              ⚖️ Rotation is balanced! Each family is hosting equally.
            </Text>
          </View>
        )}
          </View>
        </ScrollView>
      )}
    </View>
  );
}