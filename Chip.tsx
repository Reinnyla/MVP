import React from 'react';
import { TouchableOpacity, Text, View, ViewStyle, TextStyle } from 'react-native';
import { colors, typography, borderRadius } from '@/lib/design-tokens';
import { cn } from '@/lib/utils';

interface ChipProps {
  /**
   * Chip text content
   */
  children: React.ReactNode;
  /**
   * Selected state
   */
  selected?: boolean;
  /**
   * Disabled state
   */
  disabled?: boolean;
  /**
   * Size of the chip
   */
  size?: 'sm' | 'base' | 'lg';
  /**
   * Visual variant
   */
  variant?: 'default' | 'primary' | 'secondary';
  /**
   * Custom accent color
   */
  color?: keyof typeof colors.accent;
  /**
   * Press handler
   */
  onPress?: () => void;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Custom styles
   */
  style?: ViewStyle;
}

const getChipStyles = (
  size: ChipProps['size'],
  variant: ChipProps['variant'],
  selected?: boolean,
  disabled?: boolean,
  color?: ChipProps['color']
): ViewStyle => {
  const baseStyles: ViewStyle = {
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  };

  // Size styles
  const sizeStyles: Record<NonNullable<ChipProps['size']>, ViewStyle> = {
    sm: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      minHeight: 28,
    },
    base: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      minHeight: 32,
    },
    lg: {
      paddingHorizontal: 20,
      paddingVertical: 10,
      minHeight: 40,
    },
  };

  // Custom color override
  if (color) {
    return {
      ...baseStyles,
      ...sizeStyles[size || 'base'],
      backgroundColor: selected 
        ? colors.accent[color]
        : `${colors.accent[color]}15`, // 15% opacity
      ...(disabled && { opacity: 0.5 }),
    };
  }

  // Variant styles
  const getVariantStyles = () => {
    if (selected) {
      switch (variant) {
        case 'primary':
          return { backgroundColor: colors.primary[500] };
        case 'secondary':
          return { backgroundColor: colors.secondary[500] };
        case 'default':
        default:
          return { backgroundColor: colors.neutral[800] };
      }
    } else {
      switch (variant) {
        case 'primary':
          return { 
            backgroundColor: colors.primary[50],
            borderWidth: 1,
            borderColor: colors.primary[200],
          };
        case 'secondary':
          return { 
            backgroundColor: colors.secondary[50],
            borderWidth: 1,
            borderColor: colors.secondary[200],
          };
        case 'default':
        default:
          return { 
            backgroundColor: colors.neutral[100],
            borderWidth: 1,
            borderColor: colors.neutral[200],
          };
      }
    }
  };

  return {
    ...baseStyles,
    ...sizeStyles[size || 'base'],
    ...getVariantStyles(),
    ...(disabled && { opacity: 0.5 }),
  };
};

const getTextStyles = (
  size: ChipProps['size'],
  variant: ChipProps['variant'],
  selected?: boolean,
  disabled?: boolean,
  color?: ChipProps['color']
): TextStyle => {
  const baseStyles: TextStyle = {
    fontFamily: typography.fontFamily.system,
    fontWeight: typography.fontWeight.medium,
    textAlign: 'center',
  };

  // Size styles
  const sizeStyles: Record<NonNullable<ChipProps['size']>, TextStyle> = {
    sm: {
      fontSize: typography.fontSize.sm,
    },
    base: {
      fontSize: typography.fontSize.base,
    },
    lg: {
      fontSize: typography.fontSize.lg,
    },
  };

  // Custom color override
  if (color) {
    return {
      ...baseStyles,
      ...sizeStyles[size || 'base'],
      color: selected ? colors.neutral[0] : colors.accent[color],
    };
  }

  // Variant text colors
  const getTextColor = () => {
    if (selected) {
      return colors.neutral[0]; // White text for selected chips
    }
    switch (variant) {
      case 'primary':
        return colors.primary[600];
      case 'secondary':
        return colors.secondary[600];
      case 'default':
      default:
        return colors.neutral[700];
    }
  };

  return {
    ...baseStyles,
    ...sizeStyles[size || 'base'],
    color: disabled ? colors.neutral[400] : getTextColor(),
  };
};

export function Chip({
  children,
  selected = false,
  disabled = false,
  size = 'base',
  variant = 'default',
  color,
  onPress,
  className,
  style,
}: ChipProps) {
  const chipStyles = getChipStyles(size, variant, selected, disabled, color);
  const textStyles = getTextStyles(size, variant, selected, disabled, color);

  if (onPress && !disabled) {
    return (
      <TouchableOpacity
        style={[chipStyles, style]}
        className={cn(className)}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text style={textStyles}>
          {children}
        </Text>
      </TouchableOpacity>
    );
  }

  // Fixed: Use View instead of Text for container with ViewStyle
  return (
    <View
      style={[chipStyles, style]}
      className={cn(className)}
    >
      <Text style={textStyles}>
        {children}
      </Text>
    </View>
  );
}

export default Chip;