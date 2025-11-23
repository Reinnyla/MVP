import { View, Text, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useState } from 'react';

export default function ChildBasicScreen() {
  const router = useRouter();
  const { state, addChild, setCurrentChildIndex, nextStep } = useOnboarding();
  
  const childIndex = state.children.length;
  const totalChildren = state.familyProfile.childrenCount || 1;
  const isLastChild = childIndex === (totalChildren - 1);
  
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');

  const handleContinue = () => {
    if (!name.trim() || !dob.trim()) {
      Alert.alert('Missing Info', 'Please enter child name and date of birth');
      return;
    }

    const dobDate = new Date(dob);
    const age = new Date().getFullYear() - dobDate.getFullYear();

    const newChild = {
      id: `child-${Date.now()}`,
      name,
      dateOfBirth: dobDate.getTime(),
      age,
      gender: (gender || undefined) as any,
      interests: [],
      allergies: [],
      allergyWarning: false,
      dietaryRestrictions: [],
      medicalNeeds: [],
    };

    addChild(newChild);
    setCurrentChildIndex(childIndex);
    nextStep();
    router.push('/onboarding/child-preferences');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20, paddingTop: 40 }}>
        {/* Progress Bar */}
        <View style={{ marginBottom: 32 }}>
          <View style={{ height: 4, backgroundColor: '#F0E8E5', borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
            <View style={{ width: `${46 + (childIndex * 8)}%`, height: '100%', backgroundColor: '#FF7043' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>
              {6 + childIndex} of 13
            </Text>
            <Text style={{ fontSize: 12, color: '#666666' }}>~10 min to complete</Text>
          </View>
        </View>

        {/* Header */}
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#222222', marginBottom: 8 }}>
          {childIndex === 0 ? 'Your First Child' : `Child ${childIndex + 1}`}
        </Text>
        <Text style={{ fontSize: 14, color: '#666666', marginBottom: 28 }}>
          {childIndex === 0 ? 'Tell us about your child' : `Tell us about child ${childIndex + 1}`}
        </Text>

        {/* Form */}
        <View style={{ gap: 20 }}>
          {/* Child Name */}
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Child's Name *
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
              placeholder="Emma"
              placeholderTextColor="#999999"
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* Date of Birth */}
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Date of Birth *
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
              placeholder="MM/DD/YYYY"
              placeholderTextColor="#999999"
              value={dob}
              onChangeText={setDob}
              keyboardType="numbers-and-punctuation"
            />
            <Text style={{ fontSize: 12, color: '#999999', marginTop: 6 }}>
              Format: MM/DD/YYYY
            </Text>
          </View>

          {/* Gender */}
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 12 }}>
              Gender (optional)
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {['Male', 'Female', 'Other', 'Prefer not to say'].map((g) => (
                <TouchableOpacity
                  key={g}
                  onPress={() => setGender(g)}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                    borderRadius: 20,
                    backgroundColor: gender === g ? '#FF7043' : '#FFFFFF',
                    borderWidth: 1,
                    borderColor: gender === g ? '#FF7043' : '#F0E8E5',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: '600',
                      color: gender === g ? '#FFFFFF' : '#555555',
                    }}
                  >
                    {g}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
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
            Next: Child Preferences
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
