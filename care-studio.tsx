import {
  View,
  SafeAreaView,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const mockChildren = [
  {
    id: '1',
    name: 'Emma',
    age: 7,
    school: 'Riverside Elementary',
    avatar: '👧',
    interests: ['Soccer', 'Art', 'Reading'],
    todaySchedule: [
      { id: '1', title: 'School Day', time: '8:30 AM - 3:00 PM', location: 'Riverside Elementary', icon: 'school' },
      { id: '2', title: 'Soccer Practice', time: '4:00 PM - 5:00 PM', location: 'Community Field', icon: 'football' },
    ],
    latestReview: {
      provider: 'ABC Daycare',
      mood: 'Happy',
      moodEmoji: '😊',
      review: 'Emma had a wonderful day! She was very engaged during art time and created a beautiful painting.',
      activities: ['Art project', 'Outdoor play', 'Story time'],
    },
  },
  {
    id: '2',
    name: 'Lily',
    age: 5,
    school: 'Sunshine Preschool',
    avatar: '👧',
    interests: ['Dancing', 'Music', 'Painting'],
    todaySchedule: [
      { id: '1', title: 'Preschool', time: '9:00 AM - 12:00 PM', location: 'Sunshine Preschool', icon: 'school' },
    ],
    latestReview: {
      provider: 'Sunshine Preschool',
      mood: 'Very Happy',
      moodEmoji: '😄',
      review: 'Lily loved dance class today! She learned new moves and had fun with her friends.',
      activities: ['Dance class', 'Snack time', 'Music'],
    },
  },
];

export default function CareStudioScreen() {
  const router = useRouter();

  const handleAddChild = () => {
    // TODO: Implement add child flow
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#FFFFFF', '#F9FAFB']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View>
          <Text style={styles.headerTitle}>Care Studio</Text>
          <Text style={styles.headerSubtitle}>Manage your children's profiles</Text>
        </View>
        <TouchableOpacity 
          onPress={handleAddChild}
          style={styles.addButton}
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.yourChildrenTitle}>Your Children</Text>

        {mockChildren.map(child => (
          <TouchableOpacity
            key={child.id}
            onPress={() => router.push(`/(tabs)/family/child/${child.id}`)}
            activeOpacity={0.85}
            style={styles.cleanChildCard}
          >
            {/* Header Section */}
            <View style={styles.cleanCardHeader}>
              <View style={styles.childHeaderLeft}>
                <View style={styles.cleanAvatarCircle}>
                  <Text style={styles.cleanChildAvatar}>{child.avatar}</Text>
                </View>
                <View style={styles.childHeaderInfo}>
                  <Text style={styles.cleanChildName}>{child.name}</Text>
                  <Text style={styles.cleanChildMeta}>{child.age} years old • {child.school}</Text>
                </View>
              </View>
            </View>

            {/* Today's Schedule */}
            <View style={styles.cleanContentSection}>
              <Text style={styles.cleanSectionLabel}>Today's Schedule</Text>
              {child.todaySchedule.map((event, idx) => (
                <View key={event.id} style={{ marginBottom: idx < child.todaySchedule.length - 1 ? 10 : 12 }}>
                  <View style={styles.cleanScheduleItem}>
                    <View style={[styles.cleanScheduleIcon, { backgroundColor: event.icon === 'school' ? '#F0FDF4' : '#FEF3C7' }]}>
                      <Ionicons name={event.icon === 'school' ? 'school' : 'football'} size={14} color={event.icon === 'school' ? '#10B981' : '#F59E0B'} />
                    </View>
                    <View style={{ flex: 1, marginLeft: 10 }}>
                      <Text style={styles.cleanEventTitle}>{event.title}</Text>
                      <Text style={styles.cleanEventTime}>{event.time} • {event.location}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>

            {/* View Details Button */}
            <TouchableOpacity 
              style={styles.cleanViewDetailsButton}
              onPress={() => router.push(`/(tabs)/family/child/${child.id}?tab=overview`)}
            >
              <Text style={styles.cleanViewDetailsText}>View Details</Text>
              <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F1F3',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#5856D6',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5856D6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  yourChildrenTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 14,
  },
  cleanChildCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  cleanCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  childHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cleanAvatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cleanChildAvatar: {
    fontSize: 24,
  },
  childHeaderInfo: {
    flex: 1,
  },
  cleanChildName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  cleanChildMeta: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  cleanContentSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  cleanSectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginBottom: 10,
  },
  cleanScheduleItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cleanScheduleIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  cleanEventTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  cleanEventTime: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
  },
  cleanViewDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5856D6',
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 6,
  },
  cleanViewDetailsText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});