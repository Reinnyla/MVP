import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, Avatar, colors, typography } from '@/components/ui';

interface ChildCardProps {
  child: {
    id: string;
    name: string;
    birth_date: string | null;
    grade: string | null;
    school: string | null;
    interests: string[] | null;
    avatar_url: string | null;
  };
  age?: number | null;
  onPress?: () => void;
}

export function ChildCard({ child, age, onPress }: ChildCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card className="mb-3">
        <View className="flex-row items-center">
          <Avatar
            initials={child.name.split(' ').map(n => n[0]).join('')}
            color="green"
            size="lg"
            className="mr-4"
          />
          <View className="flex-1">
            <Text 
              style={{
                fontSize: typography.fontSize.lg,
                fontWeight: typography.fontWeight.semibold,
                color: colors.neutral[900],
                marginBottom: 4,
              }}
            >
              {child.name}
            </Text>

            <View className="flex-row items-center mb-2">
              {age && (
                <Text 
                  style={{
                    fontSize: typography.fontSize.sm,
                    color: colors.neutral[600],
                    marginRight: 12,
                  }}
                >
                  {age} years old
                </Text>
              )}

              {child.grade && (
                <Badge size="sm" color="blue" style={{ marginRight: 8 }}>
                  {child.grade}
                </Badge>
              )}
            </View>

            {child.school && (
              <View className="flex-row items-center mb-2">
                <Ionicons name="person-outline" size={14} color={colors.neutral[500]} />
                <Text 
                  style={{
                    marginLeft: 4,
                    fontSize: typography.fontSize.sm,
                    color: colors.neutral[600],
                  }}
                >
                  {child.school}
                </Text>
              </View>
            )}

            {child.interests && child.interests.length > 0 && (
              <View className="flex-row flex-wrap">
                {child.interests.slice(0, 3).map((interest, index) => (
                  <Badge 
                    key={index}
                    size="sm" 
                    color="purple"
                    style={{ marginRight: 6, marginBottom: 4 }}
                  >
                    {interest}
                  </Badge>
                ))}
                {child.interests.length > 3 && (
                  <Text 
                    style={{
                      fontSize: typography.fontSize.xs,
                      color: colors.neutral[500],
                      alignSelf: 'center',
                    }}
                  >
                    +{child.interests.length - 3} more
                  </Text>
                )}
              </View>
            )}
          </View>

          <Ionicons name="chevron-forward" size={16} color={colors.neutral[400]} />
        </View>
      </Card>
    </TouchableOpacity>
  );
}

export default ChildCard;