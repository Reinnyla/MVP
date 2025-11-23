import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

interface Community {
  id: string;
  name: string;
  description: string;
  mission: string;
  category: 'homeschool' | 'faith' | 'cultural' | 'neighborhood' | 'parenting' | 'wellness';
  members: number;
  avatar: string;
  color: string;
  emoji: string;
  tags: string[];
  upcomingEvents: number;
  activeDiscussions: number;
  weeklyActivity: number;
  isPremium: boolean;
  isJoined: boolean;
  membershipType: 'public' | 'request' | 'invite-only';
  recentPhotos?: string[];
  recentMembers?: { name: string; avatar: string; joinedDays: number }[];
  topContributors?: { name: string; avatar: string; posts: number }[];
}

interface CommunitiesHubProps {
  communities: any[];
  joinedGroups: string[];
  onJoinGroup: (groupId: string) => void;
  onCreateGroup: () => void;
  loading?: boolean;
}

export function CommunitiesHub({
  communities,
  joinedGroups,
  onJoinGroup,
  onCreateGroup,
  loading,
}: CommunitiesHubProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showGroupModal, setShowGroupModal] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const categories = [
    { key: 'all', label: 'All', emoji: '🌟', color: '#6B7280' },
    { key: 'parenting', label: 'Parenting', emoji: '👨‍👩‍👧‍👦', color: '#3B82F6' },
    { key: 'homeschool', label: 'Homeschool', emoji: '📚', color: '#8B5CF6' },
    { key: 'faith', label: 'Faith', emoji: '🙏', color: '#EC4899' },
    { key: 'cultural', label: 'Cultural', emoji: '🌍', color: '#F59E0B' },
    { key: 'neighborhood', label: 'Local', emoji: '🏘️', color: '#10B981' },
    { key: 'wellness', label: 'Wellness', emoji: '💪', color: '#14B8A6' },
  ];

  // Transform communities data to enhanced format
  const enhancedCommunities: Community[] = communities.map((comm, idx) => ({
    id: comm.id,
    name: comm.name || `Community ${idx + 1}`,
    description: comm.description || 'A great community for families',
    mission: comm.mission || 'Building stronger families together',
    category: (comm.category || 'parenting') as Community['category'],
    members: comm.member_count || Math.floor(Math.random() * 500) + 50,
    avatar: comm.initials || comm.name?.substring(0, 2) || 'C',
    color: getCategoryColor(comm.category || 'parenting'),
    emoji: getCategoryEmoji(comm.category || 'parenting'),
    tags: comm.tags || ['community', 'support'],
    upcomingEvents: Math.floor(Math.random() * 5),
    activeDiscussions: Math.floor(Math.random() * 20) + 5,
    weeklyActivity: Math.floor(Math.random() * 100) + 20,
    isPremium: comm.tier === 'pro',
    isJoined: joinedGroups.includes(comm.id),
    membershipType: (comm.membership_type || 'public') as Community['membershipType'],
    recentPhotos: [],
    recentMembers: [
      { name: 'Sarah M.', avatar: 'SM', joinedDays: 2 },
      { name: 'Mike J.', avatar: 'MJ', joinedDays: 5 },
      { name: 'Emma L.', avatar: 'EL', joinedDays: 7 },
    ],
    topContributors: [
      { name: 'Lisa W.', avatar: 'LW', posts: 45 },
      { name: 'David K.', avatar: 'DK', posts: 38 },
      { name: 'Amy R.', avatar: 'AR', posts: 32 },
    ],
  }));

  const filteredCommunities = enhancedCommunities.filter(community =>
    selectedCategory === 'all' || community.category === selectedCategory
  );

  const joinedCommunities = enhancedCommunities.filter(c => c.isJoined);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F7' }} showsVerticalScrollIndicator={false}>
      {/* Enhanced Header with Stats */}
      <View style={{ padding: 16, backgroundColor: '#FFFFFF' }}>
        <View style={{ marginBottom: 16 }}>
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 4,
          }}>
            Community Groups 🤝
          </Text>
          <Text style={{
            fontSize: 16,
            color: '#6B7280',
          }}>
            Connect with families who share your values
          </Text>
        </View>

        {/* User Groups Summary */}
        {joinedCommunities.length > 0 && (
          <View style={{
            flexDirection: 'row',
            backgroundColor: '#F8F9FA',
            borderRadius: 12,
            padding: 12,
          }}>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#5856D6' }}>
                {joinedCommunities.length}
              </Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>Joined</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#10B981' }}>
                {joinedCommunities.reduce((sum, c) => sum + c.upcomingEvents, 0)}
              </Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>Events</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#F59E0B' }}>
                {joinedCommunities.reduce((sum, c) => sum + c.activeDiscussions, 0)}
              </Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>Discussions</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#EC4899' }}>
                {joinedCommunities.reduce((sum, c) => sum + c.members, 0)}
              </Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>Connections</Text>
            </View>
          </View>
        )}
      </View>
      {/* Joined Communities - Enhanced Cards */}
      {joinedCommunities.length > 0 && (
        <View style={{ margin: 16 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 12,
          }}>
            Your Communities 💫
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {joinedCommunities.map((community, index) => (
              <JoinedCommunityCard
                key={community.id}
                community={community}
                onPress={() => setShowGroupModal(community.id)}
                style={{ marginRight: index < joinedCommunities.length - 1 ? 12 : 0 }}
              />
            ))}
          </ScrollView>
        </View>
      )}

      {/* Category Filter */}
      <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category, index) => (
            <TouchableOpacity
              key={category.key}
              onPress={() => setSelectedCategory(category.key)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 20,
                backgroundColor: selectedCategory === category.key ? category.color : '#FFFFFF',
                marginRight: index < categories.length - 1 ? 8 : 0,
                borderWidth: 1,
                borderColor: selectedCategory === category.key ? category.color : '#E5E7EB',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
                shadowRadius: 2,
                elevation: 2,
              }}
            >
              <Text style={{ fontSize: 16, marginRight: 6 }}>{category.emoji}</Text>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: selectedCategory === category.key ? '#FFFFFF' : '#6B7280',
              }}>
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Featured Community */}
      {filteredCommunities.length > 0 && (
        <View style={{ paddingHorizontal: 16, marginBottom: 24 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 12,
          }}>
            ⭐ Featured Community
          </Text>
          <FeaturedCommunityCard
            community={filteredCommunities[0]}
            onJoin={() => onJoinGroup(filteredCommunities[0].id)}
            onViewDetails={() => setShowGroupModal(filteredCommunities[0].id)}
          />
        </View>
      )}

      {/* All Communities */}
      <View style={{ paddingHorizontal: 16, paddingBottom: 32 }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
          }}>
            Discover Communities
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#6B7280',
          }}>
            {filteredCommunities.length} groups
          </Text>
        </View>

        {filteredCommunities.map((community, index) => (
          <CommunityCard
            key={community.id}
            community={community}
            onJoin={() => onJoinGroup(community.id)}
            onViewDetails={() => setShowGroupModal(community.id)}
            style={{ marginBottom: 12 }}
          />
        ))}
      </View>

      {/* Community Detail Modal */}
      <CommunityDetailModal
        visible={showGroupModal !== null}
        community={filteredCommunities.find(c => c.id === showGroupModal)}
        onClose={() => setShowGroupModal(null)}
        onJoin={(id) => {
          onJoinGroup(id);
          setShowGroupModal(null);
        }}
      />
    </ScrollView>
  );
}

// Joined Community Card Component
function JoinedCommunityCard({ 
  community, 
  onPress,
  style 
}: { 
  community: Community;
  onPress: () => void;
  style?: any;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[{
        width: 200,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        borderWidth: 2,
        borderColor: community.color + '30',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }, style]}
    >
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
        <View style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: community.color,
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}>
          <Text style={{ fontSize: 20 }}>{community.emoji}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: '#111827',
          }} numberOfLines={2}>
            {community.name}
          </Text>
        </View>
      </View>

      {/* Stats */}
      <View style={{ marginBottom: 12 }}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 8,
        }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: community.color }}>
              {community.members}
            </Text>
            <Text style={{ fontSize: 10, color: '#6B7280' }}>Members</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#10B981' }}>
              {community.upcomingEvents}
            </Text>
            <Text style={{ fontSize: 10, color: '#6B7280' }}>Events</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#F59E0B' }}>
              {community.activeDiscussions}
            </Text>
            <Text style={{ fontSize: 10, color: '#6B7280' }}>Posts</Text>
          </View>
        </View>
      </View>

      {/* Activity Indicator */}
      <View style={{
        backgroundColor: '#F3F4F6',
        borderRadius: 8,
        padding: 8,
        marginBottom: 12,
      }}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 4,
        }}>
          <Text style={{ fontSize: 10, color: '#6B7280' }}>Weekly Activity</Text>
          <Text style={{ fontSize: 10, fontWeight: '600', color: community.color }}>
            {community.weeklyActivity}%
          </Text>
        </View>
        <View style={{
          height: 4,
          backgroundColor: '#E5E7EB',
          borderRadius: 2,
          overflow: 'hidden',
        }}>
          <View style={{
            height: '100%',
            width: `${community.weeklyActivity}%`,
            backgroundColor: community.color,
            borderRadius: 2,
          }} />
        </View>
      </View>

      {/* Recent Members */}
      {community.recentMembers && community.recentMembers.length > 0 && (
        <View>
          <Text style={{
            fontSize: 10,
            color: '#6B7280',
            marginBottom: 6,
          }}>
            Recently joined:
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {community.recentMembers.slice(0, 3).map((member, idx) => (
              <View
                key={idx}
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: community.color,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: idx > 0 ? -6 : 0,
                  borderWidth: 2,
                  borderColor: '#FFFFFF',
                }}
              >
                <Text style={{
                  fontSize: 8,
                  fontWeight: 'bold',
                  color: '#FFFFFF',
                }}>
                  {member.avatar}
                </Text>
              </View>
            ))}
            <Text style={{
              fontSize: 10,
              color: '#6B7280',
              marginLeft: 8,
            }}>
              +{Math.max(0, community.members - 3)} more
            </Text>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

// Featured Community Card Component
function FeaturedCommunityCard({ 
  community, 
  onJoin,
  onViewDetails,
}: { 
  community: Community;
  onJoin: () => void;
  onViewDetails: () => void;
}) {
  return (
    <View style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      overflow: 'hidden',
      borderWidth: 2,
      borderColor: community.color + '30',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 6,
    }}>
      {/* Header with Gradient */}
      <View style={{
        backgroundColor: community.color + '10',
        paddingHorizontal: 20,
        paddingVertical: 16,
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
          <View style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: community.color,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 16,
          }}>
            <Text style={{ fontSize: 28 }}>{community.emoji}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 4,
            }}>
              {community.name}
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#6B7280',
            }}>
              {community.mission}
            </Text>
          </View>
        </View>

        {/* Badges */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          <View style={{
            backgroundColor: community.color,
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 12,
            marginRight: 8,
            marginBottom: 4,
          }}>
            <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' }}>
              FEATURED
            </Text>
          </View>

          {community.isPremium && (
            <View style={{
              backgroundColor: '#8B5CF6',
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 12,
              marginRight: 8,
              marginBottom: 4,
            }}>
              <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' }}>
                👑 PREMIUM
              </Text>
            </View>
          )}

          <View style={{
            backgroundColor: '#10B981',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 12,
            marginBottom: 4,
          }}>
            <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' }}>
              ✓ ACTIVE
            </Text>
          </View>
        </View>
      </View>

      {/* Content */}
      <View style={{ padding: 20 }}>
        <Text style={{
          fontSize: 14,
          color: '#6B7280',
          marginBottom: 16,
          lineHeight: 20,
        }}>
          {community.description}
        </Text>

        {/* Tags */}
        {community.tags && community.tags.length > 0 && (
          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginBottom: 16,
          }}>
            {community.tags.slice(0, 5).map((tag, idx) => (
              <View
                key={idx}
                style={{
                  backgroundColor: '#F3F4F6',
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 12,
                  marginRight: 6,
                  marginBottom: 6,
                }}
              >
                <Text style={{
                  fontSize: 12,
                  color: '#6B7280',
                }}>
                  #{tag}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Stats Grid */}
        <View style={{
          flexDirection: 'row',
          backgroundColor: '#F8F9FA',
          borderRadius: 12,
          padding: 12,
          marginBottom: 16,
        }}>
          <View style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: community.color }}>
              {community.members}
            </Text>
            <Text style={{ fontSize: 11, color: '#6B7280' }}>Members</Text>
          </View>
          <View style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#10B981' }}>
              {community.upcomingEvents}
            </Text>
            <Text style={{ fontSize: 11, color: '#6B7280' }}>Events</Text>
          </View>
          <View style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#F59E0B' }}>
              {community.activeDiscussions}
            </Text>
            <Text style={{ fontSize: 11, color: '#6B7280' }}>Discussions</Text>
          </View>
        </View>

        {/* Top Contributors */}
        {community.topContributors && community.topContributors.length > 0 && (
          <View style={{ marginBottom: 16 }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '600',
              color: '#111827',
              marginBottom: 8,
            }}>
              🌟 Top Contributors
            </Text>
            {community.topContributors.slice(0, 3).map((contributor, idx) => (
              <View
                key={idx}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 8,
                }}
              >
                <View style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: community.color,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 8,
                }}>
                  <Text style={{
                    fontSize: 10,
                    fontWeight: 'bold',
                    color: '#FFFFFF',
                  }}>
                    {contributor.avatar}
                  </Text>
                </View>
                <Text style={{ flex: 1, fontSize: 13, color: '#374151' }}>
                  {contributor.name}
                </Text>
                <Text style={{ fontSize: 12, color: '#6B7280' }}>
                  {contributor.posts} posts
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Action Buttons */}
        <View style={{ flexDirection: 'row' }}>
          {community.isJoined ? (
            <>
              <TouchableOpacity
                onPress={onViewDetails}
                style={{
                  flex: 1,
                  backgroundColor: community.color,
                  borderRadius: 12,
                  paddingVertical: 14,
                  alignItems: 'center',
                }}
              >
                <Text style={{
                  color: '#FFFFFF',
                  fontWeight: 'bold',
                  fontSize: 16,
                }}>
                  View Community
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <TouchableOpacity
                onPress={onViewDetails}
                style={{
                  flex: 1,
                  backgroundColor: '#F3F4F6',
                  borderRadius: 12,
                  paddingVertical: 14,
                  alignItems: 'center',
                  marginRight: 8,
                }}
              >
                <Text style={{
                  color: '#6B7280',
                  fontWeight: '600',
                  fontSize: 16,
                }}>
                  Learn More
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={onJoin}
                style={{
                  flex: 1,
                  backgroundColor: community.color,
                  borderRadius: 12,
                  paddingVertical: 14,
                  alignItems: 'center',
                  marginLeft: 8,
                }}
              >
                <Text style={{
                  color: '#FFFFFF',
                  fontWeight: 'bold',
                  fontSize: 16,
                }}>
                  {community.membershipType === 'public' ? 'Join Now' : 'Request Join'}
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </View>
  );
}

// Regular Community Card Component
function CommunityCard({ 
  community, 
  onJoin,
  onViewDetails,
  style 
}: { 
  community: Community;
  onJoin: () => void;
  onViewDetails: () => void;
  style?: any;
}) {
  return (
    <TouchableOpacity
      onPress={onViewDetails}
      style={[{
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: '#F3F4F6',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }, style]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
        <View style={{
          width: 48,
          height: 48,
          borderRadius: 24,
          backgroundColor: community.color,
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}>
          <Text style={{ fontSize: 24 }}>{community.emoji}</Text>
        </View>

        <View style={{ flex: 1 }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 6,
          }}>
            <Text style={{
              fontSize: 17,
              fontWeight: 'bold',
              color: '#111827',
              flex: 1,
            }} numberOfLines={1}>
              {community.name}
            </Text>
            {community.isPremium && (
              <View style={{
                backgroundColor: '#8B5CF620',
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: 8,
                marginLeft: 8,
              }}>
                <Text style={{
                  fontSize: 10,
                  fontWeight: 'bold',
                  color: '#8B5CF6',
                }}>
                  👑 PRO
                </Text>
              </View>
            )}
          </View>

          <Text style={{
            fontSize: 14,
            color: '#6B7280',
            marginBottom: 12,
            lineHeight: 18,
          }} numberOfLines={2}>
            {community.description}
          </Text>

          {/* Stats */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 16 }}>
              <Ionicons name="people" size={14} color="#6B7280" />
              <Text style={{
                fontSize: 13,
                color: '#6B7280',
                marginLeft: 4,
              }}>
                {community.members}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 16 }}>
              <Ionicons name="calendar" size={14} color="#10B981" />
              <Text style={{
                fontSize: 13,
                color: '#6B7280',
                marginLeft: 4,
              }}>
                {community.upcomingEvents} events
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="chatbubbles" size={14} color="#F59E0B" />
              <Text style={{
                fontSize: 13,
                color: '#6B7280',
                marginLeft: 4,
              }}>
                {community.activeDiscussions}
              </Text>
            </View>
          </View>

          {/* Action Button */}
          {community.isJoined ? (
            <View style={{
              backgroundColor: '#10B98120',
              borderRadius: 8,
              paddingVertical: 8,
              alignItems: 'center',
            }}>
              <Text style={{
                color: '#10B981',
                fontWeight: '600',
                fontSize: 14,
              }}>
                ✓ Joined
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation();
                onJoin();
              }}
              style={{
                backgroundColor: community.color,
                borderRadius: 8,
                paddingVertical: 8,
                alignItems: 'center',
              }}
            >
              <Text style={{
                color: '#FFFFFF',
                fontWeight: '600',
                fontSize: 14,
              }}>
                {community.membershipType === 'invite-only' ? '🔒 Invite Only' : 
                 community.membershipType === 'request' ? 'Request to Join' : 
                 'Join Community'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

// Community Detail Modal
function CommunityDetailModal({
  visible,
  community,
  onClose,
  onJoin,
}: {
  visible: boolean;
  community?: Community;
  onClose: () => void;
  onJoin: (id: string) => void;
}) {
  if (!community) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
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
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: '#111827',
            }}>
              Community Details
            </Text>
            <View style={{ width: 28 }} />
          </View>
        </View>

        <ScrollView>
          {/* Community Hero */}
          <View style={{
            backgroundColor: community.color + '10',
            padding: 24,
            alignItems: 'center',
          }}>
            <View style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: community.color,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}>
              <Text style={{ fontSize: 40 }}>{community.emoji}</Text>
            </View>
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: '#111827',
              textAlign: 'center',
              marginBottom: 8,
            }}>
              {community.name}
            </Text>
            <Text style={{
              fontSize: 16,
              color: '#6B7280',
              textAlign: 'center',
            }}>
              {community.mission}
            </Text>
          </View>

          {/* About Section */}
          <View style={{ backgroundColor: '#FFFFFF', padding: 20, marginTop: 16 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 12,
            }}>
              About This Community
            </Text>
            <Text style={{
              fontSize: 15,
              color: '#374151',
              lineHeight: 22,
            }}>
              {community.description}
            </Text>
          </View>

          {/* Stats */}
          <View style={{ backgroundColor: '#FFFFFF', padding: 20, marginTop: 1 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 16,
            }}>
              Community Stats
            </Text>
            <View style={{
              flexDirection: 'row',
              backgroundColor: '#F8F9FA',
              borderRadius: 12,
              padding: 16,
            }}>
              <View style={{ flex: 1, alignItems: 'center' }}>
                <Text style={{ fontSize: 24, fontWeight: 'bold', color: community.color }}>
                  {community.members}
                </Text>
                <Text style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>Members</Text>
              </View>
              <View style={{ flex: 1, alignItems: 'center' }}>
                <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#10B981' }}>
                  {community.upcomingEvents}
                </Text>
                <Text style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>Events</Text>
              </View>
              <View style={{ flex: 1, alignItems: 'center' }}>
                <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#F59E0B' }}>
                  {community.activeDiscussions}
                </Text>
                <Text style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>Discussions</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Bottom Action */}
        <View style={{
          backgroundColor: '#FFFFFF',
          padding: 16,
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
        }}>
          {community.isJoined ? (
            <View style={{
              backgroundColor: '#10B98120',
              borderRadius: 12,
              paddingVertical: 16,
              alignItems: 'center',
            }}>
              <Text style={{
                color: '#10B981',
                fontWeight: 'bold',
                fontSize: 16,
              }}>
                ✓ You're a Member
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => onJoin(community.id)}
              style={{
                backgroundColor: community.color,
                borderRadius: 12,
                paddingVertical: 16,
                alignItems: 'center',
              }}
            >
              <Text style={{
                color: '#FFFFFF',
                fontWeight: 'bold',
                fontSize: 16,
              }}>
                {community.membershipType === 'invite-only' ? '🔒 Invite Only Community' : 
                 community.membershipType === 'request' ? 'Request to Join' : 
                 'Join Community'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
}

// Helper functions
function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    parenting: '#3B82F6',
    homeschool: '#8B5CF6',
    faith: '#EC4899',
    cultural: '#F59E0B',
    neighborhood: '#10B981',
    wellness: '#14B8A6',
  };
  return colors[category] || '#6B7280';
}

function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    parenting: '👨‍👩‍👧‍👦',
    homeschool: '📚',
    faith: '🙏',
    cultural: '🌍',
    neighborhood: '🏘️',
    wellness: '💪',
  };
  return emojis[category] || '🤝';
}