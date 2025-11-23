import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, Button, colors, typography } from '../ui';

interface ChallengeThreadProps {
  challenge: {
    id: string;
    title: string;
    description: string;
    duration: string;
    participants: number;
    currentDay: number;
    totalDays: number;
    isActive: boolean;
    isJoined: boolean;
    difficulty: string;
    category: string;
    startDate: string;
    endDate: string;
    todayCheckIns: number;
    recentActivity: string;
  };
  onJoin: () => void;
  onCheckIn: () => void;
}

export function ChallengeThread({ challenge, onJoin, onCheckIn }: ChallengeThreadProps) {
  const progressPercentage = (challenge.currentDay / challenge.totalDays) * 100;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return colors.semantic.success;
      case 'medium': return colors.accent.yellow || '#FFC107';
      case 'hard': return colors.semantic.error;
      default: return colors.neutral[500];
    }
  };

  return (
    <Card className="mb-4" style={{ borderLeftWidth: 4, borderLeftColor: colors.primary[500] }}>
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center">
          <Text style={{ fontSize: 20, marginRight: 8 }}>🏆</Text>
          <Badge size="sm" color="purple">
            {challenge.category}
          </Badge>
          <Badge 
            size="sm" 
            style={{ 
              marginLeft: 8,
              backgroundColor: getDifficultyColor(challenge.difficulty) + '20',
              borderColor: getDifficultyColor(challenge.difficulty),
            }}
          >
            {challenge.difficulty}
          </Badge>
        </View>

        <Text 
          style={{
            fontSize: typography.fontSize.xs,
            color: colors.neutral[500],
          }}
        >
          {challenge.participants} joined
        </Text>
      </View>

      <Text 
        style={{
          fontSize: typography.fontSize.lg,
          fontWeight: typography.fontWeight.semibold,
          color: colors.neutral[900],
          marginBottom: 4,
        }}
      >
        {challenge.title}
      </Text>

      <Text 
        style={{
          fontSize: typography.fontSize.sm,
          color: colors.neutral[600],
          marginBottom: 12,
        }}
        numberOfLines={2}
      >
        {challenge.description}
      </Text>

      {challenge.isJoined && (
        <View className="mb-4">
          <View className="flex-row items-center justify-between mb-2">
            <Text 
              style={{
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.medium,
                color: colors.neutral[700],
              }}
            >
              Day {challenge.currentDay} of {challenge.totalDays}
            </Text>
            <Text 
              style={{
                fontSize: typography.fontSize.sm,
                color: colors.primary[600],
                fontWeight: typography.fontWeight.medium,
              }}
            >
              {Math.round(progressPercentage)}%
            </Text>
          </View>

          <View 
            style={{
              height: 4,
              backgroundColor: colors.neutral[200],
              borderRadius: 2,
            }}
          >
            <View 
              style={{
                height: 4,
                backgroundColor: colors.primary[500],
                borderRadius: 2,
                width: `${progressPercentage}%`,
              }}
            />
          </View>
        </View>
      )}

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Ionicons name="time-outline" size={14} color={colors.neutral[500]} />
          <Text 
            style={{
              marginLeft: 4,
              fontSize: typography.fontSize.xs,
              color: colors.neutral[500],
            }}
          >
            {challenge.duration}
          </Text>

          <View className="flex-row items-center ml-4">
            <Ionicons name="checkmark-circle-outline" size={14} color={colors.semantic.success} />
            <Text 
              style={{
                marginLeft: 4,
                fontSize: typography.fontSize.xs,
                color: colors.neutral[500],
              }}
            >
              {challenge.todayCheckIns} checked in today
            </Text>
          </View>
        </View>

        {challenge.isJoined ? (
          <Button size="sm" onPress={onCheckIn}>
            Check In
          </Button>
        ) : (
          <Button size="sm" variant="outlined" onPress={onJoin}>
            Join Challenge
          </Button>
        )}
      </View>
    </Card>
  );
}