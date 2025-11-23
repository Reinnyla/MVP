import React from 'react';
import { TouchableOpacity, ViewStyle, TouchableOpacityProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, components } from '@/lib/design-tokens';
import { cn } from '@/lib/utils';

interface IconButtonProps extends TouchableOpacityProps {
  /**
   * Icon name from Ionicons
   */
  icon: string;
  
  /**
   * Size of the button and icon
   */
  size?: 'sm' | 'base' | 'lg';
  
  /**
   * Visual variant
   */
  variant?: 'default' | 'primary' | 'ghost' | 'outline';
  
  /**
   * Icon color override
   */
  iconColor?: string;
  
  /**
   * Additional CSS classes
   */
  className?: string;
}

const getButtonStyles = (
  size: IconButtonProps['size'],
  variant: IconButtonProps['variant'],
  disabled?: boolean
): ViewStyle => {
  const baseStyles: ViewStyle = {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.lg,
  };

  // Size styles
  const sizeStyles: Record<NonNullable<IconButtonProps['size']>, ViewStyle> = {
    sm: {
      width: 32,
      height: 32,
    },
    base: {
      width: 40,
      height: 40,
    },
    lg: {
      width: 48,
      height: 48,
    },
  };

  // Variant styles
  const variantStyles: Record<NonNullable<IconButtonProps['variant']>, ViewStyle> = {
    default: {
      backgroundColor: disabled ? colors.neutral[200] : colors.neutral[100],
    },
    primary: {
      backgroundColor: disabled ? colors.neutral[300] : colors.primary[500],
    },
    ghost: {
      backgroundColor: 'transparent',
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: disabled ? colors.neutral[300] : colors.neutral[300],
    },
  };

  return {
    ...baseStyles,
    ...sizeStyles[size || 'base'],
    ...variantStyles[variant || 'default'],
    ...(disabled && { opacity: 0.6 }),
  };
};

const getIconColor = (
  variant: IconButtonProps['variant'],
  disabled?: boolean,
  iconColor?: string
): string => {
  if (iconColor) return iconColor;
  if (disabled) return colors.neutral[400];

  switch (variant) {
    case 'primary':
      return colors.neutral[0];
    case 'ghost':
      return colors.neutral[600];
    case 'outline':
      return colors.neutral[600];
    case 'default':
    default:
      return colors.neutral[600];
  }
};

const getIconSize = (size: IconButtonProps['size']): number => {
  switch (size) {
    case 'sm':
      return 16;
    case 'lg':
      return 24;
    case 'base':
    default:
      return 20;
  }
};

export function IconButton({
  icon,
  size = 'base',
  variant = 'default',
  iconColor,
  disabled,
  className,
  style,
  ...props
}: IconButtonProps) {
  const buttonStyles = getButtonStyles(size, variant, disabled);
  const finalIconColor = getIconColor(variant, disabled, iconColor);
  const iconSize = getIconSize(size);

  return (
    <TouchableOpacity
      style={[buttonStyles, style]}
      className={cn(className)}
      disabled={disabled}
      activeOpacity={0.7}
      {...props}
    >
      <Ionicons
        name={icon as any}
        size={iconSize}
        color={finalIconColor}
      />
    </TouchableOpacity>
  );
}

export default IconButton;