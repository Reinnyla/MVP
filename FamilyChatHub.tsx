import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../ui/Avatar';
import { useState } from 'react';
import { EnhancedFamilyChat } from './EnhancedFamilyChat';

interface ChatChannel {
  id: string;
  name: string;
  type: 'immediate' | 'extended' | 'coparent';
  icon: string;
  memberCount: number;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount?: number;
  avatar?: string;
}

interface FamilyChatHubProps {
  onSendMessage: (channelId: string, message: string, media?: any) => void;
  onAddMedia: () => void;
  onViewMember: (memberId: string) => void;
  channelId?: string;
  channelName?: string;
}

const mockChatChannels: ChatChannel[] = [
  {
    id: 'immediate-family',
    name: 'Immediate Family',
    type: 'immediate',
    icon: 'home',
    memberCount: 4,
    lastMessage: 'See you at dinner tonight!',
    lastMessageTime: '2m ago',
    unreadCount: 2,
  },
  {
    id: 'extended-family',
    name: 'Extended Family',
    type: 'extended',
    icon: 'people',
    memberCount: 12,
    lastMessage: 'Looking forward to the reunion next month',
    lastMessageTime: '1h ago',
    unreadCount: 0,
  },
  {
    id: 'coparent-sarah',
    name: 'Sarah (Co-Parent)',
    type: 'coparent',
    icon: '',
    memberCount: 2,
    lastMessage: 'Can you pick up Emma from soccer?',
    lastMessageTime: '15m ago',
    unreadCount: 1,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1e0?w=150&h=150&fit=crop&crop=face',
  },
  {
    id: 'coparent-michael',
    name: 'Michael (Co-Parent)',
    type: 'coparent',
    icon: '',
    memberCount: 2,
    lastMessage: 'Lily\'s recital went great!',
    lastMessageTime: '3h ago',
    unreadCount: 0,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  },
];

const mockMessages: Record<string, any[]> = {
  'immediate-family': [
    {
      id: 'msg-1',
      senderId: 'parent-1',
      senderName: 'Sarah',
      message: 'Just picked up Emma from soccer practice. She had a great time! 🥅',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      status: 'read'
    },
    {
      id: 'msg-2',
      senderId: 'current-user',
      senderName: 'You',
      message: 'Perfect! See you at dinner tonight.',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      status: 'read'
    }
  ],
  'extended-family': [
    {
      id: 'msg-1',
      senderId: 'grandma',
      senderName: 'Grandma Rose',
      message: 'Looking forward to seeing everyone at the reunion! 💕',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      status: 'delivered'
    }
  ],
  'coparent-sarah': [
    {
      id: 'msg-1',
      senderId: 'parent-1',
      senderName: 'Sarah',
      message: 'Can you pick up Emma from soccer practice today? I have a meeting.',
      timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      status: 'delivered'
    },
    {
      id: 'msg-2',
      senderId: 'current-user',
      senderName: 'You',
      message: 'Sure, I can do that. What time does practice end?',
      timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      status: 'read'
    }
  ],
  'coparent-michael': [
    {
      id: 'msg-1',
      senderId: 'parent-2',
      senderName: 'Michael',
      message: 'Lily\'s dance recital went amazing! She was so confident on stage.',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      status: 'delivered'
    }
  ],
};

export function FamilyChatHub({
  onSendMessage,
  onAddMedia,
  onViewMember,
  channelId,
  channelName,
}: FamilyChatHubProps) {
  const [selectedChannel, setSelectedChannel] = useState<ChatChannel | null>(null);

  // If we're in a group chat context, show the chat directly
  if (channelId && channelName) {
    return (
      <View style={{ flex: 1 }}>
        {/* Chat Messages */}
        <EnhancedFamilyChat
          messages={mockMessages[channelId] || []}
          onSendMessage={(message, media) => onSendMessage(channelId, message, media)}
          onAddMedia={onAddMedia}
          onViewMember={onViewMember}
        />
      </View>
    );
  }

  if (selectedChannel) {
    return (
      <View style={{ flex: 1 }}>
        {/* Back Button Header */}
        <View style={{
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 20,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity
            onPress={() => setSelectedChannel(null)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              flex: 1,
            }}
          >
            <Ionicons name="chevron-back" size={24} color="#3B82F6" />
            <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 8 }}>
              {selectedChannel.avatar ? (
                <Avatar uri={selectedChannel.avatar} size={32} style={{ marginRight: 10 }} />
              ) : (
                <View style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: selectedChannel.type === 'immediate' ? '#3B82F620' : '#10B98120',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 10,
                }}>
                  <Ionicons 
                    name={selectedChannel.icon as any} 
                    size={18} 
                    color={selectedChannel.type === 'immediate' ? '#3B82F6' : '#10B981'} 
                  />
                </View>
              )}
              <View>
                <Text style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: '#111827',
                }}>
                  {selectedChannel.name}
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: '#6B7280',
                }}>
                  {selectedChannel.memberCount} {selectedChannel.memberCount === 1 ? 'member' : 'members'}
                </Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              backgroundColor: '#F3F4F6',
              width: 36,
              height: 36,
              borderRadius: 18,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="information-circle-outline" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* Chat Messages */}
        <EnhancedFamilyChat
          messages={mockMessages[selectedChannel.id] || []}
          onSendMessage={(message, media) => onSendMessage(selectedChannel.id, message, media)}
          onAddMedia={onAddMedia}
          onViewMember={onViewMember}
        />
      </View>
    );
  }

  // Chat List View
  return (
    <View style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      {/* Header */}
      <View style={{
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 4,
        }}>
          <Ionicons name="chatbubbles" size={24} color="#3B82F6" style={{ marginRight: 12 }} />
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#111827',
          }}>
            Family Chats
          </Text>
        </View>
        <Text style={{
          fontSize: 15,
          color: '#6B7280',
        }}>
          Stay connected with your family members
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }}>
        {/* Chat Channels Section */}
        <View style={{ padding: 16 }}>
          {/* Immediate & Extended Family */}
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#6B7280',
            marginBottom: 12,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
          }}>
            Family Groups
          </Text>

          {mockChatChannels
            .filter(channel => channel.type === 'immediate' || channel.type === 'extended')
            .map((channel) => (
              <TouchableOpacity
                key={channel.id}
                onPress={() => setSelectedChannel(channel)}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 16,
                  padding: 16,
                  marginBottom: 12,
                  flexDirection: 'row',
                  alignItems: 'center',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.08,
                  shadowRadius: 4,
                  elevation: 2,
                }}
              >
                {/* Channel Icon */}
                <View style={{
                  width: 56,
                  height: 56,
                  borderRadius: 28,
                  backgroundColor: channel.type === 'immediate' ? '#3B82F620' : '#10B98120',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}>
                  <Ionicons 
                    name={channel.icon as any} 
                    size={28} 
                    color={channel.type === 'immediate' ? '#3B82F6' : '#10B981'} 
                  />
                </View>

                {/* Channel Info */}
                <View style={{ flex: 1 }}>
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 4,
                  }}>
                    <Text style={{
                      fontSize: 16,
                      fontWeight: 'bold',
                      color: '#111827',
                      flex: 1,
                    }}>
                      {channel.name}
                    </Text>
                    {channel.unreadCount! > 0 && (
                      <View style={{
                        backgroundColor: '#EF4444',
                        minWidth: 20,
                        height: 20,
                        borderRadius: 10,
                        alignItems: 'center',
                        justifyContent: 'center',
                        paddingHorizontal: 6,
                      }}>
                        <Text style={{
                          color: '#FFFFFF',
                          fontSize: 11,
                          fontWeight: 'bold',
                        }}>
                          {channel.unreadCount}
                        </Text>
                      </View>
                    )}
                  </View>

                  <Text style={{
                    fontSize: 14,
                    color: '#6B7280',
                    marginBottom: 6,
                  }} numberOfLines={1}>
                    {channel.lastMessage}
                  </Text>

                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                    <Ionicons name="people" size={12} color="#9CA3AF" />
                    <Text style={{
                      fontSize: 12,
                      color: '#9CA3AF',
                      marginLeft: 4,
                      marginRight: 12,
                    }}>
                      {channel.memberCount} members
                    </Text>
                    <Ionicons name="time" size={12} color="#9CA3AF" />
                    <Text style={{
                      fontSize: 12,
                      color: '#9CA3AF',
                      marginLeft: 4,
                    }}>
                      {channel.lastMessageTime}
                    </Text>
                  </View>
                </View>

                <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
              </TouchableOpacity>
            ))}

          {/* Co-Parents Section */}
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#6B7280',
            marginTop: 8,
            marginBottom: 12,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
          }}>
            Co-Parents
          </Text>

          {mockChatChannels
            .filter(channel => channel.type === 'coparent')
            .map((channel) => (
              <TouchableOpacity
                key={channel.id}
                onPress={() => setSelectedChannel(channel)}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 16,
                  padding: 16,
                  marginBottom: 12,
                  flexDirection: 'row',
                  alignItems: 'center',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.08,
                  shadowRadius: 4,
                  elevation: 2,
                }}
              >
                {/* Avatar */}
                <Avatar
                  uri={channel.avatar}
                  size={56}
                  style={{ marginRight: 12 }}
                />

                {/* Channel Info */}
                <View style={{ flex: 1 }}>
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 4,
                  }}>
                    <Text style={{
                      fontSize: 16,
                      fontWeight: 'bold',
                      color: '#111827',
                      flex: 1,
                    }}>
                      {channel.name}
                    </Text>
                    {channel.unreadCount! > 0 && (
                      <View style={{
                        backgroundColor: '#EF4444',
                        minWidth: 20,
                        height: 20,
                        borderRadius: 10,
                        alignItems: 'center',
                        justifyContent: 'center',
                        paddingHorizontal: 6,
                      }}>
                        <Text style={{
                          color: '#FFFFFF',
                          fontSize: 11,
                          fontWeight: 'bold',
                        }}>
                          {channel.unreadCount}
                        </Text>
                      </View>
                    )}
                  </View>

                  <Text style={{
                    fontSize: 14,
                    color: '#6B7280',
                    marginBottom: 6,
                  }} numberOfLines={1}>
                    {channel.lastMessage}
                  </Text>

                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                    <View style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: '#10B981',
                      marginRight: 6,
                    }} />
                    <Text style={{
                      fontSize: 12,
                      color: '#10B981',
                      marginRight: 12,
                      fontWeight: '500',
                    }}>
                      Active
                    </Text>
                    <Ionicons name="time" size={12} color="#9CA3AF" />
                    <Text style={{
                      fontSize: 12,
                      color: '#9CA3AF',
                      marginLeft: 4,
                    }}>
                      {channel.lastMessageTime}
                    </Text>
                  </View>
                </View>

                <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
              </TouchableOpacity>
            ))}
        </View>

        {/* Quick Tip */}
        <View style={{
          backgroundColor: '#FFFFFF',
          marginHorizontal: 16,
          marginBottom: 24,
          borderRadius: 16,
          padding: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 4,
          elevation: 2,
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <View style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: '#F59E0B20',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}>
              <Ionicons name="bulb" size={18} color="#F59E0B" />
            </View>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: '#111827',
            }}>
              Quick Tip
            </Text>
          </View>
          <Text style={{
            fontSize: 14,
            color: '#6B7280',
            lineHeight: 20,
          }}>
            Keep separate conversations for co-parenting discussions to maintain clarity and organization around childcare responsibilities.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}