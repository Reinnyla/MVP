import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, Avatar, colors, typography } from '../ui';

interface LocalCheckInThreadProps {
  localThread: {
    id: string;
    title: string;
    preview: string;
    location: string;
    radius: string;
    participants: number;
    author: string;
    authorInitials: string;
    timePosted: string;
    lastActivity: string;
    responses: number;
    isActive: boolean;
    hasEvents: boolean;
    upcomingEvents: number;
    weatherAlert: string;
    localType: string;
    tags: string[];
  };
  onJoin: () => void;
}

export function LocalCheckInThread({ localThread, onJoin }: LocalCheckInThreadProps) {
  return (
    <TouchableOpacity onPress={onJoin} activeOpacity={0.7}>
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
              initials={localThread.authorInitials}
              color="blue"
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
                {localThread.author}
              </Text>
              <Text 
                style={{
                  fontSize: typography.fontSize.xs,
                  color: colors.neutral[500],
                }}
              >
                {localThread.timePosted}
              </Text>
            </View>
          </View>

          <Badge size="sm" color="blue">
            Local
          </Badge>
        </View>

        <Text 
          style={{
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.semibold,
            color: colors.neutral[900],
            marginBottom: 6,
          }}
        >
          {localThread.title}
        </Text>

        <Text 
          style={{
            fontSize: typography.fontSize.sm,
            color: colors.neutral[600],
            marginBottom: 8,
          }}
          numberOfLines={2}
        >
          {localThread.preview}
        </Text>

        <View className="flex-row items-center mb-3">
          <Ionicons name="location-outline" size={14} color={colors.primary[500]} />
          <Text 
            style={{
              marginLeft: 4,
              fontSize: typography.fontSize.sm,
              color: colors.primary[600],
              fontWeight: typography.fontWeight.medium,
            }}
          >
            {localThread.location} • {localThread.radius}
          </Text>
        </View>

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
                {localThread.participants} nearby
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
                {localThread.responses} responses
              </Text>
            </View>

            {localThread.hasEvents && (
              <View className="flex-row items-center">
                <Ionicons name="calendar-outline" size={14} color={colors.semantic.success} />
                <Text 
                  style={{
                    marginLeft: 4,
                    fontSize: typography.fontSize.xs,
                    color: colors.semantic.success,
                  }}
                >
                  {localThread.upcomingEvents} events
                </Text>
              </View>
            )}
          </View>
          <Text 
            style={{
              fontSize: typography.fontSize.xs,
              color: colors.neutral[500],
            }}
          >
            {localThread.lastActivity}
          </Text>
        </View>

        {localThread.weatherAlert && (
          <View 
            style={{
              marginTop: 8,
              padding: 8,
              backgroundColor: colors.semantic.warning + '20',
              borderRadius: 4,
              borderWidth: 1,
              borderColor: colors.semantic.warning + '40',
            }}
          >
            <View className="flex-row items-center">
              <Ionicons name="warning-outline" size={14} color={colors.semantic.warning} />
              <Text 
                style={{
                  marginLeft: 4,
                  fontSize: typography.fontSize.xs,
                  color: colors.semantic.warning,
                  fontWeight: typography.fontWeight.medium,
                }}
              >
                Weather Alert: {localThread.weatherAlert}
              </Text>
            </View>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
}

export default LocalCheckInThread;