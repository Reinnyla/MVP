import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { useManageVacation, useVacationPeriods, usePodRotationAnalytics } from '@/hooks/usePodCalendar';
import { sendVacationNotification } from '@/services/vacationNotificationService';

interface VacationManagementModalProps {
  visible: boolean;
  onClose: () => void;
  userPods: any[]; // Pass user pods data
  onVacationScheduled: () => void;
}

interface VacationConflict {
  date: string;
  podName: string;
  sessionType: string;
  conflictType: 'hosting' | 'attending';
  suggestedResolution: string;
}

export default function VacationManagementModal({
  visible,
  onClose,
  userPods,
  onVacationScheduled,
}: VacationManagementModalProps) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [selectedPods, setSelectedPods] = useState<string[]>([]);
  const [autoAdjustRotation, setAutoAdjustRotation] = useState(true);
  const [notifyPodMembers, setNotifyPodMembers] = useState(true);
  const [conflicts, setConflicts] = useState<VacationConflict[]>([]);
  const [showConflicts, setShowConflicts] = useState(false);

  const { data: existingVacations } = useVacationPeriods();
  const manageVacation = useManageVacation();

  // Analyze conflicts when dates change
  useEffect(() => {
    if (startDate && endDate && selectedPods.length > 0) {
      analyzeVacationConflicts();
    }
  }, [startDate, endDate, selectedPods]);

  const analyzeVacationConflicts = () => {
    // Mock conflict analysis
    const mockConflicts: VacationConflict[] = [];

    selectedPods.forEach(podId => {
      const pod = userPods.find(p => p.id === podId);
      if (!pod) return;

      // Check for hosting conflicts
      mockConflicts.push({
        date: '2024-07-12',
        podName: pod.name,
        sessionType: 'Date Night',
        conflictType: 'hosting',
        suggestedResolution: 'Swap hosting with Johnson Family (next available: July 19)',
      });
    });

    setConflicts(mockConflicts);
    setShowConflicts(mockConflicts.length > 0);
  };

  const togglePodSelection = (podId: string) => {
    setSelectedPods(prev => 
      prev.includes(podId)
        ? prev.filter(id => id !== podId)
        : [...prev, podId]
    );
  };

  const handleScheduleVacation = async () => {
    if (!startDate || !endDate) {
      Alert.alert('Missing Information', 'Please select start and end dates for your vacation.');
      return;
    }

    if (selectedPods.length === 0) {
      Alert.alert('No Pods Selected', 'Please select which pods will be affected by your vacation.');
      return;
    }

    try {
      await manageVacation.mutateAsync({
        startDate,
        endDate,
        reason: reason || 'Vacation',
        affectedPods: selectedPods,
      });

      if (notifyPodMembers) {
        try {
          await sendVacationNotification({
            startDate,
            endDate,
            reason: reason || 'Vacation',
            affectedPods: selectedPods,
          });
        } catch (notificationError) {
          console.warn('Failed to send vacation notification:', notificationError);
        }
      }

      onVacationScheduled();
      onClose();

      Alert.alert(
        'Vacation Scheduled! 🏖️',
        `Your vacation has been scheduled from ${new Date(startDate).toLocaleDateString()} to ${new Date(endDate).toLocaleDateString()}. Pod rotations have been automatically adjusted.`,
        [{ text: 'Perfect!', style: 'default' }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to schedule vacation. Please try again.');
    }
  };

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
        {/* Header */}
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: '#FFFFFF',
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
        }}>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#6B7280" />
          </TouchableOpacity>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
          }}>
            🏖️ Schedule Vacation
          </Text>
          <TouchableOpacity
            onPress={handleScheduleVacation}
            disabled={!startDate || !endDate || selectedPods.length === 0 || manageVacation.isPending}
            style={{
              backgroundColor: (startDate && endDate && selectedPods.length > 0) ? '#10B981' : '#E5E7EB',
              paddingHorizontal: 16,
              paddingVertical: 6,
              borderRadius: 16,
              opacity: manageVacation.isPending ? 0.5 : 1,
            }}
          >
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: (startDate && endDate && selectedPods.length > 0) ? '#FFFFFF' : '#9CA3AF',
            }}>
              {manageVacation.isPending ? 'Scheduling...' : 'Schedule'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={{ flex: 1 }}>
          <View style={{ padding: 16 }}>
            {/* Vacation Dates */}
            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              marginBottom: 24,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 12,
              }}>
                Vacation Dates
              </Text>

              <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: '#6B7280',
                    marginBottom: 6,
                  }}>
                    START DATE
                  </Text>
                  <TouchableOpacity
                    style={{
                      backgroundColor: '#F9FAFB',
                      borderWidth: 1,
                      borderColor: '#E5E7EB',
                      borderRadius: 8,
                      paddingHorizontal: 12,
                      paddingVertical: 12,
                      alignItems: 'center',
                    }}
                    onPress={() => {
                      // Mock date picker - in real app use DateTimePicker
                      setStartDate('2024-07-10');
                    }}
                  >
                    <Text style={{
                      fontSize: 14,
                      color: startDate ? '#111827' : '#9CA3AF',
                    }}>
                      {startDate ? new Date(startDate).toLocaleDateString() : 'Select Date'}
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: '#6B7280',
                    marginBottom: 6,
                  }}>
                    END DATE
                  </Text>
                  <TouchableOpacity
                    style={{
                      backgroundColor: '#F9FAFB',
                      borderWidth: 1,
                      borderColor: '#E5E7EB',
                      borderRadius: 8,
                      paddingHorizontal: 12,
                      paddingVertical: 12,
                      alignItems: 'center',
                    }}
                    onPress={() => {
                      // Mock date picker - in real app use DateTimePicker
                      setEndDate('2024-07-15');
                    }}
                  >
                    <Text style={{
                      fontSize: 14,
                      color: endDate ? '#111827' : '#9CA3AF',
                    }}>
                      {endDate ? new Date(endDate).toLocaleDateString() : 'Select Date'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={{
                fontSize: 12,
                fontWeight: '600',
                color: '#6B7280',
                marginBottom: 6,
              }}>
                REASON (OPTIONAL)
              </Text>
              <TextInput
                style={{
                  backgroundColor: '#F9FAFB',
                  borderWidth: 1,
                  borderColor: '#E5E7EB',
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  fontSize: 14,
                  color: '#111827',
                }}
                value={reason}
                onChangeText={setReason}
                placeholder="Summer vacation, business trip, etc."
                placeholderTextColor="#9CA3AF"
              />
            </View>

            {/* Affected Pods Selection */}
            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              marginBottom: 24,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 8,
              }}>
                Affected Pods ({selectedPods.length}/{userPods.length})
              </Text>
              <Text style={{
                fontSize: 12,
                color: '#6B7280',
                marginBottom: 16,
              }}>
                Select which pods will be affected by your vacation
              </Text>

              {userPods.map((pod) => {
                const isSelected = selectedPods.includes(pod.id);
                return (
                  <TouchableOpacity
                    key={pod.id}
                    onPress={() => togglePodSelection(pod.id)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: isSelected ? '#F0FDF4' : '#F9FAFB',
                      borderWidth: 1,
                      borderColor: isSelected ? '#BBF7D0' : '#E5E7EB',
                      borderRadius: 8,
                      padding: 12,
                      marginBottom: 8,
                    }}
                  >
                    <View style={{
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      backgroundColor: isSelected ? '#10B981' : '#E5E7EB',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 12,
                    }}>
                      {isSelected && (
                        <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                      )}
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={{
                        fontSize: 14,
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: 2,
                      }}>
                        {pod.name}
                      </Text>
                      <Text style={{
                        fontSize: 11,
                        color: '#6B7280',
                      }}>
                        {pod.pod_type.replace('-', ' ')} • {pod.members.length} families
                      </Text>
                    </View>

                    <Text style={{
                      fontSize: 10,
                      color: isSelected ? '#059669' : '#9CA3AF',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                    }}>
                      {isSelected ? 'Selected' : 'Select'}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Conflicts Alert */}
            {showConflicts && conflicts.length > 0 && (
              <View style={{
                backgroundColor: '#FEF3C7',
                borderWidth: 1,
                borderColor: '#FDE68A',
                borderRadius: 12,
                padding: 16,
                marginBottom: 24,
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 12,
                }}>
                  <Ionicons name="warning" size={20} color="#F59E0B" style={{ marginRight: 8 }} />
                  <Text style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#92400E',
                  }}>
                    Rotation Conflicts Detected
                  </Text>
                </View>

                {conflicts.map((conflict, index) => (
                  <View
                    key={index}
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: 8,
                      padding: 12,
                      marginBottom: index < conflicts.length - 1 ? 8 : 0,
                    }}
                  >
                    <Text style={{
                      fontSize: 14,
                      fontWeight: '600',
                      color: '#92400E',
                      marginBottom: 4,
                    }}>
                      {new Date(conflict.date).toLocaleDateString()} - {conflict.podName}
                    </Text>
                    <Text style={{
                      fontSize: 12,
                      color: '#6B7280',
                      marginBottom: 6,
                    }}>
                      {conflict.sessionType} ({conflict.conflictType === 'hosting' ? 'You are hosting' : 'You are attending'})
                    </Text>
                    <Text style={{
                      fontSize: 11,
                      color: '#059669',
                      fontStyle: 'italic',
                    }}>
                      💡 {conflict.suggestedResolution}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* Auto-Adjustment Settings */}
            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              marginBottom: 32,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 16,
              }}>
                Smart Adjustments
              </Text>

              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 16,
              }}>
                <View style={{ flex: 1, marginRight: 12 }}>
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '600',
                    color: '#111827',
                    marginBottom: 2,
                  }}>
                    Auto-Adjust Rotations
                  </Text>
                  <Text style={{
                    fontSize: 12,
                    color: '#6B7280',
                  }}>
                    Automatically reschedule hosting responsibilities
                  </Text>
                </View>
                <Switch
                  value={autoAdjustRotation}
                  onValueChange={setAutoAdjustRotation}
                  trackColor={{ false: '#E5E7EB', true: '#10B981' }}
                  thumbColor={autoAdjustRotation ? '#FFFFFF' : '#9CA3AF'}
                />
              </View>

              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
                <View style={{ flex: 1, marginRight: 12 }}>
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '600',
                    color: '#111827',
                    marginBottom: 2,
                  }}>
                    Notify Pod Members
                  </Text>
                  <Text style={{
                    fontSize: 12,
                    color: '#6B7280',
                  }}>
                    Send notification to other families about changes
                  </Text>
                </View>
                <Switch
                  value={notifyPodMembers}
                  onValueChange={setNotifyPodMembers}
                  trackColor={{ false: '#E5E7EB', true: '#10B981' }}
                  thumbColor={notifyPodMembers ? '#FFFFFF' : '#9CA3AF'}
                />
              </View>
            </View>

            {/* Existing Vacations */}
            {existingVacations && existingVacations.length > 0 && (
              <View style={{ marginBottom: 16 }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: '#111827',
                  marginBottom: 12,
                }}>
                  Upcoming Vacations
                </Text>

                {existingVacations.map((vacation) => (
                  <View
                    key={vacation.id}
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderWidth: 1,
                      borderColor: '#E5E7EB',
                      borderRadius: 12,
                      padding: 16,
                      marginBottom: 8,
                    }}
                  >
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 8,
                    }}>
                      <Text style={{
                        fontSize: 14,
                        fontWeight: '600',
                        color: '#111827',
                      }}>
                        {vacation.reason}
                      </Text>
                      <Text style={{
                        fontSize: 10,
                        color: '#9CA3AF',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                      }}>
                        Scheduled
                      </Text>
                    </View>
                    <Text style={{
                      fontSize: 12,
                      color: '#6B7280',
                      marginBottom: 4,
                    }}>
                      📅 {new Date(vacation.start_date).toLocaleDateString()} - {new Date(vacation.end_date).toLocaleDateString()}
                    </Text>
                    <Text style={{
                      fontSize: 11,
                      color: '#9CA3AF',
                    }}>
                      Affects {vacation.affected_pods.length} pod{vacation.affected_pods.length !== 1 ? 's' : ''}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}