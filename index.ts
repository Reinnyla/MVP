// Nyla UI Component Library - Main exports

export { Avatar } from './Avatar';
export { Badge } from './Badge';
export { Button } from './Button';
export { Card } from './Card';
export { Chip } from './Chip';
export { IconButton } from './IconButton';
export { Input } from './Input';

// Remove these to prevent require cycles
// export { EmptyState } from './EmptyState';
// export { LoadingFallback, ErrorFallback } from './LoadingFallback';

// Re-export design tokens for easy access
export { colors, spacing, typography, breakpoints, elevation, animation } from '@/lib/design-tokens';

// Common component types
export type ButtonProps = React.ComponentProps<typeof Button>;
export type CardProps = React.ComponentProps<typeof Card>;
export type InputProps = React.ComponentProps<typeof Input>;
export type BadgeProps = React.ComponentProps<typeof Badge>;
export type AvatarProps = React.ComponentProps<typeof Avatar>;
export type IconButtonProps = React.ComponentProps<typeof IconButton>;
export type ChipProps = React.ComponentProps<typeof Chip>;