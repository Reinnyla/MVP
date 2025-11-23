import React from 'react';
import { View, ViewStyle, ViewProps } from 'react-native';
import { colors, borderRadius, shadows, components } from '@/lib/design-tokens';
import { cn } from '@/lib/utils';

interface CardProps extends ViewProps {
  /**
   * Card content
   */
  children: React.ReactNode;
  
  /**
   * Visual variant of the card
   */
  variant?: 'default' | 'elevated' | 'outlined' | 'filled';
  
  /**
   * Padding size
   */
  padding?: 'sm' | 'base' | 'lg' | 'none';
  
  /**
   * Additional CSS classes
   */
  className?: string;
}

const getCardStyles = (
  variant: CardProps['variant'],
  padding: CardProps['padding']
): ViewStyle => {
  const baseStyles: ViewStyle = {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
  };

  // Padding styles
  const paddingStyles: Record<NonNullable<CardProps['padding']>, ViewStyle> = {
    none: {},
    sm: {
      padding: components.card.padding.sm,
    },
    base: {
      padding: components.card.padding.base,
    },
    lg: {
      padding: components.card.padding.lg,
    },
  };

  // Variant styles
  const variantStyles: Record<NonNullable<CardProps['variant']>, ViewStyle> = {
    default: {
      backgroundColor: colors.neutral[0],
      ...shadows.sm,
    },
    elevated: {
      backgroundColor: colors.neutral[0],
      ...shadows.lg,
    },
    outlined: {
      backgroundColor: colors.neutral[0],
      borderWidth: 1,
      borderColor: colors.neutral[200],
    },
    filled: {
      backgroundColor: colors.neutral[50],
    },
  };

  return {
    ...baseStyles,
    ...variantStyles[variant || 'default'],
    ...paddingStyles[padding || 'base'],
  };
};

export function Card({
  children,
  variant = 'default',
  padding = 'base',
  className,
  style,
  ...props
}: CardProps) {
  const cardStyles = getCardStyles(variant, padding);

  return (
    <View
      style={[cardStyles, style]}
      className={cn(className)}
      {...props}
    >
      {children}
    </View>
  );
}

export default Card;