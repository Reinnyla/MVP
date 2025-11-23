import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { EnhancedFeedPost } from './EnhancedFeedPost';

interface EnhancedForYouFeedProps {
  posts: any[];
  loading: boolean;
  refreshing: boolean;
  onRefresh: () => void;
  onLike: (postId: string) => void;
  onComment: (postId: string) => void;
  onShare: (postId: string) => void;
  onBookmark: (postId: string) => void;
  onHashtagPress: (hashtag: string) => void;
  onVote: (postId: string, optionIds: string[]) => void;
  onQuickResponse: (postId: string, response: string) => void;
}

export function EnhancedForYouFeed({
  posts,
  loading,
  refreshing,
  onRefresh,
  onLike,
  onComment,
  onShare,
  onBookmark,
  onHashtagPress,
  onVote,
  onQuickResponse,
}: EnhancedForYouFeedProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'trending' | 'recent' | 'following'>('all');

  // Calculate stats
  const totalEngagement = posts.reduce((sum, p) => sum + p.engagement.likes + p.engagement.comments, 0);
  const totalPosts = posts.length;
  const trendingPosts = posts.filter(p => p.engagement.views > 500).length;
  
  // Get featured post (most engaged)
  const featuredPost = posts.length > 0 
    ? [...posts].sort((a, b) => 
        (b.engagement.likes + b.engagement.comments) - (a.engagement.likes + a.engagement.comments)
      )[0]
    : null;

  // Trending hashtags
  const allHashtags = posts.flatMap(p => p.hashtags || []);
  const hashtagCounts = allHashtags.reduce((acc, tag) => {
    acc[tag] = (acc[tag] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const trendingHashtags = Object.entries(hashtagCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([tag]) => tag);

  const filters = [
    { key: 'all', label: 'All Posts', icon: 'apps' },
    { key: 'trending', label: 'Trending', icon: 'trending-up' },
    { key: 'recent', label: 'Recent', icon: 'time' },
    { key: 'following', label: 'Following', icon: 'people' },
  ];

  return (
    <ScrollView 
      style={{ flex: 1, backgroundColor: '#F5F5F7' }}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Enhanced Header with Stats */}
      <View style={{ padding: 16, backgroundColor: '#FFFFFF', marginBottom: 1 }}>
        <View style={{ marginBottom: 16 }}>
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 4,
          }}>
            For You 💬
          </Text>
          <Text style={{
            fontSize: 16,
            color: '#6B7280',
          }}>
            Discover conversations from your community
          </Text>
        </View>

        {/* Community Stats */}
        {posts.length > 0 && (
          <View style={{
            flexDirection: 'row',
            backgroundColor: '#F8F9FA',
            borderRadius: 12,
            padding: 12,
          }}>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#5856D6' }}>
                {totalPosts}
              </Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>Posts</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#10B981' }}>
                {totalEngagement}
              </Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>Engagement</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#F59E0B' }}>
                {trendingPosts}
              </Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>Trending</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#EC4899' }}>
                {trendingHashtags.length}
              </Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>Topics</Text>
            </View>
          </View>
        )}
      </View>

      {/* Trending Hashtags */}
      {trendingHashtags.length > 0 && (
        <View style={{ backgroundColor: '#FFFFFF', padding: 16, marginBottom: 1 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 12,
          }}>
            🔥 Trending Topics
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {trendingHashtags.map((hashtag, index) => (
              <TouchableOpacity
                key={hashtag}
                onPress={() => onHashtagPress(hashtag)}
                style={{
                  backgroundColor: '#5856D620',
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 20,
                  marginRight: index < trendingHashtags.length - 1 ? 8 : 0,
                  borderWidth: 1,
                  borderColor: '#5856D640',
                }}
              >
                <Text style={{
                  color: '#5856D6',
                  fontSize: 14,
                  fontWeight: '600',
                }}>
                  #{hashtag}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Filter Tabs */}
      <View style={{ backgroundColor: '#FFFFFF', paddingHorizontal: 16, paddingVertical: 12, marginBottom: 1 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {filters.map((filter, index) => (
            <TouchableOpacity
              key={filter.key}
              onPress={() => setSelectedFilter(filter.key as any)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 20,
                backgroundColor: selectedFilter === filter.key ? '#5856D6' : '#F3F4F6',
                marginRight: index < filters.length - 1 ? 8 : 0,
              }}
            >
              <Ionicons 
                name={filter.icon as any} 
                size={16} 
                color={selectedFilter === filter.key ? '#FFFFFF' : '#6B7280'} 
              />
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: selectedFilter === filter.key ? '#FFFFFF' : '#6B7280',
                marginLeft: 6,
              }}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Featured Post */}
      {featuredPost && (
        <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
          }}>
            <View style={{
              backgroundColor: '#F59E0B',
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 12,
              marginRight: 8,
            }}>
              <Text style={{
                fontSize: 11,
                fontWeight: 'bold',
                color: '#FFFFFF',
              }}>
                ⭐ FEATURED
              </Text>
            </View>
            <Text style={{
              fontSize: 14,
              fontWeight: '600',
              color: '#6B7280',
            }}>
              Most Engaged Post
            </Text>
          </View>
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
            borderWidth: 2,
            borderColor: '#F59E0B20',
          }}>
            <EnhancedFeedPost
              post={featuredPost}
              onLike={onLike}
              onComment={onComment}
              onShare={onShare}
              onBookmark={onBookmark}
              onHashtagPress={onHashtagPress}
              onVote={onVote}
              onQuickResponse={onQuickResponse}
            />
          </View>
        </View>
      )}

      {/* All Posts */}
      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        {loading ? (
          /* Loading State */
          <>
            {[1, 2, 3].map((i) => (
              <View
                key={i}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 12,
                  marginBottom: 16,
                  padding: 16,
                  height: 200,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                }}
              >
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 12,
                }}>
                  <View style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: '#F3F4F6',
                    marginRight: 12,
                  }} />
                  <View>
                    <View style={{
                      width: 120,
                      height: 16,
                      backgroundColor: '#F3F4F6',
                      borderRadius: 8,
                      marginBottom: 4,
                    }} />
                    <View style={{
                      width: 80,
                      height: 12,
                      backgroundColor: '#F3F4F6',
                      borderRadius: 6,
                    }} />
                  </View>
                </View>
                <View style={{
                  width: '100%',
                  height: 80,
                  backgroundColor: '#F3F4F6',
                  borderRadius: 8,
                }} />
              </View>
            ))}
          </>
        ) : posts.length > 0 ? (
          <>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 12,
            }}>
              Community Feed
            </Text>
            {posts
              .filter(post => post.id !== featuredPost?.id) // Don't show featured post twice
              .map((post) => (
                <View
                  key={post.id}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 12,
                    marginBottom: 16,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 3,
                    borderWidth: 1,
                    borderColor: '#F1F1F1',
                  }}
                >
                  <EnhancedFeedPost
                    post={post}
                    onLike={onLike}
                    onComment={onComment}
                    onShare={onShare}
                    onBookmark={onBookmark}
                    onHashtagPress={onHashtagPress}
                    onVote={onVote}
                    onQuickResponse={onQuickResponse}
                  />
                </View>
              ))}
          </>
        ) : (
          /* Empty State */
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 32,
            alignItems: 'center',
            marginBottom: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}>
            <Ionicons name="chatbubbles-outline" size={64} color="#6B7280" />
            <Text style={{
              fontSize: 18,
              fontWeight: '600',
              color: '#111827',
              marginTop: 16,
              marginBottom: 8,
            }}>
              No conversations yet
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#6B7280',
              textAlign: 'center',
              lineHeight: 20,
            }}>
              Be the first to start a conversation!{'\n'}Tap the + button to create a post.
            </Text>
          </View>
        )}
      </View>

      {/* Load More */}
      {posts.length > 0 && (
        <View style={{ padding: 32, alignItems: 'center' }}>
          <TouchableOpacity style={{
            paddingHorizontal: 24,
            paddingVertical: 12,
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            borderWidth: 1,
            borderColor: '#E5E7EB',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 1,
          }}>
            <Text style={{ color: '#6B7280', fontWeight: '600' }}>
              Load more posts
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}
