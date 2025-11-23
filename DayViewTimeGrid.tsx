import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Dimensions, Modal } from 'react-native';
import { useMemo, useRef, useEffect, useState } from 'react';
import { RhythmBlock } from '@/lib/block-system';
import { CALENDAR_CONFIG } from '@/lib/block-design-tokens';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

interface DayViewTimeGridProps {
  date: Date;
  blocks: RhythmBlock[];
  onBlockPress?: (block: RhythmBlock) => void;
  childrenMap?: Record<string, string>;
}

interface BlockLayout {
  block: RhythmBlock;
  column: number;
  totalColumns: number;
  left: number;
  width: number;
}

const HOUR_HEIGHT = 60;
const TIME_COL_WIDTH = 50;

export default function DayViewTimeGrid({
  date,
  blocks,
  onBlockPress,
  childrenMap = {},
}: DayViewTimeGridProps) {
  const scrollViewRef = useRef<ScrollView>(null);
  const horScrollRef = useRef<ScrollView>(null);
  const screenWidth = Dimensions.get('window').width;
  const [selectedBlock, setSelectedBlock] = useState<RhythmBlock | null>(null);
  const [detailsVisible, setDetailsVisible] = useState(false);

  // Filter blocks for this day
  const dayBlocks = useMemo(() => {
    const dateStr = date.toISOString().split('T')[0];
    return blocks
      .filter(block => {
        const blockDateStr = new Date(block.start).toISOString().split('T')[0];
        return blockDateStr === dateStr;
      })
      .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
  }, [blocks, date]);

  // Auto-scroll to now on mount
  useEffect(() => {
    setTimeout(() => {
      const now = new Date();
      const currentHour = now.getHours();
      if (currentHour >= CALENDAR_CONFIG.DAY_START_HOUR && currentHour < CALENDAR_CONFIG.DAY_END_HOUR) {
        const offset = (currentHour - CALENDAR_CONFIG.DAY_START_HOUR) * HOUR_HEIGHT;
        scrollViewRef.current?.scrollTo({ y: Math.max(0, offset - 100), animated: true });
      }
    }, 300);
  }, []);

  const getBlockTopOffset = (startISO: string): number => {
    const start = new Date(startISO);
    const minutes = start.getHours() * 60 + start.getMinutes();
    const dayStartMinutes = CALENDAR_CONFIG.DAY_START_HOUR * 60;
    return ((minutes - dayStartMinutes) / 60) * HOUR_HEIGHT;
  };

  const getBlockHeight = (startISO: string, endISO: string): number => {
    const start = new Date(startISO);
    const end = new Date(endISO);
    const minutes = (end.getTime() - start.getTime()) / 1000 / 60;
    return Math.max(35, (minutes / 60) * HOUR_HEIGHT);
  };

  const getNowOffset = (): number => {
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const dayStartMinutes = CALENDAR_CONFIG.DAY_START_HOUR * 60;
    if (minutes < dayStartMinutes || minutes >= CALENDAR_CONFIG.DAY_END_HOUR * 60) {
      return -100;
    }
    return ((minutes - dayStartMinutes) / 60) * HOUR_HEIGHT;
  };

  // Calculate overlapping blocks and their positions
  const blockLayouts = useMemo(() => {
    const layouts: BlockLayout[] = [];

    dayBlocks.forEach((block) => {
      const blockStart = new Date(block.start).getTime();
      const blockEnd = new Date(block.end).getTime();

      // Find all blocks that overlap with this one
      const overlappingBlocks = dayBlocks.filter((other) => {
        const otherStart = new Date(other.start).getTime();
        const otherEnd = new Date(other.end).getTime();
        return !(blockEnd <= otherStart || blockStart >= otherEnd);
      });

      const totalColumns = Math.max(...dayBlocks.map((b) => {
        const bStart = new Date(b.start).getTime();
        const bEnd = new Date(b.end).getTime();
        return dayBlocks.filter((o) => {
          const oStart = new Date(o.start).getTime();
          const oEnd = new Date(o.end).getTime();
          return !(bEnd <= oStart || bStart >= oEnd);
        }).length;
      }));

      const column = overlappingBlocks.findIndex((b) => b.id === block.id);
      const contentWidth = screenWidth - TIME_COL_WIDTH - 24;
      const blockWidth = Math.max(100, (contentWidth - 8 * (totalColumns + 1)) / totalColumns);
      const blockLeft = 8 + column * (blockWidth + 8);

      layouts.push({
        block,
        column,
        totalColumns,
        left: blockLeft,
        width: blockWidth,
      });
    });

    return layouts;
  }, [dayBlocks, screenWidth]);

  const handleBlockPress = (block: RhythmBlock) => {
    setSelectedBlock(block);
    setDetailsVisible(true);
    onBlockPress?.(block);
  };

  const totalHeight = (CALENDAR_CONFIG.DAY_END_HOUR - CALENDAR_CONFIG.DAY_START_HOUR) * HOUR_HEIGHT;
  return (
    <View style={styles.container}>
      {/* Time sidebar (FIXED LEFT) */}
      <View style={styles.timeSidebar}>
        {Array.from({ length: CALENDAR_CONFIG.DAY_END_HOUR - CALENDAR_CONFIG.DAY_START_HOUR + 1 }).map((_, i) => {
          const hour = CALENDAR_CONFIG.DAY_START_HOUR + i;
          const displayHour = hour > 12 ? hour - 12 : hour || 12;
          const ampm = hour >= 12 ? 'PM' : 'AM';

          return (
            <View
              key={`time-${i}`}
              style={{
                height: i === CALENDAR_CONFIG.DAY_END_HOUR - CALENDAR_CONFIG.DAY_START_HOUR ? 0 : HOUR_HEIGHT,
                justifyContent: 'flex-start',
                paddingTop: 4,
              }}
            >
              <Text style={styles.timeText}>{displayHour}</Text>
              <Text style={styles.ampmText}>{ampm}</Text>
            </View>
          );
        })}
      </View>

      {/* Events area (SCROLLABLE) */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        <ScrollView
          ref={horScrollRef}
          horizontal
          showsHorizontalScrollIndicator={true}
          scrollEventThrottle={16}
          style={{ flex: 1 }}
        >
          <View style={{ height: totalHeight, position: 'relative', minWidth: screenWidth - TIME_COL_WIDTH }}>
            {/* Hour divider lines */}
            {Array.from({ length: CALENDAR_CONFIG.DAY_END_HOUR - CALENDAR_CONFIG.DAY_START_HOUR }).map((_, i) => (
              <View
                key={`divider-${i}`}
                style={[
                  styles.hourDivider,
                  { top: (i + 1) * HOUR_HEIGHT },
                ]}
              />
            ))}

            {/* Now line */}
            {getNowOffset() > 0 && (
              <View style={[styles.nowLine, { top: getNowOffset() }]} />
            )}

            {/* Event cards */}
            {blockLayouts.map(({ block, left, width }) => {
              const topOffset = getBlockTopOffset(block.start);
              const height = getBlockHeight(block.start, block.end);
              const childName = childrenMap[block.childId] || 'Event';
              const startTime = new Date(block.start);
              const endTime = new Date(block.end);
              const startStr = `${startTime.getHours()}:${String(startTime.getMinutes()).padStart(2, '0')}`;
              const endStr = `${endTime.getHours()}:${String(endTime.getMinutes()).padStart(2, '0')}`;

              return (
                <TouchableOpacity
                  key={block.id}
                  onPress={() => handleBlockPress(block)}
                  style={[
                    styles.eventCard,
                    {
                      top: topOffset,
                      minHeight: height,
                      backgroundColor: block.colorHex,
                      left: left,
                      width: width,
                    },
                  ]}
                >
                  <Text style={styles.eventTitle} numberOfLines={2}>
                    {block.title}
                  </Text>

                  <Text style={styles.eventTime} numberOfLines={1}>
                    {startStr} – {endStr}
                  </Text>

                  {block.locationLabel && (
                    <View style={styles.eventLocation}>
                      <Ionicons name="location" size={10} color="rgba(255,255,255,0.7)" />
                      <Text style={styles.eventLocationText} numberOfLines={1}>
                        {block.locationLabel}
                      </Text>
                    </View>
                  )}

                  <Text style={styles.eventChild} numberOfLines={1}>
                    {childName}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </ScrollView>

      {/* Block Detail Modal */}
      {selectedBlock && (
        <Modal visible={detailsVisible} transparent animationType="slide">
          <SafeAreaView style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <TouchableOpacity onPress={() => setDetailsVisible(false)}>
                  <Ionicons name="chevron-down" size={24} color="#111827" />
                </TouchableOpacity>
                <Text style={styles.modalTitle}>Event Details</Text>
                <View style={{ width: 24 }} />
              </View>

              <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
                <View style={{ padding: 16, gap: 16 }}>
                  <View style={{ backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' }}>
                    <View style={[styles.colorBand, { backgroundColor: selectedBlock.colorHex, marginBottom: 12 }]} />
                    <Text style={styles.detailTitle}>{selectedBlock.title}</Text>
                  </View>

                  <View style={{ backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' }}>
                    <Text style={styles.detailSectionLabel}>CHILD / PERSON</Text>
                    <View style={styles.detailRow}>
                      <Ionicons name="person" size={18} color="#6B7280" />
                      <Text style={styles.detailLabel}>
                        {childrenMap[selectedBlock.childId] || 'Unknown'}
                      </Text>
                    </View>
                  </View>

                  <View style={{ backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' }}>
                    <Text style={styles.detailSectionLabel}>TIME</Text>
                    <View style={styles.detailRow}>
                      <Ionicons name="time" size={18} color="#6B7280" />
                      <Text style={styles.detailLabel}>
                        {new Date(selectedBlock.start).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} – {new Date(selectedBlock.end).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </Text>
                    </View>
                  </View>

                  {selectedBlock.locationLabel && (
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' }}>
                      <Text style={styles.detailSectionLabel}>LOCATION</Text>
                      <View style={styles.detailRow}>
                        <Ionicons name="location" size={18} color="#6B7280" />
                        <Text style={styles.detailLabel}>{selectedBlock.locationLabel}</Text>
                      </View>
                    </View>
                  )}

                  <View style={{ backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' }}>
                    <Text style={styles.detailSectionLabel}>CATEGORY</Text>
                    <View style={styles.detailRow}>
                      <Ionicons name="tag" size={18} color="#6B7280" />
                      <Text style={styles.detailLabel}>{selectedBlock.category}</Text>
                    </View>
                  </View>

                  {selectedBlock.source && (
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' }}>
                      <Text style={styles.detailSectionLabel}>SOURCE</Text>
                      <View style={styles.detailRow}>
                        <Ionicons name="link" size={18} color="#6B7280" />
                        <Text style={styles.detailLabel}>
                          {selectedBlock.source.charAt(0).toUpperCase() + selectedBlock.source.slice(1)}
                        </Text>
                      </View>
                    </View>
                  )}

                  {selectedBlock.notes && (
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E5E7EB' }}>
                      <Text style={styles.detailSectionLabel}>NOTES</Text>
                      <Text style={styles.notesText}>{selectedBlock.notes}</Text>
                    </View>
                  )}

                  <View style={{ height: 20 }} />
                </View>
              </ScrollView>

              <View style={{ backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E5E7EB', paddingHorizontal: 16, paddingVertical: 16 }}>
                <TouchableOpacity
                  onPress={() => setDetailsVisible(false)}
                  style={[styles.closeButton, { backgroundColor: selectedBlock.colorHex }]}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FAFAFA',
  },
  timeSidebar: {
    width: TIME_COL_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRightWidth: 1,
    borderRightColor: '#E5E7EB',
    paddingRight: 4,
  },
  timeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#111827',
  },
  ampmText: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  hourDivider: {
    position: 'absolute',
    height: 1,
    left: 0,
    right: 0,
    backgroundColor: '#E5E7EB',
  },
  nowLine: {
    position: 'absolute',
    height: 2,
    left: 0,
    right: 0,
    backgroundColor: '#EF4444',
    zIndex: 5,
  },
  eventCard: {
    position: 'absolute',
    borderRadius: 6,
    padding: 8,
    marginVertical: 2,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  eventTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 3,
  },
  eventTime: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.95)',
    fontWeight: '500',
    marginBottom: 2,
  },
  eventLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginBottom: 2,
  },
  eventLocationText: {
    fontSize: 8,
    color: 'rgba(255,255,255,0.85)',
    flex: 1,
  },
  eventChild: {
    fontSize: 8,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  modalScroll: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  colorBand: {
    height: 4,
    borderRadius: 2,
    marginBottom: 16,
  },
  detailTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  detailLabel: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
    fontWeight: '500',
  },
  detailSectionLabel: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  notesText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  closeButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});