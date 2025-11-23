import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Text, 
  ViewStyle, 
  TextStyle, 
  TextInputProps,
  TouchableOpacity
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, components, borderRadius } from '@/lib/design-tokens';
import { cn } from '@/lib/utils';

interface InputProps extends TextInputProps {
  /**
   * Input label
   */
  label?: string;
  
  /**
   * Helper text below input
   */
  helperText?: string;
  
  /**
   * Error message
   */
  error?: string;
  
  /**
   * Size of the input
   */
  size?: 'sm' | 'base' | 'lg';
  
  /**
   * Left icon
   */
  leftIcon?: string;
  
  /**
   * Right icon or action
   */
  rightIcon?: string;
  
  /**
   * Right icon press handler
   */
  onRightIconPress?: () => void;
  
  /**
   * Container class name
   */
  containerClassName?: string;
}

const getInputStyles = (
  size: InputProps['size'],
  error?: string,
  isFocused?: boolean
): ViewStyle => {
  const baseStyles: ViewStyle = {
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.neutral[0],
    flexDirection: 'row',
    alignItems: 'center',
  };

  // Size styles
  const sizeStyles: Record<NonNullable<InputProps['size']>, ViewStyle> = {
    sm: {
      height: components.input.height.sm,
      paddingHorizontal: components.input.padding.horizontal,
    },
    base: {
      height: components.input.height.base,
      paddingHorizontal: components.input.padding.horizontal,
    },
    lg: {
      height: components.input.height.lg,
      paddingHorizontal: components.input.padding.horizontal,
    },
  };

  // State styles
  let borderColor = colors.neutral[200];
  if (error) {
    borderColor = colors.semantic.error;
  } else if (isFocused) {
    borderColor = colors.primary[500];
  }

  return {
    ...baseStyles,
    ...sizeStyles[size || 'base'],
    borderColor,
  };
};

const getTextInputStyles = (
  size: InputProps['size']
): TextStyle => {
  const baseStyles: TextStyle = {
    flex: 1,
    fontFamily: typography.fontFamily.system,
    color: colors.neutral[900],
  };

  // Size styles
  const sizeStyles: Record<NonNullable<InputProps['size']>, TextStyle> = {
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

  return {
    ...baseStyles,
    ...sizeStyles[size || 'base'],
  };
};

const getLabelStyles = (): TextStyle => ({
  fontFamily: typography.fontFamily.system,
  fontSize: typography.fontSize.sm,
  fontWeight: typography.fontWeight.medium,
  color: colors.neutral[700],
  marginBottom: 6,
});

const getHelperTextStyles = (error?: string): TextStyle => ({
  fontFamily: typography.fontFamily.system,
  fontSize: typography.fontSize.xs,
  color: error ? colors.semantic.error : colors.neutral[500],
  marginTop: 4,
});

export function Input({
  label,
  helperText,
  error,
  size = 'base',
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerClassName,
  style,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  
  const inputStyles = getInputStyles(size, error, isFocused);
  const textInputStyles = getTextInputStyles(size);
  const labelStyles = getLabelStyles();
  const helperStyles = getHelperTextStyles(error);
  
  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 20 : 18;
  const iconColor = error ? colors.semantic.error : colors.neutral[400];

  return (
    <View className={cn(containerClassName)}>
      {label && (
        <Text style={labelStyles}>
          {label}
        </Text>
      )}
      
      <View style={[inputStyles, style]}>
        {leftIcon && (
          <Ionicons
            name={leftIcon as any}
            size={iconSize}
            color={iconColor}
            style={{ marginRight: 8 }}
          />
        )}
        
        <TextInput
          style={textInputStyles}
          placeholderTextColor={colors.neutral[400]}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        
        {rightIcon && (
          <TouchableOpacity 
            onPress={onRightIconPress}
            style={{ padding: 4, marginLeft: 4 }}
            disabled={!onRightIconPress}
          >
            <Ionicons
              name={rightIcon as any}
              size={iconSize}
              color={iconColor}
            />
          </TouchableOpacity>
        )}
      </View>
      
      {(helperText || error) && (
        <Text style={helperStyles}>
          {error || helperText}
        </Text>
      )}
    </View>
  );
}

export default Input;