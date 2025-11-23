import { View, Text, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { usePods } from '@/hooks/usePods';
import { TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';

export default function PodCalendarScreen() {
  const { id } = useLocalSearchParams();
  const { pods } = usePods();
  const [sessions, setSessions] = useState([
    { id: 1, name: 'After-School Play', date: 'Tomorrow, 3:30 PM', host: 'Family A', kids: 5, location: 'Central Park', type: 'pod-event', familyAttendance: { yourFamily: true, familyA: true, familyB: true, familyC: false } },
    { id: 2, name: 'Weekend Adventure', date: 'Sat, Dec 14 • 10:00 AM', host: 'Family B', kids: 4, location: 'Beach', type: 'pod-event', familyAttendance: { yourFamily: true, familyA: false, familyB: true, familyC: true } },
    { id: 3, name: 'Dinner & Play', date: 'Thu, Dec 19 • 5:00 PM', host: 'Your Family', kids: 6, location: 'Home', type: 'pod-event', familyAttendance: { yourFamily: true, familyA: true, familyB: true, familyC: false } },
    { id: 4, name: 'Movie Night', date: 'Fri, Dec 20 • 6:30 PM', host: 'Family C', kids: 5, location: 'Theater', type: 'pod-event', familyAttendance: { yourFamily: false, familyA: true, familyB: true, familyC: true } },
  ]);

  const pod = pods.find(p => p.id === id);

  if (!pod) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F7' }}>
        <Ionicons name="alert-circle" size={48} color="#EF4444" />
        <Text style={{ fontSize: 18, color: '#6B7280', marginTop: 16 }}>Pod not found</Text>
      </View>
    );
  }

  const handleCreateSession = () => {
    Alert.alert(
      'Create Pod Session',
      'Launching event creation flow...',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Create',
          onPress: () => {
            const newSession = {
              id: sessions.length + 1,
              name: 'New Pod Session',
              date: 'TBA',
              host: 'Your Family',
              kids: 0,
              location: pod.anchor_spot || pod.location,
              type: 'pod-event',
              familyAttendance: {}
            };

            setSessions([...sessions, newSession]);

            // Show child attendance modal (mock)
            Alert.alert(
              'Mark Child Attendance',
              'Select which children will attend this session',
              [
                { text: 'Not Attending', onPress: () => {
                  Alert.alert('❌ Marked as Not Attending', 'Your family will not attend this session');
                }},
                { text: 'Children Attending', onPress: () => {
                  Alert.alert(
                    '✅ RSVP Created!', 
                    'Your family is confirmed to attend. An RSVP event has been created in your calendar.'
                  );
                }}
              ]
            );
          }
        }
      ]
    );
  };

  // Map family keys to profile image URIs (example placeholders)
  const familyProfileImages: Record<string, string> = {
    yourFamily: 'https://example.com/images/yourFamily.png',
    familyA: 'https://example.com/images/familyA.png',
    familyB: 'https://example.com/images/familyB.png',
    familyC: 'https://example.com/images/familyC.png',
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20 }}>
        {/* Quick Stats with Create Button */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16, alignItems: 'flex-start' }}>
          <View style={{
            flex: 1,
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 14,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
          }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: '#FF7043', marginBottom: 4 }}>
              {sessions.length}
            </Text>
            <Text style={{ fontSize: 12, fontWeight: '500', color: '#666666' }}>
              Upcoming Sessions
            </Text>
          </View>

          <View style={{
            flex: 1,
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 14,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
          }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: '#4CAF93', marginBottom: 4 }}>
              12
            </Text>
            <Text style={{ fontSize: 12, fontWeight: '500', color: '#666666' }}>
              Past Sessions
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleCreateSession}
            style={{
              backgroundColor: '#FF7043',
              borderRadius: 12,
              padding: 14,
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: '#FF7043',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
            }}
          >
            <Ionicons name="add" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Upcoming Sessions */}
        <Text style={{ fontSize: 18, fontWeight: '700', color: '#222222', marginBottom: 12 }}>
          Upcoming Sessions
        </Text>

        {sessions.map((session, idx) => (
          <View key={session.id} style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 14,
            padding: 16,
            marginBottom: 12,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
            borderTopWidth: 3,
            borderTopColor: idx % 3 === 0 ? '#FF7043' : idx % 3 === 1 ? '#4CAF93' : '#7E57C2',
          }}>
            <View style={{ flexDirection: 'row', gap: 12, marginBottom: 12, alignItems: 'center' }}>
              <View style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: idx % 3 === 0 ? '#FFEDE5' : idx % 3 === 1 ? '#E9F6EC' : '#E6D9F5',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Ionicons 
                  name={idx % 3 === 0 ? 'play' : idx % 3 === 1 ? 'leaf' : 'utensils'} 
                  size={24} 
                  color={idx % 3 === 0 ? '#FF7043' : idx % 3 === 1 ? '#4CAF93' : '#7E57C2'} 
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222', marginBottom: 4 }}>
                  {session.name}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Ionicons name="calendar" size={14} color="#999999" />
                  <Text style={{ fontSize: 13, color: '#555555', fontWeight: '500' }}>
                    {session.date}
                  </Text>
                </View>
              </View>

              {session.host === 'Your Family' && (
                <View style={{
                  backgroundColor: '#FFEDE5',
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 8,
                }}>
                  <Text style={{ fontSize: 11, fontWeight: '700', color: '#FF7043' }}>
                    HOSTING
                  </Text>
                </View>
              )}

              {session.type === 'pod-event' && (
                <View style={{
                  backgroundColor: '#E6D9F5',
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 8,
                }}>
                  <Text style={{ fontSize: 11, fontWeight: '700', color: '#7E57C2' }}>
                    POD
                  </Text>
                </View>
              )}
            </View>

            <View style={{ flexDirection: 'row', gap: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F0E8E5', flexWrap: 'wrap' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Ionicons name="location" size={14} color="#999999" />
                <Text style={{ fontSize: 13, color: '#555555', fontWeight: '500' }}>
                  {session.location}
                </Text>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Ionicons name="people" size={14} color="#999999" />
                <Text style={{ fontSize: 13, color: '#555555', fontWeight: '500' }}>
                  {session.kids} kids
                </Text>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Ionicons name="person" size={14} color="#999999" />
                <Text style={{ fontSize: 13, color: '#555555', fontWeight: '500' }}>
                  {session.host}
                </Text>
              </View>
            </View>

            {/* Attendance Info */}
            <View style={{ marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F0E8E5' }}>
              <Text style={{ fontSize: 11, fontWeight: '600', color: '#999999', marginBottom: 8, textTransform: 'uppercase' }}>
                Family Attendance
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {Object.entries(session.familyAttendance)
                  .filter(([_, attending]) => attending)
                  .map(([family]) => (
                    <Image
                      key={family}
                      source={{ uri: familyProfileImages[family] || 'https://example.com/images/default.png' }}
                      style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: '#E6D9F5' }}
                      resizeMode="cover"
                    />
                  ))
                }
              </View>
            </View>
          </View>
        ))}

        {/* Availability Note */}
        <View style={{
          backgroundColor: '#FFF8F4',
          borderRadius: 12,
          padding: 14,
          marginTop: 8,
          flexDirection: 'row',
          gap: 10,
          borderLeftWidth: 3,
          borderLeftColor: '#FF7043',
        }}>
          <Ionicons name="information-circle" size={16} color="#FF7043" style={{ marginTop: 2 }} />
          <Text style={{ fontSize: 12, color: '#555555', flex: 1, lineHeight: 16 }}>
            💡 Pod sessions are private to your pod. When you create a session and mark your children's attendance, an RSVP event is created for you.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}