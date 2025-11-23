import { View, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import { colors, typography } from './index';

interface LoadingFallbackProps {
  message?: string;
  showSpinner?: boolean;
}

export function LoadingFallback({ 
  message = 'Loading...', 
  showSpinner = true 
}: LoadingFallbackProps) {
  return (
    <View className="flex-1 justify-center items-center bg-gray-50 p-4">
      {showSpinner && (
        <ActivityIndicator 
          size="large" 
          color={colors.primary[500]} 
          style={{ marginBottom: 16 }}
        />
      )}
      <Text 
        style={{
          fontSize: typography.fontSize.base,
          color: colors.neutral[600],
          textAlign: 'center',
        }}
      >
        {message}
      </Text>
    </View>
  );
}

export function ErrorFallback({ 
  message = 'Something went wrong',
  onRetry
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <View className="flex-1 justify-center items-center bg-gray-50 p-4">
      <Text 
        style={{
          fontSize: typography.fontSize.lg,
          fontWeight: typography.fontWeight.semibold,
          color: colors.neutral[900],
          textAlign: 'center',
          marginBottom: 8,
        }}
      >
        Oops!
      </Text>
      <Text 
        style={{
          fontSize: typography.fontSize.base,
          color: colors.neutral[600],
          textAlign: 'center',
          marginBottom: 16,
        }}
      >
        {message}
      </Text>
      {onRetry && (
        <TouchableOpacity
          onPress={onRetry}
          style={{
            backgroundColor: colors.primary[500],
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 8,
          }}
          activeOpacity={0.7}
        >
          <Text
            style={{
              color: colors.neutral[0],
              fontWeight: typography.fontWeight.medium,
            }}
          >
            Try Again
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// Simple mock data generator for development
export const mockData = {
  user: {
    id: 'mock-user',
    full_name: 'Demo User',
    email: 'demo@example.com',
    location: 'Demo City, State',
  },
  events: [
    {
      id: 'mock-event-1',
      title: 'Demo Playdate',
      description: 'A fun demo event',
      event_date: new Date().toISOString().split('T')[0],
      start_time: '10:00',
      location: 'Demo Park',
      host_name: 'Demo Host',
      attendee_count: 5,
    },
  ],
  conversations: [
    {
      id: 'mock-conv-1',
      title: 'Demo Conversation',
      description: 'This is a demo conversation',
      type: 'general',
      updated_at: new Date().toISOString(),
      users: { full_name: 'Demo User' },
    },
  ],
};