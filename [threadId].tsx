import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Card, Badge, Button, Avatar, colors, typography } from '@/components/ui';
import { ChatMessage } from '@/components/connect/ChatMessage';

export default function ThreadDetailScreen() {
  const router = useRouter();
  const { threadId } = useLocalSearchParams();

  // Sample thread data - would come from API based on threadId
  const threadInfo = {
    id: threadId,
    title: 'Help! 3yo bedtime battles getting worse',
    category: 'Toddler Sleep',
    participants: 17,
    isActive: true,
  };

  // Sample messages in the thread
  const messages = [
    {
      id: '1',
      author: 'Amy L.',
      authorInitials: 'AL',
      message: 'We\'ve tried everything - consistent routine, no screens before bed, quiet time... but she still takes 2+ hours to fall asleep and keeps getting out of bed. It started about 2 weeks ago and I\'m exhausted. Any advice from parents who\'ve been through this?',
      timestamp: '2 hours ago',
      isOwn: true,
      reactions: [
        { emoji: '😴', count: 3, hasReacted: false },
        { emoji: '💛', count: 8, hasReacted: true }
      ],
      replies: 16,
    },
    {
      id: '2',
      author: 'Sarah M.',
      authorInitials: 'SM',
      message: 'Oh mama, I feel you! We went through this exact thing around the same age. What helped us was a "bedtime pass" - she got ONE pass to get out of bed (for water, bathroom, etc) and when she used it, that was it. Took about a week but it worked!',
      timestamp: '1 hour ago',
      isOwn: false,
      reactions: [
        { emoji: '👍', count: 12, hasReacted: false },
        { emoji: '💡', count: 5, hasReacted: false }
      ],
      replies: 3,
      isHelpful: true,
      helpfulCount: 8,
    },
    {
      id: '3',
      author: 'Jennifer K.',
      authorInitials: 'JK',
      message: '@Amy L. Have you tried a weighted blanket? My daughter was the same way and it made such a difference. Also, we moved bedtime 30 minutes later and that seemed to help too - sometimes they\'re just not quite ready at the time we think they should be.',
      timestamp: '45 min ago',
      isOwn: false,
      mentionedUsers: ['Amy L.'],
      reactions: [
        { emoji: '💝', count: 6, hasReacted: false },
        { emoji: '👍', count: 4, hasReacted: true }
      ],
      replies: 2,
      isHelpful: false,
      helpfulCount: 3,
    },
    {
      id: '4',
      author: 'Amy L.',
      authorInitials: 'AL',
      message: '@Jennifer K. We haven\'t tried a weighted blanket yet! That\'s a great idea. And you might be right about the timing - maybe I\'m rushing it. Thank you both so much for the suggestions ❤️',
      timestamp: '30 min ago',
      isOwn: true,
      mentionedUsers: ['Jennifer K.'],
      reactions: [
        { emoji: '❤️', count: 7, hasReacted: false }
      ],
      replies: 0,
    },
    {
      id: '5',
      author: 'Mike R.',
      authorInitials: 'MR',
      message: 'Another thing that worked for us was making the room super boring after lights out. No talking, no engaging, just a quiet "back to bed" every time. It was hard for the first few nights but she got the message pretty quickly.',
      timestamp: '15 min ago',
      isOwn: false,
      reactions: [
        { emoji: '👍', count: 9, hasReacted: false },
        { emoji: '💪', count: 3, hasReacted: false }
      ],
      replies: 1,
      isHelpful: false,
      helpfulCount: 5,
    }
  ];

  const handleReact = (messageId: string, emoji: string) => {
    console.log('React to message:', messageId, emoji);
  };

  const handleReply = (messageId: string) => {
    console.log('Reply to message:', messageId);
  };

  const handleMarkHelpful = (messageId: string) => {
    console.log('Mark helpful:', messageId);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1">
        {/* Thread Header */}
        <View className="px-4 py-3 bg-white border-b border-gray-200">
          <View className="flex-row items-center justify-between mb-2">
            <View className="flex-1">
              <Text 
                style={{
                  fontSize: typography.fontSize.lg,
                  fontWeight: typography.fontWeight.semibold,
                  color: colors.neutral[900],
                }}
                numberOfLines={2}
              >
                {threadInfo.title}
              </Text>
              <View className="flex-row items-center mt-1">
                <Badge size="sm" color="purple">
                  {threadInfo.category}
                </Badge>
                <Text 
                  style={{
                    fontSize: typography.fontSize.sm,
                    color: colors.neutral[600],
                    marginLeft: 8,
                  }}
                >
                  {threadInfo.participants} parents
                </Text>
                {threadInfo.isActive && (
                  <View 
                    style={{
                      width: 6,
                      height: 6,
                      backgroundColor: colors.semantic.success,
                      borderRadius: 3,
                      marginLeft: 8,
                    }}
                  />
                )}
                {threadInfo.isActive && (
                  <Text 
                    style={{
                      fontSize: typography.fontSize.sm,
                      color: colors.semantic.success,
                      marginLeft: 4,
                    }}
                  >
                    Live
                  </Text>
                )}
              </View>
            </View>
          </View>
        </View>

        {/* Messages */}
        <ScrollView className="flex-1 px-4 py-4">
          {messages.map(message => (
            <ChatMessage
              key={message.id}
              message={message}
              onReact={handleReact}
              onReply={handleReply}
              onMarkHelpful={handleMarkHelpful}
            />
          ))}
        </ScrollView>

        {/* Message Input */}
        <View className="px-4 py-3 bg-white border-t border-gray-200">
          <View className="flex-row items-end space-x-2">
            <View className="flex-1 min-h-10 max-h-20 bg-gray-100 rounded-full px-4 justify-center">
              <TextInput
                placeholder="Share your thoughts or advice..."
                multiline
                style={{
                  fontSize: typography.fontSize.base,
                  color: colors.neutral[900],
                  textAlignVertical: 'center',
                }}
                placeholderTextColor={colors.neutral[500]}
              />
            </View>
            <TouchableOpacity 
              style={{
                width: 40,
                height: 40,
                backgroundColor: colors.primary[500],
                borderRadius: 20,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              activeOpacity={0.7}
            >
              <Ionicons name="send" size={20} color={colors.neutral[0]} />
            </TouchableOpacity>
          </View>
          
          {/* Quick Actions */}
          <View className="flex-row items-center space-x-4 mt-3">
            <TouchableOpacity className="flex-row items-center">
              <Ionicons name="camera-outline" size={18} color={colors.neutral[600]} />
              <Text 
                style={{
                  marginLeft: 4,
                  fontSize: typography.fontSize.sm,
                  color: colors.neutral[600],
                }}
              >
                Photo
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="flex-row items-center">
              <Ionicons name="link-outline" size={18} color={colors.neutral[600]} />
              <Text 
                style={{
                  marginLeft: 4,
                  fontSize: typography.fontSize.sm,
                  color: colors.neutral[600],
                }}
              >
                Link
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="flex-row items-center">
              <Ionicons name="happy-outline" size={18} color={colors.neutral[600]} />
              <Text 
                style={{
                  marginLeft: 4,
                  fontSize: typography.fontSize.sm,
                  color: colors.neutral[600],
                }}
              >
                React
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}