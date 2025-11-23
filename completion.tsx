import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useEffect } from 'react';

export default function CompletionScreen() {
  const router = useRouter();
  const { state, completeOnboarding } = useOnboarding();

  useEffect(() => {
    completeOnboarding();
  }, []);

  const planName = state.subscriptionData.selectedPlan || 'FREE';
  const childNames = state.children.map(c => c.name).slice(0, 3).join(', ');
  const useCases = state.preferences.useCases?.slice(0, 2).join(', ') || '';

  const handleStartDiscovering = () => {
    router.replace('/(tabs)');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20, paddingTop: 60, alignItems: 'center', minHeight: '100%', justifyContent: 'space-between' }}>
        {/* Celebration */}
        <View style={{ alignItems: 'center', marginBottom: 40 }}>
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: '#FF7043',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 20,
            }}
          >
            <Ionicons name="checkmark" size={40} color="#FFFFFF" />
          </View>
          <Text style={{ fontSize: 32, fontWeight: '700', color: '#222222', textAlign: 'center', marginBottom: 8 }}>
            Welcome to Nyla!
          </Text>
          <Text style={{ fontSize: 16, color: '#666666', textAlign: 'center', lineHeight: 24 }}>
            Your village is ready to be built
          </Text>
        </View>

        {/* Summary Card */}
        <View
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 14,
            padding: 20,
            marginBottom: 32,
            borderWidth: 1,
            borderColor: '#F0E8E5',
            width: '100%',
          }}
        >
          <View style={{ gap: 16 }}>
            {/* Family */}
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: '#E6D9F5',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="people" size={20} color="#7E57C2" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#999999', marginBottom: 2 }}>
                  YOUR FAMILY
                </Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                  {state.familyProfile.familyName}
                </Text>
              </View>
            </View>

            {/* Children */}
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: '#FFEDE5',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="heart" size={20} color="#FF7043" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#999999', marginBottom: 2 }}>
                  CHILDREN
                </Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                  {state.children.length} {state.children.length === 1 ? 'child' : 'children'}: {childNames}
                </Text>
              </View>
            </View>

            {/* Location */}
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: '#E9F6EC',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="location" size={20} color="#4CAF93" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#999999', marginBottom: 2 }}>
                  LOCATION
                </Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                  {state.parentProfile.location?.city || 'Not specified'}
                </Text>
              </View>
            </View>

            {/* Plan */}
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: '#F7F3FF',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="star" size={20} color="#7E57C2" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#999999', marginBottom: 2 }}>
                  PLAN
                </Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                  {planName === 'FREE' ? 'FREE Plan' : `${planName} (7-day trial)`}
                </Text>
              </View>
            </View>

            {/* Verification */}
            {state.verificationStatus.level !== 'none' && (
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    backgroundColor: '#E6D9F5',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="shield-checkmark" size={20} color="#7E57C2" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, fontWeight: '600', color: '#999999', marginBottom: 2 }}>
                    VERIFICATION
                  </Text>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                    {state.verificationStatus.level === 'selfie' ? 'ID & Selfie Verified ✓' : 'Background Check Pending'}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Buttons */}
        <View style={{ gap: 12, width: '100%' }}>
          <TouchableOpacity
            onPress={handleStartDiscovering}
            style={{
              backgroundColor: '#FF7043',
              borderRadius: 12,
              paddingVertical: 14,
              alignItems: 'center',
              shadowColor: '#FF7043',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#FFFFFF' }}>
                Start Discovering
              </Text>
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/settings')}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              paddingVertical: 14,
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#F0E8E5',
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#666666' }}>
              View My Profile
            </Text>
          </TouchableOpacity>
        </View>

        {/* Footer Tips */}
        <View
          style={{
            backgroundColor: '#E9F6EC',
            borderRadius: 12,
            padding: 12,
            marginTop: 20,
            borderLeftWidth: 3,
            borderLeftColor: '#4CAF93',
            width: '100%',
          }}
        >
          <Text style={{ fontSize: 12, color: '#4CAF93', fontWeight: '500', lineHeight: 16 }}>
            💡 Tip: You can edit your profile, add more children, and manage settings anytime!
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
