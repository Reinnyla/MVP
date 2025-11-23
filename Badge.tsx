import React from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import { colors, typography, borderRadius } from '@/lib/design-tokens';
import { cn } from '@/lib/utils';

interface BadgeProps {
  /**
   * Badge content
   */
  children: React.ReactNode;
  
  /**
   * Visual variant of the badge
   */
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  
  /**
   * Size of the badge
   */
  size?: 'sm' | 'base' | 'lg';
  
  /**
   * Custom accent color
   */
  color?: keyof typeof colors.accent;
  
  /**
   * Additional CSS classes
   */
  className?: string;
  
  /**
   * Custom styles
   */
  style?: ViewStyle;
}

const getBadgeStyles = (
  variant: BadgeProps['variant'],
  size: BadgeProps['size'],
  color?: BadgeProps['color']
): ViewStyle => {
  const baseStyles: ViewStyle = {
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  };

  // Size styles
  const sizeStyles: Record<NonNullable<BadgeProps['size']>, ViewStyle> = {
    sm: {
      paddingHorizontal: 6,
      paddingVertical: 2,
      minHeight: 18,
    },
    base: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      minHeight: 22,
    },
    lg: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      minHeight: 28,
    },
  };

  // Custom color override
  if (color) {
    return {
      ...baseStyles,
      ...sizeStyles[size || 'base'],
      backgroundColor: `${colors.accent[color]}15`, // 15% opacity
    };
  }

  // Variant styles
  const variantStyles: Record<NonNullable<BadgeProps['variant']>, ViewStyle> = {
    default: {
      backgroundColor: colors.neutral[100],
    },
    secondary: {
      backgroundColor: colors.secondary[100],
    },
    success: {
      backgroundColor: colors.semantic.successLight,
    },
    warning: {
      backgroundColor: colors.semantic.warningLight,
    },
    error: {
      backgroundColor: colors.semantic.errorLight,
    },
    info: {
      backgroundColor: colors.semantic.infoLight,
    },
  };

  return {
    ...baseStyles,
    ...sizeStyles[size || 'base'],
    ...variantStyles[variant || 'default'],
  };
};

const getTextStyles = (
  variant: BadgeProps['variant'],
  size: BadgeProps['size'],
  color?: BadgeProps['color']
): TextStyle => {
  const baseStyles: TextStyle = {
    fontFamily: typography.fontFamily.system,
    fontWeight: typography.fontWeight.medium,
    textAlign: 'center',
  };

  // Size styles
  const sizeStyles: Record<NonNullable<BadgeProps['size']>, TextStyle> = {
    sm: {
      fontSize: typography.fontSize.xs,
    },
    base: {
      fontSize: typography.fontSize.sm,
    },
    lg: {
      fontSize: typography.fontSize.base,
    },
  };

  // Custom color override
  if (color) {
    return {
      ...baseStyles,
      ...sizeStyles[size || 'base'],
      color: colors.accent[color],
    };
  }

  // Variant styles
  const variantStyles: Record<NonNullable<BadgeProps['variant']>, TextStyle> = {
    default: {
      color: colors.neutral[700],
    },
    secondary: {
      color: colors.secondary[700],
    },
    success: {
      color: colors.semantic.success,
    },
    warning: {
      color: colors.semantic.warning,
    },
    error: {
      color: colors.semantic.error,
    },
    info: {
      color: colors.semantic.info,
    },
  };

  return {
    ...baseStyles,
    ...sizeStyles[size || 'base'],
    ...variantStyles[variant || 'default'],
  };
};

export function Badge({
  children,
  variant = 'default',
  size = 'base',
  color,
  className,
  style,
}: BadgeProps) {
  const badgeStyles = getBadgeStyles(variant, size, color);
  const textStyles = getTextStyles(variant, size, color);

  return (
    <View
      style={[badgeStyles, style]}
      className={cn(className)}
    >
      <Text style={textStyles}>
        {children}
      </Text>
    </View>
  );
}

export default Badge;