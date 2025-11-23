import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Badge, colors, typography } from '@/components/ui';

interface ChatMessageData {
  id: string;
  author: string;
  authorInitials: string;
  message: string;
  timestamp: string;
  isOwn: boolean;
  reactions?: {
    emoji: string;
    count: number;
    hasReacted: boolean;
  }[];
  replies?: number;
  isHelpful?: boolean;
  helpfulCount?: number;
  mentionedUsers?: string[];
  attachments?: {
    type: 'image' | 'link';
    url: string;
    preview?: string;
  }[];
}

interface ChatMessageProps {
  message: ChatMessageData;
  onReact?: (messageId: string, emoji: string) => void;
  onReply?: (messageId: string) => void;
  onMarkHelpful?: (messageId: string) => void;
  compact?: boolean;
}

export function ChatMessage({ 
  message, 
  onReact, 
  onReply, 
  onMarkHelpful,
  compact = false 
}: ChatMessageProps) {

  const handleReact = (emoji: string) => {
    if (onReact) {
      onReact(message.id, emoji);
    }
  };

  const handleReply = () => {
    if (onReply) {
      onReply(message.id);
    }
  };

  const handleMarkHelpful = () => {
    if (onMarkHelpful) {
      onMarkHelpful(message.id);
    }
  };

  // Helper to format mentions in message text
  const formatMessageText = (text: string, mentions?: string[]) => {
    if (!mentions || mentions.length === 0) {
      return text;
    }
    
    // Simple mention highlighting - in real app would be more sophisticated
    let formattedText = text;
    mentions.forEach(mention => {
      formattedText = formattedText.replace(
        new RegExp(`@${mention}`, 'gi'),
        `@${mention}` // Would apply special styling here
      );
    });
    
    return formattedText;
  };

  if (compact) {
    return (
      <View className="flex-row items-start mb-3">
        <Avatar
          initials={message.authorInitials}
          color="blue"
          size="sm"
          className="mr-3"
        />
        <View className="flex-1">
          <View className="flex-row items-center mb-1">
            <Text 
              style={{
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.medium,
                color: colors.neutral[900],
              }}
            >
              {message.author}
            </Text>
            <Text 
              style={{
                fontSize: typography.fontSize.xs,
                color: colors.neutral[500],
                marginLeft: 8,
              }}
            >
              {message.timestamp}
            </Text>
          </View>
          <Text 
            style={{
              fontSize: typography.fontSize.sm,
              color: colors.neutral[700],
              lineHeight: typography.lineHeight.normal * typography.fontSize.sm,
            }}
          >
            {formatMessageText(message.message, message.mentionedUsers)}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="mb-4">
      <View className="flex-row items-start">
        <Avatar
          initials={message.authorInitials}
          color={message.isOwn ? 'green' : 'blue'}
          size="base"
          className="mr-3"
        />
        
        <View className="flex-1">
          <View className="flex-row items-center mb-2">
            <Text 
              style={{
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.semibold,
                color: colors.neutral[900],
              }}
            >
              {message.author}
            </Text>
            {message.isOwn && (
              <Badge size="sm" variant="info" style={{ marginLeft: 8 }}>
                You
              </Badge>
            )}
            <Text 
              style={{
                fontSize: typography.fontSize.sm,
                color: colors.neutral[500],
                marginLeft: 12,
              }}
            >
              {message.timestamp}
            </Text>
          </View>
          
          <Text 
            style={{
              fontSize: typography.fontSize.base,
              color: colors.neutral[700],
              lineHeight: typography.lineHeight.normal * typography.fontSize.base,
              marginBottom: 12,
            }}
          >
            {formatMessageText(message.message, message.mentionedUsers)}
          </Text>

          {/* Attachments */}
          {message.attachments && message.attachments.length > 0 && (
            <View className="mb-3">
              {message.attachments.map((attachment, index) => (
                <View 
                  key={index}
                  style={{
                    backgroundColor: colors.neutral[50],
                    borderRadius: 8,
                    padding: 12,
                    marginBottom: 8,
                    borderWidth: 1,
                    borderColor: colors.neutral[200],
                  }}
                >
                  <View className="flex-row items-center">
                    <Ionicons 
                      name={attachment.type === 'image' ? 'image-outline' : 'link-outline'} 
                      size={16} 
                      color={colors.neutral[500]} 
                    />
                    <Text 
                      style={{
                        marginLeft: 8,
                        fontSize: typography.fontSize.sm,
                        color: colors.primary[500],
                        flex: 1,
                      }}
                      numberOfLines={1}
                    >
                      {attachment.preview || attachment.url}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* Reactions */}
          {message.reactions && message.reactions.length > 0 && (
            <View className="flex-row items-center mb-3">
              {message.reactions.map((reaction, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleReact(reaction.emoji)}
                  style={{
                    backgroundColor: reaction.hasReacted ? colors.primary[100] : colors.neutral[100],
                    borderRadius: 16,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    marginRight: 6,
                    borderWidth: reaction.hasReacted ? 1 : 0,
                    borderColor: colors.primary[300],
                  }}
                  activeOpacity={0.7}
                >
                  <Text 
                    style={{
                      fontSize: typography.fontSize.sm,
                      color: reaction.hasReacted ? colors.primary[700] : colors.neutral[600],
                    }}
                  >
                    {reaction.emoji} {reaction.count}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Action Buttons */}
          <View className="flex-row items-center space-x-6">
            <TouchableOpacity 
              onPress={handleReply}
              className="flex-row items-center"
              activeOpacity={0.7}
            >
              <Ionicons name="chatbubble-outline" size={16} color={colors.neutral[500]} />
              <Text 
                style={{
                  marginLeft: 4,
                  fontSize: typography.fontSize.sm,
                  color: colors.neutral[600],
                }}
              >
                Reply
              </Text>
              {message.replies && message.replies > 0 && (
                <Text 
                  style={{
                    marginLeft: 4,
                    fontSize: typography.fontSize.sm,
                    color: colors.primary[500],
                  }}
                >
                  ({message.replies})
                </Text>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={() => handleReact('👍')}
              className="flex-row items-center"
              activeOpacity={0.7}
            >
              <Ionicons name="thumbs-up-outline" size={16} color={colors.neutral[500]} />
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

            {!message.isOwn && (
              <TouchableOpacity 
                onPress={handleMarkHelpful}
                className="flex-row items-center"
                activeOpacity={0.7}
              >
                <Ionicons 
                  name={message.isHelpful ? "star" : "star-outline"} 
                  size={16} 
                  color={message.isHelpful ? colors.accent.yellow : colors.neutral[500]} 
                />
                <Text 
                  style={{
                    marginLeft: 4,
                    fontSize: typography.fontSize.sm,
                    color: colors.neutral[600],
                  }}
                >
                  Helpful
                </Text>
                {message.helpfulCount && message.helpfulCount > 0 && (
                  <Text 
                    style={{
                      marginLeft: 4,
                      fontSize: typography.fontSize.sm,
                      color: colors.accent.yellow,
                    }}
                  >
                    ({message.helpfulCount})
                  </Text>
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

export default ChatMessage;