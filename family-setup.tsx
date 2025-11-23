import { View, Text, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useState } from 'react';

export default function FamilySetupScreen() {
  const router = useRouter();
  const { state, updateFamilyProfile, nextStep } = useOnboarding();

  const [familyName, setFamilyName] = useState(state.familyProfile.familyName || '');
  const [childrenCount, setChildrenCount] = useState(state.familyProfile.childrenCount?.toString() || '');

  const childrenOptions = ['1', '2', '3', '4+'];

  const handleContinue = () => {
    if (!familyName.trim() || !childrenCount) {
      Alert.alert('Missing Info', 'Please fill in all required fields');
      return;
    }

    updateFamilyProfile({
      familyName,
      childrenCount: childrenCount === '4+' ? 4 : parseInt(childrenCount),
    });

    nextStep();
    router.push('/onboarding/spouse-partner');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20, paddingTop: 40 }}>
        {/* Progress Bar */}
        <View style={{ marginBottom: 32 }}>
          <View style={{ height: 4, backgroundColor: '#F0E8E5', borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
            <View style={{ width: '23%', height: '100%', backgroundColor: '#FF7043' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>3 of 13</Text>
            <Text style={{ fontSize: 12, color: '#666666' }}>~10 min to complete</Text>
          </View>
        </View>

        {/* Header */}
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#222222', marginBottom: 8 }}>
          Your Family
        </Text>
        <Text style={{ fontSize: 14, color: '#666666', marginBottom: 28 }}>
          Let's set up your family profile
        </Text>

        {/* Form */}
        <View style={{ gap: 24 }}>
          {/* Family Name */}
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Family Name *
            </Text>
            <TextInput
              style={{
                backgroundColor: '#FFFFFF',
                borderWidth: 1,
                borderColor: '#F0E8E5',
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 12,
                fontSize: 14,
                color: '#222222',
              }}
              placeholder="e.g., The Johnsons"
              placeholderTextColor="#999999"
              value={familyName}
              onChangeText={setFamilyName}
            />
            <Text style={{ fontSize: 12, color: '#999999', marginTop: 6 }}>
              This is how other families will identify you
            </Text>
          </View>

          {/* Children Count */}
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 12 }}>
              How many children do you have? *
            </Text>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              {childrenOptions.map((count) => (
                <TouchableOpacity
                  key={count}
                  onPress={() => setChildrenCount(count)}
                  style={{
                    flex: 1,
                    paddingVertical: 16,
                    borderRadius: 12,
                    backgroundColor: childrenCount === count ? '#FF7043' : '#FFFFFF',
                    borderWidth: 2,
                    borderColor: childrenCount === count ? '#FF7043' : '#F0E8E5',
                    alignItems: 'center',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: '700',
                      color: childrenCount === count ? '#FFFFFF' : '#222222',
                    }}
                  >
                    {count}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Household Location Note */}
          <View
            style={{
              backgroundColor: '#E6D9F5',
              borderRadius: 12,
              padding: 12,
              borderLeftWidth: 3,
              borderLeftColor: '#7E57C2',
            }}
          >
            <Text style={{ fontSize: 12, color: '#7E57C2', fontWeight: '500', lineHeight: 16 }}>
              💡 We'll use your personal location as your household address. You can update this later.
            </Text>
          </View>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          onPress={handleContinue}
          style={{
            backgroundColor: '#FF7043',
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: 'center',
            marginTop: 32,
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#FFFFFF' }}>
            Next: Tell Us About Your Partner
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
