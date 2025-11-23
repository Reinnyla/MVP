// Family internal structure for profiles within a Family Tenant

export type FamilyMemberRole = 
  | 'primary_parent'      // Mom/Dad with full access
  | 'co_parent'          // Ex-spouse, different household, limited access
  | 'extended_family'    // Grandparents, aunts/uncles - view access
  | 'child'              // Children - limited profile access
  | 'family_caregiver'   // Trusted sitters/nannies integrated with family
  | 'service_provider'   // External providers (from Provider tenants)
  | 'emergency_contact'; // Emergency contacts with limited access

export type CaregiverType = 
  | 'nanny'              // Professional nannies (can be independent and multi-family)
  | 'babysitter'         // Occasional/evening sitters
  | 'family_friend'      // Friends who help with childcare
  | 'extended_family'    // Grandparents, relatives
  | 'emergency';         // Emergency backup caregivers

// Specializations that can be applied to any caregiver type
export type CaregiverSpecialization = 
  | 'newborn_care'       // 0-3 months specialist
  | 'special_needs'      // Special needs experience
  | 'overnight_care'     // Overnight/sleep training
  | 'school_transport'   // School pickup/dropoff
  | 'meal_prep'          // Cooking/meal preparation  
  | 'light_housekeeping' // Basic household tasks
  | 'homework_help'      // Educational support
  | 'multiple_children'  // Experience with 3+ kids
  | 'pets_comfortable'   // Comfortable with pets
  | 'bilingual'          // Speaks multiple languages
  | 'first_aid'          // First aid trained
  | 'swimming'           // Can supervise swimming
  | 'driving'            // Has reliable transportation
  | 'flexible_schedule'  // Available short notice
  | 'long_term'          // Seeking long-term arrangements
  | 'part_time'          // Part-time availability only
  | 'full_time';         // Full-time availability

export interface FamilyMemberProfile {
  id: string;
  userId: string; // Links to auth user
  familyId: string; // Links to Family Tenant
  role: FamilyMemberRole;
  // Basic info
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  avatar?: string;
  // Relationship info
  relationshipToChildren: string; // "Mother", "Father", "Grandmother", "Babysitter", etc.
  isActive: boolean;
  // Access permissions within family
  permissions: {
    canViewSchedules: boolean;
    canEditSchedules: boolean;
    canPickupChildren: boolean;
    canMakeDecisions: boolean;
    canViewFinances: boolean;
    canInviteMembers: boolean;
    canAccessEmergencyInfo: boolean;
    canReceiveNotifications: boolean;
  };
  // Contact preferences
  emergencyContact: boolean;
  notificationPreferences: {
    email: boolean;
    sms: boolean;
    push: boolean;
    frequency: 'immediate' | 'daily' | 'weekly';
  };
  // Schedule/availability (for caregivers)
  availability?: {
    regularSchedule?: {
      monday?: { start: string; end: string };
      tuesday?: { start: string; end: string };
      wednesday?: { start: string; end: string };
      thursday?: { start: string; end: string };
      friday?: { start: string; end: string };
      saturday?: { start: string; end: string };
      sunday?: { start: string; end: string };
    };
    blackoutDates?: string[]; // ISO dates when unavailable
    preferredNotice: number; // Hours of notice needed
  };
  createdAt: string;
  updatedAt: string;
  invitedAt?: string;
  joinedAt?: string;
}

export interface CaregiverProfile extends FamilyMemberProfile {
  role: 'family_caregiver' | 'service_provider';
  caregiverType: CaregiverType;
  // Caregiver-specific info
  caregiverInfo: {
    hourlyRate?: number;
    isLiveIn: boolean;
    yearsExperience: number;
    ageRangePreference: string; // "0-2", "3-5", etc.
    specializations: CaregiverSpecialization[]; // New specializations system
    languages: string[];
    // Credentials
    backgroundCheck: boolean;
    backgroundCheckDate?: string;
    cprCertified: boolean;
    cprExpirationDate?: string;
    references: Array<{
      name: string;
      relationship: string;
      phone?: string;
      email?: string;
    }>;

    // For independent/professional caregivers
    businessLicense?: string;
    insurance?: string;
    bondedAndInsured: boolean;
    isIndependent: boolean; // Whether they serve multiple families
    // Emergency info they need access to
    allowedToPickup: string[]; // Child IDs they can pick up
    medicalInfoAccess: boolean;
    emergencyProtocols: string[];
  };
  // If they're connected from a Provider Tenant
  providerTenantId?: string;
  serviceAgreement?: {
    startDate: string;
    endDate?: string;
    terms: string;
    rateAgreement: string;
  };
}

export interface ChildProfile {
  id: string;
  familyId: string;
  // Basic info
  firstName: string;
  lastName: string;
  birthDate: string;
  avatar?: string;
  // Care info
  medicalInfo: {
    allergies: string[];
    medications: Array<{
      name: string;
      dosage: string;
      frequency: string;
      instructions: string;
    }>;
    medicalConditions: string[];
    doctorInfo: {
      pediatrician: string;
      phone: string;
      address?: string;
    };
    emergencyContacts: Array<{
      name: string;
      relationship: string;
      phone: string;
      isPrimary: boolean;
    }>;
    insurance: {
      provider: string;
      policyNumber: string;
      groupNumber?: string;
    };
  };
  // Care preferences
  careInstructions: {
    bedtimeRoutine: string;
    mealPreferences: string[];
    behaviorNotes: string;
    comfortItems: string[];
    restrictions: string[];
  };
  // Authorized caregivers
  authorizedCaregivers: string[]; // FamilyMemberProfile IDs who can care for this child
  // School/activities
  school?: {
    name: string;
    address: string;
    phone: string;
    emergencyContact: string;
  };
  activities: Array<{
    name: string;
    schedule: string;
    location: string;
    contact?: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

// Helper functions for family role management
export function getDefaultPermissions(role: FamilyMemberRole) {
  const permissionMap: Record<FamilyMemberRole, FamilyMemberProfile['permissions']> = {
    primary_parent: {
      canViewSchedules: true,
      canEditSchedules: true,
      canPickupChildren: true,
      canMakeDecisions: true,
      canViewFinances: true,
      canInviteMembers: true,
      canAccessEmergencyInfo: true,
      canReceiveNotifications: true,
    },
    co_parent: {
      canViewSchedules: true,
      canEditSchedules: true,
      canPickupChildren: true,
      canMakeDecisions: true, // Can be customized per family
      canViewFinances: false, // Usually false for ex-spouse
      canInviteMembers: false,
      canAccessEmergencyInfo: true,
      canReceiveNotifications: true,
    },
    extended_family: {
      canViewSchedules: true,
      canEditSchedules: false,
      canPickupChildren: false, // Can be customized
      canMakeDecisions: false,
      canViewFinances: false,
      canInviteMembers: false,
      canAccessEmergencyInfo: true,
      canReceiveNotifications: false,
    },
    child: {
      canViewSchedules: false, // Depends on age
      canEditSchedules: false,
      canPickupChildren: false,
      canMakeDecisions: false,
      canViewFinances: false,
      canInviteMembers: false,
      canAccessEmergencyInfo: false,
      canReceiveNotifications: false,
    },
    family_caregiver: {
      canViewSchedules: true,
      canEditSchedules: false, // Usually just view their assignments
      canPickupChildren: true, // When authorized
      canMakeDecisions: false, // Emergency decisions only
      canViewFinances: false,
      canInviteMembers: false,
      canAccessEmergencyInfo: true, // Critical for safety
      canReceiveNotifications: true,
    },
    service_provider: {
      canViewSchedules: true, // Just their bookings
      canEditSchedules: false,
      canPickupChildren: false, // Case by case
      canMakeDecisions: false,
      canViewFinances: false,
      canInviteMembers: false,
      canAccessEmergencyInfo: true, // Limited emergency info
      canReceiveNotifications: true,
    },
    emergency_contact: {
      canViewSchedules: false,
      canEditSchedules: false,
      canPickupChildren: false,
      canMakeDecisions: false,
      canViewFinances: false,
      canInviteMembers: false,
      canAccessEmergencyInfo: true,
      canReceiveNotifications: true, // Emergency only
    },
  };
  return permissionMap[role];
}

export function canCareForChild(
  caregiver: FamilyMemberProfile | CaregiverProfile, 
  child: ChildProfile
): boolean {
  // Check if caregiver is authorized for this child
  if (!child.authorizedCaregivers.includes(caregiver.id)) {
    return false;
  }
  // Check if caregiver has pickup permissions
  if (!caregiver.permissions.canPickupChildren) {
    return false;
  }
  // For caregiver profiles, check specific authorization
  if ('caregiverInfo' in caregiver) {
    return caregiver.caregiverInfo.allowedToPickup.includes(child.id);
  }
  return true;
}

export function getFamilyHierarchy(members: FamilyMemberProfile[]) {
  const hierarchy = {
    primaryParents: members.filter(m => m.role === 'primary_parent'),
    coParents: members.filter(m => m.role === 'co_parent'),
    children: members.filter(m => m.role === 'child'),
    familyCaregivers: members.filter(m => m.role === 'family_caregiver'),
    extendedFamily: members.filter(m => m.role === 'extended_family'),
    serviceProviders: members.filter(m => m.role === 'service_provider'),
    emergencyContacts: members.filter(m => m.role === 'emergency_contact'),
  };
  return hierarchy;
}