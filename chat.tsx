import { View, SafeAreaView, TouchableOpacity, Text, Modal, ScrollView, TextInput } from 'react-native';
import { FamilyChatHub } from '@/components/family/FamilyChatHub';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Avatar } from '@/components/ui/Avatar';

const mockFamilyMembers = [
  {
    id: '1',
    name: 'Sarah Anderson',
    role: 'Co-Parent',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1e0?w=150&h=150&fit=crop&crop=face',
    status: 'online',
  },
  {
    id: '2',
    name: 'Mike Anderson',
    role: 'Co-Parent',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    status: 'online',
  },
  {
    id: '3',
    name: 'Grandma Rose',
    role: 'Extended Family',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    status: 'offline',
  },
  {
    id: '4',
    name: 'Uncle Tom',
    role: 'Extended Family',
    avatar: 'https://images.unsplash.com/photo-1506634572316-48cdada35e44?w=150&h=150&fit=crop&crop=face',
    status: 'online',
  },
  {
    id: '5',
    name: 'Aunt Lisa',
    role: 'Extended Family',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    status: 'offline',
  },
];

export default function ChatScreen() {
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [chatMode, setChatMode] = useState<'direct' | 'group'>('direct');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [groupChatName, setGroupChatName] = useState('');
  const [activeGroupChat, setActiveGroupChat] = useState<any>(null);
  const [groupChats, setGroupChats] = useState<any[]>([]);

  const handleStartChat = (memberId: string) => {
    console.log('Starting chat with:', memberId);
    setShowNewChatModal(false);
    setSelectedMembers([]);
    setChatMode('direct');
  };

  const handleToggleMember = (memberId: string) => {
    if (selectedMembers.includes(memberId)) {
      setSelectedMembers(selectedMembers.filter(id => id !== memberId));
    } else {
      setSelectedMembers([...selectedMembers, memberId]);
    }
  };

  const handleCreateGroupChat = () => {
    if (selectedMembers.length < 2) {
      alert('Please select at least 2 family members for a group chat');
      return;
    }
    if (!groupChatName.trim()) {
      alert('Please enter a name for the group chat');
      return;
    }

    const newGroupChat = {
      id: `group-${Date.now()}`,
      name: groupChatName.trim(),
      type: 'group',
      memberIds: selectedMembers,
      members: mockFamilyMembers.filter(m => selectedMembers.includes(m.id)),
      createdAt: new Date().toISOString(),
      lastMessage: 'Group chat created',
      lastMessageTime: 'now',
      unreadCount: 0,
    };

    console.log('Creating group chat:', newGroupChat);

    // Add to group chats list
    setGroupChats([...groupChats, newGroupChat]);

    // Set as active chat
    setActiveGroupChat(newGroupChat);

    // Reset form
    setShowNewChatModal(false);
    setSelectedMembers([]);
    setGroupChatName('');
    setChatMode('direct');
  };

  const handleSelectGroupChat = (groupChat: any) => {
    setActiveGroupChat(groupChat);
  };

  const handleBackFromGroupChat = () => {
    setActiveGroupChat(null);
  };

  if (activeGroupChat) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
        {/* Back Header */}
        <View style={{
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <TouchableOpacity
            onPress={handleBackFromGroupChat}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
          >
            <Ionicons name="chevron-back" size={24} color="#3B82F6" />
            <View>
              <Text style={{
                fontSize: 16,
                fontWeight: '700',
                color: '#111827',
              }}>
                {activeGroupChat.name}
              </Text>
              <Text style={{
                fontSize: 12,
                color: '#6B7280',
              }}>
                {activeGroupChat.memberIds.length + 1} members
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={{
            backgroundColor: '#F3F4F6',
            width: 36,
            height: 36,
            borderRadius: 18,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Ionicons name="information-circle-outline" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <View style={{ flex: 1 }}>
          <FamilyChatHub
            channelId={activeGroupChat.id}
            channelName={activeGroupChat.name}
            onSendMessage={(channelId, message, media) => {
              console.log('Send message to group:', channelId, message, media);
            }}
            onAddMedia={() => {
              console.log('Add media');
            }}
            onViewMember={(memberId) => {
              console.log('View member:', memberId);
            }}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      {/* Header with New Chat Button */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
      }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '700',
          color: '#111827',
        }}>
          Family Chat
        </Text>
        <TouchableOpacity
          onPress={() => {
            setShowNewChatModal(true);
            setChatMode('direct');
            setSelectedMembers([]);
            setGroupChatName('');
          }}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: '#5856D6',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={{ flex: 1 }}>
        <FamilyChatHub
          groupChats={groupChats}
          onSelectGroupChat={handleSelectGroupChat}
          onSendMessage={(channelId, message, media) => {
            console.log('Send message:', channelId, message, media);
          }}
          onAddMedia={() => {
            console.log('Add media');
          }}
          onViewMember={(memberId) => {
            console.log('View member:', memberId);
          }}
        />

        {/* New Chat Modal */}
        <Modal
          visible={showNewChatModal}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setShowNewChatModal(false)}
        >
          <View style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'flex-end',
          }}>
            <View style={{
              backgroundColor: '#FFFFFF',
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              paddingTop: 8,
              paddingBottom: 40,
              maxHeight: '90%',
              flex: 1,
            }}>
              {/* Handle Bar */}
              <View style={{
                width: 40,
                height: 4,
                backgroundColor: '#E5E7EB',
                borderRadius: 2,
                alignSelf: 'center',
                marginBottom: 16,
              }} />

              {/* Header */}
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: 24,
                marginBottom: 12,
              }}>
                <View>
                  <Text style={{
                    fontSize: 20,
                    fontWeight: 'bold',
                    color: '#111827',
                    marginBottom: 2,
                  }}>
                    {chatMode === 'direct' ? 'New Chat' : 'Group Chat'}
                  </Text>
                  <Text style={{
                    fontSize: 13,
                    color: '#6B7280',
                  }}>
                    {chatMode === 'direct' 
                      ? 'Start a direct conversation' 
                      : `Selected ${selectedMembers.length} members`}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    setShowNewChatModal(false);
                    setSelectedMembers([]);
                    setChatMode('direct');
                    setGroupChatName('');
                  }}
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

              {/* Chat Mode Tabs */}
              <View style={{
                flexDirection: 'row',
                gap: 8,
                paddingHorizontal: 24,
                marginBottom: 16,
              }}>
                <TouchableOpacity
                  onPress={() => {
                    setChatMode('direct');
                    setSelectedMembers([]);
                    setGroupChatName('');
                  }}
                  style={{
                    flex: 1,
                    paddingVertical: 10,
                    borderRadius: 10,
                    backgroundColor: chatMode === 'direct' ? '#F3F4F6' : '#FFFFFF',
                    borderWidth: 1,
                    borderColor: chatMode === 'direct' ? '#E5E7EB' : '#E5E7EB',
                    alignItems: 'center',
                  }}
                >
                  <Text style={{
                    fontSize: 13,
                    fontWeight: '700',
                    color: chatMode === 'direct' ? '#5856D6' : '#6B7280',
                  }}>
                    Direct Chat
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    setChatMode('group');
                    setSelectedMembers([]);
                    setGroupChatName('');
                  }}
                  style={{
                    flex: 1,
                    paddingVertical: 10,
                    borderRadius: 10,
                    backgroundColor: chatMode === 'group' ? '#F3F4F6' : '#FFFFFF',
                    borderWidth: 1,
                    borderColor: chatMode === 'group' ? '#E5E7EB' : '#E5E7EB',
                    alignItems: 'center',
                  }}
                >
                  <Text style={{
                    fontSize: 13,
                    fontWeight: '700',
                    color: chatMode === 'group' ? '#5856D6' : '#6B7280',
                  }}>
                    Group Chat
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Group Chat Name Input */}
              {chatMode === 'group' && (
                <View style={{
                  paddingHorizontal: 24,
                  marginBottom: 16,
                }}>
                  <TextInput
                    placeholder="Enter group chat name"
                    value={groupChatName}
                    onChangeText={setGroupChatName}
                    style={{
                      backgroundColor: '#F3F4F6',
                      borderRadius: 12,
                      paddingHorizontal: 16,
                      paddingVertical: 12,
                      fontSize: 15,
                      color: '#111827',
                    }}
                    placeholderTextColor="#9CA3AF"
                  />
                </View>
              )}

              {/* Search Bar */}
              <View style={{
                paddingHorizontal: 24,
                marginBottom: 16,
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: '#F3F4F6',
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                }}>
                  <Ionicons name="search" size={20} color="#9CA3AF" style={{ marginRight: 10 }} />
                  <Text style={{
                    fontSize: 15,
                    color: '#9CA3AF',
                  }}>
                    Search family members...
                  </Text>
                </View>
              </View>

              {/* Family Members List */}
              <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{ paddingHorizontal: 24 }}
              >
                {/* Co-Parents Section */}
                <View style={{ marginBottom: 24 }}>
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: '#9CA3AF',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                    marginBottom: 12,
                  }}>
                    Co-Parents
                  </Text>
                  {mockFamilyMembers
                    .filter(member => member.role === 'Co-Parent')
                    .map((member) => {
                      const isSelected = selectedMembers.includes(member.id);
                      return (
                        <TouchableOpacity
                          key={member.id}
                          onPress={() => {
                            if (chatMode === 'direct') {
                              handleStartChat(member.id);
                            } else {
                              handleToggleMember(member.id);
                            }
                          }}
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            paddingVertical: 12,
                            borderBottomWidth: 1,
                            borderBottomColor: '#F3F4F6',
                            backgroundColor: isSelected && chatMode === 'group' ? '#F3F4F6' : 'transparent',
                            marginHorizontal: -24,
                            paddingHorizontal: 24,
                          }}
                        >
                          <View style={{ position: 'relative', marginRight: 12 }}>
                            <Avatar uri={member.avatar} size={48} />
                            {member.status === 'online' && (
                              <View style={{
                                position: 'absolute',
                                bottom: 0,
                                right: 0,
                                width: 14,
                                height: 14,
                                borderRadius: 7,
                                backgroundColor: '#10B981',
                                borderWidth: 2,
                                borderColor: '#FFFFFF',
                              }} />
                            )}
                          </View>
                          <View style={{ flex: 1 }}>
                            <Text style={{
                              fontSize: 16,
                              fontWeight: '600',
                              color: '#111827',
                              marginBottom: 2,
                            }}>
                              {member.name}
                            </Text>
                            <Text style={{
                              fontSize: 13,
                              color: member.status === 'online' ? '#10B981' : '#9CA3AF',
                            }}>
                              {member.status === 'online' ? 'Active now' : 'Offline'}
                            </Text>
                          </View>
                          {chatMode === 'direct' ? (
                            <Ionicons name="chatbubble-ellipses-outline" size={20} color="#3B82F6" />
                          ) : (
                            <View style={{
                              width: 24,
                              height: 24,
                              borderRadius: 12,
                              borderWidth: 2,
                              borderColor: isSelected ? '#5856D6' : '#D1D5DB',
                              backgroundColor: isSelected ? '#5856D6' : 'transparent',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                              {isSelected && (
                                <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                              )}
                            </View>
                          )}
                        </TouchableOpacity>
                      );
                    })}
                </View>

                {/* Extended Family Section */}
                <View style={{ marginBottom: 24 }}>
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: '#9CA3AF',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                    marginBottom: 12,
                  }}>
                    Extended Family
                  </Text>
                  {mockFamilyMembers
                    .filter(member => member.role === 'Extended Family')
                    .map((member) => {
                      const isSelected = selectedMembers.includes(member.id);
                      return (
                        <TouchableOpacity
                          key={member.id}
                          onPress={() => {
                            if (chatMode === 'direct') {
                              handleStartChat(member.id);
                            } else {
                              handleToggleMember(member.id);
                            }
                          }}
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            paddingVertical: 12,
                            borderBottomWidth: 1,
                            borderBottomColor: '#F3F4F6',
                            backgroundColor: isSelected && chatMode === 'group' ? '#F3F4F6' : 'transparent',
                            marginHorizontal: -24,
                            paddingHorizontal: 24,
                          }}
                        >
                          <View style={{ position: 'relative', marginRight: 12 }}>
                            <Avatar uri={member.avatar} size={48} />
                            {member.status === 'online' && (
                              <View style={{
                                position: 'absolute',
                                bottom: 0,
                                right: 0,
                                width: 14,
                                height: 14,
                                borderRadius: 7,
                                backgroundColor: '#10B981',
                                borderWidth: 2,
                                borderColor: '#FFFFFF',
                              }} />
                            )}
                          </View>
                          <View style={{ flex: 1 }}>
                            <Text style={{
                              fontSize: 16,
                              fontWeight: '600',
                              color: '#111827',
                              marginBottom: 2,
                            }}>
                              {member.name}
                            </Text>
                            <Text style={{
                              fontSize: 13,
                              color: member.status === 'online' ? '#10B981' : '#9CA3AF',
                            }}>
                              {member.status === 'online' ? 'Active now' : 'Offline'}
                            </Text>
                          </View>
                          {chatMode === 'direct' ? (
                            <Ionicons name="chatbubble-ellipses-outline" size={20} color="#3B82F6" />
                          ) : (
                            <View style={{
                              width: 24,
                              height: 24,
                              borderRadius: 12,
                              borderWidth: 2,
                              borderColor: isSelected ? '#5856D6' : '#D1D5DB',
                              backgroundColor: isSelected ? '#5856D6' : 'transparent',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                              {isSelected && (
                                <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                              )}
                            </View>
                          )}
                        </TouchableOpacity>
                      );
                    })}
                </View>

                {/* Invite More Section */}
                {chatMode === 'direct' && (
                  <TouchableOpacity
                    style={{
                      backgroundColor: '#F0F9FF',
                      borderRadius: 12,
                      padding: 16,
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: 16,
                    }}
                  >
                    <View style={{
                      width: 48,
                      height: 48,
                      borderRadius: 24,
                      backgroundColor: '#3B82F620',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 12,
                    }}>
                      <Ionicons name="person-add" size={24} color="#3B82F6" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{
                        fontSize: 15,
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: 2,
                      }}>
                        Invite Family Members
                      </Text>
                      <Text style={{
                        fontSize: 13,
                        color: '#6B7280',
                      }}>
                        Add more people to your family network
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                  </TouchableOpacity>
                )}
              </ScrollView>

              {/* Group Chat Action Button */}
              {chatMode === 'group' && (
                <View style={{
                  paddingHorizontal: 24,
                  paddingTop: 16,
                  borderTopWidth: 1,
                  borderTopColor: '#E5E7EB',
                }}>
                  <TouchableOpacity
                    onPress={handleCreateGroupChat}
                    disabled={selectedMembers.length < 2 || !groupChatName.trim()}
                    style={{
                      backgroundColor: (selectedMembers.length < 2 || !groupChatName.trim()) ? '#D1D5DB' : '#5856D6',
                      paddingVertical: 14,
                      borderRadius: 12,
                      alignItems: 'center',
                      flexDirection: 'row',
                      justifyContent: 'center',
                      gap: 8,
                    }}
                  >
                    <Ionicons name="people" size={20} color="#FFFFFF" />
                    <Text style={{
                      fontSize: 14,
                      fontWeight: '700',
                      color: '#FFFFFF',
                    }}>
                      Create Group Chat ({selectedMembers.length})
                    </Text>
                  </TouchableOpacity>
                  <Text style={{
                    fontSize: 12,
                    color: '#9CA3AF',
                    marginTop: 10,
                    marginBottom: 8,
                    textAlign: 'center',
                  }}>
                    {selectedMembers.length < 2 
                      ? 'Select at least 2 members to create a group chat' 
                      : !groupChatName.trim()
                        ? 'Enter a name for the group chat'
                        : `Ready to create group chat with ${selectedMembers.length} members`}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}