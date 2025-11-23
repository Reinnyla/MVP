// Block System Data & Types

export interface BlockCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  templates: BlockTemplate[];
}

export interface BlockTemplate {
  id: string;
  name: string;
  icon: string;
  color: string;
  defaultDays?: string[]; // e.g., ['Monday', 'Tuesday', ...]
  defaultStartTime?: string; // e.g., '09:00'
  defaultEndTime?: string;
  requiresLocation?: boolean;
  requiresSupervision?: boolean;
  requiresTransportation?: boolean;
}

export interface RhythmBlock {
  id: string;
  categoryId: string;
  templateId?: string;
  title: string;
  children: string[]; // child IDs
  daysOfWeek: string[];
  startTime: string;
  endTime: string;
  location?: string;
  notes?: string;
  color: string;
  icon: string;
  transportation?: {
    needed: boolean;
    pickupLocation?: string;
    dropoffLocation?: string;
    responsibleAdult?: string;
    carpoolWith?: string[];
  };
  supervision?: {
    required: boolean;
    responsibleAdult?: string;
    helpers?: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// BLOCK CATEGORIES & TEMPLATES
// ============================================

export const BLOCK_CATEGORIES: BlockCategory[] = [
  {
    id: 'school-education',
    name: 'School & Education',
    icon: 'book',
    color: '#3B82F6',
    description: 'School, tutoring, lessons, academic support',
    templates: [
      {
        id: 'school-day',
        name: 'School Day',
        icon: 'school',
        color: '#3B82F6',
        defaultDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        defaultStartTime: '08:00',
        defaultEndTime: '15:00',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'preschool',
        name: 'Preschool',
        icon: 'happy',
        color: '#3B82F6',
        defaultDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        defaultStartTime: '09:00',
        defaultEndTime: '12:00',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'tutoring',
        name: 'Tutoring',
        icon: 'pencil',
        color: '#3B82F6',
        requiresLocation: true,
      },
      {
        id: 'online-class',
        name: 'Online Class',
        icon: 'laptop',
        color: '#3B82F6',
      },
      {
        id: 'homeschool',
        name: 'Homeschool',
        icon: 'home',
        color: '#3B82F6',
      },
    ],
  },
  {
    id: 'activities-enrichment',
    name: 'Activities & Enrichment',
    icon: 'star',
    color: '#10B981',
    description: 'Sports, music, dance, clubs, lessons',
    templates: [
      {
        id: 'soccer-practice',
        name: 'Soccer Practice',
        icon: 'baseball',
        color: '#10B981',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'music-lesson',
        name: 'Music Lesson',
        icon: 'musical-notes',
        color: '#10B981',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'dance-class',
        name: 'Dance Class',
        icon: 'body',
        color: '#10B981',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'martial-arts',
        name: 'Martial Arts',
        icon: 'heart',
        color: '#10B981',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'art-class',
        name: 'Art Class',
        icon: 'brush',
        color: '#10B981',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'coding-club',
        name: 'Coding Club',
        icon: 'code',
        color: '#10B981',
        requiresLocation: true,
        requiresTransportation: true,
      },
    ],
  },
  {
    id: 'appointments-therapy',
    name: 'Appointments & Therapy',
    icon: 'medical',
    color: '#F59E0B',
    description: 'Doctor, dentist, therapy, specialist visits',
    templates: [
      {
        id: 'doctor-appointment',
        name: 'Doctor Appointment',
        icon: 'hospital',
        color: '#F59E0B',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'dentist-appointment',
        name: 'Dentist Appointment',
        icon: 'water',
        color: '#F59E0B',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'therapy-session',
        name: 'Therapy Session',
        icon: 'person-circle',
        color: '#F59E0B',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'physical-therapy',
        name: 'Physical Therapy',
        icon: 'accessibility',
        color: '#F59E0B',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'specialist-visit',
        name: 'Specialist Visit',
        icon: 'medkit',
        color: '#F59E0B',
        requiresLocation: true,
        requiresTransportation: true,
      },
    ],
  },
  {
    id: 'care-supervision',
    name: 'Care & Supervision',
    icon: 'people',
    color: '#EC4899',
    description: 'Babysitter, nanny, daycare, aftercare',
    templates: [
      {
        id: 'babysitter',
        name: 'Babysitter',
        icon: 'person',
        color: '#EC4899',
        requiresSupervision: true,
      },
      {
        id: 'daycare',
        name: 'Daycare',
        icon: 'home',
        color: '#EC4899',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'aftercare',
        name: 'After-School Care',
        icon: 'time',
        color: '#EC4899',
        requiresLocation: true,
      },
      {
        id: 'nanny',
        name: 'Nanny',
        icon: 'person-add',
        color: '#EC4899',
        requiresSupervision: true,
      },
    ],
  },
  {
    id: 'movement-outdoors',
    name: 'Movement & Outdoors',
    icon: 'walk',
    color: '#8B5CF6',
    description: 'Recess, walks, PE, park time, outdoor play',
    templates: [
      {
        id: 'park-time',
        name: 'Park Time',
        icon: 'leaf',
        color: '#8B5CF6',
        requiresLocation: true,
      },
      {
        id: 'pe-class',
        name: 'PE Class',
        icon: 'basketball',
        color: '#8B5CF6',
        requiresLocation: true,
      },
      {
        id: 'nature-walk',
        name: 'Nature Walk',
        icon: 'mountain',
        color: '#8B5CF6',
        requiresLocation: true,
      },
      {
        id: 'bike-time',
        name: 'Bike Time',
        icon: 'bicycle',
        color: '#8B5CF6',
        requiresLocation: true,
      },
      {
        id: 'swim-time',
        name: 'Swim Time',
        icon: 'water',
        color: '#8B5CF6',
        requiresLocation: true,
        requiresSupervision: true,
      },
    ],
  },
  {
    id: 'independence-routines',
    name: 'Independence & Routines',
    icon: 'checkmark-done',
    color: '#06B6D4',
    description: 'Morning routine, bedtime, chores, reading, quiet time',
    templates: [
      {
        id: 'morning-routine',
        name: 'Morning Routine',
        icon: 'sunny',
        color: '#06B6D4',
        defaultDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        defaultStartTime: '07:00',
        defaultEndTime: '08:00',
      },
      {
        id: 'bedtime-routine',
        name: 'Bedtime Routine',
        icon: 'moon',
        color: '#06B6D4',
        defaultStartTime: '20:00',
        defaultEndTime: '21:00',
      },
      {
        id: 'chores',
        name: 'Chores',
        icon: 'home',
        color: '#06B6D4',
      },
      {
        id: 'reading-time',
        name: 'Reading Time',
        icon: 'book',
        color: '#06B6D4',
      },
      {
        id: 'quiet-time',
        name: 'Quiet Time',
        icon: 'volume-mute',
        color: '#06B6D4',
      },
      {
        id: 'homework-time',
        name: 'Homework Time',
        icon: 'pencil',
        color: '#06B6D4',
      },
    ],
  },
  {
    id: 'family-logistics',
    name: 'Family & Life Logistics',
    icon: 'home',
    color: '#EF4444',
    description: 'Meals, travel, errands, family time, transitions',
    templates: [
      {
        id: 'family-meal',
        name: 'Family Meal',
        icon: 'restaurant',
        color: '#EF4444',
      },
      {
        id: 'family-time',
        name: 'Family Time',
        icon: 'people-circle',
        color: '#EF4444',
      },
      {
        id: 'errands',
        name: 'Errands',
        icon: 'cart',
        color: '#EF4444',
        requiresTransportation: true,
      },
      {
        id: 'travel',
        name: 'Travel',
        icon: 'airplane',
        color: '#EF4444',
      },
      {
        id: 'commute',
        name: 'Commute',
        icon: 'car',
        color: '#EF4444',
        requiresTransportation: true,
      },
    ],
  },
  {
    id: 'transportation',
    name: 'Transportation',
    icon: 'car',
    color: '#14B8A6',
    description: 'Drop-off, pick-up, carpool, bus, shared rides',
    templates: [
      {
        id: 'school-dropoff',
        name: 'School Drop-Off',
        icon: 'arrow-forward',
        color: '#14B8A6',
        requiresTransportation: true,
      },
      {
        id: 'school-pickup',
        name: 'School Pick-Up',
        icon: 'arrow-back',
        color: '#14B8A6',
        requiresTransportation: true,
      },
      {
        id: 'activity-dropoff',
        name: 'Activity Drop-Off',
        icon: 'arrow-forward',
        color: '#14B8A6',
        requiresTransportation: true,
      },
      {
        id: 'activity-pickup',
        name: 'Activity Pick-Up',
        icon: 'arrow-back',
        color: '#14B8A6',
        requiresTransportation: true,
      },
      {
        id: 'carpool',
        name: 'Carpool',
        icon: 'people-circle',
        color: '#14B8A6',
        requiresTransportation: true,
      },
    ],
  },
  {
    id: 'social-community',
    name: 'Social & Community',
    icon: 'people',
    color: '#F59E0B',
    description: 'Playdates, birthday parties, sleepovers, community events',
    templates: [
      {
        id: 'playdate',
        name: 'Playdate',
        icon: 'happy-outline',
        color: '#F59E0B',
        requiresLocation: true,
      },
      {
        id: 'birthday-party',
        name: 'Birthday Party',
        icon: 'balloon',
        color: '#F59E0B',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'sleepover',
        name: 'Sleepover',
        icon: 'bed',
        color: '#F59E0B',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'community-event',
        name: 'Community Event',
        icon: 'flag',
        color: '#F59E0B',
        requiresLocation: true,
      },
      {
        id: 'youth-group',
        name: 'Youth Group',
        icon: 'people',
        color: '#F59E0B',
        requiresLocation: true,
      },
    ],
  },
  {
    id: 'faith-character',
    name: 'Faith & Character',
    icon: 'heart',
    color: '#EC4899',
    description: 'Devotions, church, bible study, gratitude, character lessons',
    templates: [
      {
        id: 'devotion',
        name: 'Devotion',
        icon: 'book',
        color: '#EC4899',
      },
      {
        id: 'church',
        name: 'Church',
        icon: 'heart',
        color: '#EC4899',
        requiresLocation: true,
        requiresTransportation: true,
      },
      {
        id: 'bible-study',
        name: 'Bible Study',
        icon: 'book',
        color: '#EC4899',
        requiresLocation: true,
      },
      {
        id: 'gratitude-practice',
        name: 'Gratitude Practice',
        icon: 'heart',
        color: '#EC4899',
      },
    ],
  },
];

// Utility functions
export function getCategoryById(id: string): BlockCategory | undefined {
  return BLOCK_CATEGORIES.find(cat => cat.id === id);
}

export function getTemplateById(categoryId: string, templateId: string): BlockTemplate | undefined {
  const category = getCategoryById(categoryId);
  return category?.templates.find(t => t.id === templateId);
}

export function getAllTemplates(): BlockTemplate[] {
  return BLOCK_CATEGORIES.flatMap(cat => cat.templates);
}

export function searchTemplates(query: string): BlockTemplate[] {
  const lowerQuery = query.toLowerCase();
  return getAllTemplates().filter(template =>
    template.name.toLowerCase().includes(lowerQuery) ||
    template.id.toLowerCase().includes(lowerQuery)
  );
}

// ============================================
// RHYTHM BLOCK TYPES (FRONTEND MODEL)
// ============================================

export type RhythmBlockSource = 'parent' | 'rotation';

export type RhythmBlockCategory = 
  | 'school'
  | 'activities'
  | 'appointments'
  | 'care'
  | 'movement'
  | 'independence'
  | 'family'
  | 'transportation'
  | 'social'
  | 'faith';

export interface RhythmBlock {
  id: string;
  title: string;
  childId: string;
  category: RhythmBlockCategory;
  start: string;                    // ISO datetime (local time)
  end: string;                      // ISO datetime (local time)
  isAllDay?: boolean;
  source: RhythmBlockSource;
  podName?: string;                 // if from a pod rotation
  locationLabel?: string;
  needsTransport?: boolean;
  needsSupervision?: boolean;
  colorHex: string;                 // derived from category
  iconName: string;                 // ionicon name
}

// ============================================
// CONFLICT DETECTION
// ============================================

export interface BlockConflict {
  id: string;
  childId: string;
  blockIds: string[];               // blocks in conflict
  type: 'time-overlap';
  conflictingBlocks: RhythmBlock[];
}

export function detectBlockConflicts(blocks: RhythmBlock[]): BlockConflict[] {
  const conflicts: BlockConflict[] = [];
  const blocksByChildAndDay = new Map<string, RhythmBlock[]>();

  // Group blocks by child and day
  blocks.forEach(block => {
    if (block.isAllDay) return; // Skip all-day blocks for conflict detection

    const blockDate = new Date(block.start).toISOString().split('T')[0];
    const key = `${block.childId}:${blockDate}`;

    if (!blocksByChildAndDay.has(key)) {
      blocksByChildAndDay.set(key, []);
    }
    blocksByChildAndDay.get(key)!.push(block);
  });

  // Check for overlaps within each child+day group
  blocksByChildAndDay.forEach((dayBlocks, key) => {
    const [childId] = key.split(':');

    // Sort by start time
    const sorted = [...dayBlocks].sort((a, b) => 
      new Date(a.start).getTime() - new Date(b.start).getTime()
    );

    // Compare adjacent and overlapping blocks
    for (let i = 0; i < sorted.length; i++) {
      for (let j = i + 1; j < sorted.length; j++) {
        const blockA = sorted[i];
        const blockB = sorted[j];

        const endA = new Date(blockA.end).getTime();
        const startB = new Date(blockB.start).getTime();

        // If A ends after B starts, they overlap
        if (endA > startB) {
          const conflictId = `conflict:${blockA.id}:${blockB.id}`;

          // Check if this conflict already exists
          if (!conflicts.some(c => c.id === conflictId)) {
            conflicts.push({
              id: conflictId,
              childId,
              blockIds: [blockA.id, blockB.id],
              type: 'time-overlap',
              conflictingBlocks: [blockA, blockB],
            });
          }
        }
      }
    }
  });

  return conflicts;
}

export function hasConflict(blockId: string, conflicts: BlockConflict[]): boolean {
  return conflicts.some(c => c.blockIds.includes(blockId));
}

export function getConflictForBlock(blockId: string, conflicts: BlockConflict[]): BlockConflict | undefined {
  return conflicts.find(c => c.blockIds.includes(blockId));
}