import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Avatar } from '@/components/ui/Avatar';

interface MessagesPanelProps {
  visible: boolean;
  onClose: () => void;
}

type FilterType = 'all' | 'family' | 'matches' | 'providers';

const mockConversations = [
  {
    id: '1',
    name: 'Sarah Martinez',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1e0?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Sounds great! See you Thursday at 3pm',
    timestamp: '2m ago',
    unread: 2,
    verified: true,
    type: 'family',
    pinned: true,
  },
  {
    id: '2',
    name: 'The Johnson Family',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Thanks for hosting last week!',
    timestamp: '1h ago',
    unread: 0,
    verified: true,
    type: 'family',
    pinned: false,
  },
  {
    id: '3',
    name: 'The Garcia Family',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Would love to set up a playdate!',
    timestamp: '3h ago',
    unread: 1,
    verified: true,
    type: 'matches',
    pinned: false,
  },
  {
    id: '4',
    name: 'Bright Beginnings Daycare',
    avatar: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Open enrollment starts next month',
    timestamp: '1d ago',
    unread: 0,
    verified: true,
    type: 'providers',
    pinned: false,
  },
];

export function MessagesPanel({ visible, onClose }: MessagesPanelProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [messageText, setMessageText] = useState('');

  const filters = [
    { id: 'all', label: 'All', icon: 'chatbubbles' },
    { id: 'family', label: 'Family / Friends', icon: 'people' },
    { id: 'matches', label: 'Matches', icon: 'heart' },
    { id: 'providers', label: 'Providers', icon: 'business' },
  ];

  const filteredConversations = mockConversations.filter(conv => {
    if (selectedFilter !== 'all' && conv.type !== selectedFilter) return false;
    if (searchQuery && !conv.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const pinnedConversations = filteredConversations.filter(c => c.pinned);
  const regularConversations = filteredConversations.filter(c => !c.pinned);

  const handleSendMessage = () => {
    if (messageText.trim()) {
      Alert.alert('Message Sent', `Sent to ${selectedConversation.name}`);
      setMessageText('');
    }
  };

  if (selectedConversation) {
    // Conversation View
    return (
      <Modal visible={visible} animationType="slide">
        <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
          {/* Header */}
          <View style={{
            backgroundColor: '#FFFFFF',
            paddingTop: 60,
            paddingHorizontal: 16,
            paddingBottom: 12,
            borderBottomWidth: 1,
            borderBottomColor: '#E5E7EB',
          }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 12,
            }}>
              <TouchableOpacity
                onPress={() => setSelectedConversation(null)}
                style={{ marginRight: 12 }}
              >
                <Ionicons name="chevron-back" size={24} color="#111827" />
              </TouchableOpacity>

              <Avatar uri={selectedConversation.avatar} size={40} />

              <View style={{ flex: 1, marginLeft: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#111827',
                    marginRight: 6,
                  }}>
                    {selectedConversation.name}
                  </Text>
                  {selectedConversation.verified && (
                    <Ionicons name="checkmark-circle" size={16} color="#3B82F6" />
                  )}
                </View>
                <Text style={{ fontSize: 13, color: '#6B7280' }}>
                  Active now
                </Text>
              </View>

              <TouchableOpacity
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: '#F3F4F6',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="ellipsis-horizontal" size={20} color="#6B7280" />
              </TouchableOpacity>
            </View>

            {/* Quick Actions */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: '#F3F4F6',
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 16,
                  }}
                >
                  <Ionicons name="person" size={14} color="#6B7280" style={{ marginRight: 4 }} />
                  <Text style={{ fontSize: 13, color: '#6B7280' }}>View Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: '#F3F4F6',
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 16,
                  }}
                >
                  <Ionicons name="add-circle" size={14} color="#6B7280" style={{ marginRight: 4 }} />
                  <Text style={{ fontSize: 13, color: '#6B7280' }}>Add to Pod</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: '#F3F4F6',
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 16,
                  }}
                >
                  <Ionicons name="notifications-off" size={14} color="#6B7280" style={{ marginRight: 4 }} />
                  <Text style={{ fontSize: 13, color: '#6B7280' }}>Mute</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>

          {/* Messages */}
          <ScrollView style={{ flex: 1, padding: 16 }}>
            {/* Mock messages */}
            <View style={{ alignItems: 'flex-start', marginBottom: 16 }}>
              <View style={{
                backgroundColor: '#FFFFFF',
                padding: 12,
                borderRadius: 16,
                borderBottomLeftRadius: 4,
                maxWidth: '80%',
              }}>
                <Text style={{ fontSize: 15, color: '#111827' }}>
                  Hey! Want to plan a playdate next week?
                </Text>
                <Text style={{ fontSize: 11, color: '#9CA3AF', marginTop: 4 }}>
                  10:23 AM
                </Text>
              </View>
            </View>

            <View style={{ alignItems: 'flex-end', marginBottom: 16 }}>
              <View style={{
                backgroundColor: '#5856D6',
                padding: 12,
                borderRadius: 16,
                borderBottomRightRadius: 4,
                maxWidth: '80%',
              }}>
                <Text style={{ fontSize: 15, color: '#FFFFFF' }}>
                  Sounds great! How about Thursday afternoon?
                </Text>
                <Text style={{ fontSize: 11, color: '#E0E0FF', marginTop: 4 }}>
                  10:25 AM
                </Text>
              </View>
            </View>

            {/* Pip Smart Suggestion */}
            <View style={{
              backgroundColor: '#FEF3C7',
              borderRadius: 12,
              padding: 12,
              marginBottom: 16,
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <Ionicons name="bulb" size={16} color="#92400E" style={{ marginRight: 8 }} />
              <Text style={{ flex: 1, fontSize: 13, color: '#92400E' }}>
                Pip suggests: Send calendar invite?
              </Text>
              <TouchableOpacity
                style={{
                  backgroundColor: '#F59E0B',
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 8,
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#FFFFFF' }}>
                  Send
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Message Composer */}
          <View style={{
            backgroundColor: '#FFFFFF',
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderTopWidth: 1,
            borderTopColor: '#E5E7EB',
          }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#F3F4F6',
              borderRadius: 20,
              paddingHorizontal: 12,
              paddingVertical: 8,
            }}>
              <TouchableOpacity style={{ marginRight: 8 }}>
                <Ionicons name="add-circle" size={24} color="#6B7280" />
              </TouchableOpacity>

              <TextInput
                placeholder="Type a message..."
                value={messageText}
                onChangeText={setMessageText}
                style={{
                  flex: 1,
                  fontSize: 15,
                  color: '#111827',
                }}
                placeholderTextColor="#9CA3AF"
                multiline
              />

              <TouchableOpacity
                onPress={handleSendMessage}
                disabled={!messageText.trim()}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: messageText.trim() ? '#5856D6' : '#E5E7EB',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: 8,
                }}
              >
                <Ionicons name="send" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  // Inbox View
  return (
    <Modal visible={visible} animationType="slide">
      <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
        {/* Header */}
        <View style={{
          backgroundColor: '#FFFFFF',
          paddingTop: 60,
          paddingHorizontal: 16,
          paddingBottom: 12,
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}>
            <Text style={{
              fontSize: 28,
              fontWeight: 'bold',
              color: '#111827',
            }}>
              Messages
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Search */}
          <View style={{
            backgroundColor: '#F3F4F6',
            borderRadius: 12,
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 12,
            paddingVertical: 10,
            marginBottom: 12,
          }}>
            <Ionicons name="search" size={20} color="#9CA3AF" style={{ marginRight: 8 }} />
            <TextInput
              placeholder="Search messages or families..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={{
                flex: 1,
                fontSize: 15,
                color: '#111827',
              }}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Filter Chips */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {filters.map((filter) => (
                <TouchableOpacity
                  key={filter.id}
                  onPress={() => setSelectedFilter(filter.id as FilterType)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: selectedFilter === filter.id ? '#5856D6' : '#F3F4F6',
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: 20,
                  }}
                >
                  <Ionicons
                    name={filter.icon as any}
                    size={16}
                    color={selectedFilter === filter.id ? '#FFFFFF' : '#6B7280'}
                    style={{ marginRight: 6 }}
                  />
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '600',
                    color: selectedFilter === filter.id ? '#FFFFFF' : '#6B7280',
                  }}>
                    {filter.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Conversations List */}
        <ScrollView style={{ flex: 1 }}>
          {/* Pinned */}
          {pinnedConversations.length > 0 && (
            <View style={{ paddingTop: 16 }}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                marginBottom: 8,
              }}>
                <Ionicons name="pin" size={14} color="#6B7280" style={{ marginRight: 6 }} />
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: '#6B7280',
                  textTransform: 'uppercase',
                }}>
                  Pinned
                </Text>
              </View>

              {pinnedConversations.map((conv) => (
                <TouchableOpacity
                  key={conv.id}
                  onPress={() => setSelectedConversation(conv)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    backgroundColor: '#FFFFFF',
                    borderBottomWidth: 1,
                    borderBottomColor: '#F3F4F6',
                  }}
                >
                  <View style={{ position: 'relative' }}>
                    <Avatar uri={conv.avatar} size={56} />
                    {conv.unread > 0 && (
                      <View style={{
                        position: 'absolute',
                        bottom: 0,
                        right: 0,
                        width: 20,
                        height: 20,
                        borderRadius: 10,
                        backgroundColor: '#5856D6',
                        borderWidth: 2,
                        borderColor: '#FFFFFF',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#FFFFFF' }}>
                          {conv.unread}
                        </Text>
                      </View>
                    )}
                  </View>

                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: 4,
                    }}>
                      <Text style={{
                        fontSize: 16,
                        fontWeight: conv.unread > 0 ? 'bold' : '600',
                        color: '#111827',
                        marginRight: 6,
                      }}>
                        {conv.name}
                      </Text>
                      {conv.verified && (
                        <Ionicons name="checkmark-circle" size={14} color="#3B82F6" />
                      )}
                    </View>
                    <Text
                      style={{
                        fontSize: 14,
                        color: conv.unread > 0 ? '#111827' : '#6B7280',
                        fontWeight: conv.unread > 0 ? '500' : '400',
                      }}
                      numberOfLines={1}
                    >
                      {conv.lastMessage}
                    </Text>
                  </View>

                  <Text style={{
                    fontSize: 12,
                    color: '#9CA3AF',
                    marginLeft: 8,
                  }}>
                    {conv.timestamp}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Recent */}
          <View style={{ paddingTop: pinnedConversations.length > 0 ? 16 : 0 }}>
            {pinnedConversations.length > 0 && (
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                marginBottom: 8,
              }}>
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: '#6B7280',
                  textTransform: 'uppercase',
                }}>
                  Recent
                </Text>
              </View>
            )}

            {regularConversations.map((conv) => (
              <TouchableOpacity
                key={conv.id}
                onPress={() => setSelectedConversation(conv)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  backgroundColor: '#FFFFFF',
                  borderBottomWidth: 1,
                  borderBottomColor: '#F3F4F6',
                }}
              >
                <View style={{ position: 'relative' }}>
                  <Avatar uri={conv.avatar} size={56} />
                  {conv.unread > 0 && (
                    <View style={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      backgroundColor: '#5856D6',
                      borderWidth: 2,
                      borderColor: '#FFFFFF',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#FFFFFF' }}>
                        {conv.unread}
                      </Text>
                    </View>
                  )}
                </View>

                <View style={{ flex: 1, marginLeft: 12 }}>
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 4,
                  }}>
                    <Text style={{
                      fontSize: 16,
                      fontWeight: conv.unread > 0 ? 'bold' : '600',
                      color: '#111827',
                      marginRight: 6,
                    }}>
                      {conv.name}
                    </Text>
                    {conv.verified && (
                      <Ionicons name="checkmark-circle" size={14} color="#3B82F6" />
                    )}
                  </View>
                  <Text
                    style={{
                      fontSize: 14,
                      color: conv.unread > 0 ? '#111827' : '#6B7280',
                      fontWeight: conv.unread > 0 ? '500' : '400',
                    }}
                    numberOfLines={1}
                  >
                    {conv.lastMessage}
                  </Text>
                </View>

                <Text style={{
                  fontSize: 12,
                  color: '#9CA3AF',
                  marginLeft: 8,
                }}>
                  {conv.timestamp}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {filteredConversations.length === 0 && (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 80,
              paddingHorizontal: 40,
            }}>
              <Ionicons name="chatbubbles-outline" size={64} color="#D1D5DB" style={{ marginBottom: 16 }} />
              <Text style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 8,
                textAlign: 'center',
              }}>
                No Messages
              </Text>
              <Text style={{
                fontSize: 14,
                color: '#6B7280',
                textAlign: 'center',
                lineHeight: 20,
              }}>
                Start a conversation by connecting with families in your area.
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}
