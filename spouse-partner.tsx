import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useState } from 'react';

export default function SpousePartnerScreen() {
  const router = useRouter();
  const { state, updateFamilyProfile, nextStep } = useOnboarding();
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');

  const handleYes = () => {
    setShowInviteModal(true);
  };

  const handleNo = () => {
    nextStep();
    router.push('/onboarding/extended-family');
  };

  const handleSendInvite = () => {
    if (!inviteEmail.trim()) {
      Alert.alert('Missing Info', 'Please enter an email address');
      return;
    }

    // Add spouse to family profile
    updateFamilyProfile({
      spousePartner: {
        email: inviteEmail,
        name: inviteName || undefined,
        status: 'invited',
        invitedAt: Date.now(),
      },
    });

    console.log(`📧 SPOUSE INVITATION SENT:
    To: ${inviteEmail}
    Name: ${inviteName || 'Not provided'}
    Message: Your spouse/partner has invited you to join Nyla!`);

    Alert.alert('Invite Sent!', `${inviteName || 'Your partner'} will receive an email invitation.`);
    setShowInviteModal(false);
    setInviteEmail('');
    setInviteName('');

    nextStep();
    router.push('/onboarding/extended-family');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20, paddingTop: 40 }}>
        {/* Progress Bar */}
        <View style={{ marginBottom: 40 }}>
          <View style={{ height: 4, backgroundColor: '#F0E8E5', borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
            <View style={{ width: '31%', height: '100%', backgroundColor: '#FF7043' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>4 of 13</Text>
            <Text style={{ fontSize: 12, color: '#666666' }}>~10 min to complete</Text>
          </View>
        </View>

        {/* Question */}
        <View style={{ alignItems: 'center', marginBottom: 40 }}>
          <Text style={{ fontSize: 32, fontWeight: '700', color: '#222222', textAlign: 'center', marginBottom: 12 }}>
            Do you have a spouse or partner?
          </Text>
          <Text style={{ fontSize: 16, color: '#666666', textAlign: 'center', lineHeight: 24 }}>
            We can help coordinate childcare coverage between you
          </Text>
        </View>

        {/* Buttons */}
        <View style={{ gap: 12 }}>
          <TouchableOpacity
            onPress={handleYes}
            style={{
              backgroundColor: '#FF7043',
              borderRadius: 12,
              paddingVertical: 16,
              alignItems: 'center',
              shadowColor: '#FF7043',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#FFFFFF' }}>
                Yes, I'll Invite Them
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleNo}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              paddingVertical: 16,
              alignItems: 'center',
              borderWidth: 2,
              borderColor: '#F0E8E5',
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#222222' }}>
              No, Just Me
            </Text>
          </TouchableOpacity>
        </View>

        {/* Help Text */}
        <View
          style={{
            backgroundColor: '#E9F6EC',
            borderRadius: 12,
            padding: 14,
            marginTop: 32,
            borderLeftWidth: 3,
            borderLeftColor: '#4CAF93',
          }}
        >
          <Text style={{ fontSize: 12, color: '#4CAF93', fontWeight: '500', lineHeight: 16 }}>
            ℹ️ You can also add your spouse/partner later from Settings
          </Text>
        </View>
      </View>

      {/* Invite Modal */}
      <Modal visible={showInviteModal} animationType="slide" presentationStyle="pageSheet">
        <View style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
          {/* Header */}
          <View
            style={{
              backgroundColor: '#FFFFFF',
              paddingHorizontal: 20,
              paddingVertical: 14,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottomWidth: 1,
              borderBottomColor: '#F0E8E5',
            }}
          >
            <TouchableOpacity onPress={() => setShowInviteModal(false)}>
              <Ionicons name="close" size={24} color="#666666" />
            </TouchableOpacity>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222' }}>
              Invite Your Partner
            </Text>
            <TouchableOpacity onPress={handleSendInvite} disabled={!inviteEmail.trim()}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: inviteEmail.trim() ? '#FF7043' : '#999999' }}>
                Send
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={{ padding: 20 }}>
            {/* Info Box */}
            <View
              style={{
                backgroundColor: '#E6D9F5',
                borderRadius: 12,
                padding: 14,
                marginBottom: 24,
                borderLeftWidth: 3,
                borderLeftColor: '#7E57C2',
              }}
            >
              <Text style={{ fontSize: 12, color: '#7E57C2', fontWeight: '500', lineHeight: 16 }}>
                Your spouse/partner will receive an email invitation to join Nyla and set up their profile as a co-parent. You can coordinate childcare coverage together!
              </Text>
            </View>

            {/* Email Input */}
            <View>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
                Their Email *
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
                  marginBottom: 20,
                }}
                placeholder="partner@example.com"
                placeholderTextColor="#999999"
                value={inviteEmail}
                onChangeText={setInviteEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Name Input */}
            <View>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
                Their Full Name (optional)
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
                placeholder="Jane Smith"
                placeholderTextColor="#999999"
                value={inviteName}
                onChangeText={setInviteName}
              />
            </View>
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
}
