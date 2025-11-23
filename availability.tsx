import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useState } from 'react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const TIME_SLOTS = [
  { id: 'morning', label: '🌅 Morning', time: '6am-12pm' },
  { id: 'afternoon', label: '☀️ Afternoon', time: '12pm-6pm' },
  { id: 'evening', label: '🌙 Evening', time: '6pm-9pm' },
  { id: 'flexible', label: '🤔 Flexible', time: 'Any time' },
];

type DayKey = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export default function AvailabilityScreen() {
  const router = useRouter();
  const { state, updatePreferences, nextStep } = useOnboarding();
  
  const currentAvailability = state.preferences.weeklyAvailability || {
    monday: [],
    tuesday: [],
    wednesday: [],
    thursday: [],
    friday: [],
    saturday: [],
    sunday: [],
  };

  const [availability, setAvailability] = useState(currentAvailability);

  const toggleSlot = (day: string, slotId: string) => {
    const dayKey = day.toLowerCase() as DayKey;
    const currentSlots = availability[dayKey] || [];
    
    if (currentSlots.includes(slotId)) {
      setAvailability({
        ...availability,
        [dayKey]: currentSlots.filter(s => s !== slotId),
      });
    } else {
      setAvailability({
        ...availability,
        [dayKey]: [...currentSlots, slotId],
      });
    }
  };

  const handleContinue = () => {
    const hasAtLeastOne = Object.values(availability).some(slots => slots.length > 0);
    if (!hasAtLeastOne) {
      alert('Please select at least one time slot');
      return;
    }

    updatePreferences({
      weeklyAvailability: availability,
      recurringWeekly: true,
    });

    nextStep();
    router.push('/onboarding/verification');
  };

  const totalSelected = Object.values(availability).reduce((sum, slots) => sum + slots.length, 0);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20, paddingTop: 40 }}>
        {/* Progress Bar */}
        <View style={{ marginBottom: 32 }}>
          <View style={{ height: 4, backgroundColor: '#F0E8E5', borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
            <View style={{ width: '85%', height: '100%', backgroundColor: '#FF7043' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>11 of 13</Text>
            <Text style={{ fontSize: 12, color: '#666666' }}>~10 min to complete</Text>
          </View>
        </View>

        {/* Header */}
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#222222', marginBottom: 8 }}>
          When Are You Available?
        </Text>
        <Text style={{ fontSize: 14, color: '#666666', marginBottom: 28 }}>
          This helps us match you with compatible families
        </Text>

        {/* Info */}
        <View
          style={{
            backgroundColor: '#E9F6EC',
            borderRadius: 12,
            padding: 12,
            marginBottom: 24,
            borderLeftWidth: 3,
            borderLeftColor: '#4CAF93',
          }}
        >
          <Text style={{ fontSize: 12, color: '#4CAF93', fontWeight: '500', lineHeight: 16 }}>
            ℹ️ You can update this anytime in Settings
          </Text>
        </View>

        {/* Calendar Grid */}
        <View style={{ marginBottom: 32 }}>
          {DAYS.map((day) => {
            const dayKey = day.toLowerCase() as DayKey;
            const selectedSlots = availability[dayKey] || [];

            return (
              <View key={day} style={{ marginBottom: 20 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 10 }}>
                  {day}
                </Text>
                <View style={{ gap: 8 }}>
                  {TIME_SLOTS.map((slot) => (
                    <TouchableOpacity
                      key={slot.id}
                      onPress={() => toggleSlot(day, slot.id)}
                      style={{
                        backgroundColor: selectedSlots.includes(slot.id) ? '#FF7043' : '#FFFFFF',
                        borderRadius: 8,
                        paddingVertical: 12,
                        paddingHorizontal: 14,
                        borderWidth: 1,
                        borderColor: selectedSlots.includes(slot.id) ? '#FF7043' : '#F0E8E5',
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <View style={{ flex: 1 }}>
                        <Text
                          style={{
                            fontSize: 13,
                            fontWeight: '600',
                            color: selectedSlots.includes(slot.id) ? '#FFFFFF' : '#222222',
                          }}
                        >
                          {slot.label}
                        </Text>
                        <Text
                          style={{
                            fontSize: 11,
                            color: selectedSlots.includes(slot.id) ? '#FFFFFF' : '#999999',
                            marginTop: 2,
                          }}
                        >
                          {slot.time}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 4,
                          borderWidth: 2,
                          borderColor: selectedSlots.includes(slot.id) ? '#FFFFFF' : '#FF7043',
                          backgroundColor: selectedSlots.includes(slot.id) ? '#FFFFFF' : 'transparent',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {selectedSlots.includes(slot.id) && (
                          <Ionicons name="checkmark" size={12} color="#FF7043" />
                        )}
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            );
          })}
        </View>

        {/* Repeat Option */}
        <View
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 14,
            marginBottom: 32,
            borderWidth: 1,
            borderColor: '#F0E8E5',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
            Repeat every week
          </Text>
          <View
            style={{
              width: 20,
              height: 20,
              borderRadius: 4,
              backgroundColor: '#FF7043',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="checkmark" size={14} color="#FFFFFF" />
          </View>
        </View>

        {/* Status */}
        <Text style={{ fontSize: 12, color: '#999999', marginBottom: 20, textAlign: 'center' }}>
          {totalSelected} time slot{totalSelected !== 1 ? 's' : ''} selected
        </Text>

        {/* Continue Button */}
        <TouchableOpacity
          onPress={handleContinue}
          disabled={totalSelected === 0}
          style={{
            backgroundColor: totalSelected > 0 ? '#FF7043' : '#F0E8E5',
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: 'center',
            marginBottom: 20,
            opacity: totalSelected > 0 ? 1 : 0.6,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#FFFFFF' }}>
            Next: Verification
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
