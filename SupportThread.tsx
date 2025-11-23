import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, Avatar, colors, typography } from '../ui';

interface SupportThreadProps {
  support: {
    id: string;
    title: string;
    preview: string;
    author: string;
    authorInitials: string;
    timePosted: string;
    responses: number;
    helpfulCount: number;
    category: string;
    childAge: string;
    isResolved: boolean;
    isUrgent: boolean;
    lastActivity: string;
    supportType: string;
    tags: string[];
  };
  onSupport: () => void;
}

export function SupportThread({ support, onSupport }: SupportThreadProps) {
  return (
    <TouchableOpacity onPress={onSupport} activeOpacity={0.7}>
      <Card 
        className="mb-3" 
        style={{ 
          backgroundColor: colors.neutral[0],
          borderWidth: 0,
          borderColor: 'transparent',
        }}
      >
        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-row items-center">
            <Avatar
              initials={support.authorInitials}
              color="orange"
              size="sm"
              className="mr-3"
            />
            <View>
              <Text 
                style={{
                  fontSize: typography.fontSize.sm,
                  fontWeight: typography.fontWeight.medium,
                  color: colors.neutral[700],
                }}
              >
                {support.author}
              </Text>
              <Text 
                style={{
                  fontSize: typography.fontSize.xs,
                  color: colors.neutral[500],
                }}
              >
                {support.timePosted}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center">
            {support.isUrgent && (
              <Badge size="sm" color="red" style={{ marginRight: 8 }}>
                Urgent
              </Badge>
            )}
            <Badge size="sm" color="orange">
              {support.category}
            </Badge>
          </View>
        </View>

        <Text 
          style={{
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.semibold,
            color: colors.neutral[900],
            marginBottom: 6,
          }}
        >
          {support.title}
        </Text>

        <Text 
          style={{
            fontSize: typography.fontSize.sm,
            color: colors.neutral[600],
            marginBottom: 12,
          }}
          numberOfLines={2}
        >
          {support.preview}
        </Text>
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center space-x-4">
            <View className="flex-row items-center">
              <Ionicons name="chatbubble-outline" size={14} color={colors.neutral[500]} />
              <Text 
                style={{
                  marginLeft: 4,
                  fontSize: typography.fontSize.xs,
                  color: colors.neutral[500],
                }}
              >
                {support.responses} responses
              </Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="heart-outline" size={14} color={colors.semantic.error} />
              <Text 
                style={{
                  marginLeft: 4,
                  fontSize: typography.fontSize.xs,
                  color: colors.neutral[500],
                }}
              >
                {support.helpfulCount} helpful
              </Text>
            </View>
          </View>

          {support.isResolved && (
            <View className="flex-row items-center">
              <Ionicons name="checkmark-circle" size={16} color={colors.semantic.success} />
              <Text 
                style={{
                  marginLeft: 4,
                  fontSize: typography.fontSize.xs,
                  color: colors.semantic.success,
                  fontWeight: typography.fontWeight.medium,
                }}
              >
                Resolved
              </Text>
            </View>
          )}
        </View>

        {support.tags.length > 0 && (
          <View className="flex-row flex-wrap mt-3">
            {support.tags.slice(0, 3).map((tag, index) => (
              <Badge 
                key={index}
                size="sm" 
                color="gray"
                style={{ marginRight: 6, marginBottom: 4 }}
              >
                #{tag}
              </Badge>
            ))}
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
}