import { View, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { usePods } from '@/hooks/usePods';

export default function PodAnalyticsScreen() {
  const { id } = useLocalSearchParams();
  const { pods } = usePods();

  const pod = pods.find(p => p.id === id);

  if (!pod) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F7' }}>
        <Ionicons name="alert-circle" size={48} color="#EF4444" />
        <Text style={{ fontSize: 18, color: '#6B7280', marginTop: 16 }}>Pod not found</Text>
      </View>
    );
  }

  const keyMetrics = [
    { label: 'Sessions Held', value: '12', icon: 'play', color: '#7E57C2' },
    { label: 'Avg Attendance', value: '4.8/6', icon: 'people', color: '#4CAF93' },
    { label: 'Total Hours', value: '48', icon: 'time', color: '#FF7043' },
    { label: 'Satisfaction', value: '4.9★', icon: 'star', color: '#7E57C2' },
  ];

  const familyMetrics = [
    { name: 'Your Family', hosted: 3, attended: 11, balance: 92 },
    { name: 'Family A', hosted: 3, attended: 10, balance: 88 },
    { name: 'Family B', hosted: 3, attended: 12, balance: 95 },
    { name: 'Family C', hosted: 3, attended: 9, balance: 85 },
  ];

  const healthMetrics = [
    { metric: 'Engagement', score: 92, status: 'excellent' },
    { metric: 'Balance', score: 90, status: 'excellent' },
    { metric: 'Retention', score: 87, status: 'good' },
    { metric: 'Growth', score: 78, status: 'good' },
  ];

  const rotationStats = [
    { label: 'Hosting This Rotation', value: '2', icon: 'repeat', color: '#7E57C2' },
    { label: 'Hosting Next Rotation', value: '1', icon: 'calendar', color: '#FF7043' },
  ];
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20 }}>
        {/* Key Metrics Grid */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#222222', marginBottom: 12 }}>
            Key Metrics
          </Text>
          <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
            {keyMetrics.map((metric, idx) => (
              <View key={idx} style={{
                width: '48%',
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                padding: 14,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.04,
                shadowRadius: 2,
                elevation: 1,
                borderTopWidth: 3,
                borderTopColor: metric.color,
              }}>
                <View style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  backgroundColor: metric.color + '15',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 8,
                }}>
                  <Ionicons name={metric.icon as any} size={20} color={metric.color} />
                </View>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222', marginBottom: 2 }}>
                  {metric.value}
                </Text>
                <Text style={{ fontSize: 11, fontWeight: '500', color: '#999999' }}>
                  {metric.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Rotation Statistics */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#222222', marginBottom: 12 }}>
            Rotation Statistics
          </Text>

          <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
            {rotationStats.map((stat, idx) => (
              <View key={idx} style={{
                width: '48%',
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                padding: 14,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.04,
                shadowRadius: 2,
                elevation: 1,
                borderTopWidth: 3,
                borderTopColor: stat.color,
              }}>
                <View style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  backgroundColor: stat.color + '15',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 8,
                }}>
                  <Ionicons name={stat.icon as any} size={20} color={stat.color} />
                </View>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222', marginBottom: 2 }}>
                  {stat.value}
                </Text>
                <Text style={{ fontSize: 11, fontWeight: '500', color: '#999999' }}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Pod Health */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          padding: 16,
          marginBottom: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.04,
          shadowRadius: 2,
          elevation: 1,
          borderTopWidth: 3,
          borderTopColor: '#4CAF93',
        }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222', marginBottom: 12 }}>
            Pod Health Score
          </Text>

          {healthMetrics.map((item, idx) => (
            <View key={idx} style={{ marginBottom: idx < healthMetrics.length - 1 ? 14 : 0 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#222222' }}>
                  {item.metric}
                </Text>
                <Text style={{
                  fontSize: 13,
                  fontWeight: '700',
                  color: item.status === 'excellent' ? '#4CAF93' : '#FF7043',
                }}>
                  {item.score}%
                </Text>
              </View>
              <View style={{
                height: 6,
                backgroundColor: '#F0E8E5',
                borderRadius: 3,
                overflow: 'hidden',
              }}>
                <View style={{
                  height: '100%',
                  width: `${item.score}%`,
                  backgroundColor: item.status === 'excellent' ? '#4CAF93' : '#FF7043',
                }} />
              </View>
            </View>
          ))}
        </View>

        {/* Rotation Metrics */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          padding: 16,
          marginBottom: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 4,
          elevation: 2,
        }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 12 }}>
            Rotation Metrics
          </Text>
          <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
            {rotationStats.map((stat, idx) => (
              <View key={idx} style={{
                width: '48%',
                backgroundColor: '#F9FAFB',
                borderRadius: 12,
                padding: 14,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.04,
                shadowRadius: 2,
                elevation: 1,
              }}>
                <View style={{
                  width: 36,
                  height: 36,
                  borderRadius: 6,
                  backgroundColor: stat.color + '20',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 8,
                }}>
                  <Ionicons name={stat.icon as any} size={18} color={stat.color} />
                </View>
                <Text style={{ fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 2 }}>
                  {stat.value}
                </Text>
                <Text style={{ fontSize: 12, fontWeight: '500', color: '#6B7280' }}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Family Comparison */}
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222', marginBottom: 12 }}>
          Family Engagement
        </Text>

        {familyMetrics.map((family, idx) => (
          <View key={idx} style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 14,
            marginBottom: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.04,
            shadowRadius: 2,
            elevation: 1,
          }}>
            <View style={{ marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 }}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#222222' }}>
                  {family.name}
                </Text>
                <View style={{
                  backgroundColor: family.balance >= 90 ? '#E9F6EC' : '#FFF8F4',
                  paddingHorizontal: 8,
                  paddingVertical: 2,
                  borderRadius: 4,
                }}>
                  <Text style={{
                    fontSize: 11,
                    fontWeight: '600',
                    color: family.balance >= 90 ? '#4CAF93' : '#FF7043',
                  }}>
                    {family.balance}%
                  </Text>
                </View>
              </View>
              <Text style={{ fontSize: 12, color: '#666666' }}>
                Hosted {family.hosted} • Attended {family.attended}
              </Text>
            </View>

            <View style={{
              height: 4,
              backgroundColor: '#F0E8E5',
              borderRadius: 2,
              overflow: 'hidden',
            }}>
              <View style={{
                height: '100%',
                width: `${family.balance}%`,
                backgroundColor: '#FF7043',
              }} />
            </View>
          </View>
        ))}

        {/* Insights */}
        <View style={{
          backgroundColor: '#E9F6EC',
          borderRadius: 12,
          padding: 14,
          marginTop: 16,
          flexDirection: 'row',
          gap: 10,
          borderLeftWidth: 3,
          borderLeftColor: '#4CAF93',
        }}>
          <Text style={{ fontSize: 16 }}>✨</Text>
          <Text style={{ fontSize: 12, color: '#4CAF93', flex: 1, lineHeight: 16 }}>
            Your pod is thriving! Engagement is 92% and growing. Keep fostering this amazing community!
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}