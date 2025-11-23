import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  ActivityIndicator, 
  ViewStyle, 
  TextStyle,
  TouchableOpacityProps 
} from 'react-native';
import { colors, typography, components, borderRadius, animation } from '@/lib/design-tokens';
import { cn } from '@/lib/utils';

interface ButtonProps extends TouchableOpacityProps {
  /**
   * Button text content
   */
  children: React.ReactNode;
  
  /**
   * Visual variant of the button
   */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  
  /**
   * Size of the button
   */
  size?: 'sm' | 'base' | 'lg';
  
  /**
   * Loading state
   */
  loading?: boolean;
  
  /**
   * Icon to display (React Native component)
   */
  icon?: React.ReactNode;
  
  /**
   * Icon position
   */
  iconPosition?: 'left' | 'right';
  
  /**
   * Full width button
   */
  fullWidth?: boolean;
  
  /**
   * Additional CSS classes
   */
  className?: string;
}

const getButtonStyles = (
  variant: ButtonProps['variant'], 
  size: ButtonProps['size'],
  disabled?: boolean,
  fullWidth?: boolean
): ViewStyle => {
  const baseStyles: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.lg,
  };

  // Size styles
  const sizeStyles: Record<NonNullable<ButtonProps['size']>, ViewStyle> = {
    sm: {
      height: components.button.height.sm,
      paddingHorizontal: components.button.padding.sm.horizontal,
      paddingVertical: components.button.padding.sm.vertical,
    },
    base: {
      height: components.button.height.base,
      paddingHorizontal: components.button.padding.base.horizontal,
      paddingVertical: components.button.padding.base.vertical,
    },
    lg: {
      height: components.button.height.lg,
      paddingHorizontal: components.button.padding.lg.horizontal,
      paddingVertical: components.button.padding.lg.vertical,
    },
  };

  // Variant styles
  const variantStyles: Record<NonNullable<ButtonProps['variant']>, ViewStyle> = {
    primary: {
      backgroundColor: disabled ? colors.neutral[300] : colors.primary[500],
    },
    secondary: {
      backgroundColor: disabled ? colors.neutral[200] : colors.secondary[500],
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: disabled ? colors.neutral[300] : colors.primary[500],
    },
    ghost: {
      backgroundColor: 'transparent',
    },
    danger: {
      backgroundColor: disabled ? colors.neutral[300] : colors.semantic.error,
    },
  };

  return {
    ...baseStyles,
    ...sizeStyles[size || 'base'],
    ...variantStyles[variant || 'primary'],
    ...(fullWidth && { width: '100%' }),
    ...(disabled && { opacity: 0.6 }),
  };
};

const getTextStyles = (
  variant: ButtonProps['variant'],
  size: ButtonProps['size'],
  disabled?: boolean
): TextStyle => {
  const baseStyles: TextStyle = {
    fontFamily: typography.fontFamily.system,
    fontWeight: typography.fontWeight.medium,
    textAlign: 'center',
  };

  // Size styles
  const sizeStyles: Record<NonNullable<ButtonProps['size']>, TextStyle> = {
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

  // Variant styles  
  const variantStyles: Record<NonNullable<ButtonProps['variant']>, TextStyle> = {
    primary: {
      color: colors.neutral[0],
    },
    secondary: {
      color: colors.neutral[0],
    },
    outline: {
      color: disabled ? colors.neutral[400] : colors.primary[500],
    },
    ghost: {
      color: disabled ? colors.neutral[400] : colors.primary[500],
    },
    danger: {
      color: colors.neutral[0],
    },
  };

  return {
    ...baseStyles,
    ...sizeStyles[size || 'base'],
    ...variantStyles[variant || 'primary'],
  };
};

export function Button({
  children,
  variant = 'primary',
  size = 'base',
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  disabled,
  className,
  style,
  ...props
}: ButtonProps) {
  const buttonStyles = getButtonStyles(variant, size, disabled, fullWidth);
  const textStyles = getTextStyles(variant, size, disabled);
  
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[buttonStyles, style]}
      className={cn(className)}
      disabled={isDisabled}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator 
          size={size === 'sm' ? 'small' : 'small'} 
          color={variant === 'outline' || variant === 'ghost' ? colors.primary[500] : colors.neutral[0]}
        />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <Text style={{ marginRight: 8 }}>{icon}</Text>
          )}
          
          <Text style={textStyles}>
            {children}
          </Text>
          
          {icon && iconPosition === 'right' && (
            <Text style={{ marginLeft: 8 }}>{icon}</Text>
          )}
        </>
      )}
    </TouchableOpacity>
  );
}

export default Button;