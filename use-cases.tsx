import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useState } from 'react';

const USE_CASES = [
  { id: 'playdates', label: 'Find families to arrange playdates', icon: 'people' },
  { id: 'pods', label: 'Join or create a childcare pod', icon: 'home' },
  { id: 'events', label: 'Find events & activities in my area', icon: 'calendar' },
  { id: 'activities', label: 'Organize family activities & calendar', icon: 'checkmark-circle' },
  { id: 'community', label: 'Connect with other parents', icon: 'chatbubbles' },
  { id: 'coverage', label: 'Track childcare coverage & schedule', icon: 'analytics' },
];

export default function UseCasesScreen() {
  const router = useRouter();
  const { state, updatePreferences, nextStep } = useOnboarding();
  const [selectedCases, setSelectedCases] = useState<string[]>(state.preferences.useCases || []);

  const toggleUseCase = (caseId: string) => {
    if (selectedCases.includes(caseId)) {
      setSelectedCases(selectedCases.filter(c => c !== caseId));
    } else {
      setSelectedCases([...selectedCases, caseId]);
    }
  };

  const handleContinue = () => {
    updatePreferences({ useCases: selectedCases });
    nextStep();
    router.push('/onboarding/availability');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20, paddingTop: 40 }}>
        {/* Progress Bar */}
        <View style={{ marginBottom: 32 }}>
          <View style={{ height: 4, backgroundColor: '#F0E8E5', borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
            <View style={{ width: '77%', height: '100%', backgroundColor: '#FF7043' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>10 of 13</Text>
            <Text style={{ fontSize: 12, color: '#666666' }}>~10 min to complete</Text>
          </View>
        </View>

        {/* Header */}
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#222222', marginBottom: 8 }}>
          How Will You Use Nyla?
        </Text>
        <Text style={{ fontSize: 14, color: '#666666', marginBottom: 28 }}>
          This helps us personalize your experience
        </Text>

        {/* Use Cases */}
        <View style={{ gap: 12, marginBottom: 32 }}>
          {USE_CASES.map((useCase) => (
            <TouchableOpacity
              key={useCase.id}
              onPress={() => toggleUseCase(useCase.id)}
              style={{
                backgroundColor: selectedCases.includes(useCase.id) ? '#FF7043' : '#FFFFFF',
                borderRadius: 12,
                padding: 16,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                borderWidth: 2,
                borderColor: selectedCases.includes(useCase.id) ? '#FF7043' : '#F0E8E5',
              }}
            >
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 6,
                  borderWidth: 2,
                  borderColor: selectedCases.includes(useCase.id) ? '#FFFFFF' : '#FF7043',
                  backgroundColor: selectedCases.includes(useCase.id) ? '#FFFFFF' : 'transparent',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {selectedCases.includes(useCase.id) && (
                  <Ionicons name="checkmark" size={14} color="#FF7043" />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '600',
                    color: selectedCases.includes(useCase.id) ? '#FFFFFF' : '#222222',
                  }}
                >
                  {useCase.label}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          onPress={handleContinue}
          disabled={selectedCases.length === 0}
          style={{
            backgroundColor: selectedCases.length > 0 ? '#FF7043' : '#F0E8E5',
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: 'center',
            marginBottom: 20,
            opacity: selectedCases.length > 0 ? 1 : 0.6,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#FFFFFF' }}>
            Next: Your Availability
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
