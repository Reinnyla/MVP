import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { MultiFamilyCalendarView } from '@/components/calendar/MultiFamilyCalendarView';
import VacationManagementModal from '@/components/pods/VacationManagementModal';

const mockChildren = [
  {
    id: '1',
    name: 'Emma',
    age: 7,
    avatar: 'https://images.unsplash.com/photo-1595454916146-b8e8f3a3ae62?w=150&h=150&fit=crop&crop=face',
    school: { name: 'Riverside Elementary' },
  },
  {
    id: '2',
    name: 'Lily',
    age: 5,
    avatar: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=150&h=150&fit=crop&crop=face',
    school: { name: 'Sunshine Preschool' },
  },
];

const todaysEvents = [
  {
    id: '1',
    child: 'Emma',
    activity: 'School',
    time: '8:00 AM - 3:00 PM',
    location: 'Riverside Elementary',
    covered: true,
    type: 'school',
  },
  {
    id: '2',
    child: 'Emma',
    activity: 'Soccer Practice',
    time: '3:30 PM - 5:00 PM',
    location: 'Riverside Park',
    covered: true,
    type: 'activity',
  },
  {
    id: '3',
    child: 'Lily',
    activity: 'Preschool',
    time: '9:00 AM - 12:00 PM',
    location: 'Sunshine Preschool',
    covered: true,
    type: 'school',
  },
  {
    id: '4',
    child: 'Lily',
    activity: 'Dance Class',
    time: '4:00 PM - 5:00 PM',
    location: 'Studio 54',
    covered: false,
    type: 'activity',
  },
];

const mockUserPods = [
  {
    id: 'pod1',
    name: 'Smith Family Pod',
    members: ['Emma', 'Lily', 'John', 'Jane'],
    pod_type: 'family',
  },
  {
    id: 'pod2',
    name: 'Johnson Family Pod',
    members: ['Michael', 'Sarah', 'Tom'],
    pod_type: 'family',
  },
];
export default function CalendarTodayScreen() {
  const router = useRouter();
  const [vacationModalVisible, setVacationModalVisible] = useState(false);
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      <View style={{ padding: 16 }}>
        {/* Action Button */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
          <TouchableOpacity
            onPress={() => router.push('/family/blocks/categories')}
            style={{
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#10B981',
              borderRadius: 12,
              paddingVertical: 12,
              gap: 8,
            }}
          >
            <Ionicons name="add" size={22} color="#FFFFFF" />
            <Text style={{ color: '#FFFFFF', fontWeight: '600', fontSize: 16 }}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Calendar View */}
        <View
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <MultiFamilyCalendarView familyId="current-family" children={mockChildren} />
          <TouchableOpacity
            onPress={() => setVacationModalVisible(true)}
            style={{
              marginTop: 12,
              backgroundColor: '#3B82F6',
              paddingVertical: 10,
              borderRadius: 12,
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#FFFFFF', fontWeight: '600', fontSize: 16 }}>Manage Vacations</Text>
          </TouchableOpacity>
        </View>

        {/* Today's Events */}
        <View
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            padding: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 16,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: '#111827',
              }}
            >
              Today's Schedule
            </Text>
            <View
              style={{
                backgroundColor: '#3B82F620',
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 12,
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: '#3B82F6',
                }}
              >
                {todaysEvents.filter((e) => e.covered).length}/{todaysEvents.length} Covered
              </Text>
            </View>
          </View>

          {todaysEvents.map((event, index) => (
            <TouchableOpacity
              key={event.id}
              style={{
                backgroundColor: '#F8F9FA',
                borderRadius: 12,
                padding: 16,
                marginBottom: index < todaysEvents.length - 1 ? 12 : 0,
                borderLeftWidth: 4,
                borderLeftColor: event.type === 'school' ? '#10B981' : '#3B82F6',
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: '600',
                      color: '#111827',
                      marginBottom: 4,
                    }}
                  >
                    {event.activity}
                  </Text>
                  <Text
                    style={{
                      fontSize: 13,
                      color: '#6B7280',
                      marginBottom: 2,
                    }}
                  >
                    {event.child} • {event.time}
                  </Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="location" size={13} color="#9CA3AF" style={{ marginRight: 4 }} />
                    <Text
                      style={{
                        fontSize: 13,
                        color: '#9CA3AF',
                      }}
                    >
                      {event.location}
                    </Text>
                  </View>
                </View>
                <View
                  style={{
                    backgroundColor: event.covered ? '#D1FAE5' : '#FEE2E2',
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 12,
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons
                      name={event.covered ? 'checkmark' : 'alert-circle'}
                      size={14}
                      color={event.covered ? '#059669' : '#DC2626'}
                      style={{ marginRight: 4 }}
                    />
                    <Text
                      style={{
                        fontSize: 11,
                        fontWeight: '600',
                        color: event.covered ? '#059669' : '#DC2626',
                      }}
                    >
                      {event.covered ? 'Covered' : 'Need Coverage'}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <VacationManagementModal
        visible={vacationModalVisible}
        onClose={() => setVacationModalVisible(false)}
        userPods={mockUserPods}
      />
    </ScrollView>
  );
}