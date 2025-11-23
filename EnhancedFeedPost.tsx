import { View, Text, TouchableOpacity, Image, Alert, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState, useRef } from 'react';
import { Audio } from 'expo-av';
import { Video } from 'expo-av';

interface User {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
  trustScore?: number;
}

interface PostData {
  id: string;
  user: User;
  timeAgo: string;
  content: string;
  hashtags: string[];
  type: 'text' | 'image' | 'video' | 'voice' | 'poll';
  media?: {
    type: 'image' | 'video' | 'voice';
    uri: string;
    duration?: number;
    thumbnail?: string;
  };
  poll?: {
    question: string;
    options: Array<{
      id: string;
      text: string;
      votes: number;
    }>;
    totalVotes: number;
    userVote?: string[];
    allowMultiple: boolean;
    expiresAt: Date;
    isExpired: boolean;
  };
  engagement: {
    likes: number;
    comments: number;
    shares: number;
    bookmarks: number;
    views: number;
  };
  userInteractions: {
    liked: boolean;
    bookmarked: boolean;
    shared: boolean;
  };
  quickResponses?: Array<{
    text: string;
    count: number;
    selected: boolean;
  }>;
}

interface EnhancedFeedPostProps {
  post: PostData;
  onLike: (postId: string) => void;
  onComment: (postId: string) => void;
  onShare: (postId: string) => void;
  onBookmark: (postId: string) => void;
  onHashtagPress: (hashtag: string) => void;
  onVote: (postId: string, optionIds: string[]) => void;
  onQuickResponse: (postId: string, response: string) => void;
}

export function EnhancedFeedPost({
  post,
  onLike,
  onComment,
  onShare,
  onBookmark,
  onHashtagPress,
  onVote,
  onQuickResponse,
}: EnhancedFeedPostProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackPosition, setPlaybackPosition] = useState(0);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [selectedPollOptions, setSelectedPollOptions] = useState<string[]>(
    post.poll?.userVote || []
  );
  const likeAnimation = useRef(new Animated.Value(1)).current;

  // Handle like with animation
  const handleLike = () => {
    Animated.sequence([
      Animated.timing(likeAnimation, {
        toValue: 1.3,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(likeAnimation, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    onLike(post.id);
  };

  // Handle voice playback
  const toggleVoicePlayback = async () => {
    if (!post.media || post.media.type !== 'voice') return;

    try {
      if (sound) {
        if (isPlaying) {
          await sound.pauseAsync();
          setIsPlaying(false);
        } else {
          await sound.playAsync();
          setIsPlaying(true);
        }
      } else {
        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: post.media.uri },
          { shouldPlay: true },
          (status) => {
            if (status.isLoaded) {
              setPlaybackPosition(status.positionMillis || 0);
              if (status.didJustFinish) {
                setIsPlaying(false);
                setPlaybackPosition(0);
              }
            }
          }
        );
        setSound(newSound);
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('Error playing audio:', error);
      Alert.alert('Error', 'Could not play voice note');
    }
  };

  // Handle poll voting
  const handlePollVote = (optionId: string) => {
    if (post.poll?.isExpired) return;

    let newSelection: string[];
    if (post.poll?.allowMultiple) {
      if (selectedPollOptions.includes(optionId)) {
        newSelection = selectedPollOptions.filter(id => id !== optionId);
      } else {
        newSelection = [...selectedPollOptions, optionId];
      }
    } else {
      newSelection = selectedPollOptions.includes(optionId) ? [] : [optionId];
    }

    setSelectedPollOptions(newSelection);
    onVote(post.id, newSelection);
  };

  // Format duration for voice/video
  const formatDuration = (milliseconds: number): string => {
    const seconds = Math.floor(milliseconds / 1000);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Render hashtags with click support
  const renderTextWithHashtags = (text: string) => {
    const parts = text.split(/(#\w+)/g);
    return parts.map((part, index) => {
      if (part.startsWith('#')) {
        return (
          <Text
            key={index}
            style={{ color: '#3B82F6', fontWeight: '600' }}
            onPress={() => onHashtagPress(part.slice(1))}
          >
            {part}
          </Text>
        );
      }
      return <Text key={index}>{part}</Text>;
    });
  };

  // Calculate engagement rate
  const engagementRate = ((post.engagement.likes + post.engagement.comments + post.engagement.shares) / post.engagement.views * 100).toFixed(1);

  return (
    <View style={{
      paddingHorizontal: 16,
      paddingVertical: 16,
    }}>
      {/* Post Header */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
      }}>
        <View style={{
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: '#5856D6',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}>
          <Text style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: '#FFFFFF',
          }}>
            {post.user.avatar}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: '#111827',
            }}>
              {post.user.name}
            </Text>
            {post.user.verified && (
              <View style={{
                marginLeft: 6,
                paddingHorizontal: 8,
                paddingVertical: 2,
                backgroundColor: '#5856D6',
                borderRadius: 12,
              }}>
                <Text style={{
                  fontSize: 10,
                  fontWeight: 'bold',
                  color: '#FFFFFF',
                }}>
                  Follow
                </Text>
              </View>
            )}
          </View>
          <Text style={{
            fontSize: 13,
            color: '#6B7280',
          }}>
            Posted {post.timeAgo}
          </Text>
        </View>

        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={20} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* Post Content */}
      {post.content && (
        <Text style={{
          fontSize: 15,
          color: '#111827',
          lineHeight: 22,
          marginBottom: 16,
        }}>
          {renderTextWithHashtags(post.content)}
        </Text>
      )}

      {/* Media Content */}
      {post.media && (
        <View style={{ marginBottom: 16 }}>
          {post.media.type === 'image' && (
            <Image
              source={{ uri: post.media.uri }}
              style={{
                width: '100%',
                height: 300,
                borderRadius: 12,
                backgroundColor: '#F3F4F6',
              }}
              resizeMode="cover"
            />
          )}

          {post.media.type === 'video' && (
            <View style={{ borderRadius: 12, overflow: 'hidden' }}>
              <Video
                source={{ uri: post.media.uri }}
                style={{ width: '100%', height: 300 }}
                useNativeControls
                resizeMode="contain"
                shouldPlay={false}
              />
            </View>
          )}

          {post.media.type === 'voice' && (
            <View style={{
              backgroundColor: '#F8F9FA',
              borderRadius: 12,
              padding: 16,
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <TouchableOpacity
                onPress={toggleVoicePlayback}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: '#5856D6',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}
              >
                <Ionicons 
                  name={isPlaying ? "pause" : "play"} 
                  size={24} 
                  color="#FFFFFF" 
                />
              </TouchableOpacity>

              <View style={{ flex: 1 }}>
                <View style={{
                  height: 3,
                  backgroundColor: '#E5E7EB',
                  borderRadius: 2,
                  overflow: 'hidden',
                }}>
                  <View style={{
                    height: '100%',
                    backgroundColor: '#5856D6',
                    width: `${post.media.duration ? (playbackPosition / (post.media.duration * 1000)) * 100 : 0}%`,
                    borderRadius: 2,
                  }} />
                </View>
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 4,
                }}>
                  <Text style={{ fontSize: 12, color: '#6B7280' }}>
                    {formatDuration(playbackPosition)}
                  </Text>
                  <Text style={{ fontSize: 12, color: '#6B7280' }}>
                    {formatDuration((post.media.duration || 0) * 1000)}
                  </Text>
                </View>
              </View>

              <View style={{
                backgroundColor: '#10B981',
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 12,
                marginLeft: 8,
              }}>
                <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#FFFFFF' }}>
                  VOICE
                </Text>
              </View>
            </View>
          )}
        </View>
      )}

      {/* Poll Content */}
      {post.poll && (
        <View style={{
          backgroundColor: '#F8F9FA',
          borderRadius: 12,
          padding: 16,
          marginBottom: 16,
        }}>
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: '#111827',
            marginBottom: 16,
          }}>
            {post.poll.question}
          </Text>

          {post.poll.options.map((option) => {
            const percentage = post.poll!.totalVotes > 0 
              ? (option.votes / post.poll!.totalVotes) * 100 
              : 0;
            const isSelected = selectedPollOptions.includes(option.id);

            return (
              <TouchableOpacity
                key={option.id}
                onPress={() => handlePollVote(option.id)}
                disabled={post.poll!.isExpired}
                style={{
                  marginBottom: 8,
                  borderRadius: 8,
                  overflow: 'hidden',
                  opacity: post.poll!.isExpired ? 0.6 : 1,
                }}
              >
                <View style={{
                  backgroundColor: isSelected ? '#F0F0FF' : '#FFFFFF',
                  borderWidth: 2,
                  borderColor: isSelected ? '#5856D6' : '#E5E7EB',
                  borderRadius: 8,
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  {/* Progress background */}
                  <View style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${percentage}%`,
                    backgroundColor: isSelected ? '#5856D6' : '#F3F4F6',
                    opacity: 0.3,
                  }} />
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 12,
                  }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                      <View style={{
                        width: 20,
                        height: 20,
                        borderRadius: post.poll!.allowMultiple ? 4 : 10,
                        borderWidth: 2,
                        borderColor: isSelected ? '#5856D6' : '#D1D5DB',
                        backgroundColor: isSelected ? '#5856D6' : 'transparent',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: 12,
                      }}>
                        {isSelected && (
                          <Ionicons 
                            name="checkmark" 
                            size={12} 
                            color="#FFFFFF" 
                          />
                        )}
                      </View>
                      <Text style={{
                        fontSize: 15,
                        color: '#111827',
                        flex: 1,
                      }}>
                        {option.text}
                      </Text>
                    </View>
                    <Text style={{
                      fontSize: 14,
                      fontWeight: '600',
                      color: '#6B7280',
                    }}>
                      {percentage.toFixed(0)}%
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}

          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 12,
            paddingTop: 12,
            borderTopWidth: 1,
            borderTopColor: '#E5E7EB',
          }}>
            <Text style={{ fontSize: 13, color: '#6B7280' }}>
              {post.poll.totalVotes} votes
            </Text>
            <Text style={{ fontSize: 13, color: '#6B7280' }}>
              {post.poll.isExpired ? 'Poll ended' : 'Poll active'}
            </Text>
          </View>
        </View>
      )}

      {/* Quick Response Buttons */}
      {post.quickResponses && post.quickResponses.length > 0 && (
        <View style={{ marginBottom: 16 }}>
          {post.quickResponses.map((response, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => onQuickResponse(post.id, response.text)}
              style={{
                backgroundColor: response.selected ? '#F0F0FF' : '#F8F9FA',
                borderWidth: 1,
                borderColor: response.selected ? '#5856D6' : '#E5E7EB',
                borderRadius: 25,
                paddingVertical: 12,
                paddingHorizontal: 16,
                marginBottom: 8,
              }}
              activeOpacity={0.7}
            >
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <Text style={{
                  fontSize: 14,
                  color: response.selected ? '#5856D6' : '#374151',
                  fontWeight: response.selected ? '600' : '400',
                }}>
                  {response.text}
                </Text>
                {response.count > 0 && (
                  <Text style={{
                    fontSize: 12,
                    color: '#6B7280',
                    fontWeight: '600',
                  }}>
                    {response.count} responses
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Post Actions */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity 
            onPress={handleLike}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginRight: 32,
            }}
          >
            <Animated.View style={{ transform: [{ scale: likeAnimation }] }}>
              <Ionicons 
                name={post.userInteractions.liked ? "heart" : "heart-outline"} 
                size={22} 
                color={post.userInteractions.liked ? "#FF3B30" : "#6B7280"} 
              />
            </Animated.View>
            <Text style={{
              marginLeft: 6,
              fontSize: 14,
              color: '#6B7280',
              fontWeight: '600',
            }}>
              {post.engagement.likes}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => onComment(post.id)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginRight: 32,
            }}
          >
            <Ionicons name="chatbubble-outline" size={20} color="#6B7280" />
            <Text style={{
              marginLeft: 6,
              fontSize: 14,
              color: '#6B7280',
              fontWeight: '600',
            }}>
              {post.engagement.comments} comments
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => onBookmark(post.id)}>
          <Ionicons 
            name={post.userInteractions.bookmarked ? "bookmark" : "bookmark-outline"} 
            size={20} 
            color={post.userInteractions.bookmarked ? "#FF9500" : "#6B7280"} 
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}