import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Switch, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { usePods } from '@/hooks/usePods';
import { useState } from 'react';

export default function PodSettingsScreen() {
  const { id } = useLocalSearchParams();
  const { pods } = usePods();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  // Mock state for pod data
  const [podData, setPodData] = useState({
    name: 'Summer Squad',
    description: 'A tight-knit group of families who love outdoor activities and weekend hangouts.',
    location: 'Downtown District',
    anchor_spot: 'Central Park',
    pod_type: 'playdate-pod',
    visibility: 'private',
    max_families: 6,
    trial_period_days: 30,
    requires_playdate: true,
    userRole: 'host', // 'host', 'co-host', 'member'
  });

  const [editForm, setEditForm] = useState(podData);
  const [members, setMembers] = useState([
    { id: 1, name: 'Your Family', role: 'host', status: 'active', email: 'you@family.com' },
    { id: 2, name: 'Family A', role: 'co-host', status: 'active', email: 'familya@email.com' },
    { id: 3, name: 'Family B', role: 'member', status: 'active', email: 'familyb@email.com' },
    { id: 4, name: 'Family C', role: 'member', status: 'active', email: 'familyc@email.com' },
  ]);

  const [pendingInvites, setPendingInvites] = useState([
    { id: 1, email: 'newfamily@email.com', name: 'New Family', sentAt: '2 hours ago', status: 'pending' }
  ]);

  const pod = pods.find(p => p.id === id);
  const isHostOrCohost = podData.userRole === 'host' || podData.userRole === 'co-host';

  if (!pod) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F7' }}>
        <Ionicons name="alert-circle" size={48} color="#EF4444" />
        <Text style={{ fontSize: 18, color: '#6B7280', marginTop: 16 }}>Pod not found</Text>
      </View>
    );
  }

  // Only host/co-host can view settings
  if (!isHostOrCohost) {
    return (
      <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
        <View style={{ padding: 16, alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
          <Ionicons name="lock-closed" size={48} color="#FF7043" />
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#222222', marginTop: 16 }}>
            Admin Only
          </Text>
          <Text style={{ fontSize: 14, color: '#666666', marginTop: 8, textAlign: 'center' }}>
            Only pod hosts and co-hosts can manage settings.
          </Text>
        </View>
      </ScrollView>
    );
  }

  const handleSaveDetails = () => {
    setPodData(editForm);
    setShowEditModal(false);
    Alert.alert('Success', 'Pod details updated!');
  };

  const handleInviteCohost = () => {
    if (!inviteEmail.trim() || !inviteName.trim()) {
      Alert.alert('Missing Info', 'Please enter both name and email');
      return;
    }

    // Add to pending invites
    setPendingInvites([
      ...pendingInvites,
      {
        id: pendingInvites.length + 1,
        email: inviteEmail,
        name: inviteName,
        sentAt: 'Just now',
        status: 'pending'
      }
    ]);

    // Mock: Send email & app notification
    console.log(`📧 EMAIL NOTIFICATION SENT:
    To: ${inviteEmail}
    Subject: You're invited to be a co-host for ${podData.name}!
    Body: ${inviteName} has been invited to join ${podData.name} as a co-host. They can edit pod details, manage members, and create sessions!
📱 APP NOTIFICATION QUEUED:
    When ${inviteName} opens the app, they'll see: "You've been invited to co-host ${podData.name}"`);

    setInviteEmail('');
    setInviteName('');
    setShowInviteModal(false);
    Alert.alert('Invitation Sent!', `${inviteName} will receive an email and app notification.`);
  };

  const handleChangeMemberRole = (memberId: number, newRole: string) => {
    if (memberId === 1) {
      Alert.alert('Cannot Change', 'You cannot change your own role');
      return;
    }
    setMembers(members.map(m => 
      m.id === memberId ? { ...m, role: newRole } : m
    ));
    Alert.alert('Role Updated', `Member role changed to ${newRole}`);
  };

  const handleRemoveMember = (memberId: number, memberName: string) => {
    if (memberId === 1) {
      Alert.alert('Cannot Remove', 'You cannot remove yourself');
      return;
    }

    Alert.alert('Remove Member?', `Are you sure you want to remove ${memberName} from this pod? This cannot be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          setMembers(members.filter(m => m.id !== memberId));
          Alert.alert('Removed', `${memberName} has been removed from the pod`);
        }
      }
    ]);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20 }}>
        {/* Pod Details Section */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 14,
          padding: 16,
          marginBottom: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 4,
          elevation: 2,
          borderTopWidth: 3,
          borderTopColor: '#FF7043',
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222' }}>
              Pod Details
            </Text>
            <TouchableOpacity
              onPress={() => {
                setEditForm(podData);
                setShowEditModal(true);
              }}
              style={{
                backgroundColor: '#E6D9F5',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#7E57C2',
              }}
            >
              <Text style={{ fontSize: 12, fontWeight: '600', color: '#7E57C2' }}>
                Edit
              </Text>
            </TouchableOpacity>
          </View>

          <View style={{ gap: 12 }}>
            <View>
              <Text style={{ fontSize: 12, fontWeight: '500', color: '#999999', marginBottom: 4 }}>
                POD NAME
              </Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                {podData.name}
              </Text>
            </View>

            <View>
              <Text style={{ fontSize: 12, fontWeight: '500', color: '#999999', marginBottom: 4 }}>
                DESCRIPTION
              </Text>
              <Text style={{ fontSize: 14, color: '#555555', lineHeight: 20 }}>
                {podData.description}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: '500', color: '#999999', marginBottom: 4 }}>
                  LOCATION
                </Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                  {podData.anchor_spot}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: '500', color: '#999999', marginBottom: 4 }}>
                  VISIBILITY
                </Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', textTransform: 'capitalize' }}>
                  {podData.visibility}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: '500', color: '#999999', marginBottom: 4 }}>
                  MAX FAMILIES
                </Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                  {podData.max_families}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: '500', color: '#999999', marginBottom: 4 }}>
                  TRIAL PERIOD
                </Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                  {podData.trial_period_days} days
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Members Section */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 14,
          padding: 16,
          marginBottom: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 4,
          elevation: 2,
          borderTopWidth: 3,
          borderTopColor: '#4CAF93',
        }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222', marginBottom: 12 }}>
            Members ({members.length})
          </Text>

          {members.map((member, idx) => (
            <View key={member.id} style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 12,
              borderBottomWidth: idx < members.length - 1 ? 1 : 0,
              borderBottomColor: '#F0E8E5',
            }}>
              <View style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: member.role === 'host' ? '#FF7043' : member.role === 'co-host' ? '#7E57C2' : '#E6D9F5',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              }}>
                <Text style={{
                  fontSize: 12,
                  fontWeight: '700',
                  color: member.role === 'host' || member.role === 'co-host' ? '#FFFFFF' : '#7E57C2',
                }}>
                  {member.name.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                </Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 2 }}>
                  {member.name}
                </Text>
                <Text style={{ fontSize: 12, color: '#999999' }}>
                  {member.email}
                </Text>
              </View>

              {member.id !== 1 && (
                <TouchableOpacity
                  onPress={() => {
                    Alert.alert(
                      `Change ${member.name}'s Role`,
                      'Select new role:',
                      [
                        { text: 'Cancel', style: 'cancel' },
                        {
                          text: 'Make Co-host',
                          onPress: () => handleChangeMemberRole(member.id, 'co-host')
                        },
                        {
                          text: 'Make Member',
                          onPress: () => handleChangeMemberRole(member.id, 'member')
                        }
                      ]
                    );
                  }}
                  style={{
                    backgroundColor: '#E6D9F5',
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 6,
                    marginRight: 8,
                    borderWidth: 1,
                    borderColor: '#7E57C2',
                  }}
                >
                  <Text style={{ fontSize: 11, fontWeight: '600', color: '#7E57C2', textTransform: 'capitalize' }}>
                    {member.role}
                  </Text>
                </TouchableOpacity>
              )}

              {member.id !== 1 && (
                <TouchableOpacity
                  onPress={() => handleRemoveMember(member.id, member.name)}
                  style={{
                    backgroundColor: '#FFEDE5',
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 1,
                    borderColor: '#FF7043',
                  }}
                >
                  <Ionicons name="close" size={16} color="#FF7043" />
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>

        {/* Pending Invites */}
        {pendingInvites.length > 0 && (
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 14,
            padding: 16,
            marginBottom: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 4,
            elevation: 2,
            borderTopWidth: 3,
            borderTopColor: '#F59E0B',
          }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222', marginBottom: 12 }}>
              Pending Invites ({pendingInvites.length})
            </Text>

            {pendingInvites.map((invite, idx) => (
              <View key={invite.id} style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                borderBottomWidth: idx < pendingInvites.length - 1 ? 1 : 0,
                borderBottomColor: '#F0E8E5',
              }}>
                <View style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  backgroundColor: '#FFF8F4',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}>
                  <Ionicons name="mail" size={18} color="#FF7043" />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 2 }}>
                    {invite.name}
                  </Text>
                  <Text style={{ fontSize: 12, color: '#999999' }}>
                    {invite.email} • {invite.sentAt}
                  </Text>
                </View>

                <View style={{
                  backgroundColor: '#FFF8F4',
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 6,
                  borderWidth: 1,
                  borderColor: '#FF7043',
                }}>
                  <Text style={{ fontSize: 11, fontWeight: '600', color: '#FF7043' }}>
                    Pending
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Invite Co-host Button */}
        <TouchableOpacity
          onPress={() => setShowInviteModal(true)}
          style={{
            backgroundColor: '#FF7043',
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: 'center',
            marginBottom: 16,
            shadowColor: '#FF7043',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 4,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Ionicons name="add-circle" size={20} color="#FFFFFF" />
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>
              Invite Co-host
            </Text>
          </View>
        </TouchableOpacity>

        {/* Danger Zone */}
        <View style={{
          backgroundColor: '#FFEDE5',
          borderRadius: 12,
          padding: 16,
          borderWidth: 1,
          borderColor: '#FF7043',
          borderTopWidth: 3,
        }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: '#FF7043', marginBottom: 12 }}>
            ⚠️ Danger Zone
          </Text>

          {podData.userRole === 'host' && (
            <TouchableOpacity
              onPress={() => {
                Alert.alert(
                  'Delete Pod?',
                  'This will permanently delete the pod and all associated data. This cannot be undone.',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { 
                      text: 'Delete', 
                      style: 'destructive',
                      onPress: () => Alert.alert('Pod Deleted', 'The pod has been permanently deleted.')
                    }
                  ]
                );
              }}
              style={{
                backgroundColor: '#FF7043',
                borderRadius: 8,
                paddingVertical: 12,
                alignItems: 'center',
                marginBottom: 10,
              }}
            >
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>
                Delete Pod
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={() => {
              Alert.alert(
                'Leave Pod?',
                'You will no longer have access to this pod.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { 
                    text: 'Leave', 
                    style: 'destructive',
                    onPress: () => Alert.alert('Left Pod', 'You have left the pod.')
                  }
                ]
              );
            }}
            style={{
              backgroundColor: '#FFF8F4',
              borderRadius: 8,
              paddingVertical: 12,
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#FF7043',
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#FF7043' }}>
              Leave Pod
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Edit Pod Details Modal */}
      <Modal visible={showEditModal} animationType="slide" presentationStyle="pageSheet">
        <View style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
          <View style={{
            backgroundColor: '#FFFFFF',
            paddingHorizontal: 20,
            paddingVertical: 12,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottomWidth: 1,
            borderBottomColor: '#F0E8E5',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.04,
            shadowRadius: 2,
            elevation: 1,
          }}>
            <TouchableOpacity onPress={() => setShowEditModal(false)}>
              <Ionicons name="close" size={24} color="#666666" />
            </TouchableOpacity>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222' }}>
              Edit Pod Details
            </Text>
            <TouchableOpacity onPress={handleSaveDetails}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#FF7043' }}>
                Save
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={{ padding: 20 }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Pod Name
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
              value={editForm.name}
              onChangeText={(text) => setEditForm({ ...editForm, name: text })}
              placeholderTextColor="#999999"
            />

            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Description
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
                marginBottom: 20,
              }}
              value={editForm.description}
              onChangeText={(text) => setEditForm({ ...editForm, description: text })}
              multiline
              placeholderTextColor="#999999"
            />

            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Location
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
              value={editForm.anchor_spot}
              onChangeText={(text) => setEditForm({ ...editForm, anchor_spot: text })}
              placeholderTextColor="#999999"
            />

            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Max Families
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
              value={String(editForm.max_families)}
              onChangeText={(text) => setEditForm({ ...editForm, max_families: parseInt(text) || 6 })}
              keyboardType="number-pad"
              placeholderTextColor="#999999"
            />

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222' }}>
                Requires Playdate
              </Text>
              <Switch
                value={editForm.requires_playdate}
                onValueChange={(val) => setEditForm({ ...editForm, requires_playdate: val })}
                trackColor={{ false: '#F0E8E5', true: '#4CAF93' }}
                thumbColor={editForm.requires_playdate ? '#FFFFFF' : '#FFFFFF'}
              />
            </View>
          </ScrollView>
        </View>
      </Modal>

      {/* Invite Co-host Modal */}
      <Modal visible={showInviteModal} animationType="slide" presentationStyle="pageSheet">
        <View style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
          <View style={{
            backgroundColor: '#FFFFFF',
            paddingHorizontal: 20,
            paddingVertical: 12,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottomWidth: 1,
            borderBottomColor: '#F0E8E5',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.04,
            shadowRadius: 2,
            elevation: 1,
          }}>
            <TouchableOpacity onPress={() => setShowInviteModal(false)}>
              <Ionicons name="close" size={24} color="#666666" />
            </TouchableOpacity>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222' }}>
              Invite Co-host
            </Text>
            <TouchableOpacity onPress={handleInviteCohost}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#FF7043' }}>
                Send
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={{ padding: 20 }}>
            <View style={{
              backgroundColor: '#E6D9F5',
              borderRadius: 12,
              paddingHorizontal: 14,
              paddingVertical: 12,
              marginBottom: 20,
              borderLeftWidth: 3,
              borderLeftColor: '#7E57C2',
            }}>
              <Text style={{ fontSize: 12, fontWeight: '500', color: '#7E57C2', lineHeight: 16 }}>
                Co-hosts can edit pod details, manage members, and create sessions. They'll receive an email invite + app notification.
              </Text>
            </View>

            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Family Name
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
              placeholder="e.g., The Johnsons"
              placeholderTextColor="#999999"
              value={inviteName}
              onChangeText={setInviteName}
            />

            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Email Address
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
              placeholder="name@example.com"
              placeholderTextColor="#999999"
              value={inviteEmail}
              onChangeText={setInviteEmail}
              keyboardType="email-address"
            />
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
}