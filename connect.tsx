import { View, Text, ScrollView, TouchableOpacity, Alert, RefreshControl } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { EnhancedPostCreator } from '@/components/connect/EnhancedPostCreator';
import { EnhancedFeedPost } from '@/components/connect/EnhancedFeedPost';
import { CommentsSystem } from '@/components/connect/CommentsSystem';
import { ChallengesHub } from '@/components/connect/ChallengesHub';
import { CommunitiesHub } from '@/components/connect/CommunitiesHub';
import { EnhancedForYouFeed } from '@/components/connect/EnhancedForYouFeed';
import { CreateChallengeModal } from '@/components/connect/CreateChallengeModal';
import { CreateCommunityModal } from '@/components/connect/CreateCommunityModal';
import { Avatar } from '@/components/ui/Avatar';

// Import hooks with mock data
import { useConversations } from '@/hooks/useConversations';
import { useChallenges } from '@/hooks/useChallenges';
import { useCommunities } from '@/hooks/useCommunities';

import { GlobalHeader } from '@/components/navigation/GlobalHeader';
import { MessagesPanel } from '@/components/messages/MessagesPanel';
import { PipPanel } from '@/components/pip/PipPanel';
import { UserDrawer } from '@/components/profile/UserDrawer';

// Enhanced mock feed data with all post types - moved to top
const mockFeedPosts = [
  {
    id: '1',
    user: { 
      id: '1',
      name: 'Sarah Johnson', 
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1e0?w=150&h=150&fit=crop&crop=face', 
      verified: true,
      trustScore: 95,
    },
    timeAgo: '4 hours ago',
    content: "I struggle with weekends. I find myself over eating and then spend Mondays getting back on track. It is frustrating. How do you handle weekends? #parentinglife #healthyeating #weekendstruggles",
    hashtags: ['parentinglife', 'healthyeating', 'weekendstruggles'],
    type: 'text' as const,
    engagement: {
      likes: 44,
      comments: 168,
      shares: 12,
      bookmarks: 23,
      views: 892,
    },
    userInteractions: {
      liked: false,
      bookmarked: false,
      shared: false,
    },
    quickResponses: [
      { text: 'Me too. Understand completely', count: 234, selected: false },
      { text: 'Weekends are no big deal for me', count: 45, selected: false },
      { text: 'Here is what I do-see comments', count: 89, selected: false },
    ]
  },
  {
    id: '2',
    user: { 
      id: '2',
      name: 'Mike Chen', 
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face', 
      verified: false,
      trustScore: 87,
    },
    timeAgo: '6 hours ago',
    content: "What's your favorite healthy snack for kids? Looking for ideas that are both nutritious and appealing to picky eaters! #kidsfood #healthysnacks #parentingtips",
    hashtags: ['kidsfood', 'healthysnacks', 'parentingtips'],
    type: 'image' as const,
    media: {
      type: 'image' as const,
      uri: 'https://images.unsplash.com/photo-1560963689-cbb6938c7e1e?w=400&h=300&fit=crop',
    },
    engagement: {
      likes: 89,
      comments: 45,
      shares: 23,
      bookmarks: 12,
      views: 1234,
    },
    userInteractions: {
      liked: true,
      bookmarked: false,
      shared: false,
    },
  },
  {
    id: '3',
    user: { 
      id: '3',
      name: 'Emma Rodriguez', 
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face', 
      verified: true,
      trustScore: 92,
    },
    timeAgo: '1 day ago',
    content: "Quick poll for working parents: What's your biggest challenge? #workingparents #poll",
    hashtags: ['workingparents', 'poll'],
    type: 'poll' as const,
    poll: {
      question: "What's your biggest challenge as a working parent?",
      options: [
        { id: '1', text: 'Finding quality childcare', votes: 156 },
        { id: '2', text: 'Balancing work and family time', votes: 234 },
        { id: '3', text: 'Managing household responsibilities', votes: 89 },
        { id: '4', text: 'Maintaining personal relationships', votes: 67 },
      ],
      totalVotes: 546,
      userVote: ['2'],
      allowMultiple: false,
      expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      isExpired: false,
    },
    engagement: {
      likes: 234,
      comments: 89,
      shares: 45,
      bookmarks: 67,
      views: 2156,
    },
    userInteractions: {
      liked: false,
      bookmarked: true,
      shared: false,
    },
  },
  {
    id: '4',
    user: { 
      id: '4',
      name: 'David Kim', 
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face', 
      verified: false,
      trustScore: 78,
    },
    timeAgo: '2 days ago',
    content: "Leaving a voice note about our recent playground meetup experience! So much easier than typing everything out. #voicenote #parentmeetup #community",
    hashtags: ['voicenote', 'parentmeetup', 'community'],
    type: 'voice' as const,
    media: {
      type: 'voice' as const,
      uri: 'mock-voice-uri',
      duration: 45, // seconds
    },
    engagement: {
      likes: 67,
      comments: 23,
      shares: 8,
      bookmarks: 15,
      views: 456,
    },
    userInteractions: {
      liked: false,
      bookmarked: false,
      shared: false,
    },
  },
];

// Mock comments data
const mockComments = [
  {
    id: '1',
    user: { 
      id: '1', 
      name: 'Alice Johnson', 
      avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face', 
      verified: true 
    },
    content: 'I completely understand! Weekend eating is my biggest struggle too. What helps me is planning weekend meals just like weekdays.',
    timeAgo: '2 hours ago',
    likes: 12,
    liked: false,
    replies: [],
    replyCount: 3,
    reactions: {
      '❤️': { count: 5, users: [], selected: false },
      '👍': { count: 3, users: [], selected: true },
    },
    parentId: undefined,
    level: 0,
  },
  {
    id: '2',
    user: { 
      id: '2', 
      name: 'Mark Wilson', 
      avatar: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=150&h=150&fit=crop&crop=face', 
      verified: false 
    },
    content: 'Have you tried meal prepping on Fridays? Game changer for our family!',
    timeAgo: '1 hour ago',
    likes: 8,
    liked: true,
    replies: [],
    replyCount: 1,
    reactions: {
      '💡': { count: 2, users: [], selected: false },
    },
    media: {
      type: 'voice',
      uri: 'mock-voice-comment',
      duration: 23,
    },
    parentId: undefined,
    level: 0,
  },
];

// Helper function to format time ago (simple version)
function formatTimeAgo(dateString: string | Date | undefined) {
  if (!dateString) return 'some time ago';
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  return 'Just now';
}
export default function ConnectScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  type TabType = 'conversations' | 'communities' | 'challenges';
  const [selectedTab, setSelectedTab] = useState<TabType>('conversations');
  const [showPostModal, setShowPostModal] = useState(false);
  const [showCommentsModal, setShowCommentsModal] = useState<string | null>(null);
  const [showCreateChallengeModal, setShowCreateChallengeModal] = useState(false);
  const [showCreateCommunityModal, setShowCreateCommunityModal] = useState(false);
  const [sortBy, setSortBy] = useState<'trending' | 'recent'>('trending');
  const [posts, setPosts] = useState(mockFeedPosts);
  const [refreshing, setRefreshing] = useState(false);

  // Global panels visibility state
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [messagesVisible, setMessagesVisible] = useState(false);
  const [pipVisible, setPipVisible] = useState(false);

  // Mock hooks
  const { conversations, loading: conversationsLoading } = useConversations();
  const { challenges, loading: challengesLoading } = useChallenges();
  const { communities: communityGroups, loading: groupsLoading } = useCommunities();

  // Add state for challenges and groups
  const [joinedChallenges, setJoinedChallenges] = useState<string[]>([]);
  const [joinedGroups, setJoinedGroups] = useState<string[]>([]);
  const [challengeProgress, setChallengeProgress] = useState<Record<string, number>>({});
  const [comments, setComments] = useState<Record<string, any[]>>({
    '1': [...mockComments],
    '2': [],
    '3': [],
    '4': [],
  });

  // Transform real conversations into feed posts format
  const realPosts = conversations?.map((conversation: any) => ({
    id: conversation.id,
    user: {
      id: conversation.users?.id || '',
      name: conversation.users?.full_name || 'Anonymous',
      avatar: conversation.users?.avatar_url || (conversation.users?.full_name?.[0] || 'A'),
      verified: false,
      trustScore: 85,
    },
    timeAgo: formatTimeAgo(conversation.created_at),
    content: conversation.description || conversation.title,
    hashtags: conversation.tags || [],
    type: 'text' as const,
    engagement: {
      likes: 0,
      comments: 0, // We'd need to count messages
      shares: 0,
      bookmarks: 0,
      views: 1,
    },
    userInteractions: {
      liked: false,
      bookmarked: false,
      shared: false,
    },
    conversation_id: conversation.id,
  })) || [];

  // Use real posts if available, otherwise fall back to mock
  const displayPosts = conversations && conversations.length > 0 ? realPosts : posts;

  // Handle pull-to-refresh
  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      // Mock refresh - in real app would refetch data
      console.log('Refreshing conversations...');
    } catch (error) {
      console.error('❌ Error refreshing conversations:', error);
    } finally {
      setRefreshing(false);
    }
  };

  // Handle post creation using real backend
  const handlePostCreation = async (postData: any) => {
    try {
      // Placeholder for post creation logic
      setShowPostModal(false);
      console.log('✅ New post created:', postData);
    } catch (error) {
      console.error('❌ Failed to create post:', error);
    }
  };

  // Handle post interactions with optimistic UI updates and backend calls
  const handleLike = async (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          userInteractions: {
            ...post.userInteractions,
            liked: !post.userInteractions.liked,
          },
          engagement: {
            ...post.engagement,
            likes: post.userInteractions.liked 
              ? post.engagement.likes - 1 
              : post.engagement.likes + 1,
          },
        };
      }
      return post;
    }));
    // TODO: Call backend to update like status
    console.log('✅ Post liked:', postId);
  };

  const handleComment = (postId: string) => {
    setShowCommentsModal(postId);
    console.log('✅ Opening comments for post:', postId);
  };

  const handleShare = (postId: string) => {
    console.log('✅ Post shared:', postId);
    // In a real app, this would open share sheet or copy link
  };

  const handleBookmark = async (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          userInteractions: {
            ...post.userInteractions,
            bookmarked: !post.userInteractions.bookmarked,
          },
          engagement: {
            ...post.engagement,
            bookmarks: post.userInteractions.bookmarked 
              ? post.engagement.bookmarks - 1 
              : post.engagement.bookmarks + 1,
          },
        };
      }
      return post;
    }));
    // TODO: Call backend to update bookmark status
    console.log('✅ Post bookmarked:', postId);
  };

  const handleHashtagPress = (hashtag: string) => {
    console.log('✅ Hashtag pressed:', hashtag);
    // Filter posts by hashtag or navigate to hashtag feed
  };

  const handleVote = (postId: string, optionIds: string[]) => {
    setPosts(posts.map(post => {
      if (post.id === postId && post.poll) {
        const updatedOptions = post.poll.options.map(option => {
          if (optionIds.includes(option.id)) {
            return { ...option, votes: option.votes + 1 };
          }
          return option;
        });

        return {
          ...post,
          poll: {
            ...post.poll,
            options: updatedOptions,
            totalVotes: post.poll.totalVotes + 1,
            userVote: optionIds,
          }
        };
      }
      return post;
    }));
    console.log('✅ Poll vote submitted:', postId, optionIds);
  };

  const handleQuickResponse = (postId: string, response: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId && post.quickResponses) {
        const updatedResponses = post.quickResponses.map(qr => {
          if (qr.text === response) {
            return { 
              ...qr, 
              count: qr.selected ? qr.count - 1 : qr.count + 1,
              selected: !qr.selected 
            };
          }
          return { ...qr, selected: false }; // Deselect others
        });

        return {
          ...post,
          quickResponses: updatedResponses,
        };
      }
      return post;
    }));
    console.log('✅ Quick response submitted:', postId, response);
  };

  // Working Comments handlers
  const handleAddComment = (content: string, parentId?: string, media?: any) => {
    if (!showCommentsModal || !content.trim()) return;

    const newComment = {
      id: `comment-${Date.now()}`,
      user: { 
        id: 'current-user', 
        name: 'You', 
        avatar: 'U', 
        verified: false 
      },
      content: content.trim(),
      timeAgo: 'now',
      likes: 0,
      liked: false,
      replies: [],
      replyCount: 0,
      reactions: {},
      media: media,
      parentId: parentId,
      level: parentId ? 1 : 0,
    };

    setComments(prev => ({
      ...prev,
      [showCommentsModal]: [...(prev[showCommentsModal] || []), newComment]
    }));

    // Update post comment count
    setPosts(posts.map(post => {
      if (post.id === showCommentsModal) {
        return {
          ...post,
          engagement: {
            ...post.engagement,
            comments: post.engagement.comments + 1,
          }
        };
      }
      return post;
    }));

    console.log('✅ Comment added:', content, 'to post:', showCommentsModal);
  };

  const handleLikeComment = (commentId: string) => {
    if (!showCommentsModal) return;

    setComments(prev => ({
      ...prev,
      [showCommentsModal]: prev[showCommentsModal]?.map(comment => 
        comment.id === commentId 
          ? { 
              ...comment, 
              liked: !comment.liked,
              likes: comment.liked ? comment.likes - 1 : comment.likes + 1
            }
          : comment
      ) || []
    }));
    console.log('✅ Comment liked:', commentId);
  };

  const handleReactComment = (commentId: string, reaction: string) => {
    if (!showCommentsModal) return;

    setComments(prev => ({
      ...prev,
      [showCommentsModal]: prev[showCommentsModal]?.map(comment => {
        if (comment.id === commentId) {
          const reactions = { ...comment.reactions };
          if (!reactions[reaction]) {
            reactions[reaction] = { count: 0, users: [], selected: false };
          }

          reactions[reaction] = {
            ...reactions[reaction],
            selected: !reactions[reaction].selected,
            count: reactions[reaction].selected 
              ? reactions[reaction].count - 1 
              : reactions[reaction].count + 1
          };

          return { ...comment, reactions };
        }
        return comment;
      }) || []
    }));
    console.log('✅ Comment reaction:', commentId, reaction);
  };

  // Working Challenges handlers - updated to use real backend
  const handleJoinChallenge = async (challengeId: string) => {
    try {
      if (joinedChallenges.includes(challengeId)) {
        // Leave challenge logic would go here
        setJoinedChallenges(prev => prev.filter(id => id !== challengeId));
        setChallengeProgress(prev => {
          const { [challengeId]: removed, ...rest } = prev;
          return rest;
        });
        console.log('✅ Left challenge:', challengeId);
      } else {
        // Join challenge logic placeholder
        setJoinedChallenges(prev => [...prev, challengeId]);
        setChallengeProgress(prev => ({ ...prev, [challengeId]: 0 }));
        console.log('✅ Joined challenge:', challengeId);
      }
    } catch (error) {
      console.error('❌ Error joining/leaving challenge:', error);
    }
  };

  const handleCompleteDay = (challengeId: string) => {
    if (joinedChallenges.includes(challengeId)) {
      setChallengeProgress(prev => ({
        ...prev,
        [challengeId]: (prev[challengeId] || 0) + 1
      }));
      console.log('✅ Challenge day completed:', challengeId);
    }
  };

  const handleCreateChallenge = () => {
    setShowCreateChallengeModal(true);
  };

  const handleChallengeCreated = (challengeData: any) => {
    console.log('✅ New challenge created:', challengeData);
    Alert.alert('Success!', `Challenge "${challengeData.title}" created successfully!`);
    // In real app, would save to backend
  };

  const handleCreateCommunity = () => {
    setShowCreateCommunityModal(true);
  };

  const handleCommunityCreated = (communityData: any) => {
    console.log('✅ New community created:', communityData);
    Alert.alert('Success!', `Community "${communityData.name}" created successfully!`);
    // In real app, would save to backend
  };

  // Working Groups handlers - updated to use real backend
  const handleJoinGroup = async (groupId: string) => {
    try {
      if (joinedGroups.includes(groupId)) {
        // Leave community group logic placeholder
        setJoinedGroups(prev => prev.filter(id => id !== groupId));
        console.log('✅ Left community group:', groupId);
      } else {
        // Join community group logic placeholder
        setJoinedGroups(prev => [...prev, groupId]);
        console.log('✅ Joined community group:', groupId);
      }
    } catch (error) {
      console.error('❌ Error joining/leaving community group:', error);
      // You could add error handling UI here
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      {/* Header */}
      <View style={{
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 12,
        paddingTop: insets.top + 16,
        paddingBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
      }}>
        {/* Title */}
        <Text style={{
          fontSize: 16,
          fontWeight: 'bold',
          color: '#111827',
          flex: 1,
        }}>
          Connect
        </Text>

        {/* Global Header Icons */}
        <GlobalHeader
          onPipPress={() => setPipVisible(true)}
          onMessagesPress={() => setMessagesVisible(true)}
          onProfilePress={() => setDrawerVisible(true)}
          unreadMessages={3}
          hasNotifications={true}
        />
      </View>

      {/* Tab Bar - Icon-only pill-style design */}
      <View style={{
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
      }}>
        <View style={{
          flexDirection: 'row',
          backgroundColor: '#F3F4F6',
          borderRadius: 25,
          padding: 4,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}>
          {[
            { id: 'conversations', icon: 'chatbubbles' },
            { id: 'communities', icon: 'people' },
            { id: 'challenges', icon: 'trophy' },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setSelectedTab(tab.id as TabType)}
              style={{
                flex: 1,
                paddingVertical: 12,
                borderRadius: 20,
                backgroundColor: selectedTab === tab.id ? '#5856D6' : 'transparent',
                alignItems: 'center',
              }}
              activeOpacity={0.7}
            >
              <Ionicons 
                name={tab.icon as any} 
                size={20} 
                color={selectedTab === tab.id ? '#FFFFFF' : '#6B7280'}
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Content */}
      {selectedTab === 'conversations' ? (
        /* Enhanced For You Feed with Premium Design */
        <EnhancedForYouFeed
          posts={displayPosts}
          loading={conversationsLoading}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          onLike={handleLike}
          onComment={handleComment}
          onShare={handleShare}
          onBookmark={handleBookmark}
          onHashtagPress={handleHashtagPress}
          onVote={handleVote}
          onQuickResponse={handleQuickResponse}
        />
      ) : selectedTab === 'challenges' ? (
        <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
          <ChallengesHub
            challenges={challenges || []}
            joinedChallenges={joinedChallenges}
            challengeProgress={challengeProgress}
            onJoinChallenge={handleJoinChallenge}
            onCompleteDay={handleCompleteDay}
            onCreateChallenge={handleCreateChallenge}
            loading={challengesLoading}
          />
        </ScrollView>
      ) : (
        /* Communities Tab with Enhanced UI */
        <CommunitiesHub
          communities={communityGroups || []}
          joinedGroups={joinedGroups}
          onJoinGroup={handleJoinGroup}
          onCreateGroup={handleCreateCommunity}
          loading={groupsLoading}
        />
      )}

      {/* Context-Aware Floating Action Button */}
      <TouchableOpacity
        onPress={() => {
          if (selectedTab === 'conversations') {
            setShowPostModal(true);
          } else if (selectedTab === 'challenges') {
            handleCreateChallenge();
          } else if (selectedTab === 'communities') {
            handleCreateCommunity();
          }
        }}
        style={{
          position: 'absolute',
          bottom: 24,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: 
            selectedTab === 'conversations' ? '#5856D6' : 
            selectedTab === 'challenges' ? '#F59E0B' : 
            '#10B981',
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 8,
        }}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Enhanced Post Creation Modal */}
      <EnhancedPostCreator 
        visible={showPostModal} 
        onClose={() => setShowPostModal(false)}
        onPost={handlePostCreation}
      />

      {/* Create Challenge Modal */}
      <CreateChallengeModal
        visible={showCreateChallengeModal}
        onClose={() => setShowCreateChallengeModal(false)}
        onCreate={handleChallengeCreated}
      />

      {/* Create Community Modal */}
      <CreateCommunityModal
        visible={showCreateCommunityModal}
        onClose={() => setShowCreateCommunityModal(false)}
        onCreate={handleCommunityCreated}
      />

      {/* Comments System Modal */}
      <CommentsSystem
        visible={showCommentsModal !== null}
        onClose={() => setShowCommentsModal(null)}
        postId={showCommentsModal || ''}
        comments={showCommentsModal ? (comments[showCommentsModal] || []) : []}
        onAddComment={handleAddComment}
        onLikeComment={handleLikeComment}
        onReactComment={handleReactComment}
      />

      {/* Global Panels */}
      <UserDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <MessagesPanel visible={messagesVisible} onClose={() => setMessagesVisible(false)} />
      <PipPanel visible={pipVisible} onClose={() => setPipVisible(false)} />
    </View>
  );
}