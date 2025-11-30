import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const mockConflicts = [
  {
    id: '1',
    date: 'Wednesday, Oct 18',
    time: '3:10 PM',
    description: 'Emma school pickup (3:00 PM) conflicts with Lily dance class start (3:00 PM)',
    children: ['Emma', 'Lily'],
    severity: 'high',
    suggestion: 'Consider asking Sarah (Co-Parent) or creating a Pod for shared pickup',
  },
  {
    id: '2',
    date: 'Thursday, Oct 19',
    time: '4:45 PM',
    description: 'Emma soccer practice end (5:00 PM) overlaps with Lily pickup time (4:45 PM)',
    children: ['Emma', 'Lily'],
    severity: 'medium',
    suggestion: 'Schedule a 15-minute buffer or coordinate with another soccer parent',
  },
];

export default function CalendarConflictsScreen() {
  const router = useRouter();
  const hasConflicts = mockConflicts.length > 0;

  if (!hasConflicts) {
    return (
      <View style={{
        flex: 1,
        backgroundColor: '#F5F5F7',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 32,
      }}>
        <View style={{
          width: 120,
          height: 120,
          borderRadius: 60,
          backgroundColor: '#10B98120',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 24,
        }}>
          <Ionicons name="checkmark-circle" size={60} color="#10B981" />
        </View>
        <Text style={{
          fontSize: 32,
          marginBottom: 16,
        }}>
          🎉
        </Text>
        <Text style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: '#111827',
          marginBottom: 12,
          textAlign: 'center',
        }}>
          No Conflicts This Week!
        </Text>
        <Text style={{
          fontSize: 15,
          color: '#6B7280',
          textAlign: 'center',
          lineHeight: 22,
          marginBottom: 32,
        }}>
          Your family schedule is perfectly coordinated
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor: '#3B82F6',
            paddingVertical: 14,
            paddingHorizontal: 24,
            borderRadius: 12,
            alignItems: 'center',
          }}
        >
          <Text style={{
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: '600',
          }}>
            Edit Rhythm Blocks
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      <View style={{ padding: 16 }}>
        {/* Summary Card */}
        <View style={{
          backgroundColor: '#FEF3C7',
          borderRadius: 16,
          padding: 20,
          marginBottom: 20,
          borderLeftWidth: 4,
          borderLeftColor: '#F59E0B',
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
          }}>
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: '#F59E0B20',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}>
              <Ionicons name="alert-circle" size={24} color="#F59E0B" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: '#92400E',
              }}>
                {mockConflicts.length} Scheduling Conflicts
              </Text>
              <Text style={{
                fontSize: 13,
                color: '#92400E',
              }}>
                This week needs attention
              </Text>
            </View>
          </View>
          <Text style={{
            fontSize: 14,
            color: '#92400E',
            lineHeight: 20,
            marginBottom: 16,
          }}>
            We've identified scheduling conflicts that may need coverage or adjustment. Review each one below.
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: '#F59E0B',
              paddingVertical: 10,
              borderRadius: 10,
              alignItems: 'center',
            }}
          >
            <Text style={{
              color: '#FFFFFF',
              fontSize: 14,
              fontWeight: '600',
            }}>
              Resolve All Conflicts
            </Text>
          </TouchableOpacity>
        </View>

        {/* Conflicts List */}
        {mockConflicts.map((conflict, index) => (
          <View
            key={conflict.id}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              padding: 20,
              marginBottom: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            {/* Conflict Header */}
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 12,
            }}>
              <View style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: conflict.severity === 'high' ? '#FEE2E2' : '#FEF3C7',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              }}>
                <Ionicons
                  name={conflict.severity === 'high' ? 'warning' : 'alert-circle'}
                  size={20}
                  color={conflict.severity === 'high' ? '#DC2626' : '#F59E0B'}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: '#111827',
                  marginBottom: 2,
                }}>
                  {conflict.date}
                </Text>
                <Text style={{
                  fontSize: 13,
                  color: '#6B7280',
                }}>
                  Conflict at {conflict.time}
                </Text>
              </View>
              <View style={{
                backgroundColor: conflict.severity === 'high' ? '#FEE2E2' : '#FEF3C7',
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 12,
              }}>
                <Text style={{
                  fontSize: 11,
                  fontWeight: '600',
                  color: conflict.severity === 'high' ? '#DC2626' : '#F59E0B',
                  textTransform: 'uppercase',
                }}>
                  {conflict.severity}
                </Text>
              </View>
            </View>

            {/* Conflict Description */}
            <Text style={{
              fontSize: 14,
              color: '#374151',
              lineHeight: 20,
              marginBottom: 12,
            }}>
              {conflict.description}
            </Text>

            {/* Children Involved */}
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 12,
            }}>
              <Ionicons name="people" size={16} color="#6B7280" style={{ marginRight: 6 }} />
              <Text style={{
                fontSize: 13,
                color: '#6B7280',
              }}>
                Affects: {conflict.children.join(', ')}
              </Text>
            </View>

            {/* AI Suggestion */}
            <View style={{
              backgroundColor: '#F0F9FF',
              borderRadius: 12,
              padding: 14,
              marginBottom: 16,
              borderLeftWidth: 3,
              borderLeftColor: '#3B82F6',
            }}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 8,
              }}>
                <Ionicons name="sparkles" size={16} color="#3B82F6" style={{ marginRight: 6 }} />
                <Text style={{
                  fontSize: 13,
                  fontWeight: '600',
                  color: '#1E40AF',
                }}>
                  AI Suggestion
                </Text>
              </View>
              <Text style={{
                fontSize: 13,
                color: '#1E40AF',
                lineHeight: 18,
              }}>
                {conflict.suggestion}
              </Text>
            </View>

            {/* Actions */}
            <View style={{
              flexDirection: 'row',
              gap: 10,
            }}>
              <TouchableOpacity
                onPress={() => router.push('/family/care-studio' as any)}
                style={{
                  flex: 1,
                  backgroundColor: '#3B82F6',
                  paddingVertical: 10,
                  borderRadius: 10,
                  alignItems: 'center',
                }}
              >
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: 13,
                  fontWeight: '600',
                }}>
                  View Schedule
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  backgroundColor: '#F3F4F6',
                  paddingVertical: 10,
                  borderRadius: 10,
                  alignItems: 'center',
                }}
              >
                <Text style={{
                  color: '#111827',
                  fontSize: 13,
                  fontWeight: '600',
                }}>
                  Find Coverage
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Bottom Tip */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 16,
          padding: 20,
          marginBottom: 24,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 4,
          elevation: 2,
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
          }}>
            <View style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: '#10B98120',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}>
              <Ionicons name="bulb" size={18} color="#10B981" />
            </View>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: '#111827',
            }}>
              Pro Tip
            </Text>
          </View>
          <Text style={{
            fontSize: 14,
            color: '#6B7280',
            lineHeight: 20,
          }}>
            Set up Rhythm Blocks to automatically flag potential conflicts before they happen. This helps you plan ahead!
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
