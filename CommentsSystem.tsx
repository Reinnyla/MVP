import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal, Alert, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState, useRef, useEffect } from 'react';
import { Audio } from 'expo-av';

interface User {
  id: string;
  name: string;
  avatar: string;
  verified?: boolean;
  trustScore?: number;
}

interface Comment {
  id: string;
  user: User;
  content: string;
  timeAgo: string;
  likes: number;
  liked: boolean;
  replies: Comment[];
  replyCount: number;
  reactions: {
    [key: string]: {
      count: number;
      users: string[];
      selected: boolean;
    };
  };
  media?: {
    type: 'voice';
    uri: string;
    duration: number;
  };
  parentId?: string;
  level: number;
}

interface CommentsSystemProps {
  visible: boolean;
  onClose: () => void;
  postId: string;
  comments: Comment[];
  onAddComment: (content: string, parentId?: string, media?: any) => void;
  onLikeComment: (commentId: string) => void;
  onReactComment: (commentId: string, reaction: string) => void;
}

export function CommentsSystem({
  visible,
  onClose,
  postId,
  comments,
  onAddComment,
  onLikeComment,
  onReactComment,
}: CommentsSystemProps) {
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [showReactions, setShowReactions] = useState<string | null>(null);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [voiceRecording, setVoiceRecording] = useState<Audio.Recording | null>(null);
  const [recordingDuration, setRecordingDuration] = useState(0);

  const reactions = ['❤️', '😂', '😮', '😢', '😡', '👍', '👎', '🙏'];

  // Sort comments by most recent first, with replies nested
  const sortedComments = comments
    .filter(comment => !comment.parentId)
    .sort((a, b) => new Date(b.timeAgo).getTime() - new Date(a.timeAgo).getTime());

  const handleSubmitComment = async () => {
    if (!newComment.trim() && !voiceRecording) {
      return;
    }

    let media = null;
    if (voiceRecording) {
      const uri = voiceRecording.getURI();
      if (uri) {
        media = {
          type: 'voice',
          uri,
          duration: recordingDuration,
        };
      }
    }

    onAddComment(newComment, replyingTo || undefined, media);
    setNewComment('');
    setReplyingTo(null);
    setVoiceRecording(null);
    setRecordingDuration(0);
  };

  const startVoiceRecording = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Microphone permission is required to record voice comments.');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setVoiceRecording(recording);
      setIsRecordingVoice(true);

      // Start duration counter
      const interval = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);

      (recording as any).durationInterval = interval;
    } catch (error) {
      console.error('Error starting voice recording:', error);
      Alert.alert('Error', 'Failed to start voice recording');
    }
  };

  const stopVoiceRecording = async () => {
    if (voiceRecording) {
      try {
        await voiceRecording.stopAndUnloadAsync();
        if ((voiceRecording as any).durationInterval) {
          clearInterval((voiceRecording as any).durationInterval);
        }
        setIsRecordingVoice(false);
      } catch (error) {
        console.error('Error stopping voice recording:', error);
      }
    }
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
        {/* Header */}
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 16,
          borderBottomWidth: 1,
          borderBottomColor: '#F3F4F6',
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="arrow-back" size={24} color="#6B7280" />
            </TouchableOpacity>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#111827',
              marginLeft: 12,
            }}>
              Comments ({comments.length})
            </Text>
          </View>

          <TouchableOpacity>
            <Ionicons name="ellipsis-horizontal" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* Comments List */}
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          {sortedComments.length === 0 ? (
            <View style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 48,
            }}>
              <Ionicons name="chatbubble-outline" size={48} color="#D1D5DB" />
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#6B7280',
                marginTop: 16,
                marginBottom: 8,
              }}>
                No comments yet
              </Text>
              <Text style={{
                fontSize: 14,
                color: '#9CA3AF',
                textAlign: 'center',
              }}>
                Be the first to share your thoughts!
              </Text>
            </View>
          ) : (
            <View style={{ paddingVertical: 8 }}>
              {sortedComments.map((comment) => (
                <CommentItem
                  key={comment.id}
                  comment={comment}
                  onLike={() => onLikeComment(comment.id)}
                  onReply={() => setReplyingTo(comment.id)}
                  onReact={(reaction) => onReactComment(comment.id, reaction)}
                  showReactions={showReactions === comment.id}
                  onToggleReactions={() => setShowReactions(
                    showReactions === comment.id ? null : comment.id
                  )}
                  replies={comments.filter(c => c.parentId === comment.id)}
                />
              ))}
            </View>
          )}
        </ScrollView>

        {/* Reply Context */}
        {replyingTo && (
          <View style={{
            backgroundColor: '#F9FAFB',
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderTopWidth: 1,
            borderTopColor: '#F3F4F6',
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>
                Replying to {comments.find(c => c.id === replyingTo)?.user.name}
              </Text>
              <TouchableOpacity onPress={() => setReplyingTo(null)}>
                <Ionicons name="close" size={20} color="#6B7280" />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Voice Recording Status */}
        {isRecordingVoice && (
          <View style={{
            backgroundColor: '#FEF2F2',
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderTopWidth: 1,
            borderTopColor: '#FECACA',
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: '#EF4444',
                marginRight: 8,
              }} />
              <Text style={{ color: '#DC2626', fontWeight: '600', flex: 1 }}>
                Recording voice comment... {formatDuration(recordingDuration)}
              </Text>
              <TouchableOpacity onPress={stopVoiceRecording}>
                <Text style={{ color: '#DC2626', fontWeight: '600' }}>Stop</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Comment Input */}
        <View style={{
          flexDirection: 'row',
          alignItems: 'flex-end',
          padding: 16,
          borderTopWidth: 1,
          borderTopColor: '#F3F4F6',
          backgroundColor: '#FFFFFF',
        }}>
          <View style={{ flex: 1, marginRight: 12 }}>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 24,
                paddingHorizontal: 16,
                paddingVertical: 12,
                fontSize: 15,
                maxHeight: 120,
                backgroundColor: '#F9FAFB',
              }}
              placeholder={replyingTo ? "Write a reply..." : "Add a comment..."}
              placeholderTextColor="#9CA3AF"
              value={newComment}
              onChangeText={setNewComment}
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* Voice Record Button */}
          <TouchableOpacity
            onPress={isRecordingVoice ? stopVoiceRecording : startVoiceRecording}
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: isRecordingVoice ? '#EF4444' : '#F3F4F6',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 8,
            }}
          >
            <Ionicons 
              name={isRecordingVoice ? "stop" : "mic"} 
              size={20} 
              color={isRecordingVoice ? '#FFFFFF' : '#6B7280'} 
            />
          </TouchableOpacity>

          {/* Send Button */}
          <TouchableOpacity
            onPress={handleSubmitComment}
            disabled={!newComment.trim() && !voiceRecording}
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: (newComment.trim() || voiceRecording) ? '#3B82F6' : '#F3F4F6',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons 
              name="send" 
              size={20} 
              color={(newComment.trim() || voiceRecording) ? '#FFFFFF' : '#6B7280'} 
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

// Individual Comment Component
function CommentItem({
  comment,
  onLike,
  onReply,
  onReact,
  showReactions,
  onToggleReactions,
  replies,
}: {
  comment: Comment;
  onLike: () => void;
  onReply: () => void;
  onReact: (reaction: string) => void;
  showReactions: boolean;
  onToggleReactions: () => void;
  replies: Comment[];
}) {
  const [showReplies, setShowReplies] = useState(false);
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const likeAnimation = useRef(new Animated.Value(1)).current;

  const reactions = ['❤️', '😂', '😮', '😢', '😡', '👍', '👎', '🙏'];

  const handleLike = () => {
    Animated.sequence([
      Animated.timing(likeAnimation, {
        toValue: 1.2,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(likeAnimation, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    onLike();
  };

  const toggleVoicePlayback = async () => {
    if (!comment.media || comment.media.type !== 'voice') return;

    try {
      if (sound) {
        if (isPlayingVoice) {
          await sound.pauseAsync();
          setIsPlayingVoice(false);
        } else {
          await sound.playAsync();
          setIsPlayingVoice(true);
        }
      } else {
        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: comment.media.uri },
          { shouldPlay: true },
          (status) => {
            if (status.isLoaded && status.didJustFinish) {
              setIsPlayingVoice(false);
            }
          }
        );
        setSound(newSound);
        setIsPlayingVoice(true);
      }
    } catch (error) {
      console.error('Error playing voice comment:', error);
    }
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={{
      paddingHorizontal: 16,
      paddingVertical: 12,
      marginLeft: comment.level * 24,
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
        {/* User Avatar */}
        <View style={{
          width: comment.level === 0 ? 40 : 32,
          height: comment.level === 0 ? 40 : 32,
          borderRadius: comment.level === 0 ? 20 : 16,
          backgroundColor: '#3B82F6',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}>
          <Text style={{
            fontSize: comment.level === 0 ? 14 : 12,
            fontWeight: 'bold',
            color: '#FFFFFF',
          }}>
            {comment.user.avatar}
          </Text>
        </View>

        {/* Comment Content */}
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
            <Text style={{
              fontSize: 15,
              fontWeight: '600',
              color: '#111827',
            }}>
              {comment.user.name}
            </Text>
            {comment.user.verified && (
              <View style={{
                marginLeft: 4,
                paddingHorizontal: 6,
                paddingVertical: 2,
                backgroundColor: '#10B981',
                borderRadius: 8,
              }}>
                <Text style={{
                  fontSize: 8,
                  fontWeight: 'bold',
                  color: '#FFFFFF',
                }}>
                  ✓
                </Text>
              </View>
            )}
            <Text style={{
              fontSize: 13,
              color: '#6B7280',
              marginLeft: 8,
            }}>
              {comment.timeAgo}
            </Text>
          </View>

          {/* Comment Text */}
          {comment.content && (
            <Text style={{
              fontSize: 15,
              color: '#111827',
              lineHeight: 20,
              marginBottom: 12,
            }}>
              {comment.content}
            </Text>
          )}

          {/* Voice Comment */}
          {comment.media && comment.media.type === 'voice' && (
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#F3F4F6',
              borderRadius: 20,
              paddingHorizontal: 12,
              paddingVertical: 8,
              marginBottom: 12,
            }}>
              <TouchableOpacity
                onPress={toggleVoicePlayback}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: '#3B82F6',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 8,
                }}
              >
                <Ionicons 
                  name={isPlayingVoice ? "pause" : "play"} 
                  size={16} 
                  color="#FFFFFF" 
                />
              </TouchableOpacity>
              <Text style={{ fontSize: 12, color: '#6B7280' }}>
                🎤 Voice comment ({formatDuration(comment.media.duration)})
              </Text>
            </View>
          )}

          {/* Reactions Display */}
          {Object.keys(comment.reactions).length > 0 && (
            <View style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              marginBottom: 8,
            }}>
              {Object.entries(comment.reactions).map(([emoji, data]) => (
                <TouchableOpacity
                  key={emoji}
                  onPress={() => onReact(emoji)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: data.selected ? '#EBF4FF' : '#F9FAFB',
                    borderWidth: 1,
                    borderColor: data.selected ? '#3B82F6' : '#E5E7EB',
                    borderRadius: 16,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    marginRight: 6,
                    marginBottom: 4,
                  }}
                >
                  <Text style={{ fontSize: 14 }}>{emoji}</Text>
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: data.selected ? '#3B82F6' : '#6B7280',
                    marginLeft: 4,
                  }}>
                    {data.count}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Comment Actions */}
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <TouchableOpacity
              onPress={handleLike}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginRight: 16,
              }}
            >
              <Animated.View style={{ transform: [{ scale: likeAnimation }] }}>
                <Ionicons 
                  name={comment.liked ? "heart" : "heart-outline"} 
                  size={16} 
                  color={comment.liked ? "#EF4444" : "#6B7280"} 
                />
              </Animated.View>
              {comment.likes > 0 && (
                <Text style={{
                  marginLeft: 4,
                  fontSize: 12,
                  color: '#6B7280',
                  fontWeight: '600',
                }}>
                  {comment.likes}
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onReply}
              style={{ marginRight: 16 }}
            >
              <Text style={{ fontSize: 13, color: '#6B7280', fontWeight: '600' }}>
                Reply
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onToggleReactions}
              style={{ marginRight: 16 }}
            >
              <Text style={{ fontSize: 13, color: '#6B7280', fontWeight: '600' }}>
                React
              </Text>
            </TouchableOpacity>

            {replies.length > 0 && (
              <TouchableOpacity
                onPress={() => setShowReplies(!showReplies)}
              >
                <Text style={{ fontSize: 13, color: '#3B82F6', fontWeight: '600' }}>
                  {showReplies ? 'Hide' : 'Show'} {replies.length} {replies.length === 1 ? 'reply' : 'replies'}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Reactions Picker */}
          {showReactions && (
            <View style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 8,
              marginBottom: 8,
              borderWidth: 1,
              borderColor: '#E5E7EB',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}>
              {reactions.map((emoji) => (
                <TouchableOpacity
                  key={emoji}
                  onPress={() => {
                    onReact(emoji);
                    onToggleReactions();
                  }}
                  style={{
                    padding: 8,
                    borderRadius: 20,
                    marginRight: 4,
                    marginBottom: 4,
                  }}
                >
                  <Text style={{ fontSize: 20 }}>{emoji}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Nested Replies */}
          {showReplies && replies.length > 0 && (
            <View style={{ marginTop: 8 }}>
              {replies.map((reply) => (
                <CommentItem
                  key={reply.id}
                  comment={reply}
                  onLike={() => console.log('Like reply:', reply.id)}
                  onReply={() => console.log('Reply to reply:', reply.id)}
                  onReact={(reaction) => console.log('React to reply:', reply.id, reaction)}
                  showReactions={false}
                  onToggleReactions={() => {}}
                  replies={[]}
                />
              ))}
            </View>
          )}
        </View>
      </View>
    </View>
  );
}