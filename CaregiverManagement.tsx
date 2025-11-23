import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, Button, Avatar, colors, typography } from '@/components/ui';
import { CaregiverProfile, FamilyMemberProfile, CaregiverType, CaregiverSpecialization } from '@/lib/family-structure';

interface CaregiverManagementProps {
  familyId: string;
  caregivers: CaregiverProfile[];
  onAddCaregiver: (type: CaregiverType) => void;
  onEditCaregiver: (caregiverId: string) => void;
  onRemoveCaregiver: (caregiverId: string) => void;
}

export function CaregiverManagement({
  familyId,
  caregivers,
  onAddCaregiver,
  onEditCaregiver,
  onRemoveCaregiver
}: CaregiverManagementProps) {
  const [activeTab, setActiveTab] = useState<'family' | 'professional'>('family');

  const familyCaregivers = caregivers.filter(c => 
    c.role === 'family_caregiver' && 
    ['nanny', 'babysitter', 'family_friend', 'extended_family'].includes(c.caregiverType)
  );

  const professionalCaregivers = caregivers.filter(c => 
    c.role === 'service_provider' || 
    c.caregiverInfo.isIndependent // Independent caregivers serving multiple families
  );

  const getCaregiverIcon = (type: CaregiverType) => {
    switch (type) {
      case 'nanny':
        return 'person-outline';
      case 'babysitter':
        return 'moon-outline';
      case 'family_friend':
        return 'people-outline';
      case 'extended_family':
        return 'heart-outline';
      case 'emergency':
        return 'medical-outline';
      default:
        return 'person-outline';
    }
  };

  const getCaregiverTypeColor = (type: CaregiverType) => {
    switch (type) {
      case 'nanny':
        return colors.primary[500];
      case 'babysitter':
        return colors.secondary[500];
      case 'family_friend':
        return colors.semantic.success;
      case 'extended_family':
        return colors.semantic.warning;
      case 'emergency':
        return colors.semantic.error;
      default:
        return colors.neutral[500];
    }
  };

  const getSpecializationColor = (specialization: CaregiverSpecialization) => {
    // Color code different types of specializations
    const colorMap: Record<string, string> = {
      'newborn_care': colors.accent.pink || colors.semantic.error,
      'special_needs': colors.accent.purple || colors.secondary[600],
      'overnight_care': colors.primary[600],
      'school_transport': colors.semantic.warning,
      'meal_prep': colors.semantic.success,
      'light_housekeeping': colors.neutral[600],
      'homework_help': colors.secondary[500],
      'multiple_children': colors.primary[500],
      'pets_comfortable': colors.semantic.success,
      'bilingual': colors.accent.purple || colors.secondary[600],
      'first_aid': colors.semantic.error,
      'swimming': colors.primary[400],
      'driving': colors.neutral[700],
      'flexible_schedule': colors.semantic.warning,
      'long_term': colors.semantic.success,
      'part_time': colors.neutral[600],
      'full_time': colors.primary[500],
    };

    return colorMap[specialization] || colors.neutral[500];
  };

  const getSpecializationLabel = (specialization: CaregiverSpecialization) => {
    const labelMap: Record<CaregiverSpecialization, string> = {
      'newborn_care': 'Newborn Care',
      'special_needs': 'Special Needs',
      'overnight_care': 'Overnight Care',
      'school_transport': 'School Transport',
      'meal_prep': 'Meal Prep',
      'light_housekeeping': 'Light Housekeeping',
      'homework_help': 'Homework Help',
      'multiple_children': '3+ Children',
      'pets_comfortable': 'Pet Friendly',
      'bilingual': 'Bilingual',
      'first_aid': 'First Aid',
      'swimming': 'Swimming',
      'driving': 'Drives',
      'flexible_schedule': 'Flexible',
      'long_term': 'Long-term',
      'part_time': 'Part-time',
      'full_time': 'Full-time',
    };

    return labelMap[specialization];
  };

  return (
    <View className="flex-1">
      {/* Tab Header */}
      <View className="flex-row mb-6">
        <View className="flex-1 flex-row bg-gray-100 rounded-lg p-1">
          <TouchableOpacity
            onPress={() => setActiveTab('family')}
            style={{
              flex: 1,
              paddingVertical: 8,
              paddingHorizontal: 12,
              backgroundColor: activeTab === 'family' ? colors.neutral[0] : 'transparent',
              borderRadius: 6,
              alignItems: 'center',
            }}
            activeOpacity={0.7}
          >
            <Text 
              style={{
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.medium,
                color: activeTab === 'family' ? colors.neutral[900] : colors.neutral[600],
              }}
            >
              Family Caregivers ({familyCaregivers.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('professional')}
            style={{
              flex: 1,
              paddingVertical: 8,
              paddingHorizontal: 12,
              backgroundColor: activeTab === 'professional' ? colors.neutral[0] : 'transparent',
              borderRadius: 6,
              alignItems: 'center',
            }}
            activeOpacity={0.7}
          >
            <Text 
              style={{
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.medium,
                color: activeTab === 'professional' ? colors.neutral[900] : colors.neutral[600],
              }}
            >
              Professional Services ({professionalCaregivers.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1">
        {activeTab === 'family' && (
          <View>
            {/* Family Caregivers Section */}
            <View className="mb-6">
              <Text 
                style={{
                  fontSize: typography.fontSize.lg,
                  fontWeight: typography.fontWeight.semibold,
                  color: colors.neutral[900],
                  marginBottom: 12,
                }}
              >
                Your Trusted Caregivers
              </Text>
              <Text 
                style={{
                  fontSize: typography.fontSize.sm,
                  color: colors.neutral[600],
                  marginBottom: 16,
                }}
              >
                Nannies, babysitters, friends, and family members you trust with your children.
              </Text>

              {familyCaregivers.length > 0 ? (
                familyCaregivers.map(caregiver => (
                  <CaregiverCard
                    key={caregiver.id}
                    caregiver={caregiver}
                    onEdit={() => onEditCaregiver(caregiver.id)}
                    onRemove={() => onRemoveCaregiver(caregiver.id)}
                  />
                ))
              ) : (
                <Card className="text-center py-8">
                  <Ionicons 
                    name="people-outline" 
                    size={48} 
                    color={colors.neutral[400]} 
                    style={{ alignSelf: 'center', marginBottom: 16 }}
                  />
                  <Text 
                    style={{
                      fontSize: typography.fontSize.base,
                      color: colors.neutral[600],
                      textAlign: 'center',
                      marginBottom: 16,
                    }}
                  >
                    No family caregivers added yet
                  </Text>
                </Card>
              )}
            </View>

            {/* Add Family Caregiver Options */}
            <View className="mb-8">
              <Text 
                style={{
                  fontSize: typography.fontSize.base,
                  fontWeight: typography.fontWeight.medium,
                  color: colors.neutral[700],
                  marginBottom: 12,
                }}
              >
                Add Trusted Caregiver
              </Text>
              <View className="flex-row flex-wrap">
                {[
                  { type: 'nanny' as CaregiverType, label: 'Nanny', description: 'Professional caregiver (family or independent)' },
                  { type: 'babysitter' as CaregiverType, label: 'Babysitter', description: 'Occasional evening/weekend sitter' },
                  { type: 'family_friend' as CaregiverType, label: 'Friend/Neighbor', description: 'Trusted friend who helps out' },
                  { type: 'extended_family' as CaregiverType, label: 'Family Member', description: 'Grandparent, aunt, uncle, etc.' },
                ].map(option => (
                  <TouchableOpacity
                    key={option.type}
                    onPress={() => onAddCaregiver(option.type)}
                    style={{
                      width: '48%',
                      marginBottom: 12,
                      marginRight: '4%',
                    }}
                    activeOpacity={0.7}
                  >
                    <Card style={{ padding: 16 }}>
                      <View className="flex-row items-center mb-2">
                        <View style={{
                          width: 32,
                          height: 32,
                          backgroundColor: getCaregiverTypeColor(option.type) + '20',
                          borderRadius: 16,
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginRight: 8,
                        }}>
                          <Ionicons 
                            name={getCaregiverIcon(option.type) as any} 
                            size={18} 
                            color={getCaregiverTypeColor(option.type)} 
                          />
                        </View>
                        <Text 
                          style={{
                            fontSize: typography.fontSize.sm,
                            fontWeight: typography.fontWeight.medium,
                            color: colors.neutral[900],
                          }}
                        >
                          {option.label}
                        </Text>
                      </View>
                      <Text 
                        style={{
                          fontSize: typography.fontSize.xs,
                          color: colors.neutral[600],
                        }}
                      >
                        {option.description}
                      </Text>
                    </Card>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        )}

        {activeTab === 'professional' && (
          <View>
            {/* Professional Services Section */}
            <View className="mb-6">
              <Text 
                style={{
                  fontSize: typography.fontSize.lg,
                  fontWeight: typography.fontWeight.semibold,
                  color: colors.neutral[900],
                  marginBottom: 12,
                }}
              >
                Professional Caregiver Services
              </Text>
              <Text 
                style={{
                  fontSize: typography.fontSize.sm,
                  color: colors.neutral[600],
                  marginBottom: 16,
                }}
              >
                Connect with professional nannies and sitters who run their own businesses and serve multiple families.
              </Text>

              {professionalCaregivers.length > 0 ? (
                professionalCaregivers.map(caregiver => (
                  <CaregiverCard
                    key={caregiver.id}
                    caregiver={caregiver}
                    onEdit={() => onEditCaregiver(caregiver.id)}
                    onRemove={() => onRemoveCaregiver(caregiver.id)}
                  />
                ))
              ) : (
                <Card className="text-center py-8">
                  <Ionicons 
                    name="briefcase-outline" 
                    size={48} 
                    color={colors.neutral[400]} 
                    style={{ alignSelf: 'center', marginBottom: 16 }}
                  />
                  <Text 
                    style={{
                      fontSize: typography.fontSize.base,
                      color: colors.neutral[600],
                      textAlign: 'center',
                      marginBottom: 16,
                    }}
                  >
                    No professional services connected yet
                  </Text>
                  <Button variant="outline" onPress={() => {}}>
                    Browse Professional Caregivers
                  </Button>
                </Card>
              )}
            </View>

            {/* Connect Professional Services */}
            <View className="mb-8">
              <Text 
                style={{
                  fontSize: typography.fontSize.base,
                  fontWeight: typography.fontWeight.medium,
                  color: colors.neutral[700],
                  marginBottom: 12,
                }}
              >
                Find Professional Services
              </Text>
              <Card style={{ padding: 16, backgroundColor: colors.primary[50] }}>
                <View className="flex-row items-center mb-3">
                  <Ionicons name="search" size={20} color={colors.primary[600]} />
                  <Text 
                    style={{
                      marginLeft: 8,
                      fontSize: typography.fontSize.base,
                      fontWeight: typography.fontWeight.medium,
                      color: colors.neutral[900],
                    }}
                  >
                    Discover Professional Caregivers
                  </Text>
                </View>
                <Text 
                  style={{
                    fontSize: typography.fontSize.sm,
                    color: colors.neutral[600],
                    marginBottom: 12,
                  }}
                >
                  Find independent nannies and specialized caregivers who serve multiple families in your area.
                </Text>
                <Button onPress={() => {}}>
                  Browse Discover Tab →
                </Button>
              </Card>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

interface CaregiverCardProps {
  caregiver: CaregiverProfile;
  onEdit: () => void;
  onRemove: () => void;
}

function CaregiverCard({ caregiver, onEdit, onRemove }: CaregiverCardProps) {
  const getCaregiverIcon = (type: CaregiverType) => {
    switch (type) {
      case 'nanny':
        return 'person-outline';
      case 'babysitter':
        return 'moon-outline';
      case 'family_friend':
        return 'people-outline';
      case 'extended_family':
        return 'heart-outline';
      case 'emergency':
        return 'medical-outline';
      default:
        return 'person-outline';
    }
  };

  const getCaregiverTypeColor = (type: CaregiverType) => {
    switch (type) {
      case 'nanny':
        return colors.primary[500];
      case 'babysitter':
        return colors.secondary[500];
      case 'family_friend':
        return colors.semantic.success;
      case 'extended_family':
        return colors.semantic.warning;
      case 'emergency':
        return colors.semantic.error;
      default:
        return colors.neutral[500];
    }
  };

  const getSpecializationColor = (specialization: CaregiverSpecialization) => {
    const colorMap: Record<string, string> = {
      'newborn_care': colors.accent.pink || colors.semantic.error,
      'special_needs': colors.accent.purple || colors.secondary[600],
      'overnight_care': colors.primary[600],
      'school_transport': colors.semantic.warning,
      'meal_prep': colors.semantic.success,
      'light_housekeeping': colors.neutral[600],
      'homework_help': colors.secondary[500],
      'multiple_children': colors.primary[500],
      'pets_comfortable': colors.semantic.success,
      'bilingual': colors.accent.purple || colors.secondary[600],
      'first_aid': colors.semantic.error,
      'swimming': colors.primary[400],
      'driving': colors.neutral[700],
      'flexible_schedule': colors.semantic.warning,
      'long_term': colors.semantic.success,
      'part_time': colors.neutral[600],
      'full_time': colors.primary[500],
    };

    return colorMap[specialization] || colors.neutral[500];
  };

  const getSpecializationLabel = (specialization: CaregiverSpecialization) => {
    const labelMap: Record<CaregiverSpecialization, string> = {
      'newborn_care': 'Newborn Care',
      'special_needs': 'Special Needs',
      'overnight_care': 'Overnight Care',
      'school_transport': 'School Transport',
      'meal_prep': 'Meal Prep',
      'light_housekeeping': 'Light Housekeeping',
      'homework_help': 'Homework Help',
      'multiple_children': '3+ Children',
      'pets_comfortable': 'Pet Friendly',
      'bilingual': 'Bilingual',
      'first_aid': 'First Aid',
      'swimming': 'Swimming',
      'driving': 'Drives',
      'flexible_schedule': 'Flexible',
      'long_term': 'Long-term',
      'part_time': 'Part-time',
      'full_time': 'Full-time',
    };

    return labelMap[specialization];
  };

  return (
    <Card className="mb-3">
      <View className="flex-row items-start justify-between">
        <View className="flex-row items-start flex-1">
          <View style={{
            width: 48,
            height: 48,
            backgroundColor: getCaregiverTypeColor(caregiver.caregiverType) + '20',
            borderRadius: 24,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12,
          }}>
            <Ionicons 
              name={getCaregiverIcon(caregiver.caregiverType) as any} 
              size={24} 
              color={getCaregiverTypeColor(caregiver.caregiverType)} 
            />
          </View>
          <View className="flex-1">
            <View className="flex-row items-center mb-2">
              <Text 
                style={{
                  fontSize: typography.fontSize.base,
                  fontWeight: typography.fontWeight.semibold,
                  color: colors.neutral[900],
                }}
              >
                {caregiver.firstName} {caregiver.lastName}
              </Text>
              <Badge 
                size="sm" 
                style={{ 
                  marginLeft: 8,
                  backgroundColor: getCaregiverTypeColor(caregiver.caregiverType) + '20',
                }}
              >
                {caregiver.caregiverType.replace('_', ' ')}
              </Badge>
              {caregiver.caregiverInfo.isIndependent && (
                <Badge 
                  size="sm" 
                  style={{ 
                    marginLeft: 4,
                    backgroundColor: colors.primary[100],
                  }}
                >
                  Independent
                </Badge>
              )}
            </View>
            <Text 
              style={{
                fontSize: typography.fontSize.sm,
                color: colors.neutral[600],
                marginBottom: 8,
              }}
            >
              {caregiver.relationshipToChildren}
            </Text>

            {/* Credentials and basic info */}
            <View className="flex-row flex-wrap mb-2">
              {caregiver.caregiverInfo.backgroundCheck && (
                <Badge size="sm" color="green" style={{ marginRight: 6, marginBottom: 4 }}>
                  Background Check
                </Badge>
              )}
              {caregiver.caregiverInfo.cprCertified && (
                <Badge size="sm" color="red" style={{ marginRight: 6, marginBottom: 4 }}>
                  CPR Certified
                </Badge>
              )}
              {caregiver.caregiverInfo.yearsExperience > 0 && (
                <Badge size="sm" color="blue" style={{ marginRight: 6, marginBottom: 4 }}>
                  {caregiver.caregiverInfo.yearsExperience} years exp.
                </Badge>
              )}
            </View>

            {/* Specializations */}
            {caregiver.caregiverInfo.specializations && caregiver.caregiverInfo.specializations.length > 0 && (
              <View className="flex-row flex-wrap mb-2">
                {caregiver.caregiverInfo.specializations.slice(0, 4).map((specialization, index) => (
                  <Badge 
                    key={specialization}
                    size="sm" 
                    style={{ 
                      marginRight: 6, 
                      marginBottom: 4,
                      backgroundColor: getSpecializationColor(specialization) + '20',
                      borderColor: getSpecializationColor(specialization),
                    }}
                  >
                    {getSpecializationLabel(specialization)}
                  </Badge>
                ))}
                {caregiver.caregiverInfo.specializations.length > 4 && (
                  <Badge size="sm" color="gray" style={{ marginBottom: 4 }}>
                    +{caregiver.caregiverInfo.specializations.length - 4} more
                  </Badge>
                )}
              </View>
            )}

            {caregiver.caregiverInfo.hourlyRate && (
              <Text 
                style={{
                  fontSize: typography.fontSize.sm,
                  color: colors.semantic.success,
                  fontWeight: typography.fontWeight.medium,
                }}
              >
                ${caregiver.caregiverInfo.hourlyRate}/hour
              </Text>
            )}
          </View>
        </View>

        <View className="flex-row">
          <TouchableOpacity
            onPress={onEdit}
            style={{
              padding: 8,
              marginRight: 4,
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="create-outline" size={18} color={colors.neutral[600]} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onRemove}
            style={{
              padding: 8,
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={18} color={colors.semantic.error} />
          </TouchableOpacity>
        </View>
      </View>
    </Card>
  );
}