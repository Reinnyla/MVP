import { RhythmBlockCategory } from './block-system';

// ============================================
// CALENDAR VIEW CONFIGURATION
// ============================================

export const CALENDAR_CONFIG = {
  // Day View: 6am–10pm (16 hours visible)
  DAY_START_HOUR: 6,
  DAY_END_HOUR: 22,
  
  // Slot granularity: 30 minutes
  SLOT_GRANULARITY_MINUTES: 30,
  
  // Block layout
  MIN_BLOCK_HEIGHT_PX: 48,  // Minimum to fit title
  
  // Week View: Max 3 blocks per day, then "+N more"
  WEEK_VIEW_MAX_BLOCKS_PER_DAY: 3,
};

// ============================================
// CATEGORY → COLOR MAPPING
// ============================================

export const CATEGORY_COLORS: Record<RhythmBlockCategory, string> = {
  school: '#3B82F6',           // Blue
  activities: '#10B981',       // Green
  appointments: '#F59E0B',     // Amber
  care: '#EC4899',             // Pink
  movement: '#8B5CF6',         // Purple
  independence: '#06B6D4',     // Cyan
  family: '#EF4444',           // Red
  transportation: '#14B8A6',   // Teal
  social: '#F97316',           // Orange
  faith: '#EC4899',            // Pink (same as care for now)
};

// ============================================
// CATEGORY → ICON MAPPING
// ============================================

export const CATEGORY_ICONS: Record<RhythmBlockCategory, string> = {
  school: 'book',
  activities: 'star',
  appointments: 'medical',
  care: 'people',
  movement: 'walk',
  independence: 'checkmark-done',
  family: 'home',
  transportation: 'car',
  social: 'people-circle',
  faith: 'heart',
};

// ============================================
// DAY VIEW STYLING
// ============================================

export const DAY_VIEW_STYLES = {
  // Parent-created blocks: solid fill
  parentBlockFill: (colorHex: string) => ({
    backgroundColor: colorHex,
    borderColor: colorHex,
    borderWidth: 1,
  }),
  
  // Rotation-generated blocks: lighter fill + dashed border
  rotationBlockFill: (colorHex: string) => ({
    backgroundColor: `${colorHex}20`,  // 20% opacity
    borderColor: colorHex,
    borderWidth: 1,
    borderStyle: 'dashed' as const,
  }),
  
  // Conflict indicator: red left border
  conflictBorder: {
    borderLeftWidth: 4,
    borderLeftColor: '#DC2626',  // Red
  },
};

// ============================================
// BLOCK CARD VARIANTS
// ============================================

export const BLOCK_CARD_VARIANTS = {
  // Day View: full width, shows time + title + location
  dayView: {
    showTime: true,
    showLocation: true,
    showDuration: true,
    maxTitleLines: 2,
  },
  
  // Week View: compact, shows just icon + title
  weekViewCompact: {
    showTime: false,
    showLocation: false,
    showDuration: false,
    maxTitleLines: 1,
  },
  
  // List/Feed: medium, shows time + title + child name
  listView: {
    showTime: true,
    showLocation: false,
    showDuration: true,
    maxTitleLines: 1,
  },
};

// ============================================
// SOURCE INDICATOR CHIP
// ============================================

export const SOURCE_INDICATORS = {
  parent: {
    show: false,  // Parent blocks are default, no indicator needed
  },
  rotation: {
    label: 'From Pod',
    backgroundColor: '#F3F4F6',
    textColor: '#6B7280',
    fontSize: 10,
    fontWeight: '500' as const,
  },
};

// ============================================
// TIME FORMATTING
// ============================================

export function formatBlockTime(startISO: string, endISO: string): string {
  const start = new Date(startISO);
  const end = new Date(endISO);
  
  const startHour = start.getHours();
  const startMin = start.getMinutes();
  const endHour = end.getHours();
  const endMin = end.getMinutes();
  
  const startStr = `${startHour % 12 || 12}:${String(startMin).padStart(2, '0')} ${startHour >= 12 ? 'PM' : 'AM'}`;
  const endStr = `${endHour % 12 || 12}:${String(endMin).padStart(2, '0')} ${endHour >= 12 ? 'PM' : 'AM'}`;
  
  return `${startStr} – ${endStr}`;
}

// ============================================
// DURATION CALCULATION (in minutes)
// ============================================

export function getBlockDurationMinutes(startISO: string, endISO: string): number {
  const start = new Date(startISO);
  const end = new Date(endISO);
  return Math.round((end.getTime() - start.getTime()) / (1000 * 60));
}

// ============================================
// PIXEL HEIGHT CALCULATION FOR DAY VIEW
// ============================================

export function getBlockHeightPixels(startISO: string, endISO: string): number {
  const durationMinutes = getBlockDurationMinutes(startISO, endISO);
  const pixelsPerMinute = (CALENDAR_CONFIG.DAY_END_HOUR - CALENDAR_CONFIG.DAY_START_HOUR) * 60 / 960; // Assuming 960px total height
  const calculatedHeight = durationMinutes * pixelsPerMinute;
  
  // Enforce minimum height
  return Math.max(calculatedHeight, CALENDAR_CONFIG.MIN_BLOCK_HEIGHT_PX);
}

// ============================================
// BLOCK POSITIONING IN TIME GRID
// ============================================

export function getBlockTopOffset(startISO: string): number {
  const start = new Date(startISO);
  const dayStart = new Date(start);
  dayStart.setHours(CALENDAR_CONFIG.DAY_START_HOUR, 0, 0, 0);
  
  const minutesFromDayStart = (start.getTime() - dayStart.getTime()) / (1000 * 60);
  const pixelsPerMinute = (CALENDAR_CONFIG.DAY_END_HOUR - CALENDAR_CONFIG.DAY_START_HOUR) * 60 / 960;
  
  return minutesFromDayStart * pixelsPerMinute;
}

// ============================================
// OVERLAP DETECTION FOR LAYOUT
// ============================================

export interface BlockLayoutGroup {
  blocks: Array<{ id: string; startISO: string; endISO: string }>;
  maxOverlap: number; // How many blocks overlap at peak
}

export function getBlockLayoutGroups(blocks: Array<{ id: string; startISO: string; endISO: string }>): BlockLayoutGroup[] {
  if (blocks.length === 0) return [];
  
  const sorted = [...blocks].sort((a, b) => 
    new Date(a.startISO).getTime() - new Date(b.startISO).getTime()
  );
  
  const groups: BlockLayoutGroup[] = [];
  let currentGroup: typeof blocks = [];
  
  sorted.forEach((block) => {
    const blockStart = new Date(block.startISO).getTime();
    const blockEnd = new Date(block.endISO).getTime();
    
    // Check if this block overlaps with any in current group
    const overlaps = currentGroup.some(b => {
      const bStart = new Date(b.startISO).getTime();
      const bEnd = new Date(b.endISO).getTime();
      return blockStart < bEnd && blockEnd > bStart;
    });
    
    if (overlaps) {
      currentGroup.push(block);
    } else {
      if (currentGroup.length > 0) {
        groups.push({
          blocks: currentGroup,
          maxOverlap: currentGroup.length,
        });
      }
      currentGroup = [block];
    }
  });
  
  if (currentGroup.length > 0) {
    groups.push({
      blocks: currentGroup,
      maxOverlap: currentGroup.length,
    });
  }
  
  return groups;
}

// ============================================
// BLOCK WIDTH FOR OVERLAPPING BLOCKS
// ============================================

export function getBlockWidthPercent(blockIndex: number, totalOverlapping: number): number {
  // Split width evenly. With 2 overlaps: 50% each. With 3: ~33% each (with slight offset)
  return 100 / totalOverlapping;
}

export function getBlockLeftOffsetPercent(blockIndex: number, totalOverlapping: number): number {
  // Offset blocks horizontally for visibility
  const baseOffset = getBlockWidthPercent(blockIndex, totalOverlapping);
  return blockIndex * baseOffset;
}
