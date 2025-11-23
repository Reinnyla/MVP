import { View, Text, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useState } from 'react';

export default function ChildSchoolScreen() {
  const router = useRouter();
  const { state, updateChild, nextStep } = useOnboarding();
  
  const currentChild = state.children[state.currentChildIndex];
  const isSchoolAge = currentChild.age >= 4;
  const isLastChild = state.currentChildIndex === (state.familyProfile.childrenCount! - 1);

  const [facilityName, setFacilityName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const handleSkip = () => {
    nextStep();
    if (isLastChild) {
      router.push('/onboarding/babysitter');
    } else {
      router.push('/onboarding/child-basic');
    }
  };

  const handleConnect = () => {
    if (!facilityName.trim()) {
      Alert.alert('Missing Info', 'Please enter a school or childcare name');
      return;
    }

    // Mock: Check if facility exists in marketplace
    const facilityExists = Math.random() > 0.5; // 50% chance for demo

    if (facilityExists) {
      Alert.alert(
        '✓ Connected!',
        `${facilityName} has been connected to ${currentChild.name}'s profile!`
      );
    } else {
      Alert.alert(
        'Invitation Sent',
        `${facilityName} will be notified to create their Nyla profile!`
      );
    }

    updateChild(state.currentChildIndex, {
      schoolChildcare: {
        facilityType: isSchoolAge ? 'school' : 'childcare',
        name: facilityName,
        address,
        phone,
        email,
        status: facilityExists ? 'connected' : 'invited',
      },
    });

    nextStep();
    if (isLastChild) {
      router.push('/onboarding/babysitter');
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
            <View style={{ width: '62%', height: '100%', backgroundColor: '#FF7043' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>8 of 13</Text>
            <Text style={{ fontSize: 12, color: '#666666' }}>~10 min to complete</Text>
          </View>
        </View>

        {/* Header */}
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#222222', marginBottom: 8 }}>
          {isSchoolAge ? 'School Info' : 'Childcare Info'}
        </Text>
        <Text style={{ fontSize: 14, color: '#666666', marginBottom: 28 }}>
          {isSchoolAge 
            ? `What school does ${currentChild.name} attend?`
            : `What childcare facility does ${currentChild.name} attend?`}
        </Text>

        {/* Form */}
        <View style={{ gap: 20, marginBottom: 28 }}>
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              {isSchoolAge ? 'School Name' : 'Childcare Name'} (optional)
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
              placeholder={isSchoolAge ? 'e.g., Lincoln Elementary' : 'e.g., Sunshine Daycare'}
              placeholderTextColor="#999999"
              value={facilityName}
              onChangeText={setFacilityName}
            />
          </View>

          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Address (optional)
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
              placeholder="123 Main St, City, ST"
              placeholderTextColor="#999999"
              value={address}
              onChangeText={setAddress}
            />
          </View>

          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Phone (optional)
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

          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Email (optional)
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
              placeholder="info@school.edu"
              placeholderTextColor="#999999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
          </View>
        </View>

        {/* Benefits */}
        <View
          style={{
            backgroundColor: '#E9F6EC',
            borderRadius: 12,
            padding: 14,
            marginBottom: 28,
            borderLeftWidth: 3,
            borderLeftColor: '#4CAF93',
          }}
        >
          <Text style={{ fontSize: 12, fontWeight: '600', color: '#4CAF93', marginBottom: 6 }}>
            When connected, you can:
          </Text>
          <Text style={{ fontSize: 12, color: '#4CAF93', lineHeight: 18 }}>
            ✓ Share allergies & medical info{'\n'}
            ✓ Receive facility updates{'\n'}
            ✓ Coordinate with other families
          </Text>
        </View>

        {/* Buttons */}
        <View style={{ gap: 12 }}>
          {facilityName.trim() && (
            <TouchableOpacity
              onPress={handleConnect}
              style={{
                backgroundColor: '#FF7043',
                borderRadius: 12,
                paddingVertical: 14,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#FFFFFF' }}>
                Connect {facilityName}
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={handleSkip}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              paddingVertical: 14,
              alignItems: 'center',
              borderWidth: 2,
              borderColor: '#F0E8E5',
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#666666' }}>
              Skip for Now
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
