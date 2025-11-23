import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Card, Badge, Avatar, colors, typography } from '@/components/ui';

export interface ThreadData {
  id: string;
  title: string;
  type: 'accountability' | 'support' | 'local' | 'challenge' | 'wins' | 'help';
  lastActivity: string;
  participants: number;
  isActive: boolean;
  preview: string;
  category: string;
  author?: string;
  authorInitials?: string;
  authorAvatar?: string;
  responses?: number;
  isUrgent?: boolean;
  isPinned?: boolean;
  hasUnread?: boolean;
}

interface ConversationThreadProps {
  thread: ThreadData;
  onPress?: () => void;
  showFullPreview?: boolean;
  compact?: boolean;
}

export function ConversationThread({ thread }: ConversationThreadProps) {
  return (
    <Card className="mb-3">
      <View className="flex-row items-start">
        <Avatar
          initials={thread.authorInitials || 'A'}
          color="blue"
          size="sm"
          className="mr-3"
        />
        <View className="flex-1">
          <View className="flex-row items-center justify-between mb-2">
            <Text 
              style={{
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.semibold,
                color: colors.neutral[900],
              }}
            >
              {thread.title}
            </Text>
            <Badge size="sm" color="blue">
              {thread.type}
            </Badge>
          </View>

          <Text 
            style={{
              fontSize: typography.fontSize.sm,
              color: colors.neutral[600],
              marginBottom: 8,
            }}
            numberOfLines={2}
          >
            {thread.preview}
          </Text>

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center space-x-4">
              <View className="flex-row items-center">
                <Ionicons name="people-outline" size={14} color={colors.neutral[500]} />
                <Text 
                  style={{
                    marginLeft: 4,
                    fontSize: typography.fontSize.xs,
                    color: colors.neutral[500],
                  }}
                >
                  {thread.participants}
                </Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="chatbubble-outline" size={14} color={colors.neutral[500]} />
                <Text 
                  style={{
                    marginLeft: 4,
                    fontSize: typography.fontSize.xs,
                    color: colors.neutral[500],
                  }}
                >
                  {thread.responses}
                </Text>
              </View>
            </View>

            <Text 
              style={{
                fontSize: typography.fontSize.xs,
                color: colors.neutral[500],
              }}
            >
              {thread.lastActivity}
            </Text>
          </View>
        </View>
      </View>
    </Card>
  );
}

export default ConversationThread;