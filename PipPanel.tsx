import { View, Text, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '@/components/ui/Avatar';

interface PipPanelProps {
  visible: boolean;
  onClose: () => void;
}

const mockNotifications = [
  {
    id: '1',
    type: 'suggestion',
    title: '💡 Smart Match',
    message: 'The Martinez family shares your schedule and lives nearby. Want to connect?',
    action: 'View Profile',
    priority: 'high',
    timestamp: '5m ago',
  },
  {
    id: '2',
    type: 'reminder',
    title: '📅 Hosting Reminder',
    message: 'You\'re hosting "After School Play" tomorrow at 3pm. 4 kids confirmed.',
    action: 'View Details',
    priority: 'medium',
    timestamp: '1h ago',
  },
  {
    id: '3',
    type: 'insight',
    title: '⚖️ Balance Update',
    message: 'Great job! Your pod rotations are perfectly balanced this month.',
    priority: 'low',
    timestamp: '2h ago',
  },
  {
    id: '4',
    type: 'suggestion',
    title: '🎯 Pod Suggestion',
    message: 'You and 3 other families all need Friday care. Create a "Friday Fun Pod"?',
    action: 'Create Pod',
    priority: 'high',
    timestamp: '3h ago',
  },
];

export function PipPanel({ visible, onClose }: PipPanelProps) {
  const urgentNotifications = mockNotifications.filter(n => n.priority === 'high');
  const recentNotifications = mockNotifications.filter(n => n.priority !== 'high');

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
        <View style={{
          marginTop: 100,
          backgroundColor: '#FFFFFF',
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          flex: 1,
        }}>
          {/* Header */}
          <View style={{
            paddingHorizontal: 20,
            paddingTop: 8,
            paddingBottom: 16,
            borderBottomWidth: 1,
            borderBottomColor: '#E5E7EB',
          }}>
            <View style={{
              width: 40,
              height: 4,
              backgroundColor: '#E5E7EB',
              borderRadius: 2,
              alignSelf: 'center',
              marginBottom: 16,
            }} />

            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: '#8B5CF6',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}>
                  <Ionicons name="sparkles" size={22} color="#FFFFFF" />
                </View>
                <View>
                  <Text style={{
                    fontSize: 20,
                    fontWeight: 'bold',
                    color: '#111827',
                  }}>
                    Pip Assistant
                  </Text>
                  <Text style={{ fontSize: 13, color: '#6B7280' }}>
                    Your AI care coordinator
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={onClose}
                style={{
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
            </View>
          </View>

          {/* Content */}
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
            {/* Urgent Section */}
            {urgentNotifications.length > 0 && (
              <View style={{ marginBottom: 24 }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 12,
                }}>
                  <View style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: '#EF4444',
                    marginRight: 8,
                  }} />
                  <Text style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#EF4444',
                  }}>
                    Urgent ({urgentNotifications.length})
                  </Text>
                </View>

                {urgentNotifications.map((notification) => (
                  <View
                    key={notification.id}
                    style={{
                      backgroundColor: '#FEF2F2',
                      borderWidth: 1,
                      borderColor: '#FECACA',
                      borderRadius: 16,
                      padding: 16,
                      marginBottom: 12,
                    }}
                  >
                    <Text style={{
                      fontSize: 15,
                      fontWeight: 'bold',
                      color: '#111827',
                      marginBottom: 8,
                    }}>
                      {notification.title}
                    </Text>
                    <Text style={{
                      fontSize: 14,
                      color: '#6B7280',
                      lineHeight: 20,
                      marginBottom: 12,
                    }}>
                      {notification.message}
                    </Text>
                    {notification.action && (
                      <TouchableOpacity
                        style={{
                          backgroundColor: '#EF4444',
                          paddingVertical: 10,
                          paddingHorizontal: 16,
                          borderRadius: 10,
                          alignSelf: 'flex-start',
                        }}
                      >
                        <Text style={{
                          fontSize: 14,
                          fontWeight: '600',
                          color: '#FFFFFF',
                        }}>
                          {notification.action}
                        </Text>
                      </TouchableOpacity>
                    )}
                    <Text style={{
                      fontSize: 11,
                      color: '#9CA3AF',
                      marginTop: 8,
                    }}>
                      {notification.timestamp}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* Recent Section */}
            <View>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 12,
              }}>
                Recent Updates
              </Text>

              {recentNotifications.map((notification) => (
                <View
                  key={notification.id}
                  style={{
                    backgroundColor: '#F9FAFB',
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                    borderRadius: 16,
                    padding: 16,
                    marginBottom: 12,
                  }}
                >
                  <Text style={{
                    fontSize: 15,
                    fontWeight: 'bold',
                    color: '#111827',
                    marginBottom: 8,
                  }}>
                    {notification.title}
                  </Text>
                  <Text style={{
                    fontSize: 14,
                    color: '#6B7280',
                    lineHeight: 20,
                    marginBottom: notification.action ? 12 : 8,
                  }}>
                    {notification.message}
                  </Text>
                  {notification.action && (
                    <TouchableOpacity
                      style={{
                        backgroundColor: '#8B5CF6',
                        paddingVertical: 10,
                        paddingHorizontal: 16,
                        borderRadius: 10,
                        alignSelf: 'flex-start',
                        marginBottom: 8,
                      }}
                    >
                      <Text style={{
                        fontSize: 14,
                        fontWeight: '600',
                        color: '#FFFFFF',
                      }}>
                        {notification.action}
                      </Text>
                    </TouchableOpacity>
                  )}
                  <Text style={{
                    fontSize: 11,
                    color: '#9CA3AF',
                  }}>
                    {notification.timestamp}
                  </Text>
                </View>
              ))}
            </View>

            {/* Empty State */}
            {mockNotifications.length === 0 && (
              <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: 60,
              }}>
                <View style={{
                  width: 80,
                  height: 80,
                  borderRadius: 40,
                  backgroundColor: '#F3F4F6',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}>
                  <Ionicons name="checkmark-circle" size={40} color="#10B981" />
                </View>
                <Text style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  color: '#111827',
                  marginBottom: 8,
                }}>
                  All Caught Up!
                </Text>
                <Text style={{
                  fontSize: 14,
                  color: '#6B7280',
                  textAlign: 'center',
                }}>
                  Pip will notify you of important updates and suggestions.
                </Text>
              </View>
            )}
          </ScrollView>

          {/* Footer Actions */}
          <View style={{
            paddingHorizontal: 20,
            paddingVertical: 16,
            borderTopWidth: 1,
            borderTopColor: '#E5E7EB',
          }}>
            <TouchableOpacity
              style={{
                backgroundColor: '#F3F4F6',
                paddingVertical: 12,
                borderRadius: 12,
                alignItems: 'center',
              }}
            >
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#6B7280',
              }}>
                Mark All as Read
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}