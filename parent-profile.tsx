import { View, Text, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useState } from 'react';

export default function ParentProfileScreen() {
  const router = useRouter();
  const { state, updateParentProfile, nextStep } = useOnboarding();
  
  const [firstName, setFirstName] = useState(state.parentProfile.firstName || '');
  const [lastName, setLastName] = useState(state.parentProfile.lastName || '');
  const [relationship, setRelationship] = useState<any>(state.parentProfile.relationship || 'parent');
  const [phone, setPhone] = useState(state.parentProfile.phone || '');
  const [city, setCity] = useState(state.parentProfile.location?.city || '');

  const relationships = ['Parent', 'Co-parent', 'Nanny', 'Grandparent', 'Foster parent', 'Other caregiver'];

  const handleContinue = () => {
    if (!firstName.trim() || !lastName.trim() || !city.trim()) {
      Alert.alert('Missing Info', 'Please fill in all required fields');
      return;
    }

    updateParentProfile({
      firstName,
      lastName,
      relationship: relationship.toLowerCase(),
      phone,
      location: {
        address: city,
        city,
        lat: 0,
        lng: 0,
      },
    });

    nextStep();
    router.push('/onboarding/family-setup');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20, paddingTop: 40 }}>
        {/* Progress Bar */}
        <View style={{ marginBottom: 32 }}>
          <View style={{ height: 4, backgroundColor: '#F0E8E5', borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
            <View style={{ width: '15%', height: '100%', backgroundColor: '#FF7043' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>2 of 13</Text>
            <Text style={{ fontSize: 12, color: '#666666' }}>~10 min to complete</Text>
          </View>
        </View>

        {/* Header */}
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#222222', marginBottom: 8 }}>
          Your Profile
        </Text>
        <Text style={{ fontSize: 14, color: '#666666', marginBottom: 28 }}>
          Tell us about yourself
        </Text>

        {/* Form */}
        <View style={{ gap: 20 }}>
          {/* First Name */}
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              First Name *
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
              placeholder="John"
              placeholderTextColor="#999999"
              value={firstName}
              onChangeText={setFirstName}
            />
          </View>

          {/* Last Name */}
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Last Name *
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
              placeholder="Smith"
              placeholderTextColor="#999999"
              value={lastName}
              onChangeText={setLastName}
            />
          </View>

          {/* Relationship */}
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Your Relationship to Children *
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {relationships.map((rel) => (
                <TouchableOpacity
                  key={rel}
                  onPress={() => setRelationship(rel.toLowerCase())}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                    borderRadius: 20,
                    backgroundColor: relationship === rel.toLowerCase() ? '#FF7043' : '#FFFFFF',
                    borderWidth: 1,
                    borderColor: relationship === rel.toLowerCase() ? '#FF7043' : '#F0E8E5',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: '600',
                      color: relationship === rel.toLowerCase() ? '#FFFFFF' : '#555555',
                    }}
                  >
                    {rel}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Location/City */}
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              City/Location *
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
              placeholder="New York, NY"
              placeholderTextColor="#999999"
              value={city}
              onChangeText={setCity}
            />
          </View>

          {/* Phone */}
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Phone Number (optional)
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
              placeholder="(555) 123-4567"
              placeholderTextColor="#999999"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>
        </View>

        {/* Note */}
        <Text style={{ fontSize: 12, color: '#999999', marginTop: 24, lineHeight: 18 }}>
          💡 <Text style={{ fontWeight: '600' }}>Note:</Text> You can add a profile photo and other details later in Settings.
        </Text>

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
            Next: Tell Us About Your Family
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
