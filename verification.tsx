import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useState } from 'react';

type VerificationOption = 'selfie' | 'background' | 'skip';

export default function VerificationScreen() {
  const router = useRouter();
  const { state, updateVerificationStatus, nextStep } = useOnboarding();
  const [selected, setSelected] = useState<VerificationOption>('skip');

  const handleContinue = async () => {
    if (selected === 'selfie') {
      updateVerificationStatus({
        level: 'selfie',
        idVerified: true,
        selfieVerified: true,
        backgroundVerified: false,
        badges: ['ID & Selfie Verified ✓'],
        featuresUnlocked: {
          familyHub: true,
          connect: true,
          pods: true,
          discover: true,
          events: true,
          matching: true,
        },
      });
      Alert.alert('Processing', 'Verifying your identity...');
    } else if (selected === 'background') {
      updateVerificationStatus({
        level: 'background',
        idVerified: true,
        selfieVerified: true,
        backgroundVerified: true,
        backgroundCheckStatus: 'pending',
        badges: ['Background Verified ✓'],
        featuresUnlocked: {
          familyHub: true,
          connect: true,
          pods: true,
          discover: true,
          events: true,
          matching: true,
        },
      });
      Alert.alert('Processing', 'Your background check is being processed (24-48 hours)');
    } else {
      updateVerificationStatus({
        level: 'none',
        idVerified: false,
        selfieVerified: false,
        backgroundVerified: false,
        featuresUnlocked: {
          familyHub: true,
          connect: true,
          pods: false,
          discover: false,
          events: false,
          matching: false,
        },
      });
    }

    nextStep();
    router.push('/onboarding/select-plan');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20, paddingTop: 40 }}>
        {/* Progress Bar */}
        <View style={{ marginBottom: 32 }}>
          <View style={{ height: 4, backgroundColor: '#F0E8E5', borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
            <View style={{ width: '92%', height: '100%', backgroundColor: '#FF7043' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>12 of 13</Text>
            <Text style={{ fontSize: 12, color: '#666666' }}>~10 min to complete</Text>
          </View>
        </View>

        {/* Header */}
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#222222', marginBottom: 8 }}>
          Verification & Safety
        </Text>
        <Text style={{ fontSize: 14, color: '#666666', marginBottom: 28 }}>
          Build trust & unlock features
        </Text>

        {/* Context Info */}
        <View
          style={{
            backgroundColor: '#E6D9F5',
            borderRadius: 12,
            padding: 14,
            marginBottom: 28,
            borderLeftWidth: 3,
            borderLeftColor: '#7E57C2',
          }}
        >
          <Text style={{ fontSize: 12, fontWeight: '600', color: '#7E57C2', marginBottom: 6 }}>
            🔐 Verification Builds Trust
          </Text>
          <Text style={{ fontSize: 12, color: '#7E57C2', lineHeight: 16 }}>
            Family Hub + Connect: No verification{'\n'}
            Everything else: Requires minimum verification
          </Text>
        </View>

        {/* Option 1: Selfie Verification */}
        <TouchableOpacity
          onPress={() => setSelected('selfie')}
          style={{
            backgroundColor: selected === 'selfie' ? '#FF7043' : '#FFFFFF',
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
            borderWidth: 2,
            borderColor: selected === 'selfie' ? '#FF7043' : '#F0E8E5',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '700',
                  color: selected === 'selfie' ? '#FFFFFF' : '#222222',
                  marginBottom: 4,
                }}
              >
                ID & Selfie Verification
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: selected === 'selfie' ? '#FFFFFF' : '#666666',
                  marginBottom: 8,
                  lineHeight: 18,
                }}
              >
                ID verification + Selfie verification. Unlocks Pods, Discover, Events, Matching.
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: selected === 'selfie' ? '#FFFFFF' : '#FF7043',
                }}
              >
                Profile badge: "ID & Selfie Verified ✓"
              </Text>
            </View>
            <View
              style={{
                width: 24,
                height: 24,
                borderRadius: 6,
                borderWidth: 2,
                borderColor: selected === 'selfie' ? '#FFFFFF' : '#FF7043',
                backgroundColor: selected === 'selfie' ? '#FFFFFF' : 'transparent',
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: 12,
                marginTop: 2,
              }}
            >
              {selected === 'selfie' && <Ionicons name="checkmark" size={14} color="#FF7043" />}
            </View>
          </View>
          <View
            style={{
              backgroundColor: selected === 'selfie' ? 'rgba(255, 255, 255, 0.2)' : '#F0E8E5',
              borderRadius: 8,
              paddingHorizontal: 10,
              paddingVertical: 6,
              marginTop: 12,
              alignSelf: 'flex-start',
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: '700',
                color: selected === 'selfie' ? '#FFFFFF' : '#FF7043',
              }}
            >
              $5
            </Text>
          </View>
        </TouchableOpacity>

        {/* Option 2: Background Check */}
        <TouchableOpacity
          onPress={() => setSelected('background')}
          style={{
            backgroundColor: selected === 'background' ? '#FF7043' : '#FFFFFF',
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
            borderWidth: 2,
            borderColor: selected === 'background' ? '#FF7043' : '#F0E8E5',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '700',
                  color: selected === 'background' ? '#FFFFFF' : '#222222',
                  marginBottom: 4,
                }}
              >
                Background Check (Full Verification)
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: selected === 'background' ? '#FFFFFF' : '#666666',
                  marginBottom: 8,
                  lineHeight: 18,
                }}
              >
                Everything from ID Verification + Professional background check + Criminal record check.
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: selected === 'background' ? '#FFFFFF' : '#FF7043',
                  marginBottom: 6,
                }}
              >
                Profile badge: "Background Verified ✓"
              </Text>
              <Text
                style={{
                  fontSize: 11,
                  color: selected === 'background' ? 'rgba(255, 255, 255, 0.8)' : '#999999',
                }}
              >
                ⚠️ Both parents in household must verify for verified pods
              </Text>
            </View>
            <View
              style={{
                width: 24,
                height: 24,
                borderRadius: 6,
                borderWidth: 2,
                borderColor: selected === 'background' ? '#FFFFFF' : '#FF7043',
                backgroundColor: selected === 'background' ? '#FFFFFF' : 'transparent',
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: 12,
                marginTop: 2,
              }}
            >
              {selected === 'background' && <Ionicons name="checkmark" size={14} color="#FF7043" />}
            </View>
          </View>
          <View
            style={{
              backgroundColor: selected === 'background' ? 'rgba(255, 255, 255, 0.2)' : '#F0E8E5',
              borderRadius: 8,
              paddingHorizontal: 10,
              paddingVertical: 6,
              marginTop: 12,
              alignSelf: 'flex-start',
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: '700',
                color: selected === 'background' ? '#FFFFFF' : '#FF7043',
              }}
            >
              $49.99
            </Text>
          </View>
        </TouchableOpacity>

        {/* Option 3: Skip for Now */}
        <TouchableOpacity
          onPress={() => setSelected('skip')}
          style={{
            backgroundColor: selected === 'skip' ? '#FF7043' : '#FFFFFF',
            borderRadius: 12,
            padding: 16,
            marginBottom: 32,
            borderWidth: 2,
            borderColor: selected === 'skip' ? '#FF7043' : '#F0E8E5',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '700',
                  color: selected === 'skip' ? '#FFFFFF' : '#222222',
                  marginBottom: 4,
                }}
              >
                Skip for Now
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: selected === 'skip' ? '#FFFFFF' : '#666666',
                  marginBottom: 8,
                  lineHeight: 18,
                }}
              >
                Access Family Hub + Connect only. Upgrade anytime from Settings.
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: selected === 'skip' ? '#FFFFFF' : '#999999',
                }}
              >
                Pods, Discover, Events not available
              </Text>
            </View>
            <View
              style={{
                width: 24,
                height: 24,
                borderRadius: 6,
                borderWidth: 2,
                borderColor: selected === 'skip' ? '#FFFFFF' : '#F0E8E5',
                backgroundColor: selected === 'skip' ? '#FFFFFF' : 'transparent',
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: 12,
                marginTop: 2,
              }}
            >
              {selected === 'skip' && <Ionicons name="checkmark" size={14} color="#FF7043" />}
            </View>
          </View>
          <View
            style={{
              backgroundColor: selected === 'skip' ? 'rgba(255, 255, 255, 0.2)' : '#F0E8E5',
              borderRadius: 8,
              paddingHorizontal: 10,
              paddingVertical: 6,
              marginTop: 12,
              alignSelf: 'flex-start',
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: '700',
                color: selected === 'skip' ? '#FFFFFF' : '#999999',
              }}
            >
              FREE
            </Text>
          </View>
        </TouchableOpacity>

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
            Next: Select Your Plan
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}