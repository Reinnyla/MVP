import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { usePods } from '@/hooks/usePods';
import { useFamilies } from '@/hooks/useFamilies';

interface CreatePodFlowProps {
  visible: boolean;
  onClose: () => void;
  onSuccess?: (podId: string) => void;
}

type Step = 'basics' | 'sessions' | 'membership' | 'pledge' | 'review';

const POD_TYPES = [
  { id: 'date-night', label: 'Date Night Rotation', icon: '🌙', description: 'Parents take turns watching all kids for date nights' },
  { id: 'after-school', label: 'After-School Play', icon: '🎒', description: 'Rotating after-school care and activities' },
  { id: 'carpool', label: 'Carpool Rotation', icon: '🚗', description: 'Families rotate driving kids to activities or school' },
  { id: 'multi-use', label: 'Multi-Use', icon: '🔄', description: 'Multiple rotation options in the pod' },
  { id: 'custom', label: 'Custom', icon: '✨', description: 'Create your own rotation' },
];

const SESSION_TYPES = [
  { id: 'date-night', label: 'Date Night', icon: '🌙' },
  { id: 'after-school-care', label: 'After School Care', icon: '🎒' },
  { id: 'park-walk', label: 'Park Walk', icon: '🚶‍♀️' },
  { id: 'custom', label: 'Custom', icon: '✨' },
];

const FREQUENCIES = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'biweekly', label: 'Bi-weekly' },
  { id: 'monthly', label: 'Monthly' },
];

const AGE_RANGES = [
  { id: '0-2', label: '0-2 years' },
  { id: '3-5', label: '3-5 years' },
  { id: '6-9', label: '6-9 years' },
  { id: '10-12', label: '10-12 years' },
  { id: '13+', label: '13+ years' },
];

const DAYS_OF_WEEK = [
  { id: 0, label: 'Sun', full: 'Sunday' },
  { id: 1, label: 'Mon', full: 'Monday' },
  { id: 2, label: 'Tue', full: 'Tuesday' },
  { id: 3, label: 'Wed', full: 'Wednesday' },
  { id: 4, label: 'Thu', full: 'Thursday' },
  { id: 5, label: 'Fri', full: 'Friday' },
  { id: 6, label: 'Sat', full: 'Saturday' },
];

const SHARED_VALUES = [
  'Respect', 'Safety', 'Reliability', 'Flexibility', 'Community', 
  'Outdoor Play', 'Screen Time Limits', 'Healthy Eating', 'Creative Expression',
  'Educational Focus', 'Cultural Diversity', 'Environmental Awareness'
];

export default function CreatePodFlow({ visible, onClose, onSuccess }: CreatePodFlowProps) {
  const [currentStep, setCurrentStep] = useState<Step>('basics');
  const [loading, setLoading] = useState(false);
  const { createPod } = usePods();
  const { family: userFamily } = useFamilies();

  // Form state
  const [podBasics, setPodBasics] = useState({
    name: '',
    podType: '',
    description: '',
    location: '',
    anchorSpot: '',
    visibility: 'discoverable' as 'private' | 'invite-link' | 'discoverable',
  });

  const [sessions, setSessions] = useState([
    {
      id: '1',
      session_type: '',
      name: '',
      frequency: 'weekly' as 'daily' | 'weekly' | 'biweekly' | 'monthly',
      days_of_week: [] as number[],
      start_time: '09:00',
      end_time: '17:00',
      duration_minutes: 480,
      max_kids_per_host: 4,
      sitter_required: false,
      co_hosts_allowed: true,
      rotation_style: 'host-rotation' as 'host-rotation' | 'sitter-supported' | 'organizer-rotation',
    }
  ]);

  const [membershipRules, setMembershipRules] = useState({
    age_ranges: [] as string[],
    max_families: 4,
    requires_playdate: true,
    trial_period_days: 21,
  });

  const [pledgeData, setPledgeData] = useState({
    shared_values: [] as string[],
    expectations: {
      discipline_style: [] as string[],
      food_preferences: [] as string[],
      screen_time_approach: [] as string[],
      communication_preferences: [] as string[],
    },
    commitment_statement: "We're building a pod to support each other with care, play, and connection.",
  });

  const resetForm = () => {
    setCurrentStep('basics');
    setPodBasics({
      name: '',
      podType: '',
      description: '',
      location: '',
      anchorSpot: '',
      visibility: 'discoverable',
    });
    setSessions([{
      id: '1',
      session_type: '',
      name: '',
      frequency: 'weekly',
      days_of_week: [],
      start_time: '09:00',
      end_time: '17:00',
      duration_minutes: 480,
      max_kids_per_host: 4,
      sitter_required: false,
      co_hosts_allowed: true,
      rotation_style: 'host-rotation',
    }]);
    setMembershipRules({
      age_ranges: [],
      max_families: 4,
      requires_playdate: true,
      trial_period_days: 21,
    });
    setPledgeData({
      shared_values: [],
      expectations: {
        discipline_style: [],
        food_preferences: [],
        screen_time_approach: [],
        communication_preferences: [],
      },
      commitment_statement: "We're building a pod to support each other with care, play, and connection.",
    });
  };

  const handleCreatePod = async () => {
    setLoading(true);
    try {
      console.log('🚀 Creating Shared Rhythm Pod with data:', {
        podBasics,
        sessions,
        membershipRules,
        pledgeData,
      });

      const result = await createPod({
        name: podBasics.name,
        description: podBasics.description,
        pod_type: podBasics.podType as any,
        location: podBasics.location,
        anchor_spot: podBasics.anchorSpot,
        visibility: podBasics.visibility,
        max_families: membershipRules.max_families,
        requires_playdate: membershipRules.requires_playdate,
        trial_period_days: membershipRules.trial_period_days,
        age_ranges: membershipRules.age_ranges,
        sessions: sessions.map(s => ({
          id: undefined,
          session_type: s.session_type,
          name: s.name,
          frequency: s.frequency,
          start_time: s.start_time,
          end_time: s.end_time,
        })),
      });

      if (result.success && result.pod) {
        console.log('✅ Pod created successfully:', result.pod.id);
        resetForm();
        onSuccess?.(result.pod.id);
        onClose();
        Alert.alert(
          'Pod Created! 🎉',
          `${result.pod.name} has been created. You'll need to sign the family pledge before the pod goes live.`,
          [{ text: 'Got it!', style: 'default' }]
        );
      }
    } catch (error) {
      console.error('❌ Error creating pod:', error);
      Alert.alert(
        'Creation Failed',
        'There was an error creating your pod. Please try again.',
        [{ text: 'OK', style: 'default' }]
      );
    } finally {
      setLoading(false);
    }
  };

  const addSession = () => {
    setSessions([...sessions, {
      id: Date.now().toString(),
      session_type: '',
      name: '',
      frequency: 'weekly',
      days_of_week: [],
      start_time: '09:00',
      end_time: '17:00',
      duration_minutes: 480,
      max_kids_per_host: 4,
      sitter_required: false,
      co_hosts_allowed: true,
      rotation_style: 'host-rotation',
    }]);
  };

  const removeSession = (id: string) => {
    setSessions(sessions.filter(s => s.id !== id));
  };

  const updateSession = (id: string, updates: Partial<typeof sessions[0]>) => {
    setSessions(sessions.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const toggleAgeRange = (ageRange: string) => {
    const newRanges = membershipRules.age_ranges.includes(ageRange)
      ? membershipRules.age_ranges.filter(r => r !== ageRange)
      : [...membershipRules.age_ranges, ageRange];
    setMembershipRules({ ...membershipRules, age_ranges: newRanges });
  };

  const toggleSharedValue = (value: string) => {
    const newValues = pledgeData.shared_values.includes(value)
      ? pledgeData.shared_values.filter(v => v !== value)
      : [...pledgeData.shared_values, value];
    setPledgeData({ ...pledgeData, shared_values: newValues });
  };

  const canProceed = (step: Step): boolean => {
    switch (step) {
      case 'basics':
        return !!(podBasics.name && podBasics.podType && podBasics.location);
      case 'sessions':
        return sessions.every(s => s.session_type && s.name && s.days_of_week.length > 0);
      case 'membership':
        return membershipRules.age_ranges.length > 0;
      case 'pledge':
        return pledgeData.shared_values.length >= 3;
      default:
        return true;
    }
  };

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
        {/* Header */}
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: '#FFFFFF',
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
        }}>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#6B7280" />
          </TouchableOpacity>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
          }}>
            Create Shared Rhythm Pod
          </Text>
          <TouchableOpacity
            onPress={currentStep === 'review' ? handleCreatePod : () => {}}
            disabled={!canProceed(currentStep) || loading}
            style={{
              backgroundColor: canProceed(currentStep) && currentStep === 'review' ? '#10B981' : 'transparent',
              paddingHorizontal: 16,
              paddingVertical: 6,
              borderRadius: 16,
              opacity: loading ? 0.5 : 1,
            }}
          >
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: canProceed(currentStep) && currentStep === 'review' ? '#FFFFFF' : '#6B7280',
            }}>
              {loading ? 'Creating...' : currentStep === 'review' ? 'Create' : ''}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Progress Indicator */}
        <View style={{
          flexDirection: 'row',
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: '#FFFFFF',
        }}>
          {['basics', 'sessions', 'membership', 'pledge', 'review'].map((step, index) => (
            <View key={step} style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
              <View style={{
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: currentStep === step ? '#10B981' : 
                  ['basics', 'sessions', 'membership', 'pledge', 'review'].indexOf(currentStep) > index ? '#10B981' : '#E5E7EB',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Text style={{
                  fontSize: 12,
                  fontWeight: 'bold',
                  color: currentStep === step || ['basics', 'sessions', 'membership', 'pledge', 'review'].indexOf(currentStep) > index ? '#FFFFFF' : '#9CA3AF',
                }}>
                  {index + 1}
                </Text>
              </View>
              {index < 4 && (
                <View style={{
                  flex: 1,
                  height: 2,
                  backgroundColor: ['basics', 'sessions', 'membership', 'pledge', 'review'].indexOf(currentStep) > index ? '#10B981' : '#E5E7EB',
                  marginHorizontal: 8,
                }} />
              )}
            </View>
          ))}
        </View>

        <ScrollView style={{ flex: 1 }}>
          <View style={{ padding: 16 }}>
            {/* Step Content */}
            {currentStep === 'basics' && (
              <BasicsStep
                data={podBasics}
                onChange={setPodBasics}
                onNext={() => setCurrentStep('sessions')}
                canProceed={canProceed('basics')}
              />
            )}

            {currentStep === 'sessions' && (
              <SessionsStep
                sessions={sessions}
                onUpdateSession={updateSession}
                onAddSession={addSession}
                onRemoveSession={removeSession}
                onNext={() => setCurrentStep('membership')}
                onBack={() => setCurrentStep('basics')}
                canProceed={canProceed('sessions')}
              />
            )}

            {currentStep === 'membership' && (
              <MembershipStep
                data={membershipRules}
                onToggleAgeRange={toggleAgeRange}
                onChange={setMembershipRules}
                onNext={() => setCurrentStep('pledge')}
                onBack={() => setCurrentStep('sessions')}
                canProceed={canProceed('membership')}
              />
            )}

            {currentStep === 'pledge' && (
              <PledgeStep
                data={pledgeData}
                onToggleSharedValue={toggleSharedValue}
                onChange={setPledgeData}
                onNext={() => setCurrentStep('review')}
                onBack={() => setCurrentStep('membership')}
                canProceed={canProceed('pledge')}
              />
            )}

            {currentStep === 'review' && (
              <ReviewStep
                podBasics={podBasics}
                sessions={sessions}
                membershipRules={membershipRules}
                pledgeData={pledgeData}
                onBack={() => setCurrentStep('pledge')}
                onEdit={(step) => setCurrentStep(step)}
              />
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

// Basics Step Component
const BasicsStep = ({ data, onChange, onNext, canProceed }: any) => (
  <View>
    <Text style={{
      fontSize: 24,
      fontWeight: 'bold',
      color: '#111827',
      marginBottom: 8,
    }}>
      Pod Basics
    </Text>
    <Text style={{
      fontSize: 16,
      color: '#6B7280',
      marginBottom: 24,
    }}>
      Let's start with the fundamentals of your Shared Rhythm Pod.
    </Text>

    {/* Pod Name */}
    <View style={{ marginBottom: 24 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
      }}>
        Pod Name *
      </Text>
      <TextInput
        style={{
          backgroundColor: '#FFFFFF',
          borderWidth: 1,
          borderColor: '#E5E7EB',
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: 12,
          fontSize: 16,
          color: '#111827',
        }}
        value={data.name}
        onChangeText={(text) => onChange({ ...data, name: text })}
        placeholder="e.g., Sunset Park Date Night Crew"
        placeholderTextColor="#9CA3AF"
      />
    </View>

    {/* Pod Type */}
    <View style={{ marginBottom: 24 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 12,
      }}>
        Pod Type / Purpose *
      </Text>
      {POD_TYPES.map((type) => (
        <TouchableOpacity
          key={type.id}
          onPress={() => onChange({ ...data, podType: type.id })}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            borderWidth: 2,
            borderColor: data.podType === type.id ? '#10B981' : '#E5E7EB',
            borderRadius: 12,
            padding: 16,
            marginBottom: 8,
          }}
        >
          <Text style={{ fontSize: 24, marginRight: 12 }}>{type.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: '#111827',
              marginBottom: 2,
            }}>
              {type.label}
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#6B7280',
            }}>
              {type.description}
            </Text>
          </View>
          {data.podType === type.id && (
            <Ionicons name="checkmark-circle" size={24} color="#10B981" />
          )}
        </TouchableOpacity>
      ))}
    </View>

    {/* Description */}
    <View style={{ marginBottom: 24 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
      }}>
        Description
      </Text>
      <TextInput
        style={{
          backgroundColor: '#FFFFFF',
          borderWidth: 1,
          borderColor: '#E5E7EB',
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: 12,
          fontSize: 16,
          color: '#111827',
          height: 100,
          textAlignVertical: 'top',
        }}
        value={data.description}
        onChangeText={(text) => onChange({ ...data, description: text })}
        placeholder="Tell families what this pod is all about..."
        placeholderTextColor="#9CA3AF"
        multiline
      />
    </View>

    {/* Location */}
    <View style={{ marginBottom: 24 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
      }}>
        Location *
      </Text>
      <TextInput
        style={{
          backgroundColor: '#FFFFFF',
          borderWidth: 1,
          borderColor: '#E5E7EB',
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: 12,
          fontSize: 16,
          color: '#111827',
        }}
        value={data.location}
        onChangeText={(text) => onChange({ ...data, location: text })}
        placeholder="e.g., South Austin, TX"
        placeholderTextColor="#9CA3AF"
      />
    </View>

    {/* Anchor Spot */}
    <View style={{ marginBottom: 24 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
      }}>
        Anchor Spot (Optional)
      </Text>
      <TextInput
        style={{
          backgroundColor: '#FFFFFF',
          borderWidth: 1,
          borderColor: '#E5E7EB',
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: 12,
          fontSize: 16,
          color: '#111827',
        }}
        value={data.anchorSpot}
        onChangeText={(text) => onChange({ ...data, anchorSpot: text })}
        placeholder="e.g., Sunset Valley Elementary, Zilker Park"
        placeholderTextColor="#9CA3AF"
      />
      <Text style={{
        fontSize: 12,
        color: '#6B7280',
        marginTop: 4,
      }}>
        A central location like a school, park, or community center
      </Text>
    </View>

    {/* Visibility */}
    <View style={{ marginBottom: 32 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 12,
      }}>
        Pod Visibility
      </Text>
      {[
        { id: 'discoverable', label: 'Discoverable', description: 'Shows in search results for nearby families' },
        { id: 'invite-link', label: 'Invite Link', description: 'Only accessible via shareable invite link' },
        { id: 'private', label: 'Private', description: 'Invite-only, no public visibility' },
      ].map((option) => (
        <TouchableOpacity
          key={option.id}
          onPress={() => onChange({ ...data, visibility: option.id })}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            borderWidth: 2,
            borderColor: data.visibility === option.id ? '#10B981' : '#E5E7EB',
            borderRadius: 12,
            padding: 16,
            marginBottom: 8,
          }}
        >
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: '#111827',
              marginBottom: 2,
            }}>
              {option.label}
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#6B7280',
            }}>
              {option.description}
            </Text>
          </View>
          {data.visibility === option.id && (
            <Ionicons name="checkmark-circle" size={24} color="#10B981" />
          )}
        </TouchableOpacity>
      ))}
    </View>

    {/* Next Button */}
    <TouchableOpacity
      onPress={onNext}
      disabled={!canProceed}
      style={{
        backgroundColor: canProceed ? '#10B981' : '#E5E7EB',
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
      }}
    >
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: canProceed ? '#FFFFFF' : '#9CA3AF',
      }}>
        Next: Sessions →
      </Text>
    </TouchableOpacity>
  </View>
);

// Sessions Step Component
const SessionsStep = ({ sessions, onUpdateSession, onAddSession, onRemoveSession, onNext, onBack, canProceed }: any) => (
  <View>
    <Text style={{
      fontSize: 24,
      fontWeight: 'bold',
      color: '#111827',
      marginBottom: 8,
    }}>
      Shared Rhythms & Sessions
    </Text>
    <Text style={{
      fontSize: 16,
      color: '#6B7280',
      marginBottom: 24,
    }}>
      Set up recurring sessions where families will take turns hosting or participating.
    </Text>

    {sessions.map((session: any, index: number) => (
      <View
        key={session.id}
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          padding: 16,
          marginBottom: 16,
          borderWidth: 1,
          borderColor: '#E5E7EB',
        }}
      >
        {/* Session Header */}
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}>
          <Text style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: '#111827',
          }}>
            Session {index + 1}
          </Text>
          {sessions.length > 1 && (
            <TouchableOpacity
              onPress={() => onRemoveSession(session.id)}
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: '#FEE2E2',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="trash" size={14} color="#EF4444" />
            </TouchableOpacity>
          )}
        </View>

        {/* Session Type */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#374151',
            marginBottom: 8,
          }}>
            Session Type
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {SESSION_TYPES.map((type) => (
              <TouchableOpacity
                key={type.id}
                onPress={() => onUpdateSession(session.id, { session_type: type.id })}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: session.session_type === type.id ? '#10B981' : '#F9FAFB',
                  borderWidth: 1,
                  borderColor: session.session_type === type.id ? '#10B981' : '#E5E7EB',
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  marginRight: 8,
                }}
              >
                <Text style={{ fontSize: 16, marginRight: 6 }}>{type.icon}</Text>
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: session.session_type === type.id ? '#FFFFFF' : '#6B7280',
                }}>
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Session Name */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#374151',
            marginBottom: 8,
          }}>
            Session Name
          </Text>
          <TextInput
            style={{
              backgroundColor: '#F9FAFB',
              borderWidth: 1,
              borderColor: '#E5E7EB',
              borderRadius: 8,
              paddingHorizontal: 12,
              paddingVertical: 10,
              fontSize: 14,
              color: '#111827',
            }}
            value={session.name}
            onChangeText={(text) => onUpdateSession(session.id, { name: text })}
            placeholder="e.g., Friday Night Date Night, Soccer Practice"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {/* Frequency */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#374151',
            marginBottom: 8,
          }}>
            Frequency
          </Text>
          <View style={{ flexDirection: 'row' }}>
            {FREQUENCIES.map((freq) => (
              <TouchableOpacity
                key={freq.id}
                onPress={() => onUpdateSession(session.id, { frequency: freq.id })}
                style={{
                  flex: 1,
                  backgroundColor: session.frequency === freq.id ? '#10B981' : '#F9FAFB',
                  borderWidth: 1,
                  borderColor: session.frequency === freq.id ? '#10B981' : '#E5E7EB',
                  borderRadius: 8,
                  paddingVertical: 10,
                  alignItems: 'center',
                  marginRight: freq.id !== 'monthly' ? 8 : 0,
                }}
              >
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: session.frequency === freq.id ? '#FFFFFF' : '#6B7280',
                }}>
                  {freq.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Days of Week */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#374151',
            marginBottom: 8,
          }}>
            Days of Week
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {DAYS_OF_WEEK.map((day) => (
              <TouchableOpacity
                key={day.id}
                onPress={() => {
                  const newDays = session.days_of_week.includes(day.id)
                    ? session.days_of_week.filter((d: number) => d !== day.id)
                    : [...session.days_of_week, day.id];
                  onUpdateSession(session.id, { days_of_week: newDays });
                }}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: session.days_of_week.includes(day.id) ? '#10B981' : '#F9FAFB',
                  borderWidth: 1,
                  borderColor: session.days_of_week.includes(day.id) ? '#10B981' : '#E5E7EB',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{
                  fontSize: 12,
                  fontWeight: 'bold',
                  color: session.days_of_week.includes(day.id) ? '#FFFFFF' : '#6B7280',
                }}>
                  {day.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Time Range */}
        <View style={{ flexDirection: 'row', marginBottom: 16 }}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '600',
              color: '#374151',
              marginBottom: 8,
            }}>
              Start Time
            </Text>
            <TextInput
              style={{
                backgroundColor: '#F9FAFB',
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                fontSize: 14,
                color: '#111827',
                textAlign: 'center',
              }}
              value={session.start_time}
              onChangeText={(text) => onUpdateSession(session.id, { start_time: text })}
              placeholder="09:00"
              placeholderTextColor="#9CA3AF"
            />
          </View>
          <View style={{ flex: 1, marginLeft: 8 }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '600',
              color: '#374151',
              marginBottom: 8,
            }}>
              End Time
            </Text>
            <TextInput
              style={{
                backgroundColor: '#F9FAFB',
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                fontSize: 14,
                color: '#111827',
                textAlign: 'center',
              }}
              value={session.end_time}
              onChangeText={(text) => onUpdateSession(session.id, { end_time: text })}
              placeholder="17:00"
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* Session Settings */}
        <View style={{
          backgroundColor: '#F9FAFB',
          borderRadius: 8,
          padding: 12,
        }}>
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#374151',
            marginBottom: 8,
          }}>
            Session Settings
          </Text>

          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <Text style={{ fontSize: 12, color: '#6B7280', flex: 1 }}>Max kids per host</Text>
            <TextInput
              style={{
                width: 50,
                backgroundColor: '#FFFFFF',
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 6,
                paddingHorizontal: 8,
                paddingVertical: 4,
                fontSize: 12,
                textAlign: 'center',
              }}
              value={session.max_kids_per_host.toString()}
              onChangeText={(text) => onUpdateSession(session.id, { max_kids_per_host: parseInt(text) || 4 })}
              keyboardType="numeric"
            />
          </View>

          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <Text style={{ fontSize: 12, color: '#6B7280', flex: 1 }}>Sitter required</Text>
            <Switch
              value={session.sitter_required}
              onValueChange={(value) => onUpdateSession(session.id, { sitter_required: value })}
              trackColor={{ false: '#E5E7EB', true: '#10B981' }}
              thumbColor={session.sitter_required ? '#FFFFFF' : '#9CA3AF'}
            />
          </View>

          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <Text style={{ fontSize: 12, color: '#6B7280', flex: 1 }}>Co-hosts allowed</Text>
            <Switch
              value={session.co_hosts_allowed}
              onValueChange={(value) => onUpdateSession(session.id, { co_hosts_allowed: value })}
              trackColor={{ false: '#E5E7EB', true: '#10B981' }}
              thumbColor={session.co_hosts_allowed ? '#FFFFFF' : '#9CA3AF'}
            />
          </View>
        </View>
      </View>
    ))}

    {/* Add Session Button */}
    <TouchableOpacity
      onPress={onAddSession}
      style={{
        backgroundColor: '#F0F9FF',
        borderWidth: 2,
        borderColor: '#3B82F6',
        borderStyle: 'dashed',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginBottom: 32,
      }}
    >
      <Ionicons name="add-circle" size={24} color="#3B82F6" style={{ marginBottom: 8 }} />
      <Text style={{
        fontSize: 14,
        fontWeight: '600',
        color: '#3B82F6',
      }}>
        Add Another Session
      </Text>
    </TouchableOpacity>

    {/* Navigation */}
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <TouchableOpacity
        onPress={onBack}
        style={{
          flex: 1,
          backgroundColor: '#F3F4F6',
          borderRadius: 12,
          paddingVertical: 16,
          alignItems: 'center',
        }}
      >
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: '#6B7280',
        }}>
          ← Back
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={onNext}
        disabled={!canProceed}
        style={{
          flex: 2,
          backgroundColor: canProceed ? '#10B981' : '#E5E7EB',
          borderRadius: 12,
          paddingVertical: 16,
          alignItems: 'center',
        }}
      >
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: canProceed ? '#FFFFFF' : '#9CA3AF',
        }}>
          Next: Membership Rules →
        </Text>
      </TouchableOpacity>
    </View>
  </View>
);

// Membership Step Component
const MembershipStep = ({ data, onToggleAgeRange, onChange, onNext, onBack, canProceed }: any) => (
  <View>
    <Text style={{
      fontSize: 24,
      fontWeight: 'bold',
      color: '#111827',
      marginBottom: 8,
    }}>
      Membership Rules
    </Text>
    <Text style={{
      fontSize: 16,
      color: '#6B7280',
      marginBottom: 24,
    }}>
      Set requirements and rules for who can join your pod.
    </Text>

    {/* Age Ranges */}
    <View style={{ marginBottom: 24 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 12,
      }}>
        Kid Age Ranges (Required)
      </Text>
      <Text style={{
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 12,
      }}>
        Families must have at least one child within the selected age range(s).
      </Text>
      <View style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: 8,
      }}>
        {AGE_RANGES.map((range) => (
          <TouchableOpacity
            key={range.id}
            onPress={() => onToggleAgeRange(range.id)}
            style={{
              backgroundColor: data.age_ranges.includes(range.id) ? '#10B981' : '#FFFFFF',
              borderWidth: 2,
              borderColor: data.age_ranges.includes(range.id) ? '#10B981' : '#E5E7EB',
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 12,
              marginRight: 8,
              marginBottom: 8,
            }}
          >
            <Text style={{
              fontSize: 14,
              fontWeight: '600',
              color: data.age_ranges.includes(range.id) ? '#FFFFFF' : '#6B7280',
            }}>
              {range.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>

    {/* Max Families */}
    <View style={{ marginBottom: 24 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
      }}>
        Maximum Families
      </Text>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
      }}>
        <TouchableOpacity
          onPress={() => onChange({ ...data, max_families: Math.max(2, data.max_families - 1) })}
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: '#F3F4F6',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 16,
          }}
        >
          <Ionicons name="remove" size={18} color="#6B7280" />
        </TouchableOpacity>

        <Text style={{
          fontSize: 18,
          fontWeight: 'bold',
          color: '#111827',
          flex: 1,
          textAlign: 'center',
        }}>
          {data.max_families} families
        </Text>

        <TouchableOpacity
          onPress={() => onChange({ ...data, max_families: Math.min(8, data.max_families + 1) })}
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: '#F3F4F6',
            alignItems: 'center',
            justifyContent: 'center',
            marginLeft: 16,
          }}
        >
          <Ionicons name="add" size={18} color="#6B7280" />
        </TouchableOpacity>
      </View>
    </View>

    {/* Playdate Requirement */}
    <View style={{ marginBottom: 24 }}>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        padding: 16,
      }}>
        <View style={{ flex: 1, marginRight: 12 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: '#111827',
            marginBottom: 4,
          }}>
            Require Playdate Before Joining
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#6B7280',
          }}>
            New families must meet in person before pod membership
          </Text>
        </View>
        <Switch
          value={data.requires_playdate}
          onValueChange={(value) => onChange({ ...data, requires_playdate: value })}
          trackColor={{ false: '#E5E7EB', true: '#10B981' }}
          thumbColor={data.requires_playdate ? '#FFFFFF' : '#9CA3AF'}
        />
      </View>
    </View>

    {/* Trial Period */}
    <View style={{ marginBottom: 32 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
      }}>
        Trial Period (Days)
      </Text>
      <View style={{
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
      }}>
        {[7, 14, 21, 30].map((days) => (
          <TouchableOpacity
            key={days}
            onPress={() => onChange({ ...data, trial_period_days: days })}
            style={{
              flex: 1,
              alignItems: 'center',
              paddingVertical: 8,
              borderRadius: 8,
              backgroundColor: data.trial_period_days === days ? '#10B981' : 'transparent',
            }}
          >
            <Text style={{
              fontSize: 14,
              fontWeight: '600',
              color: data.trial_period_days === days ? '#FFFFFF' : '#6B7280',
            }}>
              {days} days
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>

    {/* Navigation */}
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <TouchableOpacity
        onPress={onBack}
        style={{
          flex: 1,
          backgroundColor: '#F3F4F6',
          borderRadius: 12,
          paddingVertical: 16,
          alignItems: 'center',
        }}
      >
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: '#6B7280',
        }}>
          ← Back
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={onNext}
        disabled={!canProceed}
        style={{
          flex: 2,
          backgroundColor: canProceed ? '#10B981' : '#E5E7EB',
          borderRadius: 12,
          paddingVertical: 16,
          alignItems: 'center',
        }}
      >
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: canProceed ? '#FFFFFF' : '#9CA3AF',
        }}>
          Next: Create Pledge →
        </Text>
      </TouchableOpacity>
    </View>
  </View>
);

// Pledge Step Component
const PledgeStep = ({ data, onToggleSharedValue, onChange, onNext, onBack, canProceed }: any) => (
  <View>
    <Text style={{
      fontSize: 24,
      fontWeight: 'bold',
      color: '#111827',
      marginBottom: 8,
    }}>
      Family Pledge
    </Text>
    <Text style={{
      fontSize: 16,
      color: '#6B7280',
      marginBottom: 24,
    }}>
      Create shared values and expectations that all families will agree to follow.
    </Text>

    {/* Shared Values */}
    <View style={{ marginBottom: 24 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 12,
      }}>
        Shared Values (Select at least 3)
      </Text>
      <View style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -4,
      }}>
        {SHARED_VALUES.map((value) => (
          <TouchableOpacity
            key={value}
            onPress={() => onToggleSharedValue(value)}
            style={{
              backgroundColor: data.shared_values.includes(value) ? '#10B981' : '#FFFFFF',
              borderWidth: 2,
              borderColor: data.shared_values.includes(value) ? '#10B981' : '#E5E7EB',
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 8,
              marginHorizontal: 4,
              marginBottom: 8,
            }}
          >
            <Text style={{
              fontSize: 14,
              fontWeight: '600',
              color: data.shared_values.includes(value) ? '#FFFFFF' : '#6B7280',
            }}>
              {value}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={{
        fontSize: 12,
        color: '#6B7280',
        marginTop: 8,
      }}>
        Selected: {data.shared_values.length}/12
      </Text>
    </View>

    {/* Commitment Statement */}
    <View style={{ marginBottom: 32 }}>
      <Text style={{
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
      }}>
        Commitment Statement
      </Text>
      <TextInput
        style={{
          backgroundColor: '#FFFFFF',
          borderWidth: 1,
          borderColor: '#E5E7EB',
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: 12,
          fontSize: 16,
          color: '#111827',
          height: 120,
          textAlignVertical: 'top',
        }}
        value={data.commitment_statement}
        onChangeText={(text) => onChange({ ...data, commitment_statement: text })}
        placeholder="We're building a pod to support each other with care, play, and connection..."
        placeholderTextColor="#9CA3AF"
        multiline
      />
    </View>

    {/* Navigation */}
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <TouchableOpacity
        onPress={onBack}
        style={{
          flex: 1,
          backgroundColor: '#F3F4F6',
          borderRadius: 12,
          paddingVertical: 16,
          alignItems: 'center',
        }}
      >
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: '#6B7280',
        }}>
          ← Back
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={onNext}
        disabled={!canProceed}
        style={{
          flex: 2,
          backgroundColor: canProceed ? '#10B981' : '#E5E7EB',
          borderRadius: 12,
          paddingVertical: 16,
          alignItems: 'center',
        }}
      >
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: canProceed ? '#FFFFFF' : '#9CA3AF',
        }}>
          Next: Review →
        </Text>
      </TouchableOpacity>
    </View>
  </View>
);

// Review Step Component
const ReviewStep = ({ podBasics, sessions, membershipRules, pledgeData, onBack, onEdit }: any) => (
  <View>
    <Text style={{
      fontSize: 24,
      fontWeight: 'bold',
      color: '#111827',
      marginBottom: 8,
    }}>
      Review & Create
    </Text>
    <Text style={{
      fontSize: 16,
      color: '#6B7280',
      marginBottom: 24,
    }}>
      Review your pod details before creating. You can edit any section by tapping on it.
    </Text>

    {/* Pod Basics Review */}
    <TouchableOpacity
      onPress={() => onEdit('basics')}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
      }}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
      }}>
        <Text style={{
          fontSize: 16,
          fontWeight: 'bold',
          color: '#111827',
        }}>
          Pod Basics
        </Text>
        <Ionicons name="pencil" size={16} color="#6B7280" />
      </View>
      <Text style={{
        fontSize: 18,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 4,
      }}>
        {podBasics.name}
      </Text>
      <Text style={{
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 4,
      }}>
        {POD_TYPES.find(t => t.id === podBasics.podType)?.label} • {podBasics.location}
      </Text>
      <Text style={{
        fontSize: 12,
        color: '#9CA3AF',
        textTransform: 'capitalize',
      }}>
        {podBasics.visibility.charAt(0).toUpperCase() + podBasics.visibility.slice(1).replace('-', ' ')} Visibility
      </Text>
    </TouchableOpacity>

    {/* Sessions Review */}
    <TouchableOpacity
      onPress={() => onEdit('sessions')}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
      }}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
      }}>
        <Text style={{
          fontSize: 16,
          fontWeight: 'bold',
          color: '#111827',
        }}>
          Shared Rhythms ({sessions.length})
        </Text>
        <Ionicons name="pencil" size={16} color="#6B7280" />
      </View>
      {sessions.map((session: any, index: number) => (
        <View key={session.id} style={{ marginBottom: index < sessions.length - 1 ? 12 : 0 }}>
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#111827',
            marginBottom: 2,
          }}>
            {session.name} ({SESSION_TYPES.find(t => t.id === session.session_type)?.label})
          </Text>
          <Text style={{
            fontSize: 12,
            color: '#6B7280',
          }}>
            {session.frequency} • {session.days_of_week.map((d: number) => DAYS_OF_WEEK.find(day => day.id === d)?.label).join(', ')} • {session.start_time}-{session.end_time}
          </Text>
        </View>
      ))}
    </TouchableOpacity>

    {/* Membership Rules Review */}
    <TouchableOpacity
      onPress={() => onEdit('membership')}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
      }}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
      }}>
        <Text style={{
          fontSize: 16,
          fontWeight: 'bold',
          color: '#111827',
        }}>
          Membership Rules
        </Text>
        <Ionicons name="pencil" size={16} color="#6B7280" />
      </View>
      <Text style={{
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 2,
      }}>
        Ages: {membershipRules.age_ranges.join(', ')} • Max {membershipRules.max_families} families
      </Text>
      <Text style={{
        fontSize: 12,
        color: '#9CA3AF',
      }}>
        {membershipRules.requires_playdate ? '✓' : '✗'} Playdate required • {membershipRules.trial_period_days} day trial
      </Text>
    </TouchableOpacity>

    {/* Pledge Review */}
    <TouchableOpacity
      onPress={() => onEdit('pledge')}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: '#E5E7EB',
      }}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
      }}>
        <Text style={{
          fontSize: 16,
          fontWeight: 'bold',
          color: '#111827',
        }}>
          Family Pledge
        </Text>
        <Ionicons name="pencil" size={16} color="#6B7280" />
      </View>
      <Text style={{
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 8,
      }}>
        Values: {pledgeData.shared_values.slice(0, 3).join(', ')}{pledgeData.shared_values.length > 3 ? ` +${pledgeData.shared_values.length - 3} more` : ''}
      </Text>
      <Text style={{
        fontSize: 12,
        color: '#9CA3AF',
        lineHeight: 16,
      }}>
        "{pledgeData.commitment_statement.substring(0, 100)}..."
      </Text>
    </TouchableOpacity>

    {/* Navigation */}
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <TouchableOpacity
        onPress={onBack}
        style={{
          flex: 1,
          backgroundColor: '#F3F4F6',
          borderRadius: 12,
          paddingVertical: 16,
          alignItems: 'center',
        }}
      >
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: '#6B7280',
        }}>
          ← Back
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          flex: 2,
          backgroundColor: '#10B981',
          borderRadius: 12,
          paddingVertical: 16,
          alignItems: 'center',
        }}
      >
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: '#FFFFFF',
        }}>
          🎉 Create Pod
        </Text>
      </TouchableOpacity>
    </View>
  </View>
);