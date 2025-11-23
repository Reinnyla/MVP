import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { usePods } from '@/hooks/usePods';

export default function PodOverviewScreen() {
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

  const filledSlots = pod.members?.length || 0;
  const totalSlots = pod.max_families;
  const fillPercentage = (filledSlots / totalSlots) * 100;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }} contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
      <View style={{ padding: 20 }}>
        {/* Premium Hero Card */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 4,
          elevation: 2,
          borderTopWidth: 3,
          borderTopColor: '#FF7043',
        }}>
          {/* Status Badge */}
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
            <View style={{
              backgroundColor: pod.status === 'active' ? '#E9F6EC' : '#FFF8F4',
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 20,
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <View style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: pod.status === 'active' ? '#4CAF93' : '#FF7043',
                marginRight: 6,
              }} />
              <Text style={{
                fontSize: 12,
                fontWeight: '600',
                color: pod.status === 'active' ? '#4CAF93' : '#FF7043',
                textTransform: 'capitalize',
              }}>
                {pod.status.toUpperCase()}
              </Text>
            </View>
            <View style={{ flex: 1 }} />
            {pod.visibility === 'private' && (
              <Ionicons name="lock-closed" size={16} color="#999999" />
            )}
          </View>

          {/* Pod Name & Type */}
          <Text style={{
            fontSize: 24,
            fontWeight: '700',
            color: '#222222',
            marginBottom: 8,
            lineHeight: 32,
          }}>
            {pod.name}
          </Text>

          {/* Description */}
          {pod.description && (
            <Text style={{
              fontSize: 14,
              color: '#555555',
              lineHeight: 20,
              marginBottom: 16,
            }}>
              {pod.description}
            </Text>
          )}

          {/* Key Stats Grid */}
          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
            {/* Members Stat */}
            <View style={{
              flex: 1,
              backgroundColor: '#FFEDE5',
              borderRadius: 12,
              padding: 12,
              alignItems: 'center',
            }}>
              <Text style={{ fontSize: 20, fontWeight: '700', color: '#FF7043', marginBottom: 4 }}>
                {filledSlots}/{totalSlots}
              </Text>
              <Text style={{ fontSize: 11, fontWeight: '500', color: '#666666', textAlign: 'center' }}>
                Members
              </Text>
            </View>

            {/* Age Ranges Stat */}
            <View style={{
              flex: 1,
              backgroundColor: '#E9F6EC',
              borderRadius: 12,
              padding: 12,
              alignItems: 'center',
            }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#4CAF93', marginBottom: 4 }}>
                {pod.age_ranges[0]}
              </Text>
              <Text style={{ fontSize: 11, fontWeight: '500', color: '#666666', textAlign: 'center' }}>
                Ages
              </Text>
            </View>

            {/* Trial Stat */}
            <View style={{
              flex: 1,
              backgroundColor: '#E6D9F5',
              borderRadius: 12,
              padding: 12,
              alignItems: 'center',
            }}>
              <Text style={{ fontSize: 20, fontWeight: '700', color: '#7E57C2', marginBottom: 4 }}>
                {pod.trial_period_days}d
              </Text>
              <Text style={{ fontSize: 11, fontWeight: '500', color: '#666666', textAlign: 'center' }}>
                Trial
              </Text>
            </View>
          </View>

          {/* Capacity Bar */}
          <View style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>Pod Capacity</Text>
              <Text style={{ fontSize: 12, fontWeight: '500', color: '#666666' }}>
                {fillPercentage.toFixed(0)}%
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
                width: `${fillPercentage}%`,
                backgroundColor: fillPercentage >= 100 ? '#FF7043' : '#4CAF93',
                borderRadius: 3,
              }} />
            </View>
          </View>
        </View>

        {/* Details Grid */}
        <View style={{ gap: 12, marginBottom: 16 }}>
          {/* Location & Type */}
          <View style={{ flexDirection: 'row', gap: 12 }}>
            {pod.location && (
              <View style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                padding: 16,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.04,
                shadowRadius: 2,
                elevation: 1,
              }}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
                  <Ionicons name="location" size={20} color="#FF7043" style={{ marginTop: 2 }} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, fontWeight: '500', color: '#999999', marginBottom: 4 }}>
                      Location
                    </Text>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                      {pod.anchor_spot || pod.location}
                    </Text>
                  </View>
                </View>
              </View>
            )}

            <View style={{
              flex: 1,
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.04,
              shadowRadius: 2,
              elevation: 1,
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
                <Ionicons name="leaf" size={20} color="#4CAF93" style={{ marginTop: 2 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, fontWeight: '500', color: '#999999', marginBottom: 4 }}>
                    Pod Type
                  </Text>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                    {pod.pod_type.replace(/-/g, ' ').toTitleCase()}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Visibility & Playdate */}
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{
              flex: 1,
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.04,
              shadowRadius: 2,
              elevation: 1,
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
                <Ionicons name="eye" size={20} color="#7E57C2" style={{ marginTop: 2 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, fontWeight: '500', color: '#999999', marginBottom: 4 }}>
                    Visibility
                  </Text>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                    {pod.visibility === 'private' ? 'Private' : 'Open'}
                  </Text>
                </View>
              </View>
            </View>

            <View style={{
              flex: 1,
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.04,
              shadowRadius: 2,
              elevation: 1,
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
                <Ionicons name="hand-left" size={20} color="#FF7043" style={{ marginTop: 2 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, fontWeight: '500', color: '#999999', marginBottom: 4 }}>
                    Playdate
                  </Text>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                    {pod.requires_playdate ? 'Required' : 'Optional'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Members Section */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 16,
          padding: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 4,
          elevation: 2,
          borderTopWidth: 3,
          borderTopColor: '#4CAF93',
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: '700',
              color: '#222222',
              flex: 1,
            }}>
              Pod Members
            </Text>
            <View style={{
              backgroundColor: '#E6D9F5',
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 12,
            }}>
              <Text style={{ fontSize: 12, fontWeight: '600', color: '#7E57C2' }}>
                {filledSlots}/{totalSlots}
              </Text>
            </View>
          </View>

          {pod.members?.map((member: any, idx: number) => (
            <View key={member.id} style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 14,
              borderBottomWidth: idx < (pod.members?.length - 1) ? 1 : 0,
              borderBottomColor: '#F0E8E5',
            }}>
              <View style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: '#FF7043',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#FFFFFF' }}>
                  {member.family.name.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                </Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 2 }}>
                  {member.family.name}
                </Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <View style={{
                    backgroundColor: member.status === 'active' ? '#E9F6EC' : '#FFF8F4',
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    borderRadius: 6,
                  }}>
                    <Text style={{
                      fontSize: 11,
                      fontWeight: '500',
                      color: member.status === 'active' ? '#4CAF93' : '#FF7043',
                      textTransform: 'capitalize',
                    }}>
                      {member.status}
                    </Text>
                  </View>
                  <Text style={{ fontSize: 12, color: '#999999' }}>
                    {member.role === 'host' ? '👑 Host' : 'Member'}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

String.prototype.toTitleCase = function() {
  return this.split(' ').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};