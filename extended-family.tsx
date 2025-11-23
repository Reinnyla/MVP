import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Alert, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useState } from 'react';

interface FamilyInvite {
  id: string;
  email: string;
  name?: string;
  relationship: string;
}

export default function ExtendedFamilyScreen() {
  const router = useRouter();
  const { state, updateFamilyProfile, nextStep } = useOnboarding();
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [invites, setInvites] = useState<FamilyInvite[]>([]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [relationship, setRelationship] = useState('grandparent');

  const relationshipOptions = ['Grandparent', 'Aunt/Uncle', 'Cousin', 'Other family member'];

  const handleYes = () => {
    setShowInviteModal(true);
  };

  const handleNo = () => {
    nextStep();
    router.push('/onboarding/child-basic');
  };

  const handleAddInvite = () => {
    if (!inviteEmail.trim()) {
      Alert.alert('Missing Info', 'Please enter an email address');
      return;
    }

    const newInvite: FamilyInvite = {
      id: Date.now().toString(),
      email: inviteEmail,
      name: inviteName,
      relationship,
    };

    setInvites([...invites, newInvite]);
    setInviteEmail('');
    setInviteName('');
  };

  const handleRemoveInvite = (id: string) => {
    setInvites(invites.filter(inv => inv.id !== id));
  };

  const handleSendAllInvites = () => {
    if (invites.length === 0) {
      Alert.alert('No Invites', 'Add at least one family member to invite');
      return;
    }

    // Update family profile with all extended family
    updateFamilyProfile({
      extendedFamily: invites.map(inv => ({
        email: inv.email,
        name: inv.name,
        relationship: inv.relationship.toLowerCase() as any,
        status: 'invited' as const,
      })),
    });

    // Log invitations
    invites.forEach(inv => {
      console.log(`📧 FAMILY INVITATION SENT:
      To: ${inv.email}
      Name: ${inv.name || 'Not provided'}
      Relationship: ${inv.relationship}`);
    });

    Alert.alert('Invites Sent!', `${invites.length} family member(s) will receive email invitations.`);
    setShowInviteModal(false);
    setInvites([]);

    nextStep();
    router.push('/onboarding/child-basic');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20, paddingTop: 40 }}>
        {/* Progress Bar */}
        <View style={{ marginBottom: 40 }}>
          <View style={{ height: 4, backgroundColor: '#F0E8E5', borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
            <View style={{ width: '38%', height: '100%', backgroundColor: '#FF7043' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>5 of 13</Text>
            <Text style={{ fontSize: 12, color: '#666666' }}>~10 min to complete</Text>
          </View>
        </View>

        {/* Question */}
        <View style={{ alignItems: 'center', marginBottom: 40 }}>
          <Text style={{ fontSize: 32, fontWeight: '700', color: '#222222', textAlign: 'center', marginBottom: 12 }}>
            Does extended family help?
          </Text>
          <Text style={{ fontSize: 16, color: '#666666', textAlign: 'center', lineHeight: 24 }}>
            e.g., grandparents, aunts, uncles, cousins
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
              No, Skip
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
            ℹ️ You can add extended family members later from Settings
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
              Invite Family Members
            </Text>
            <TouchableOpacity
              onPress={handleSendAllInvites}
              disabled={invites.length === 0}
            >
              <Text style={{ fontSize: 16, fontWeight: '600', color: invites.length > 0 ? '#FF7043' : '#999999' }}>
                Send All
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
                Extended family will receive email invitations to set up their profiles and help coordinate childcare support.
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
                  marginBottom: 12,
                }}
                placeholder="family@example.com"
                placeholderTextColor="#999999"
                value={inviteEmail}
                onChangeText={setInviteEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Relationship */}
            <View>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 10 }}>
                Relationship *
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {relationshipOptions.map((rel) => (
                  <TouchableOpacity
                    key={rel}
                    onPress={() => setRelationship(rel.toLowerCase())}
                    style={{
                      paddingHorizontal: 12,
                      paddingVertical: 8,
                      borderRadius: 20,
                      backgroundColor: relationship === rel.toLowerCase() ? '#FF7043' : '#FFFFFF',
                      borderWidth: 1,
                      borderColor: relationship === rel.toLowerCase() ? '#FF7043' : '#F0E8E5',
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 12,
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

            {/* Name Input */}
            <View>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
                Their Name (optional)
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
                placeholder="Jane Doe"
                placeholderTextColor="#999999"
                value={inviteName}
                onChangeText={setInviteName}
              />
            </View>

            {/* Add Button */}
            <TouchableOpacity
              onPress={handleAddInvite}
              style={{
                backgroundColor: '#F7F3FF',
                borderRadius: 12,
                paddingVertical: 12,
                alignItems: 'center',
                borderWidth: 2,
                borderColor: '#7E57C2',
                marginBottom: 24,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Ionicons name="add" size={20} color="#7E57C2" />
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#7E57C2' }}>
                  Add Another Family Member
                </Text>
              </View>
            </TouchableOpacity>

            {/* List of Invites */}
            {invites.length > 0 && (
              <View>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 12 }}>
                  Ready to Invite ({invites.length})
                </Text>
                <FlatList
                  data={invites}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                  renderItem={({ item }) => (
                    <View
                      style={{
                        backgroundColor: '#FFFFFF',
                        borderRadius: 12,
                        padding: 12,
                        marginBottom: 8,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderWidth: 1,
                        borderColor: '#F0E8E5',
                      }}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 13, fontWeight: '600', color: '#222222' }}>
                          {item.name || 'Family Member'}
                        </Text>
                        <Text style={{ fontSize: 12, color: '#999999', marginTop: 2 }}>
                          {item.email} • {item.relationship}
                        </Text>
                      </View>
                      <TouchableOpacity
                        onPress={() => handleRemoveInvite(item.id)}
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 14,
                          backgroundColor: '#FFEDE5',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Ionicons name="close" size={16} color="#FF7043" />
                      </TouchableOpacity>
                    </View>
                  )}
                />
              </View>
            )}
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
}
