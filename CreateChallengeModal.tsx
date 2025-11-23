import { View, Text, Modal, TouchableOpacity, TextInput, ScrollView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

interface CreateChallengeModalProps {
  visible: boolean;
  onClose: () => void;
  onCreate: (challengeData: any) => void;
}

export function CreateChallengeModal({ visible, onClose, onCreate }: CreateChallengeModalProps) {
  const [step, setStep] = useState(1);
  const [challengeData, setChallengeData] = useState({
    title: '',
    description: '',
    category: 'health' as 'health' | 'parenting' | 'family-time' | 'self-care' | 'learning' | 'community',
    duration: '7 days',
    difficulty: 'easy' as 'easy' | 'medium' | 'hard',
    dailyGoal: '',
    points: 100,
    allowPhotos: true,
    allowBuddies: true,
    streakEnabled: true,
    leaderboardEnabled: true,
  });

  const categories = [
    { key: 'health', label: 'Health', emoji: '💪', color: '#10B981' },
    { key: 'parenting', label: 'Parenting', emoji: '👶', color: '#3B82F6' },
    { key: 'family-time', label: 'Family Time', emoji: '❤️', color: '#EF4444' },
    { key: 'self-care', label: 'Self Care', emoji: '🧘', color: '#8B5CF6' },
    { key: 'learning', label: 'Learning', emoji: '📚', color: '#F59E0B' },
    { key: 'community', label: 'Community', emoji: '🤝', color: '#EC4899' },
  ];

  const durations = ['7 days', '14 days', '21 days', '30 days', '60 days', '90 days'];
  const difficulties = ['easy', 'medium', 'hard'];

  const handleCreate = () => {
    if (!challengeData.title || !challengeData.description) {
      return;
    }

    onCreate({
      ...challengeData,
      emoji: categories.find(c => c.key === challengeData.category)?.emoji || '⭐',
      color: categories.find(c => c.key === challengeData.category)?.color || '#6B7280',
    });

    // Reset form
    setChallengeData({
      title: '',
      description: '',
      category: 'health',
      duration: '7 days',
      difficulty: 'easy',
      dailyGoal: '',
      points: 100,
      allowPhotos: true,
      allowBuddies: true,
      streakEnabled: true,
      leaderboardEnabled: true,
    });
    setStep(1);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
        {/* Header */}
        <View style={{
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 16,
          paddingTop: 60,
          paddingBottom: 16,
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color="#111827" />
            </TouchableOpacity>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}>
              Create Challenge
            </Text>
            <TouchableOpacity
              onPress={handleCreate}
              disabled={!challengeData.title || !challengeData.description}
            >
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: challengeData.title && challengeData.description ? '#5856D6' : '#9CA3AF',
              }}>
                Create
              </Text>
            </TouchableOpacity>
          </View>

          {/* Progress Steps */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 16,
          }}>
            {[1, 2, 3].map((s) => (
              <View key={s} style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: step >= s ? '#5856D6' : '#E5E7EB',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Text style={{
                    fontSize: 14,
                    fontWeight: 'bold',
                    color: step >= s ? '#FFFFFF' : '#6B7280',
                  }}>
                    {s}
                  </Text>
                </View>
                {s < 3 && (
                  <View style={{
                    width: 40,
                    height: 2,
                    backgroundColor: step > s ? '#5856D6' : '#E5E7EB',
                    marginHorizontal: 8,
                  }} />
                )}
              </View>
            ))}
          </View>
        </View>

        <ScrollView style={{ flex: 1 }}>
          {step === 1 && (
            <View style={{ padding: 20 }}>
              <Text style={{
                fontSize: 24,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 8,
              }}>
                Basic Information
              </Text>
              <Text style={{
                fontSize: 15,
                color: '#6B7280',
                marginBottom: 24,
              }}>
                Give your challenge a catchy name and description
              </Text>

              {/* Title */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: 8,
                }}>
                  Challenge Title *
                </Text>
                <TextInput
                  value={challengeData.title}
                  onChangeText={(text) => setChallengeData({ ...challengeData, title: text })}
                  placeholder="e.g., 30-Day Mindful Parenting"
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 12,
                    padding: 16,
                    fontSize: 16,
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                  }}
                  maxLength={60}
                />
                <Text style={{ fontSize: 12, color: '#9CA3AF', marginTop: 4 }}>
                  {challengeData.title.length}/60
                </Text>
              </View>

              {/* Description */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: 8,
                }}>
                  Description *
                </Text>
                <TextInput
                  value={challengeData.description}
                  onChangeText={(text) => setChallengeData({ ...challengeData, description: text })}
                  placeholder="Describe what participants will do..."
                  multiline
                  numberOfLines={4}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 12,
                    padding: 16,
                    fontSize: 15,
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                    height: 120,
                    textAlignVertical: 'top',
                  }}
                  maxLength={200}
                />
                <Text style={{ fontSize: 12, color: '#9CA3AF', marginTop: 4 }}>
                  {challengeData.description.length}/200
                </Text>
              </View>

              {/* Daily Goal */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: 8,
                }}>
                  Daily Goal
                </Text>
                <TextInput
                  value={challengeData.dailyGoal}
                  onChangeText={(text) => setChallengeData({ ...challengeData, dailyGoal: text })}
                  placeholder="e.g., Practice 10 minutes of mindfulness"
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 12,
                    padding: 16,
                    fontSize: 15,
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                  }}
                />
              </View>
            </View>
          )}

          {step === 2 && (
            <View style={{ padding: 20 }}>
              <Text style={{
                fontSize: 24,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 8,
              }}>
                Challenge Settings
              </Text>
              <Text style={{
                fontSize: 15,
                color: '#6B7280',
                marginBottom: 24,
              }}>
                Choose category, duration, and difficulty
              </Text>

              {/* Category */}
              <View style={{ marginBottom: 24 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: 12,
                }}>
                  Category
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                  {categories.map((cat) => (
                    <TouchableOpacity
                      key={cat.key}
                      onPress={() => setChallengeData({ ...challengeData, category: cat.key as any })}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        backgroundColor: challengeData.category === cat.key ? cat.color : '#FFFFFF',
                        paddingHorizontal: 16,
                        paddingVertical: 10,
                        borderRadius: 20,
                        marginRight: 8,
                        marginBottom: 8,
                        borderWidth: 1,
                        borderColor: challengeData.category === cat.key ? cat.color : '#E5E7EB',
                      }}
                    >
                      <Text style={{ fontSize: 18, marginRight: 6 }}>{cat.emoji}</Text>
                      <Text style={{
                        fontSize: 14,
                        fontWeight: '600',
                        color: challengeData.category === cat.key ? '#FFFFFF' : '#6B7280',
                      }}>
                        {cat.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Duration */}
              <View style={{ marginBottom: 24 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: 12,
                }}>
                  Duration
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                  {durations.map((dur) => (
                    <TouchableOpacity
                      key={dur}
                      onPress={() => setChallengeData({ ...challengeData, duration: dur })}
                      style={{
                        backgroundColor: challengeData.duration === dur ? '#5856D6' : '#FFFFFF',
                        paddingHorizontal: 16,
                        paddingVertical: 10,
                        borderRadius: 20,
                        marginRight: 8,
                        marginBottom: 8,
                        borderWidth: 1,
                        borderColor: challengeData.duration === dur ? '#5856D6' : '#E5E7EB',
                      }}
                    >
                      <Text style={{
                        fontSize: 14,
                        fontWeight: '600',
                        color: challengeData.duration === dur ? '#FFFFFF' : '#6B7280',
                      }}>
                        {dur}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Difficulty */}
              <View style={{ marginBottom: 24 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: 12,
                }}>
                  Difficulty
                </Text>
                <View style={{ flexDirection: 'row' }}>
                  {difficulties.map((diff) => (
                    <TouchableOpacity
                      key={diff}
                      onPress={() => setChallengeData({ ...challengeData, difficulty: diff as any })}
                      style={{
                        flex: 1,
                        backgroundColor: challengeData.difficulty === diff ? '#5856D6' : '#FFFFFF',
                        paddingVertical: 12,
                        borderRadius: 12,
                        marginRight: diff !== 'hard' ? 8 : 0,
                        borderWidth: 1,
                        borderColor: challengeData.difficulty === diff ? '#5856D6' : '#E5E7EB',
                        alignItems: 'center',
                      }}
                    >
                      <Text style={{
                        fontSize: 14,
                        fontWeight: '600',
                        color: challengeData.difficulty === diff ? '#FFFFFF' : '#6B7280',
                        textTransform: 'capitalize',
                      }}>
                        {diff}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
          )}

          {step === 3 && (
            <View style={{ padding: 20 }}>
              <Text style={{
                fontSize: 24,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 8,
              }}>
                Features & Rewards
              </Text>
              <Text style={{
                fontSize: 15,
                color: '#6B7280',
                marginBottom: 24,
              }}>
                Enable features to make your challenge more engaging
              </Text>

              {/* Feature Toggles */}
              <View style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                padding: 16,
                marginBottom: 16,
              }}>
                <FeatureToggle
                  icon="flame"
                  label="Streak Tracking"
                  description="Track consecutive days completed"
                  value={challengeData.streakEnabled}
                  onValueChange={(value) => setChallengeData({ ...challengeData, streakEnabled: value })}
                />
                <FeatureToggle
                  icon="camera"
                  label="Photo Sharing"
                  description="Allow participants to share photos"
                  value={challengeData.allowPhotos}
                  onValueChange={(value) => setChallengeData({ ...challengeData, allowPhotos: value })}
                />
                <FeatureToggle
                  icon="people"
                  label="Challenge Buddies"
                  description="Let participants find accountability partners"
                  value={challengeData.allowBuddies}
                  onValueChange={(value) => setChallengeData({ ...challengeData, allowBuddies: value })}
                />
                <FeatureToggle
                  icon="trophy"
                  label="Leaderboard"
                  description="Show top performers"
                  value={challengeData.leaderboardEnabled}
                  onValueChange={(value) => setChallengeData({ ...challengeData, leaderboardEnabled: value })}
                  isLast
                />
              </View>

              {/* Points */}
              <View style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                padding: 16,
              }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: 12,
                }}>
                  Reward Points
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity
                    onPress={() => setChallengeData({ ...challengeData, points: Math.max(50, challengeData.points - 50) })}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      backgroundColor: '#F3F4F6',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name="remove" size={20} color="#6B7280" />
                  </TouchableOpacity>
                  <View style={{ flex: 1, alignItems: 'center' }}>
                    <Text style={{
                      fontSize: 32,
                      fontWeight: 'bold',
                      color: '#5856D6',
                    }}>
                      {challengeData.points}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#6B7280' }}>
                      points upon completion
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => setChallengeData({ ...challengeData, points: challengeData.points + 50 })}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      backgroundColor: '#5856D6',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name="add" size={20} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={{
          backgroundColor: '#FFFFFF',
          padding: 16,
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
        }}>
          <View style={{ flexDirection: 'row' }}>
            {step > 1 && (
              <TouchableOpacity
                onPress={() => setStep(step - 1)}
                style={{
                  flex: 1,
                  backgroundColor: '#F3F4F6',
                  borderRadius: 12,
                  paddingVertical: 14,
                  alignItems: 'center',
                  marginRight: 8,
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: '600', color: '#6B7280' }}>
                  Back
                </Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              onPress={() => {
                if (step < 3) {
                  setStep(step + 1);
                } else {
                  handleCreate();
                }
              }}
              disabled={step === 1 && (!challengeData.title || !challengeData.description)}
              style={{
                flex: 1,
                backgroundColor: (step === 1 && (!challengeData.title || !challengeData.description)) ? '#E5E7EB' : '#5856D6',
                borderRadius: 12,
                paddingVertical: 14,
                alignItems: 'center',
                marginLeft: step > 1 ? 8 : 0,
              }}
            >
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: (step === 1 && (!challengeData.title || !challengeData.description)) ? '#9CA3AF' : '#FFFFFF',
              }}>
                {step === 3 ? 'Create Challenge' : 'Continue'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function FeatureToggle({
  icon,
  label,
  description,
  value,
  onValueChange,
  isLast = false,
}: {
  icon: string;
  label: string;
  description: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  isLast?: boolean;
}) {
  return (
    <View style={{
      paddingVertical: 12,
      borderBottomWidth: isLast ? 0 : 1,
      borderBottomColor: '#F3F4F6',
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
          <View style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: value ? '#5856D620' : '#F3F4F6',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12,
          }}>
            <Ionicons name={icon as any} size={18} color={value ? '#5856D6' : '#6B7280'} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 15,
              fontWeight: '600',
              color: '#111827',
              marginBottom: 2,
            }}>
              {label}
            </Text>
            <Text style={{
              fontSize: 13,
              color: '#6B7280',
            }}>
              {description}
            </Text>
          </View>
        </View>
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#D1D5DB', true: '#5856D6' }}
          thumbColor="#FFFFFF"
        />
      </View>
    </View>
  );
}
