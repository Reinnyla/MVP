import React from 'react';
import { View, Text, Image, ViewStyle, TextStyle, ImageProps } from 'react-native';
import { colors, typography, borderRadius } from '@/lib/design-tokens';
import { cn } from '@/lib/utils';

interface AvatarProps {
  /**
   * Avatar image source
   */
  source?: ImageProps['source'];
  /**
   * Fallback initials (usually 1-2 characters)
   */
  initials?: string;
  /**
   * Size of the avatar
   */
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  /**
   * Background color for initials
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

const getAvatarStyles = (
  size: AvatarProps['size'],
  color?: AvatarProps['color']
): ViewStyle => {
  const baseStyles: ViewStyle = {
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  };

  // Size styles
  const sizeStyles: Record<NonNullable<AvatarProps['size']>, ViewStyle> = {
    xs: {
      width: 24,
      height: 24,
    },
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
    xl: {
      width: 64,
      height: 64,
    },
    '2xl': {
      width: 80,
      height: 80,
    },
  };

  // Background color for initials
  const backgroundColor = color 
    ? colors.accent[color] 
    : colors.primary[500];

  return {
    ...baseStyles,
    ...sizeStyles[size || 'base'],
    backgroundColor,
  };
};

const getTextStyles = (size: AvatarProps['size']): TextStyle => {
  const baseStyles: TextStyle = {
    fontFamily: typography.fontFamily.system,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neutral[0],
    textAlign: 'center',
  };

  // Size-based font sizes
  const sizeStyles: Record<NonNullable<AvatarProps['size']>, TextStyle> = {
    xs: {
      fontSize: 10,
    },
    sm: {
      fontSize: typography.fontSize.xs,
    },
    base: {
      fontSize: typography.fontSize.sm,
    },
    lg: {
      fontSize: typography.fontSize.base,
    },
    xl: {
      fontSize: typography.fontSize.lg,
    },
    '2xl': {
      fontSize: typography.fontSize.xl,
    },
  };

  return {
    ...baseStyles,
    ...sizeStyles[size || 'base'],
  };
};

export function Avatar({
  source,
  initials,
  size = 'base',
  color,
  className,
  style,
}: AvatarProps) {
  const [imageError, setImageError] = React.useState(false);

  const getInitials = (fullName?: string) => {
    if (initials) return initials;
    if (!fullName) return '?';

    const names = fullName.trim().split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return fullName[0].toUpperCase();
  };

  // Default profile images pool
  const defaultImages = [
    'https://images.unsplash.com/photo-1494790108755-2616b612b1e0?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=150&h=150&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face',
  ];

  // Generate consistent image based on name
  const getDefaultImage = (fullName?: string) => {
    if (!fullName) return defaultImages[0];

    let hash = 0;
    for (let i = 0; i < fullName.length; i++) {
      const char = fullName.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }

    const index = Math.abs(hash) % defaultImages.length;
    return defaultImages[index];
  };

  const avatarStyles = getAvatarStyles(size, color);
  const textStyles = getTextStyles(size);
  const containerStyle = [avatarStyles, style];

  // Determine image source
  let imageSource: ImageProps['source'];
  if (typeof source === 'number') {
    // Local image (require)
    imageSource = source;
  } else if (source && typeof source === 'object' && 'uri' in source) {
    // Remote image with URI
    imageSource = { uri: source.uri };
  } else {
    // No source provided, use default
    imageSource = { uri: getDefaultImage(initials) };
  }

  const shouldShowInitials = imageError || (!source && !initials);

  // Render image with fallback initials
  return (
    <View style={containerStyle} className={cn(className)}>
      {!imageError && imageSource && (
        <Image
          source={imageSource}
          style={{
            width: avatarStyles.width,
            height: avatarStyles.height,
            borderRadius: avatarStyles.borderRadius,
          }}
          resizeMode="cover"
          onError={(error) => {
            console.log('Avatar image failed to load:', error.nativeEvent?.error || 'Unknown error');
            setImageError(true);
          }}
        />
      )}
      {/* Fallback initials */}
      {imageError && (
        <View style={{
          position: 'absolute',
          width: avatarStyles.width,
          height: avatarStyles.height,
          borderRadius: avatarStyles.borderRadius,
          backgroundColor: colors.neutral[500],
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Text style={textStyles}>
            {getInitials(initials)}
          </Text>
        </View>
      )}
    </View>
  );
}

export default Avatar;