import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { usePods } from '@/hooks/usePods';
import { useState } from 'react';

export default function PodSuggestionsScreen() {
  const { id } = useLocalSearchParams();
  const { pods } = usePods();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newCategory, setNewCategory] = useState('activities');
  const [userRole] = useState('host'); // 'host', 'co-host', 'member'
  const [suggestions, setSuggestions] = useState([
    {
      id: 1,
      title: 'Saturday Art Workshop',
      description: 'Based on members\' interests, a Saturday morning art session would be perfect for this age group.',
      category: 'activities',
      createdBy: 'CareGenius AI',
      votes: 8,
      userVote: 0,
      status: 'open',
      emoji: '🎨',
    },
    {
      id: 2,
      title: 'Weekly Outdoor Run',
      description: 'Family A & B both mentioned outdoor activities. A weekly park run could boost engagement.',
      category: 'activities',
      createdBy: 'Family A',
      votes: 6,
      userVote: 1,
      status: 'open',
      emoji: '🏃',
    },
    {
      id: 3,
      title: 'Parent Mixer Night',
      description: 'Schedule a monthly parents-only dinner while kids enjoy a group activity nearby.',
      category: 'events',
      createdBy: 'Family B',
      votes: 12,
      userVote: 1,
      status: 'approved',
      emoji: '👨‍👩‍👧',
    },
    {
      id: 4,
      title: 'Shared Book Club',
      description: 'Weekly virtual book chat for parents interested in parenting resources and tips.',
      category: 'community',
      createdBy: 'Your Family',
      votes: 3,
      userVote: 0,
      status: 'open',
      emoji: '📚',
    },
    {
      id: 5,
      title: 'Swimming Lessons Pool Days',
      description: 'Group swimming lessons at community pool during summer.',
      category: 'activities',
      createdBy: 'Family C',
      votes: 0,
      userVote: 0,
      status: 'rejected',
      emoji: '🏊',
    },
  ]);

  const categories = [
    { id: 'all', label: 'All', icon: 'apps' },
    { id: 'activities', label: 'Activities', icon: 'play-circle' },
    { id: 'events', label: 'Events', icon: 'calendar' },
    { id: 'community', label: 'Community', icon: 'people' },
    { id: 'logistics', label: 'Logistics', icon: 'settings' },
  ];

  const pod = pods.find(p => p.id === id);

  if (!pod) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F7' }}>
        <Ionicons name="alert-circle" size={48} color="#EF4444" />
        <Text style={{ fontSize: 18, color: '#6B7280', marginTop: 16 }}>Pod not found</Text>
      </View>
    );
  }

  // Determine user role in the pod for access control
  // Assuming pod object has a 'userRole' property: 'host', 'co-host', or 'member'
  // const userRole = pod.userRole || 'member'; // default to 'member' if not specified
  const canManageSuggestions = userRole === 'host' || userRole === 'co-host';
  const filteredSuggestions = selectedCategory === 'all' 
    ? suggestions 
    : suggestions.filter(s => s.category === selectedCategory);

  const handleVote = (suggestionId: number, voteValue: number) => {
    setSuggestions(suggestions.map(s => 
      s.id === suggestionId 
        ? { 
            ...s, 
            votes: s.votes + (voteValue - s.userVote),
            userVote: voteValue
          }
        : s
    ));
  };

  const handleStatusChange = (suggestionId: number, newStatus: string) => {
    setSuggestions(suggestions.map(s =>
      s.id === suggestionId ? { ...s, status: newStatus } : s
    ));
  };

  const handleCreateSuggestion = () => {
    if (!newTitle.trim()) return;

    const newSuggestion = {
      id: Math.max(...suggestions.map(s => s.id)) + 1,
      title: newTitle,
      description: newDescription,
      category: newCategory,
      createdBy: 'Your Family',
      votes: 0,
      userVote: 0,
      status: 'open',
      emoji: '💡',
    };

    setSuggestions([...suggestions, newSuggestion]);
    setNewTitle('');
    setNewDescription('');
    setNewCategory('activities');
    setShowCreateModal(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <ScrollView>
        <View style={{ padding: 20 }}>
          {/* Header with Create Button */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <View>
              <Text style={{ fontSize: 18, fontWeight: '700', color: '#222222' }}>
                💡 Pod Suggestions
              </Text>
              <Text style={{ fontSize: 13, color: '#666666', marginTop: 2 }}>
                {filteredSuggestions.length} ideas
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setShowCreateModal(true)}
              style={{
                backgroundColor: '#FF7043',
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

          {/* Category Filter */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
            {categories.map(cat => (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: 20,
                  backgroundColor: selectedCategory === cat.id ? '#FF7043' : '#FFFFFF',
                  marginRight: 8,
                  borderWidth: 1,
                  borderColor: selectedCategory === cat.id ? '#FF7043' : '#F0E8E5',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Ionicons 
                  name={cat.icon as any} 
                  size={14} 
                  color={selectedCategory === cat.id ? '#FFFFFF' : '#555555'}
                />
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: selectedCategory === cat.id ? '#FFFFFF' : '#555555',
                }}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Suggestions List */}
          {filteredSuggestions.map((suggestion) => (
            <View key={suggestion.id} style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 14,
              padding: 16,
              marginBottom: 12,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
              borderWidth: 1,
              borderColor: 
                suggestion.status === 'approved' ? '#E9F6EC' :
                suggestion.status === 'rejected' ? '#FFEDE5' : '#F0E8E5',
              borderTopWidth: 3,
              borderTopColor: 
                suggestion.status === 'approved' ? '#4CAF93' :
                suggestion.status === 'rejected' ? '#FF7043' : '#7E57C2',
            }}>
              {/* Title & Status */}
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 }}>
                <Text style={{ fontSize: 18 }}>{suggestion.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: '700', color: '#222222' }}>
                    {suggestion.title}
                  </Text>
                  <Text style={{ fontSize: 12, color: '#999999', marginTop: 2 }}>
                    by {suggestion.createdBy}
                  </Text>
                </View>
                {suggestion.status === 'approved' && (
                  <View style={{
                    backgroundColor: '#E9F6EC',
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 6,
                  }}>
                    <Text style={{ fontSize: 11, fontWeight: '600', color: '#4CAF93' }}>✓</Text>
                  </View>
                )}
                {suggestion.status === 'rejected' && (
                  <View style={{
                    backgroundColor: '#FFEDE5',
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 6,
                  }}>
                    <Text style={{ fontSize: 11, fontWeight: '600', color: '#FF7043' }}>✕</Text>
                  </View>
                )}
              </View>

              {/* Description */}
              <Text style={{ fontSize: 13, color: '#555555', lineHeight: 18, marginBottom: 12 }}>
                {suggestion.description}
              </Text>

              {/* Voting & Actions */}
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingTop: 12,
                borderTopWidth: 1,
                borderTopColor: '#F0E8E5',
              }}>
                {/* Vote Buttons */}
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                  <TouchableOpacity
                    onPress={() => handleVote(suggestion.id, suggestion.userVote === 1 ? 0 : 1)}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      backgroundColor: suggestion.userVote === 1 ? '#E9F6EC' : '#F0E8E5',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons 
                      name="thumbs-up" 
                      size={16} 
                      color={suggestion.userVote === 1 ? '#4CAF93' : '#999999'}
                    />
                  </TouchableOpacity>

                  <Text style={{ fontSize: 13, fontWeight: '600', color: '#222222', minWidth: 20 }}>
                    {suggestion.votes}
                  </Text>

                  <TouchableOpacity
                    onPress={() => handleVote(suggestion.id, suggestion.userVote === -1 ? 0 : -1)}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      backgroundColor: suggestion.userVote === -1 ? '#FFEDE5' : '#F0E8E5',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons 
                      name="thumbs-down" 
                      size={16} 
                      color={suggestion.userVote === -1 ? '#FF7043' : '#999999'}
                    />
                  </TouchableOpacity>
                </View>

                <View style={{ flex: 1 }} />

                {/* Status Buttons - Admin/Co-Host Only */}
                {suggestion.status === 'open' && canManageSuggestions && (
                  <View style={{ flexDirection: 'row', gap: 10 }}>
                    <TouchableOpacity
                      onPress={() => handleStatusChange(suggestion.id, 'approved')}
                      style={{
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 8,
                        backgroundColor: '#E9F6EC',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderWidth: 1,
                        borderColor: '#4CAF93',
                        flexDirection: 'row',
                        gap: 4,
                      }}
                    >
                      <Ionicons name="checkmark" size={14} color="#4CAF93" />
                      <Text style={{ fontSize: 11, fontWeight: '600', color: '#4CAF93' }}>Approve</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => handleStatusChange(suggestion.id, 'rejected')}
                      style={{
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 8,
                        backgroundColor: '#FFEDE5',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderWidth: 1,
                        borderColor: '#FF7043',
                        flexDirection: 'row',
                        gap: 4,
                      }}
                    >
                      <Ionicons name="close" size={14} color="#FF7043" />
                      <Text style={{ fontSize: 11, fontWeight: '600', color: '#FF7043' }}>Reject</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          ))}

          {/* Empty State */}
          {filteredSuggestions.length === 0 && (
            <View style={{
              alignItems: 'center',
              paddingVertical: 48,
            }}>
              <Text style={{ fontSize: 18, fontWeight: '600', color: '#666666', marginBottom: 8 }}>
                No suggestions yet
              </Text>
              <Text style={{ fontSize: 14, color: '#999999' }}>
                Be the first to suggest an idea!
              </Text>
            </View>
          )}

          {/* Tips Section */}
          <View style={{
            backgroundColor: '#E6D9F5',
            borderRadius: 12,
            padding: 14,
            marginTop: 8,
            flexDirection: 'row',
            gap: 10,
            borderLeftWidth: 3,
            borderLeftColor: '#7E57C2',
          }}>
            <Text style={{ fontSize: 16 }}>💡</Text>
            <Text style={{ fontSize: 12, color: '#7E57C2', flex: 1, lineHeight: 16 }}>
              Upvote ideas you love, downvote ones you don't. Approve or reject to move forward!
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Create Suggestion Modal */}
      <Modal 
        visible={showCreateModal} 
        animationType="slide" 
        presentationStyle="pageSheet"
      >
        <View style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
          <View style={{
            backgroundColor: '#FFFFFF',
            paddingHorizontal: 16,
            paddingVertical: 12,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottomWidth: 1,
            borderBottomColor: '#F0E8E5',
          }}>
            <TouchableOpacity onPress={() => setShowCreateModal(false)}>
              <Ionicons name="close" size={24} color="#666666" />
            </TouchableOpacity>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222' }}>
              New Suggestion
            </Text>
            <TouchableOpacity
              onPress={handleCreateSuggestion}
              disabled={!newTitle.trim()}
            >
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: newTitle.trim() ? '#FF7043' : '#999999',
              }}>
                Post
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={{ padding: 16 }}>
            {/* Category Selector */}
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Category
            </Text>
            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
              {categories.slice(1).map(cat => (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => setNewCategory(cat.id)}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: 20,
                    backgroundColor: newCategory === cat.id ? '#FF7043' : '#FFFFFF',
                    borderWidth: 1,
                    borderColor: newCategory === cat.id ? '#FF7043' : '#F0E8E5',
                  }}
                >
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: newCategory === cat.id ? '#FFFFFF' : '#555555',
                  }}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Title Input */}
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#222222', marginBottom: 8 }}>
              Title
            </Text>
            <TextInput
              style={{
                backgroundColor: '#FFFFFF',
                borderWidth: 1,
                borderColor: '#F0E8E5',
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 12,
                fontSize: 16,
                color: '#222222',
                marginBottom: 20,
              }}
              placeholder="What's your suggestion?"
              placeholderTextColor="#999999"
              value={newTitle}
              onChangeText={setNewTitle}
            />

            {/* Description Input */}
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
              }}
              placeholder="Tell us more about your idea..."
              placeholderTextColor="#999999"
              value={newDescription}
              onChangeText={setNewDescription}
              multiline
            />
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}