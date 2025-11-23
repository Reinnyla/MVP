import { View, Text, ScrollView, TouchableOpacity, Modal, Switch, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '@/components/ui/Avatar';
import { BlurView } from 'expo-blur';

interface UserDrawerProps {
  visible: boolean;
  onClose: () => void;
}

export function UserDrawer({ visible, onClose }: UserDrawerProps) {
  const user = {
    name: 'Rein Leitch',
    role: 'Primary Parent',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    verified: true,
    premium: true,
    household: {
      name: 'The Leitch Family',
      members: [
        { name: 'Rein', role: 'Primary Parent', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
        { name: 'Sarah', role: 'Co-Parent', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1e0?w=100&h=100&fit=crop&crop=face' },
      ],
      verified: true,
    },
    plan: {
      name: 'Family Connect Plan',
      status: 'Active',
      type: 'premium',
    },
  };

  const renderSectionHeader = (icon: any, title: string) => (
    <View style={{
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
      marginTop: 24,
    }}>
      <View style={{
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
      }}>
        <Ionicons name={icon} size={16} color="#5856D6" />
      </View>
      <Text style={{
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
      }}>
        {title}
      </Text>
    </View>
  );

  const renderMenuItem = (icon: any, label: string, onPress?: () => void, badge?: string, rightElement?: React.ReactNode) => (
    <TouchableOpacity
      onPress={onPress || (() => Alert.alert(label, `${label} screen coming soon`))}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderRadius: 10,
        backgroundColor: '#FFFFFF',
        marginBottom: 8,
      }}
    >
      <Ionicons name={icon} size={20} color="#6B7280" style={{ marginRight: 12 }} />
      <Text style={{
        flex: 1,
        fontSize: 15,
        color: '#374151',
      }}>
        {label}
      </Text>
      {badge && (
        <View style={{
          backgroundColor: '#EF444420',
          paddingHorizontal: 8,
          paddingVertical: 2,
          borderRadius: 8,
          marginRight: 8,
        }}>
          <Text style={{ fontSize: 11, fontWeight: '600', color: '#EF4444' }}>
            {badge}
          </Text>
        </View>
      )}
      {rightElement || <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />}
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={{ flex: 1, flexDirection: 'row' }}>
        {/* Backdrop */}
        <TouchableOpacity
          activeOpacity={1}
          onPress={onClose}
          style={{ flex: 0.2, backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        />

        {/* Drawer Content */}
        <View style={{
          flex: 0.8,
          backgroundColor: '#F9FAFB',
        }}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Header Section */}
            <View style={{
              backgroundColor: '#FFFFFF',
              padding: 20,
              paddingTop: 60,
              borderBottomWidth: 1,
              borderBottomColor: '#E5E7EB',
            }}>
              {/* Close Button */}
              <TouchableOpacity
                onPress={onClose}
                style={{
                  position: 'absolute',
                  top: 60,
                  right: 20,
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: '#F3F4F6',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="close" size={20} color="#6B7280" />
              </TouchableOpacity>

              {/* Profile Section */}
              <View style={{ alignItems: 'center', marginBottom: 20 }}>
                <View style={{ position: 'relative', marginBottom: 12 }}>
                  <Avatar uri={user.avatar} size={80} />
                  {user.verified && (
                    <View style={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      width: 26,
                      height: 26,
                      borderRadius: 13,
                      backgroundColor: '#3B82F6',
                      borderWidth: 3,
                      borderColor: '#FFFFFF',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                    </View>
                  )}
                </View>

                <Text style={{
                  fontSize: 20,
                  fontWeight: 'bold',
                  color: '#111827',
                  marginBottom: 4,
                }}>
                  {user.name}
                </Text>

                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 16,
                }}>
                  <Text style={{
                    fontSize: 14,
                    color: '#6B7280',
                    marginRight: 8,
                  }}>
                    {user.role}
                  </Text>
                  {user.premium && (
                    <View style={{
                      backgroundColor: '#F59E0B20',
                      paddingHorizontal: 8,
                      paddingVertical: 2,
                      borderRadius: 8,
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                      <Ionicons name="star" size={12} color="#F59E0B" style={{ marginRight: 4 }} />
                      <Text style={{ fontSize: 11, fontWeight: '600', color: '#F59E0B' }}>
                        Premium
                      </Text>
                    </View>
                  )}
                </View>

                <TouchableOpacity
                  style={{
                    backgroundColor: '#5856D6',
                    paddingHorizontal: 20,
                    paddingVertical: 10,
                    borderRadius: 10,
                  }}
                >
                  <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>
                    View My Profile
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Quick Actions */}
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingVertical: 10,
                  borderTopWidth: 1,
                  borderTopColor: '#F3F4F6',
                  marginTop: 12,
                }}
              >
                <Ionicons name="swap-horizontal" size={16} color="#5856D6" style={{ marginRight: 6 }} />
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#5856D6' }}>
                  Switch Household
                </Text>
              </TouchableOpacity>
            </View>

            {/* Content Sections */}
            <View style={{ padding: 20 }}>
              {/* Household Section */}
              {renderSectionHeader('home', 'Household')}
              <View style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                padding: 16,
                marginBottom: 8,
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 12,
                }}>
                  <Text style={{
                    flex: 1,
                    fontSize: 16,
                    fontWeight: '600',
                    color: '#111827',
                  }}>
                    {user.household.name}
                  </Text>
                  {user.household.verified && (
                    <Ionicons name="shield-checkmark" size={20} color="#10B981" />
                  )}
                </View>

                {/* Members */}
                <View style={{ marginBottom: 16 }}>
                  {user.household.members.map((member, idx) => (
                    <View
                      key={idx}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingVertical: 8,
                      }}
                    >
                      <Avatar uri={member.avatar} size={36} />
                      <View style={{ flex: 1, marginLeft: 10 }}>
                        <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>
                          {member.name}
                        </Text>
                        <Text style={{ fontSize: 12, color: '#6B7280' }}>
                          {member.role}
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>

                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingVertical: 10,
                    borderTopWidth: 1,
                    borderTopColor: '#F3F4F6',
                  }}
                >
                  <Ionicons name="add-circle-outline" size={18} color="#5856D6" style={{ marginRight: 6 }} />
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#5856D6' }}>
                    Invite Member
                  </Text>
                </TouchableOpacity>
              </View>

              {renderMenuItem('shield-checkmark-outline', 'Manage Family Verification')}
              {renderMenuItem('settings-outline', 'Household Settings')}

              {/* Subscription & Plan */}
              {renderSectionHeader('card', 'Subscription & Plan')}
              <View style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                padding: 16,
                marginBottom: 8,
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 4,
                }}>
                  <Text style={{
                    flex: 1,
                    fontSize: 16,
                    fontWeight: '600',
                    color: '#111827',
                  }}>
                    {user.plan.name}
                  </Text>
                  <View style={{
                    backgroundColor: '#10B98120',
                    paddingHorizontal: 8,
                    paddingVertical: 3,
                    borderRadius: 8,
                  }}>
                    <Text style={{ fontSize: 11, fontWeight: '600', color: '#10B981' }}>
                      {user.plan.status}
                    </Text>
                  </View>
                </View>
                <Text style={{ fontSize: 13, color: '#6B7280', marginBottom: 12 }}>
                  Premium features unlocked
                </Text>
                <TouchableOpacity
                  style={{
                    backgroundColor: '#F3F4F6',
                    paddingVertical: 10,
                    borderRadius: 8,
                    alignItems: 'center',
                  }}
                >
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#374151' }}>
                    Manage Plan
                  </Text>
                </TouchableOpacity>
              </View>

              {renderMenuItem('gift-outline', 'Promo Codes & Referrals')}

              {/* Privacy & Security */}
              {renderSectionHeader('shield', 'Privacy & Security')}
              {renderMenuItem('finger-print', 'Verification Center', undefined, 'Verified')}
              {renderMenuItem('lock-closed-outline', 'Privacy Settings')}
              {renderMenuItem('ban-outline', 'Blocked Users & Reports')}
              {renderMenuItem('key-outline', 'Two-Factor Authentication')}
              {renderMenuItem('shield-checkmark-outline', 'Data & Permissions')}

              {/* Communications */}
              {renderSectionHeader('notifications', 'Communications & Notifications')}
              {renderMenuItem('notifications-outline', 'Notification Preferences')}
              {renderMenuItem('chatbubble-ellipses-outline', 'Message Settings')}
              {renderMenuItem('chatbubbles-outline', 'Live Chat Availability')}
              {renderMenuItem('mail-outline', 'Connected Channels')}

              {/* App Integrations */}
              {renderSectionHeader('link', 'App Integrations')}
              {renderMenuItem('calendar-outline', 'Connected Calendars')}
              {renderMenuItem('people-outline', 'Connected Contacts')}
              {renderMenuItem('business-outline', 'Linked Providers')}
              {renderMenuItem('phone-portrait-outline', 'Device Permissions')}

              {/* Data & Support */}
              {renderSectionHeader('help-circle', 'Data & Support')}
              {renderMenuItem('book-outline', 'Help Center / FAQ')}
              {renderMenuItem('chatbubble-outline', 'Contact Support')}
              {renderMenuItem('alert-circle-outline', 'Report an Issue')}
              {renderMenuItem('document-text-outline', 'Terms of Service')}
              {renderMenuItem('shield-outline', 'Privacy Policy')}
              {renderMenuItem('trash-outline', 'Delete My Account')}

              {/* Footer */}
              <View style={{
                marginTop: 32,
                paddingTop: 20,
                borderTopWidth: 1,
                borderTopColor: '#E5E7EB',
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingVertical: 12,
                  paddingHorizontal: 12,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 10,
                  marginBottom: 12,
                }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="moon-outline" size={20} color="#6B7280" style={{ marginRight: 12 }} />
                    <Text style={{ fontSize: 15, color: '#374151' }}>
                      Dark Mode
                    </Text>
                  </View>
                  <Switch
                    value={false}
                    onValueChange={() => Alert.alert('Dark Mode', 'Coming soon!')}
                    trackColor={{ false: '#E5E7EB', true: '#5856D6' }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <TouchableOpacity
                  onPress={() => Alert.alert('Log Out', 'Are you sure you want to log out?', [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Log Out', style: 'destructive' },
                  ])}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingVertical: 14,
                    backgroundColor: '#FEE2E2',
                    borderRadius: 10,
                  }}
                >
                  <Ionicons name="log-out-outline" size={20} color="#EF4444" style={{ marginRight: 8 }} />
                  <Text style={{ fontSize: 15, fontWeight: '600', color: '#EF4444' }}>
                    Log Out
                  </Text>
                </TouchableOpacity>

                <Text style={{
                  textAlign: 'center',
                  fontSize: 12,
                  color: '#9CA3AF',
                  marginTop: 20,
                }}>
                  Nyla v1.0.0
                </Text>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
