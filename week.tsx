import { View, Text, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useState, useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import RhythmBlockCard from '@/components/blocks/RhythmBlockCard';
import DayViewTimeGrid from '@/components/blocks/DayViewTimeGrid';
import BlockConflictModal from '@/components/blocks/BlockConflictModal';
import { RhythmBlock, detectBlockConflicts, BlockConflict, getConflictForBlock } from '@/lib/block-system';
import { CATEGORY_COLORS, CATEGORY_ICONS, CALENDAR_CONFIG } from '@/lib/block-design-tokens';

const MOCK_CHILDREN = [
  { id: '1', name: 'Emma', age: 7 },
  { id: '2', name: 'Lily', age: 5 },
];

// Helper to create dates for today
const createBlockDate = (hours: number, minutes: number = 0) => {
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};

const MOCK_BLOCKS: RhythmBlock[] = [
  {
    id: 'block-1',
    title: 'School Day',
    childId: '1',
    category: 'school',
    start: createBlockDate(8, 0),
    end: createBlockDate(15, 0),
    source: 'parent',
    locationLabel: 'Riverside Elementary',
    needsTransport: true,
    colorHex: CATEGORY_COLORS.school,
    iconName: CATEGORY_ICONS.school,
  },
  {
    id: 'block-2',
    title: 'Soccer Practice',
    childId: '1',
    category: 'activities',
    start: createBlockDate(15, 30),
    end: createBlockDate(16, 30),
    source: 'parent',
    locationLabel: 'Riverside Park',
    needsTransport: true,
    colorHex: CATEGORY_COLORS.activities,
    iconName: CATEGORY_ICONS.activities,
  },
  {
    id: 'block-3',
    title: 'Preschool',
    childId: '2',
    category: 'school',
    start: createBlockDate(9, 0),
    end: createBlockDate(12, 0),
    source: 'parent',
    locationLabel: 'Sunshine Preschool',
    needsTransport: true,
    colorHex: CATEGORY_COLORS.school,
    iconName: CATEGORY_ICONS.school,
  },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

type ViewMode = 'month' | 'day';

// Mock parent calendar (external integrations)
const MOCK_PARENT_BLOCKS: RhythmBlock[] = [
  {
    id: 'parent-1',
    title: 'Team Meeting',
    childId: 'parent',
    category: 'appointments',
    start: createBlockDate(10, 0),
    end: createBlockDate(11, 30),
    source: 'parent',
    locationLabel: 'Office',
    colorHex: '#9CA3AF',
    iconName: 'briefcase',
  },
  {
    id: 'parent-2',
    title: 'Dentist Appointment',
    childId: 'parent',
    category: 'appointments',
    start: createBlockDate(14, 0),
    end: createBlockDate(14, 45),
    source: 'parent',
    locationLabel: 'City Dental',
    colorHex: '#9CA3AF',
    iconName: 'medical',
  },
];

export default function CalendarScreen() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [conflictModalVisible, setConflictModalVisible] = useState(false);
  const [selectedConflict, setSelectedConflict] = useState<BlockConflict | null>(null);

  const childrenMap = Object.fromEntries(MOCK_CHILDREN.map(c => [c.id, c.name]));
  childrenMap['parent'] = 'Mom/Dad';

  // Combine all family blocks (children + parents)
  const allFamilyBlocks = useMemo(() => {
    return [...MOCK_BLOCKS, ...MOCK_PARENT_BLOCKS];
  }, []);

  const conflicts = useMemo(() => {
    return detectBlockConflicts(allFamilyBlocks);
  }, [allFamilyBlocks]);

  const handleBlockPress = (block: RhythmBlock) => {
    const conflict = getConflictForBlock(block.id, conflicts);
    if (conflict) {
      setSelectedConflict(conflict);
      setConflictModalVisible(true);
    } else {
      console.log('Opening block detail:', block.id);
    }
  };

  const handleDayPress = (date: Date) => {
    setSelectedDate(date);
    setViewMode('day');
  };

  const getDayLabel = () => {
    if (!selectedDate) return '';
    return selectedDate.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  };

  const getMonthLabel = () => {
    const now = new Date();
    return now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={styles.headerTitle}>Calendar</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <TouchableOpacity
              onPress={() => {
                setCurrentMonth(new Date());
                setViewMode('month');
              }}
              style={styles.todayButton}
            >
              <Text style={styles.todayButtonText}>Today</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/family/blocks/categories')}
              style={styles.addButton}
            >
              <Ionicons name="add" size={20} color="#FFFFFF" />
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.headerSubtitle}>
          {viewMode === 'day' && getDayLabel()}
          {viewMode === 'month' && getMonthLabel()}
        </Text>
      </View>

      {/* Month/Day Toggle */}
      {viewMode === 'month' && (
        <View style={styles.monthNavigation}>
          <TouchableOpacity
            onPress={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))}
            style={styles.navButton}
          >
            <Ionicons name="chevron-back" size={20} color="#6B7280" />
          </TouchableOpacity>
          <Text style={styles.monthLabel}>{currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</Text>
          <TouchableOpacity
            onPress={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
            style={styles.navButton}
          >
            <Ionicons name="chevron-forward" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>
      )}

      {/* Day Header with Back Button */}
      {viewMode === 'day' && (
        <View style={styles.monthNavigation}>
          <TouchableOpacity
            onPress={() => { setViewMode('month'); setSelectedDate(null); }}
            style={styles.backButton}
          >
            <Ionicons name="chevron-back" size={20} color="#6B7280" />
            <Text style={{ fontSize: 14, color: '#6B7280', fontWeight: '600', marginLeft: 4 }}>Back</Text>
          </TouchableOpacity>
          <View style={{ flex: 1 }} />
        </View>
      )}

      {/* Content Area */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Month View (Default) */}
        {viewMode === 'month' && (
          <View style={styles.monthGrid}>
            <MonthViewCalendar
              currentMonth={currentMonth}
              blocks={allFamilyBlocks}
              onDayPress={handleDayPress}
            />
          </View>
        )}

        {/* Day View */}
        {viewMode === 'day' && selectedDate && (
          <View style={{ flex: 1 }}>
            <DayViewTimeGrid
              date={selectedDate}
              blocks={allFamilyBlocks}
              onBlockPress={handleBlockPress}
              childrenMap={childrenMap}
            />
          </View>
        )}
      </ScrollView>

      {/* Conflict Modal */}
      {selectedConflict && (
        <BlockConflictModal
          visible={conflictModalVisible}
          conflict={selectedConflict}
          childName={selectedConflict.blockIds.length > 0 ? childrenMap[allFamilyBlocks.find(b => selectedConflict.blockIds.includes(b.id))?.childId || ''] || 'Family' : 'Family'}
          onDismiss={() => setConflictModalVisible(false)}
          onViewDay={() => {
            setConflictModalVisible(false);
            setViewMode('day');
          }}
          onEditBlock={(blockId) => {
            setConflictModalVisible(false);
            console.log('Editing block:', blockId);
          }}
        />
      )}
    </SafeAreaView>
  );
}

// Enhanced month view component (like Google Calendar)
function MonthViewCalendar({ 
  currentMonth, 
  blocks, 
  onDayPress 
}: { 
  currentMonth: Date; 
  blocks: RhythmBlock[];
  onDayPress: (date: Date) => void;
}) {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();
  
  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getBlocksForDay = (day: number | null) => {
    if (!day) return [];
    const date = new Date(year, month, day);
    const dateStr = date.toISOString().split('T')[0];
    return blocks.filter(block => {
      const blockDateStr = new Date(block.start).toISOString().split('T')[0];
      return blockDateStr === dateStr;
    });
  };

  const isToday = (day: number | null) => {
    if (!day) return false;
    const today = new Date();
    return today.getDate() === day && 
           today.getMonth() === month && 
           today.getFullYear() === year;
  };

  return (
    <View style={styles.monthContainer}>
      <View style={styles.monthDayNames}>
        {dayNames.map(day => (
          <Text key={day} style={styles.dayName}>{day}</Text>
        ))}
      </View>
      {weeks.map((week, weekIdx) => (
        <View key={weekIdx} style={styles.monthWeek}>
          {week.map((day, dayIdx) => {
            const dayBlocks = getBlocksForDay(day);
            const isCurrentDay = isToday(day);
            
            return (
              <TouchableOpacity
                key={dayIdx}
                onPress={() => {
                  if (day) {
                    onDayPress(new Date(year, month, day));
                  }
                }}
                style={[
                  styles.monthDayCell,
                  isCurrentDay && styles.monthDayCellToday,
                ]}
              >
                <Text
                  style={[
                    styles.monthDayNumber,
                    isCurrentDay && styles.monthDayNumberToday,
                    !day && styles.monthDayNumberEmpty,
                  ]}
                >
                  {day}
                </Text>
                <View style={styles.monthDayEvents}>
                  {dayBlocks.slice(0, 2).map(block => (
                    <View
                      key={block.id}
                      style={[
                        styles.monthEventDot,
                        { backgroundColor: block.colorHex },
                      ]}
                    />
                  ))}
                  {dayBlocks.length > 2 && (
                    <Text style={styles.monthEventMore}>+{dayBlocks.length - 2}</Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  monthNavigation: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  monthLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  monthGrid: {
    padding: 16,
  },
  monthContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
  },
  monthDayNames: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
  },
  dayName: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    textAlign: 'center',
  },
  monthWeek: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  monthDayCell: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    padding: 6,
    justifyContent: 'space-between',
  },
  monthDayCellToday: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  monthDayNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  monthDayNumberToday: {
    color: '#FFFFFF',
  },
  monthDayNumberEmpty: {
    color: '#D1D5DB',
  },
  monthDayEvents: {
    flexDirection: 'row',
    gap: 2,
    alignItems: 'center',
    marginTop: 4,
  },
  monthEventDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  monthEventMore: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  navigation: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  navButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#3B82F6',
  },
  todayButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#3B82F6',
    gap: 4,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  childTabs: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  childTab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  childTabActive: {
    backgroundColor: '#3B82F6',
  },
  childTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  childTabTextActive: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  dayHeaderRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  dayHeader: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  dayHeaderToday: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  dayHeaderDay: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
  },
  dayHeaderDayToday: {
    color: '#FFFFFF',
  },
  dayHeaderDate: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginTop: 2,
  },
  dayHeaderDateToday: {
    color: '#FFFFFF',
  },
  dayColumnsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dayColumn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 6,
    minHeight: 250,
  },
  blockWrapper: {
    flex: 1,
    maxHeight: 60,
  },
  moreButton: {
    paddingVertical: 8,
    paddingHorizontal: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    alignItems: 'center',
  },
  moreButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
  },
});