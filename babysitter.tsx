import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Alert, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useState } from 'react';

interface Babysitter {
  id: string;
  email?: string;
  phone?: string;
  name?: string;
  experience?: string;
}

export default function BabysitterScreen() {
  const router = useRouter();
  const { state, addBabysitter, nextStep } = useOnboarding();
  const [showModal, setShowModal] = useState(false);
  const [babysitters, setBabysitters] = useState<Babysitter[]>([]);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [experience, setExperience] = useState('');
  const [usePhone, setUsePhone] = useState(false);

  const handleYes = () => {
    setShowModal(true);
  };

  const handleNo = () => {
    nextStep();
    router.push('/onboarding/use-cases');
  };

  const handleAddBabysitter = () => {
    if (usePhone && !phone.trim()) {
      Alert.alert('Missing Info', 'Please enter a phone number');
      return;
    }
    if (!usePhone && !email.trim()) {
      Alert.alert('Missing Info', 'Please enter an email address');
      return;
    }

    const newBabysitter: Babysitter = {
      id: Date.now().toString(),
      email: usePhone ? undefined : email,
      phone: usePhone ? phone : undefined,
      name,
      experience,
    };

    setBabysitters([...babysitters, newBabysitter]);
    setEmail('');
    setPhone('');
    setName('');
    setExperience('');
  };

  const handleSendAllInvites = () => {
    if (babysitters.length === 0) {
      Alert.alert('No Babysitters', 'Add at least one babysitter to invite');
      return;
    }

    babysitters.forEach(bs => {
      addBabysitter({
        email: bs.email,
        phone: bs.phone,
        name: bs.name,
        experience: bs.experience,
        status: 'invited',
        invitedAt: Date.now(),
      });
    });

    Alert.alert('Invites Sent!', `${babysitters.length} babysitter(s) will receive invitations!`);
    setShowModal(false);
    setBabysitters([]);
    nextStep();
    router.push('/onboarding/use-cases');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20, paddingTop: 40 }}>
        {/* Progress Bar */}
        <View style={{ marginBottom: 40 }}>
          <View style={{ height: 4, backgroundColor: '#F0E8E5', borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
            <View style={{ width: '69%', height: '100%', backgroundColor: '#FF7043' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>9 of 13</Text>
            <Text style={{ fontSize: 12, color: '#666666' }}>~10 min to complete</Text>
          </View>
        </View>

        {/* Question */}
        <View style={{ alignItems: 'center', marginBottom: 40 }}>
          <Text style={{ fontSize: 28, fontWeight: '700', color: '#222222', textAlign: 'center', marginBottom: 12 }}>
            Do you have a dedicated babysitter?
          </Text>
          <Text style={{ fontSize: 16, color: '#666666', textAlign: 'center', lineHeight: 24 }}>
            A regular babysitter or nanny you trust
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

        {/* Info */}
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
            ℹ️ Add babysitters later from Settings
          </Text>
        </View>
      </View>

      {/* Invite Modal */}
      <Modal visible={showModal} animationType="slide" presentationStyle="pageSheet">
        <View style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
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
            <TouchableOpacity onPress={() => setShowModal(false)}>
              <Ionicons name="close" size={24} color="#666666" />
            </TouchableOpacity>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222' }}>
              Invite Babysitter
            </Text>
            <TouchableOpacity
              onPress={handleSendAllInvites}
              disabled={babysitters.length === 0}
            >
              <Text style={{ fontSize: 16, fontWeight: '600', color: babysitters.length > 0 ? '#FF7043' : '#999999' }}>
                Send All
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={{ padding: 20 }}>
            <View style={{ marginBottom: 24 }}>
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <TouchableOpacity
                  onPress={() => setUsePhone(false)}
                  style={{
                    flex: 1,
                    paddingVertical: 10,
                    borderRadius: 8,
                    backgroundColor: !usePhone ? '#FF7043' : '#FFFFFF',
                    alignItems: 'center',
                    borderWidth: 1,
                    borderColor: '#F0E8E5',
                  }}
                >
                  <Text style={{ fontSize: 13, fontWeight: '600', color: !usePhone ? '#FFFFFF' : '#555555' }}>
                    Email
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setUsePhone(true)}
                  style={{
                    flex: 1,
                    paddingVertical: 10,
                    borderRadius: 8,
                    backgroundColor: usePhone ? '#FF7043' : '#FFFFFF',
                    alignItems: 'center',
                    borderWidth: 1,
                    borderColor: '#F0E8E5',
                  }}
                >
                  <Text style={{ fontSize: 13, fontWeight: '600', color: usePhone ? '#FFFFFF' : '#555555' }}>
                    Phone
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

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
              placeholder={usePhone ? '(555) 123-4567' : 'babysitter@email.com'}
              placeholderTextColor="#999999"
              value={usePhone ? phone : email}
              onChangeText={usePhone ? setPhone : setEmail}
              keyboardType={usePhone ? 'phone-pad' : 'email-address'}
            />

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
              placeholder="Name (optional)"
              placeholderTextColor="#999999"
              value={name}
              onChangeText={setName}
            />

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
              placeholder="Experience (optional)"
              placeholderTextColor="#999999"
              value={experience}
              onChangeText={setExperience}
            />

            <TouchableOpacity
              onPress={handleAddBabysitter}
              style={{
                backgroundColor: '#F7F3FF',
                borderRadius: 12,
                paddingVertical: 12,
                alignItems: 'center',
                borderWidth: 2,
                borderColor: '#7E57C2',
                marginBottom: 20,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Ionicons name="add" size={20} color="#7E57C2" />
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#7E57C2' }}>
                  Add Babysitter
                </Text>
              </View>
            </TouchableOpacity>

            {babysitters.length > 0 && (
              <FlatList
                data={babysitters}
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
                        {item.name || 'Babysitter'}
                      </Text>
                      <Text style={{ fontSize: 12, color: '#999999', marginTop: 2 }}>
                        {item.email || item.phone}
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => setBabysitters(babysitters.filter(b => b.id !== item.id))}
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
            )}
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
}
