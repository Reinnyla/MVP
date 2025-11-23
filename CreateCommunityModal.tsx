import { View, Text, Modal, TouchableOpacity, TextInput, ScrollView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

interface CreateCommunityModalProps {
  visible: boolean;
  onClose: () => void;
  onCreate: (communityData: any) => void;
}

export function CreateCommunityModal({ visible, onClose, onCreate }: CreateCommunityModalProps) {
  const [communityData, setCommunityData] = useState({
    name: '',
    description: '',
    mission: '',
    category: 'parenting' as 'homeschool' | 'faith' | 'cultural' | 'neighborhood' | 'parenting' | 'wellness',
    membershipType: 'public' as 'public' | 'request' | 'invite-only',
    tags: [] as string[],
    allowEvents: true,
    allowResources: true,
    allowPhotos: true,
  });

  const [tagInput, setTagInput] = useState('');

  const categories = [
    { key: 'parenting', label: 'Parenting', emoji: '👨‍👩‍👧‍👦', color: '#3B82F6' },
    { key: 'homeschool', label: 'Homeschool', emoji: '📚', color: '#8B5CF6' },
    { key: 'faith', label: 'Faith', emoji: '🙏', color: '#EC4899' },
    { key: 'cultural', label: 'Cultural', emoji: '🌍', color: '#F59E0B' },
    { key: 'neighborhood', label: 'Local', emoji: '🏘️', color: '#10B981' },
    { key: 'wellness', label: 'Wellness', emoji: '💪', color: '#14B8A6' },
  ];

  const membershipTypes = [
    { key: 'public', label: 'Public', description: 'Anyone can join' },
    { key: 'request', label: 'Request to Join', description: 'Admins approve requests' },
    { key: 'invite-only', label: 'Invite Only', description: 'Members invite others' },
  ];

  const handleAddTag = () => {
    if (tagInput.trim() && communityData.tags.length < 10) {
      setCommunityData({
        ...communityData,
        tags: [...communityData.tags, tagInput.trim().toLowerCase()],
      });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setCommunityData({
      ...communityData,
      tags: communityData.tags.filter(t => t !== tag),
    });
  };

  const handleCreate = () => {
    if (!communityData.name || !communityData.description) {
      return;
    }

    onCreate({
      ...communityData,
      emoji: categories.find(c => c.key === communityData.category)?.emoji || '🤝',
      color: categories.find(c => c.key === communityData.category)?.color || '#6B7280',
    });

    // Reset form
    setCommunityData({
      name: '',
      description: '',
      mission: '',
      category: 'parenting',
      membershipType: 'public',
      tags: [],
      allowEvents: true,
      allowResources: true,
      allowPhotos: true,
    });
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
        {/* Header */}
        <View style={{
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 16,
          paddingTop: 60,
          paddingBottom: 16,
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color="#111827" />
            </TouchableOpacity>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}>
              Create Community
            </Text>
            <TouchableOpacity
              onPress={handleCreate}
              disabled={!communityData.name || !communityData.description}
            >
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: communityData.name && communityData.description ? '#10B981' : '#9CA3AF',
              }}>
                Create
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={{ flex: 1 }}>
          <View style={{ padding: 20 }}>
            {/* Name */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#374151',
                marginBottom: 8,
              }}>
                Community Name *
              </Text>
              <TextInput
                value={communityData.name}
                onChangeText={(text) => setCommunityData({ ...communityData, name: text })}
                placeholder="e.g., Bay Area Homeschoolers"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 12,
                  padding: 16,
                  fontSize: 16,
                  borderWidth: 1,
                  borderColor: '#E5E7EB',
                }}
                maxLength={50}
              />
            </View>

            {/* Description */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#374151',
                marginBottom: 8,
              }}>
                Description *
              </Text>
              <TextInput
                value={communityData.description}
                onChangeText={(text) => setCommunityData({ ...communityData, description: text })}
                placeholder="What is your community about?"
                multiline
                numberOfLines={3}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 12,
                  padding: 16,
                  fontSize: 15,
                  borderWidth: 1,
                  borderColor: '#E5E7EB',
                  height: 100,
                  textAlignVertical: 'top',
                }}
                maxLength={150}
              />
            </View>

            {/* Mission */}
            <View style={{ marginBottom: 24 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#374151',
                marginBottom: 8,
              }}>
                Mission Statement
              </Text>
              <TextInput
                value={communityData.mission}
                onChangeText={(text) => setCommunityData({ ...communityData, mission: text })}
                placeholder="What's your community's goal?"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 12,
                  padding: 16,
                  fontSize: 15,
                  borderWidth: 1,
                  borderColor: '#E5E7EB',
                }}
                maxLength={100}
              />
            </View>

            {/* Category */}
            <View style={{ marginBottom: 24 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#374151',
                marginBottom: 12,
              }}>
                Category
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat.key}
                    onPress={() => setCommunityData({ ...communityData, category: cat.key as any })}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: communityData.category === cat.key ? cat.color : '#FFFFFF',
                      paddingHorizontal: 16,
                      paddingVertical: 10,
                      borderRadius: 20,
                      marginRight: 8,
                      marginBottom: 8,
                      borderWidth: 1,
                      borderColor: communityData.category === cat.key ? cat.color : '#E5E7EB',
                    }}
                  >
                    <Text style={{ fontSize: 18, marginRight: 6 }}>{cat.emoji}</Text>
                    <Text style={{
                      fontSize: 14,
                      fontWeight: '600',
                      color: communityData.category === cat.key ? '#FFFFFF' : '#6B7280',
                    }}>
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Membership Type */}
            <View style={{ marginBottom: 24 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#374151',
                marginBottom: 12,
              }}>
                Membership Type
              </Text>
              {membershipTypes.map((type) => (
                <TouchableOpacity
                  key={type.key}
                  onPress={() => setCommunityData({ ...communityData, membershipType: type.key as any })}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 12,
                    padding: 16,
                    marginBottom: 8,
                    borderWidth: 2,
                    borderColor: communityData.membershipType === type.key ? '#10B981' : '#E5E7EB',
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <View style={{ flex: 1 }}>
                      <Text style={{
                        fontSize: 15,
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: 2,
                      }}>
                        {type.label}
                      </Text>
                      <Text style={{ fontSize: 13, color: '#6B7280' }}>
                        {type.description}
                      </Text>
                    </View>
                    {communityData.membershipType === type.key && (
                      <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {/* Tags */}
            <View style={{ marginBottom: 24 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#374151',
                marginBottom: 8,
              }}>
                Tags
              </Text>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 12,
              }}>
                <TextInput
                  value={tagInput}
                  onChangeText={setTagInput}
                  onSubmitEditing={handleAddTag}
                  placeholder="Add tags..."
                  style={{
                    flex: 1,
                    backgroundColor: '#FFFFFF',
                    borderRadius: 12,
                    padding: 12,
                    fontSize: 15,
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                    marginRight: 8,
                  }}
                />
                <TouchableOpacity
                  onPress={handleAddTag}
                  disabled={!tagInput.trim() || communityData.tags.length >= 10}
                  style={{
                    backgroundColor: tagInput.trim() && communityData.tags.length < 10 ? '#10B981' : '#E5E7EB',
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="add" size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {communityData.tags.map((tag) => (
                  <View
                    key={tag}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: '#10B98120',
                      paddingLeft: 12,
                      paddingRight: 8,
                      paddingVertical: 6,
                      borderRadius: 16,
                      marginRight: 8,
                      marginBottom: 8,
                    }}
                  >
                    <Text style={{ fontSize: 13, color: '#10B981', marginRight: 4 }}>
                      #{tag}
                    </Text>
                    <TouchableOpacity onPress={() => handleRemoveTag(tag)}>
                      <Ionicons name="close-circle" size={16} color="#10B981" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>

            {/* Features */}
            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              marginBottom: 24,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 16,
              }}>
                Community Features
              </Text>
              
              <FeatureToggle
                label="Events & Meetups"
                description="Allow members to create and join events"
                value={communityData.allowEvents}
                onValueChange={(value) => setCommunityData({ ...communityData, allowEvents: value })}
              />
              <FeatureToggle
                label="Resources Library"
                description="Share files, links, and resources"
                value={communityData.allowResources}
                onValueChange={(value) => setCommunityData({ ...communityData, allowResources: value })}
              />
              <FeatureToggle
                label="Photo Sharing"
                description="Members can share photos and media"
                value={communityData.allowPhotos}
                onValueChange={(value) => setCommunityData({ ...communityData, allowPhotos: value })}
                isLast
              />
            </View>
          </View>
        </ScrollView>

        {/* Bottom Button */}
        <View style={{
          backgroundColor: '#FFFFFF',
          padding: 16,
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
        }}>
          <TouchableOpacity
            onPress={handleCreate}
            disabled={!communityData.name || !communityData.description}
            style={{
              backgroundColor: communityData.name && communityData.description ? '#10B981' : '#E5E7EB',
              borderRadius: 12,
              paddingVertical: 14,
              alignItems: 'center',
            }}
          >
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: communityData.name && communityData.description ? '#FFFFFF' : '#9CA3AF',
            }}>
              Create Community 🎉
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

function FeatureToggle({
  label,
  description,
  value,
  onValueChange,
  isLast = false,
}: {
  label: string;
  description: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  isLast?: boolean;
}) {
  return (
    <View style={{
      paddingVertical: 12,
      borderBottomWidth: isLast ? 0 : 1,
      borderBottomColor: '#F3F4F6',
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flex: 1, marginRight: 12 }}>
          <Text style={{
            fontSize: 15,
            fontWeight: '600',
            color: '#111827',
            marginBottom: 2,
          }}>
            {label}
          </Text>
          <Text style={{
            fontSize: 13,
            color: '#6B7280',
          }}>
            {description}
          </Text>
        </View>
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#D1D5DB', true: '#10B981' }}
          thumbColor="#FFFFFF"
        />
      </View>
    </View>
  );
}
