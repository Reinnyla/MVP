import { View, Text, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useState } from 'react';

const INTERESTS = ['Sports', 'Arts', 'Music', 'Outdoor', 'Tech', 'STEM', 'Drama', 'Dance', 'Reading', 'Puzzles', 'Cooking'];

export default function ChildPreferencesScreen() {
  const router = useRouter();
  const { state, updateChild, nextStep } = useOnboarding();
  
  const currentChild = state.children[state.currentChildIndex];
  const isLastChild = state.currentChildIndex === (state.familyProfile.childrenCount! - 1);

  const [interests, setInterests] = useState<string[]>(currentChild?.interests || []);
  const [allergies, setAllergies] = useState(currentChild?.allergies.join(', ') || '');
  const [allergyWarning, setAllergyWarning] = useState(currentChild?.allergyWarning || false);
  const [dietary, setDietary] = useState(currentChild?.dietaryRestrictions.join(', ') || '');
  const [medical, setMedical] = useState(currentChild?.medicalNeeds || '');

  const toggleInterest = (interest: string) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter(i => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const handleContinue = () => {
    updateChild(state.currentChildIndex, {
      interests,
      allergies: allergies.split(',').map(a => a.trim()).filter(a => a),
      allergyWarning,
      dietaryRestrictions: dietary.split(',').map(d => d.trim()).filter(d => d),
      medicalNeeds: medical,
    });

    nextStep();
    
    if (isLastChild) {
      router.push('/onboarding/child-school');
    } else {
      router.push('/onboarding/child-basic');
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20, paddingTop: 40 }}>
        {/* Progress Bar */}
        <View style={{ marginBottom: 32 }}>
          <View style={{ height: 4, backgroundColor: '#F0E8E5', borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
            <View style={{ width: '54%', height: '100%', backgroundColor: '#FF7043' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>7 of 13</Text>
            <Text style={{ fontSize: 12, color: '#666666' }}>~10 min to complete</Text>
          </View>
        </View>

        {/* Header */}
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#222222', marginBottom: 8 }}>
          {currentChild?.name}'s Preferences
        </Text>
        <Text style={{ fontSize: 14, color: '#666666', marginBottom: 28 }}>
          Tell us about their interests and needs
        </Text>

        {/* Interests */}
        <View style={{ marginBottom: 28 }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 12 }}>
            Interests (optional)
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {INTERESTS.map((interest) => (
              <TouchableOpacity
                key={interest}
                onPress={() => toggleInterest(interest)}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: 20,
                  backgroundColor: interests.includes(interest) ? '#FF7043' : '#FFFFFF',
                  borderWidth: 1,
                  borderColor: interests.includes(interest) ? '#FF7043' : '#F0E8E5',
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: interests.includes(interest) ? '#FFFFFF' : '#555555',
                  }}
                >
                  {interest}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Allergies */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
            Allergies (optional)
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
              marginBottom: 10,
            }}
            placeholder="e.g., peanuts, dairy"
            placeholderTextColor="#999999"
            value={allergies}
            onChangeText={setAllergies}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <TouchableOpacity
              onPress={() => setAllergyWarning(!allergyWarning)}
              style={{
                width: 20,
                height: 20,
                borderRadius: 6,
                borderWidth: 2,
                borderColor: allergyWarning ? '#FF7043' : '#F0E8E5',
                backgroundColor: allergyWarning ? '#FF7043' : '#FFFFFF',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {allergyWarning && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
            </TouchableOpacity>
            <Text style={{ fontSize: 12, color: '#666666', flex: 1 }}>
              Severe allergy warning
            </Text>
          </View>
        </View>

        {/* Dietary Restrictions */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
            Dietary Restrictions (optional)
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
            placeholder="e.g., vegetarian, gluten-free"
            placeholderTextColor="#999999"
            value={dietary}
            onChangeText={setDietary}
          />
        </View>

        {/* Medical Needs */}
        <View style={{ marginBottom: 28 }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
            Medical/Behavioral Needs (optional)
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
              minHeight: 100,
              textAlignVertical: 'top',
            }}
            placeholder="e.g., asthma inhaler, ADHD meds"
            placeholderTextColor="#999999"
            value={medical}
            onChangeText={setMedical}
            multiline
          />
        </View>

        {/* Info */}
        <View
          style={{
            backgroundColor: '#E6D9F5',
            borderRadius: 12,
            padding: 12,
            marginBottom: 28,
            borderLeftWidth: 3,
            borderLeftColor: '#7E57C2',
          }}
        >
          <Text style={{ fontSize: 12, color: '#7E57C2', fontWeight: '500', lineHeight: 16 }}>
            ⚠️ Critical: Allergies and medical info are shared with trusted caregivers and pod members
          </Text>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          onPress={handleContinue}
          style={{
            backgroundColor: '#FF7043',
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#FFFFFF' }}>
            Next: School/Childcare
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
