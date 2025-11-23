import { View, Text, ScrollView, TouchableOpacity, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, Button, colors, typography } from '@/components/ui';
import { CaregiverAvailability, TimeSlot, DayAvailability, AvailabilityStatus } from '@/lib/booking-types';

interface AvailabilityCalendarProps {
  caregiverId: string;
  availability: CaregiverAvailability;
  onUpdateAvailability: (availability: CaregiverAvailability) => void;
  bookedSlots?: { date: string; startTime: string; endTime: string }[]; // Existing bookings
}

export function AvailabilityCalendar({
  caregiverId,
  availability,
  onUpdateAvailability,
  bookedSlots = []
}: AvailabilityCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [showTimeSlotModal, setShowTimeSlotModal] = useState(false);
  const [showWeeklyScheduleModal, setShowWeeklyScheduleModal] = useState(false);
  const [selectedDayForWeekly, setSelectedDayForWeekly] = useState<keyof typeof availability.weeklySchedule>('monday');
  const [calendarView, setCalendarView] = useState<'month' | 'week'>('month');

  // Generate calendar days for current month
  const generateCalendarDays = () => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
    const startDate = new Date(firstDayOfMonth);
    startDate.setDate(startDate.getDate() - firstDayOfMonth.getDay());
    
    const days = [];
    const currentDate = new Date(startDate);
    
    for (let i = 0; i < 42; i++) { // 6 weeks
      days.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return days;
  };

  const getDayAvailability = (date: string): DayAvailability | null => {
    return availability.specificDates.find(d => d.date === date) || null;
  };

  const getWeeklyScheduleForDate = (date: string): TimeSlot[] => {
    const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase() as keyof typeof availability.weeklySchedule;
    return availability.weeklySchedule[dayOfWeek] || [];
  };

  const isDayBlocked = (date: string): boolean => {
    return availability.blackoutDates.includes(date);
  };

  const hasBookingsOnDay = (date: string): boolean => {
    return bookedSlots.some(slot => slot.date === date);
  };

  const getAvailabilityStatus = (date: string): 'available' | 'partial' | 'booked' | 'blocked' => {
    if (isDayBlocked(date)) return 'blocked';
    
    const dayAvailability = getDayAvailability(date);
    const weeklySlots = getWeeklyScheduleForDate(date);
    const relevantSlots = dayAvailability ? dayAvailability.timeSlots : weeklySlots;
    
    if (relevantSlots.length === 0) return 'blocked';
    
    const hasBookings = hasBookingsOnDay(date);
    const hasAvailableSlots = relevantSlots.some(slot => slot.status === 'available');
    
    if (hasBookings && hasAvailableSlots) return 'partial';
    if (hasBookings) return 'booked';
    if (hasAvailableSlots) return 'available';
    
    return 'blocked';
  };

  const handleDatePress = (date: string) => {
    setSelectedDate(date);
    setShowTimeSlotModal(true);
  };

  const handleBlockDay = (date: string) => {
    const updatedAvailability = {
      ...availability,
      blackoutDates: availability.blackoutDates.includes(date)
        ? availability.blackoutDates.filter(d => d !== date)
        : [...availability.blackoutDates, date]
    };
    onUpdateAvailability(updatedAvailability);
  };

  const calendarDays = generateCalendarDays();
  const today = new Date().toISOString().split('T')[0];

  return (
    <View className="flex-1">
      {/* Header Controls */}
      <View className="flex-row justify-between items-center p-4 bg-white">
        <View>
          <Text style={{
            fontSize: typography.fontSize.xl,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
          }}>
            Manage Availability
          </Text>
          <Text style={{
            fontSize: typography.fontSize.sm,
            color: colors.neutral[600],
          }}>
            Set your schedule and block out unavailable dates
          </Text>
        </View>

        <View className="flex-row space-x-2">
          <TouchableOpacity
            onPress={() => setShowWeeklyScheduleModal(true)}
            style={{
              paddingHorizontal: 12,
              paddingVertical: 8,
              backgroundColor: colors.primary[100],
              borderRadius: 8,
            }}
            activeOpacity={0.7}
          >
            <Text style={{
              fontSize: typography.fontSize.sm,
              fontWeight: typography.fontWeight.medium,
              color: colors.primary[700],
            }}>
              Weekly Schedule
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Calendar View Toggle */}
      <View className="flex-row mx-4 mb-4">
        <View className="flex-row bg-gray-100 rounded-lg p-1">
          <TouchableOpacity
            onPress={() => setCalendarView('month')}
            style={{
              paddingVertical: 8,
              paddingHorizontal: 16,
              backgroundColor: calendarView === 'month' ? colors.neutral[0] : 'transparent',
              borderRadius: 6,
            }}
            activeOpacity={0.7}
          >
            <Text style={{
              fontSize: typography.fontSize.sm,
              fontWeight: typography.fontWeight.medium,
              color: calendarView === 'month' ? colors.neutral[900] : colors.neutral[600],
            }}>
              Month
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => setCalendarView('week')}
            style={{
              paddingVertical: 8,
              paddingHorizontal: 16,
              backgroundColor: calendarView === 'week' ? colors.neutral[0] : 'transparent',
              borderRadius: 6,
            }}
            activeOpacity={0.7}
          >
            <Text style={{
              fontSize: typography.fontSize.sm,
              fontWeight: typography.fontWeight.medium,
              color: calendarView === 'week' ? colors.neutral[900] : colors.neutral[600],
            }}>
              Week
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Calendar Grid */}
      <ScrollView className="flex-1 px-4">
        <Card style={{ padding: 16 }}>
          {/* Month Header */}
          <Text style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
            textAlign: 'center',
            marginBottom: 16,
          }}>
            {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </Text>

          {/* Day Labels */}
          <View className="flex-row mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <View key={day} className="flex-1 items-center">
                <Text style={{
                  fontSize: typography.fontSize.sm,
                  fontWeight: typography.fontWeight.medium,
                  color: colors.neutral[600],
                }}>
                  {day}
                </Text>
              </View>
            ))}
          </View>

          {/* Calendar Days */}
          <View className="flex-row flex-wrap">
            {calendarDays.map((day, index) => {
              const dateString = day.toISOString().split('T')[0];
              const isCurrentMonth = day.getMonth() === new Date().getMonth();
              const isToday = dateString === today;
              const isPast = new Date(dateString) < new Date(today);
              const availabilityStatus = getAvailabilityStatus(dateString);

              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => !isPast && handleDatePress(dateString)}
                  disabled={isPast}
                  style={{
                    width: `${100/7}%`,
                    aspectRatio: 1,
                    padding: 2,
                    opacity: isPast ? 0.3 : 1,
                  }}
                  activeOpacity={0.7}
                >
                  <View style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 8,
                    backgroundColor: 
                      availabilityStatus === 'available' ? colors.semantic.success + '20' :
                      availabilityStatus === 'partial' ? colors.semantic.warning + '20' :
                      availabilityStatus === 'booked' ? colors.semantic.error + '20' :
                      availabilityStatus === 'blocked' ? colors.neutral[200] :
                      'transparent',
                    borderWidth: isToday ? 2 : 0,
                    borderColor: isToday ? colors.primary[500] : 'transparent',
                  }}>
                    <Text style={{
                      fontSize: typography.fontSize.sm,
                      fontWeight: isToday ? typography.fontWeight.bold : typography.fontWeight.normal,
                      color: isCurrentMonth ? colors.neutral[900] : colors.neutral[400],
                    }}>
                      {day.getDate()}
                    </Text>
                    
                    {/* Status indicator */}
                    <View style={{
                      width: 6,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: 
                        availabilityStatus === 'available' ? colors.semantic.success :
                        availabilityStatus === 'partial' ? colors.semantic.warning :
                        availabilityStatus === 'booked' ? colors.semantic.error :
                        availabilityStatus === 'blocked' ? colors.neutral[500] :
                        'transparent',
                      marginTop: 2,
                    }} />
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </Card>

        {/* Legend */}
        <Card style={{ marginTop: 16, padding: 16 }}>
          <Text style={{
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.semibold,
            color: colors.neutral[900],
            marginBottom: 12,
          }}>
            Legend
          </Text>
          
          <View className="flex-row flex-wrap">
            {[
              { status: 'available', label: 'Available', color: colors.semantic.success },
              { status: 'partial', label: 'Partially Booked', color: colors.semantic.warning },
              { status: 'booked', label: 'Fully Booked', color: colors.semantic.error },
              { status: 'blocked', label: 'Blocked/Unavailable', color: colors.neutral[500] },
            ].map(item => (
              <View key={item.status} className="flex-row items-center mr-6 mb-2">
                <View style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: item.color,
                  marginRight: 6,
                }} />
                <Text style={{
                  fontSize: typography.fontSize.xs,
                  color: colors.neutral[600],
                }}>
                  {item.label}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Quick Actions */}
        <View className="mt-6 mb-8 space-y-3">
          <Button
            variant="outline"
            onPress={() => setShowWeeklyScheduleModal(true)}
          >
            <View className="flex-row items-center justify-center">
              <Ionicons name="calendar-outline" size={18} color={colors.primary[600]} />
              <Text style={{ marginLeft: 8 }}>Set Weekly Schedule</Text>
            </View>
          </Button>
          
          <Button
            variant="outline"
            onPress={() => {
              Alert.alert(
                'Bulk Block Dates',
                'Choose a date range to block out',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Select Range', onPress: () => {/* TODO: Implement range picker */} }
                ]
              );
            }}
          >
            <View className="flex-row items-center justify-center">
              <Ionicons name="ban-outline" size={18} color={colors.semantic.error} />
              <Text style={{ marginLeft: 8 }}>Bulk Block Dates</Text>
            </View>
          </Button>
        </View>
      </ScrollView>

      {/* Time Slot Modal */}
      <TimeSlotModal
        visible={showTimeSlotModal}
        date={selectedDate}
        availability={availability}
        bookedSlots={bookedSlots}
        onClose={() => setShowTimeSlotModal(false)}
        onUpdateAvailability={onUpdateAvailability}
        onBlockDay={handleBlockDay}
      />

      {/* Weekly Schedule Modal */}
      <WeeklyScheduleModal
        visible={showWeeklyScheduleModal}
        availability={availability}
        onClose={() => setShowWeeklyScheduleModal(false)}
        onUpdateAvailability={onUpdateAvailability}
      />
    </View>
  );
}

// Time Slot Management Modal
interface TimeSlotModalProps {
  visible: boolean;
  date: string;
  availability: CaregiverAvailability;
  bookedSlots: { date: string; startTime: string; endTime: string }[];
  onClose: () => void;
  onUpdateAvailability: (availability: CaregiverAvailability) => void;
  onBlockDay: (date: string) => void;
}

function TimeSlotModal({
  visible,
  date,
  availability,
  bookedSlots,
  onClose,
  onUpdateAvailability,
  onBlockDay
}: TimeSlotModalProps) {
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);

  useEffect(() => {
    if (visible && date) {
      const dayAvailability = availability.specificDates.find(d => d.date === date);
      if (dayAvailability) {
        setTimeSlots(dayAvailability.timeSlots);
      } else {
        // Use weekly schedule as template
        const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase() as keyof typeof availability.weeklySchedule;
        const weeklySlots = availability.weeklySchedule[dayOfWeek] || [];
        setTimeSlots([...weeklySlots]);
      }
    }
  }, [visible, date, availability]);

  const addTimeSlot = () => {
    const newSlot: TimeSlot = {
      id: Date.now().toString(),
      startTime: '09:00',
      endTime: '17:00',
      status: 'available'
    };
    setTimeSlots([...timeSlots, newSlot]);
  };

  const updateTimeSlot = (index: number, updates: Partial<TimeSlot>) => {
    const updatedSlots = [...timeSlots];
    updatedSlots[index] = { ...updatedSlots[index], ...updates };
    setTimeSlots(updatedSlots);
  };

  const removeTimeSlot = (index: number) => {
    setTimeSlots(timeSlots.filter((_, i) => i !== index));
  };

  const saveChanges = () => {
    const updatedAvailability = { ...availability };
    
    // Update or add specific date availability
    const existingIndex = updatedAvailability.specificDates.findIndex(d => d.date === date);
    const dayAvailability: DayAvailability = {
      date,
      isAvailable: timeSlots.length > 0,
      timeSlots
    };

    if (existingIndex >= 0) {
      updatedAvailability.specificDates[existingIndex] = dayAvailability;
    } else {
      updatedAvailability.specificDates.push(dayAvailability);
    }

    onUpdateAvailability(updatedAvailability);
    onClose();
  };

  const dayBookings = bookedSlots.filter(slot => slot.date === date);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-row justify-between items-center p-4 border-b border-gray-200">
          <Text style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
          }}>
            {new Date(date).toLocaleDateString('en-US', { 
              weekday: 'long', 
              month: 'long', 
              day: 'numeric' 
            })}
          </Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={colors.neutral[600]} />
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1 p-4">
          {/* Existing Bookings */}
          {dayBookings.length > 0 && (
            <View className="mb-6">
              <Text style={{
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.semibold,
                color: colors.neutral[900],
                marginBottom: 12,
              }}>
                Existing Bookings
              </Text>
              {dayBookings.map((booking, index) => (
                <Card key={index} style={{ marginBottom: 8, backgroundColor: colors.semantic.error + '10' }}>
                  <View className="flex-row items-center">
                    <Ionicons name="calendar" size={16} color={colors.semantic.error} />
                    <Text style={{
                      marginLeft: 8,
                      fontSize: typography.fontSize.sm,
                      color: colors.semantic.error,
                      fontWeight: typography.fontWeight.medium,
                    }}>
                      {booking.startTime} - {booking.endTime}
                    </Text>
                  </View>
                </Card>
              ))}
            </View>
          )}

          {/* Available Time Slots */}
          <View className="mb-6">
            <View className="flex-row justify-between items-center mb-4">
              <Text style={{
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.semibold,
                color: colors.neutral[900],
              }}>
                Available Time Slots
              </Text>
              <TouchableOpacity onPress={addTimeSlot}>
                <Ionicons name="add-circle-outline" size={24} color={colors.primary[600]} />
              </TouchableOpacity>
            </View>

            {timeSlots.map((slot, index) => (
              <Card key={slot.id} style={{ marginBottom: 12 }}>
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center flex-1">
                    <TouchableOpacity
                      onPress={() => updateTimeSlot(index, { 
                        startTime: slot.startTime === '09:00' ? '08:00' : '09:00' 
                      })}
                      style={{
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        backgroundColor: colors.primary[100],
                        borderRadius: 6,
                        marginRight: 8,
                      }}
                    >
                      <Text style={{
                        fontSize: typography.fontSize.sm,
                        color: colors.primary[700],
                      }}>
                        {slot.startTime}
                      </Text>
                    </TouchableOpacity>

                    <Text style={{ color: colors.neutral[600] }}>to</Text>

                    <TouchableOpacity
                      onPress={() => updateTimeSlot(index, { 
                        endTime: slot.endTime === '17:00' ? '18:00' : '17:00' 
                      })}
                      style={{
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        backgroundColor: colors.primary[100],
                        borderRadius: 6,
                        marginLeft: 8,
                      }}
                    >
                      <Text style={{
                        fontSize: typography.fontSize.sm,
                        color: colors.primary[700],
                      }}>
                        {slot.endTime}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity onPress={() => removeTimeSlot(index)}>
                    <Ionicons name="trash-outline" size={20} color={colors.semantic.error} />
                  </TouchableOpacity>
                </View>
              </Card>
            ))}

            {timeSlots.length === 0 && (
              <Card style={{ padding: 20, alignItems: 'center' }}>
                <Ionicons name="time-outline" size={32} color={colors.neutral[400]} />
                <Text style={{
                  fontSize: typography.fontSize.base,
                  color: colors.neutral[600],
                  textAlign: 'center',
                  marginTop: 8,
                }}>
                  No time slots set for this day
                </Text>
                <Button onPress={addTimeSlot} style={{ marginTop: 12 }}>
                  Add Time Slot
                </Button>
              </Card>
            )}
          </View>

          {/* Quick Actions */}
          <View className="space-y-3">
            <Button
              variant="outline"
              onPress={() => onBlockDay(date)}
            >
              <Text>
                {availability.blackoutDates.includes(date) ? 'Unblock This Day' : 'Block This Day'}
              </Text>
            </Button>
          </View>
        </ScrollView>

        <View className="p-4 border-t border-gray-200">
          <Button onPress={saveChanges} style={{ marginBottom: 8 }}>
            Save Changes
          </Button>
          <Button variant="outline" onPress={onClose}>
            Cancel
          </Button>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

// Weekly Schedule Modal (simplified for brevity)
interface WeeklyScheduleModalProps {
  visible: boolean;
  availability: CaregiverAvailability;
  onClose: () => void;
  onUpdateAvailability: (availability: CaregiverAvailability) => void;
}

function WeeklyScheduleModal({
  visible,
  availability,
  onClose,
  onUpdateAvailability
}: WeeklyScheduleModalProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-row justify-between items-center p-4 border-b border-gray-200">
          <Text style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
          }}>
            Weekly Schedule
          </Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={colors.neutral[600]} />
          </TouchableOpacity>
        </View>

        <View className="flex-1 items-center justify-center">
          <Text style={{ color: colors.neutral[600] }}>
            Weekly schedule editor coming soon...
          </Text>
        </View>
      </SafeAreaView>
    </Modal>
  );
}