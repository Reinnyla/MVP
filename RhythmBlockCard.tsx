import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RhythmBlock } from '@/lib/block-system';
import {
  CATEGORY_ICONS,
  DAY_VIEW_STYLES,
  SOURCE_INDICATORS,
  BLOCK_CARD_VARIANTS,
  formatBlockTime,
} from '@/lib/block-design-tokens';

type BlockCardVariant = 'dayView' | 'weekViewCompact' | 'listView';

interface RhythmBlockCardProps {
  block: RhythmBlock;
  variant: BlockCardVariant;
  onPress?: () => void;
  onLongPress?: () => void;
  hasConflict?: boolean;
  childName?: string;
  style?: any;
}

export default function RhythmBlockCard({
  block,
  variant,
  onPress,
  onLongPress,
  hasConflict = false,
  childName,
  style,
}: RhythmBlockCardProps) {
  const variantConfig = BLOCK_CARD_VARIANTS[variant];
  const blockStyle = block.source === 'parent' 
    ? DAY_VIEW_STYLES.parentBlockFill(block.colorHex)
    : DAY_VIEW_STYLES.rotationBlockFill(block.colorHex);
  
  const icon = CATEGORY_ICONS[block.category];
  const sourceIndicator = SOURCE_INDICATORS[block.source];
  const timeString = formatBlockTime(block.start, block.end);

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
      style={[
        styles.container,
        blockStyle,
        hasConflict && DAY_VIEW_STYLES.conflictBorder,
        style,
      ]}
    >
      {/* Conflict warning icon */}
      {hasConflict && (
        <View style={styles.conflictBadge}>
          <Ionicons name="alert-circle" size={14} color="#DC2626" />
        </View>
      )}

      {/* Content based on variant */}
      <View style={styles.content}>
        {/* Header: Icon + Title + Source badge */}
        <View style={styles.header}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: `${block.colorHex}20` },
            ]}
          >
            <Ionicons
              name={icon as any}
              size={variant === 'weekViewCompact' ? 14 : 16}
              color={block.colorHex}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text
              numberOfLines={variantConfig.maxTitleLines}
              style={[
                styles.title,
                variant === 'weekViewCompact' && styles.titleCompact,
              ]}
            >
              {block.title}
            </Text>

            {/* Source indicator (only for rotation blocks) */}
            {block.source === 'rotation' && sourceIndicator.show !== false && (
              <View
                style={[
                  styles.sourceChip,
                  { backgroundColor: sourceIndicator.backgroundColor },
                ]}
              >
                <Ionicons name="link" size={8} color={sourceIndicator.textColor} style={{ marginRight: 4 }} />
                <Text
                  style={[
                    styles.sourceChipText,
                    {
                      color: sourceIndicator.textColor,
                      fontSize: sourceIndicator.fontSize,
                      fontWeight: sourceIndicator.fontWeight,
                    },
                  ]}
                >
                  {block.podName || sourceIndicator.label}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Metadata based on variant */}
        {variantConfig.showTime && (
          <View style={styles.metadataRow}>
            <Ionicons name="time" size={12} color="#6B7280" style={{ marginRight: 4 }} />
            <Text style={styles.metadata}>{timeString}</Text>
          </View>
        )}

        {variantConfig.showLocation && block.locationLabel && (
          <View style={styles.metadataRow}>
            <Ionicons name="location" size={12} color="#6B7280" style={{ marginRight: 4 }} />
            <Text style={styles.metadata} numberOfLines={1}>
              {block.locationLabel}
            </Text>
          </View>
        )}

        {variantConfig.showDuration && variant !== 'weekViewCompact' && (
          <View style={styles.metadataRow}>
            {block.needsTransport && (
              <View style={[styles.requirementBadge, { backgroundColor: '#14B8A620' }]}>
                <Ionicons name="car" size={10} color="#14B8A6" />
                <Text style={[styles.requirementText, { color: '#14B8A6' }]}>Transport</Text>
              </View>
            )}
            {block.needsSupervision && (
              <View style={[styles.requirementBadge, { backgroundColor: '#EC489920' }]}>
                <Ionicons name="eye" size={10} color="#EC4899" />
                <Text style={[styles.requirementText, { color: '#EC4899' }]}>Supervision</Text>
              </View>
            )}
          </View>
        )}

        {/* Child name */}
        {childName && (
          <Text style={[
            styles.childName,
            variant === 'dayView' && styles.childNameDayView
          ]}>
            {childName}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    padding: 12,
    position: 'relative',
  },
  conflictBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    lineHeight: 18,
  },
  titleCompact: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
  },
  sourceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  sourceChipText: {
    fontSize: 10,
    fontWeight: '500',
  },
  metadataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 40,
  },
  metadata: {
    fontSize: 11,
    color: '#6B7280',
    lineHeight: 14,
  },
  requirementBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 6,
  },
  requirementText: {
    fontSize: 9,
    fontWeight: '500',
    marginLeft: 2,
  },
  childName: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '500',
    marginLeft: 40,
    marginTop: 2,
  },
  childNameDayView: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '500',
    marginLeft: 40,
  },
});