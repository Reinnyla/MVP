import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Button, colors, typography } from '@/components/ui';

interface EmptyStateProps {
  /**
   * Icon to display
   */
  icon?: string;
  
  /**
   * Main title text
   */
  title: string;
  
  /**
   * Subtitle/description text
   */
  description?: string;
  
  /**
   * Action button text
   */
  actionText?: string;
  
  /**
   * Action button handler
   */
  onAction?: () => void;
  
  /**
   * Show as card or plain view
   */
  variant?: 'card' | 'plain';
  
  /**
   * Size of the empty state
   */
  size?: 'sm' | 'base' | 'lg';
}

export function EmptyState({
  icon = 'document-outline',
  title,
  description,
  actionText,
  onAction,
  variant = 'card',
  size = 'base',
}: EmptyStateProps) {
  const iconSizes = {
    sm: 32,
    base: 48,
    lg: 64,
  };
  
  const paddings = {
    sm: 'p-4',
    base: 'p-8',
    lg: 'p-12',
  };

  const content = (
    <View 
      className={`items-center ${paddings[size]}`}
      style={variant === 'plain' ? {} : undefined}
    >
      <Ionicons
        name={icon as any}
        size={iconSizes[size]}
        color={colors.neutral[300]}
        style={{ marginBottom: 16 }}
      />
      
      <Text 
        style={{
          fontSize: size === 'sm' ? typography.fontSize.base : typography.fontSize.lg,
          fontWeight: typography.fontWeight.medium,
          color: colors.neutral[500],
          textAlign: 'center',
          marginBottom: description ? 8 : 16,
        }}
      >
        {title}
      </Text>
      
      {description && (
        <Text 
          style={{
            fontSize: typography.fontSize.sm,
            color: colors.neutral[400],
            textAlign: 'center',
            marginBottom: 16,
          }}
        >
          {description}
        </Text>
      )}
      
      {actionText && onAction && (
        <Button onPress={onAction} size={size === 'lg' ? 'base' : 'sm'}>
          {actionText}
        </Button>
      )}
    </View>
  );

  if (variant === 'card') {
    return <Card padding="none">{content}</Card>;
  }

  return content;
}

export default EmptyState;