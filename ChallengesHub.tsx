import { View, Text, ScrollView, TouchableOpacity, Image, Animated, Modal, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState, useRef } from 'react';

interface Challenge {
  id: string;
  title: string;
  description: string;
  category: 'health' | 'parenting' | 'family-time' | 'self-care' | 'learning' | 'community';
  duration: string;
  participants: number;
  completionRate: number;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  startDate: Date;
  endDate: Date;
  status: 'upcoming' | 'active' | 'completed';
  userStatus: 'not-joined' | 'joined' | 'completed';
  progress: number; // 0-100
  emoji: string;
  color: string;
  dailyGoal?: string;
  milestones: string[];
  // Enhanced features
  allowPhotos: boolean;
  allowBuddies: boolean;
  streakEnabled: boolean;
  leaderboardEnabled: boolean;
  buddyLimit: number;
}

interface UserStreak {
  challengeId: string;
  currentStreak: number;
  bestStreak: number;
  lastCompletedDate?: string;
}

interface ChallengePhoto {
  id: string;
  challengeId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  photoUri: string;
  caption: string;
  timestamp: Date;
  likes: number;
  liked: boolean;
}

interface BuddyRequest {
  id: string;
  challengeId: string;
  fromUserId: string;
  fromUserName: string;
  fromUserAvatar: string;
  toUserId: string;
  status: 'pending' | 'accepted' | 'declined';
  timestamp: Date;
}

interface ChallengeBuddy {
  id: string;
  challengeId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  progress: number;
  streak: number;
  lastActivity: string;
}

interface LeaderboardEntry {
  userId: string;
  userName: string;
  userAvatar: string;
  points: number;
  streak: number;
  progress: number;
  rank: number;
  badge?: string;
}

interface ChallengesHubProps {
  onJoinChallenge: (challengeId: string) => void;
  onCompleteDay: (challengeId: string) => void;
  onCreateChallenge: () => void;
  joinedChallenges: string[];
  challengeProgress: Record<string, number>;
}

export function ChallengesHub({
  onJoinChallenge,
  onCompleteDay,
  onCreateChallenge,
  joinedChallenges,
  challengeProgress,
}: ChallengesHubProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeChallenges] = useState<Challenge[]>(mockChallenges);
  const [userStreaks, setUserStreaks] = useState<Record<string, UserStreak>>(mockUserStreaks);
  const [challengePhotos] = useState<ChallengePhoto[]>(mockChallengePhotos);
  const [userBuddies] = useState<Record<string, ChallengeBuddy[]>>(mockBuddies);
  const [leaderboards] = useState<Record<string, LeaderboardEntry[]>>(mockLeaderboards);

  // Modal states
  const [showPhotoModal, setShowPhotoModal] = useState<string | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState<string | null>(null);
  const [showBuddyModal, setShowBuddyModal] = useState<string | null>(null);
  const [photoCaption, setPhotoCaption] = useState('');

  const categories = [
    { key: 'all', label: 'All', emoji: '🌟', color: '#6B7280' },
    { key: 'health', label: 'Health', emoji: '💪', color: '#10B981' },
    { key: 'parenting', label: 'Parenting', emoji: '👶', color: '#3B82F6' },
    { key: 'family-time', label: 'Family', emoji: '❤️', color: '#EF4444' },
    { key: 'self-care', label: 'Self Care', emoji: '🧘', color: '#8B5CF6' },
    { key: 'learning', label: 'Learning', emoji: '📚', color: '#F59E0B' },
    { key: 'community', label: 'Community', emoji: '🤝', color: '#EC4899' },
  ];

  const filteredChallenges = activeChallenges.filter(challenge => 
    selectedCategory === 'all' || challenge.category === selectedCategory
  );

  // Update challenges with real state and enhanced features
  const challengesWithState = filteredChallenges.map(challenge => ({
    ...challenge,
    userStatus: joinedChallenges.includes(challenge.id) ? 'joined' as const : 'not-joined' as const,
    progress: challengeProgress[challenge.id] || 0,
    userStreak: userStreaks[challenge.id]?.currentStreak || 0,
    userBestStreak: userStreaks[challenge.id]?.bestStreak || 0,
    buddies: userBuddies[challenge.id] || [],
    leaderboard: leaderboards[challenge.id] || [],
    photos: challengePhotos.filter(photo => photo.challengeId === challenge.id).slice(0, 6),
  }));

  const activeUserChallenges = challengesWithState.filter(c => c.userStatus === 'joined');

  // Enhanced complete day function with streak tracking and photo option
  const handleCompleteDay = (challengeId: string, photoUri?: string, caption?: string) => {
    onCompleteDay(challengeId);

    // Update streak
    const today = new Date().toDateString();
    const currentStreak = userStreaks[challengeId] || { challengeId, currentStreak: 0, bestStreak: 0 };

    setUserStreaks(prev => ({
      ...prev,
      [challengeId]: {
        ...currentStreak,
        currentStreak: currentStreak.currentStreak + 1,
        bestStreak: Math.max(currentStreak.bestStreak, currentStreak.currentStreak + 1),
        lastCompletedDate: today,
      }
    }));

    // Add photo if provided
    if (photoUri && caption) {
      // In real app, this would upload the photo and add to database
      console.log('✅ Challenge photo added:', { challengeId, photoUri, caption });
    }

    console.log('✅ Challenge day completed with streak:', challengeId);
  };

  const handlePhotoUpload = (challengeId: string) => {
    // In real app, this would open camera/gallery
    console.log('📸 Photo upload for challenge:', challengeId);
    setShowPhotoModal(challengeId);
  };

  const handleFindBuddy = (challengeId: string) => {
    console.log('👥 Finding buddy for challenge:', challengeId);
    setShowBuddyModal(challengeId);
  };

  const handleViewLeaderboard = (challengeId: string) => {
    console.log('🏆 Viewing leaderboard for challenge:', challengeId);
    setShowLeaderboard(challengeId);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F7' }} showsVerticalScrollIndicator={false}>
      {/* Enhanced Header with Stats */}
      <View style={{ padding: 16, backgroundColor: '#FFFFFF' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <View>
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 4,
            }}>
              Community Challenges 🏆
            </Text>
            <Text style={{
              fontSize: 16,
              color: '#6B7280',
            }}>
              Join challenges, build habits, connect with other parents
            </Text>
          </View>
          <TouchableOpacity
            onPress={onCreateChallenge}
            style={{
              backgroundColor: '#5856D6',
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 20,
            }}
          >
            <Text style={{ color: '#FFFFFF', fontWeight: '600', fontSize: 14 }}>
              Create
            </Text>
          </TouchableOpacity>
        </View>

        {/* User Stats Summary */}
        {activeUserChallenges.length > 0 && (
          <View style={{
            flexDirection: 'row',
            backgroundColor: '#F8F9FA',
            borderRadius: 12,
            padding: 12,
          }}>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#5856D6' }}>
                {activeUserChallenges.length}
              </Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>Active</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#10B981' }}>
                {Math.max(...Object.values(userStreaks).map(s => s.currentStreak), 0)}
              </Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>Best Streak</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#F59E0B' }}>
                {Object.values(userBuddies).flat().length}
              </Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>Buddies</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#EC4899' }}>
                {challengePhotos.filter(p => p.userId === 'current-user').length}
              </Text>
              <Text style={{ fontSize: 10, color: '#6B7280' }}>Photos</Text>
            </View>
          </View>
        )}
      </View>

      {/* User Active Challenges with Enhanced Features */}
      {activeUserChallenges.length > 0 && (
        <View style={{ margin: 16 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 12,
          }}>
            Your Active Challenges 🔥
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {activeUserChallenges.map((challenge, index) => (
              <EnhancedUserChallengeCard
                key={challenge.id}
                challenge={challenge}
                onCompleteDay={() => handleCompleteDay(challenge.id)}
                onPhotoUpload={() => handlePhotoUpload(challenge.id)}
                onViewLeaderboard={() => handleViewLeaderboard(challenge.id)}
                onFindBuddy={() => handleFindBuddy(challenge.id)}
                style={{ marginRight: index < activeUserChallenges.length - 1 ? 12 : 0 }}
              />
            ))}
          </ScrollView>
        </View>
      )}

      {/* Category Filter */}
      <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category, index) => (
            <TouchableOpacity
              key={category.key}
              onPress={() => setSelectedCategory(category.key)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 20,
                backgroundColor: selectedCategory === category.key ? category.color : '#FFFFFF',
                marginRight: index < categories.length - 1 ? 8 : 0,
                borderWidth: 1,
                borderColor: selectedCategory === category.key ? category.color : '#E5E7EB',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
                shadowRadius: 2,
                elevation: 2,
              }}
            >
              <Text style={{ fontSize: 16, marginRight: 6 }}>{category.emoji}</Text>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: selectedCategory === category.key ? '#FFFFFF' : '#6B7280',
              }}>
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Featured Challenge */}
      {challengesWithState.length > 0 && (
        <View style={{ paddingHorizontal: 16, marginBottom: 24 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 12,
          }}>
            🔥 Featured This Week
          </Text>
          <EnhancedFeaturedChallengeCard
            challenge={challengesWithState[0]}
            onJoin={() => onJoinChallenge(challengesWithState[0].id)}
            onViewLeaderboard={() => handleViewLeaderboard(challengesWithState[0].id)}
            onFindBuddy={() => handleFindBuddy(challengesWithState[0].id)}
          />
        </View>
      )}

      {/* All Challenges */}
      <View style={{ paddingHorizontal: 16 }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
          }}>
            Available Challenges
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#6B7280',
          }}>
            {challengesWithState.length} challenges
          </Text>
        </View>

        {challengesWithState.map((challenge, index) => (
          <EnhancedChallengeCard
            key={challenge.id}
            challenge={challenge}
            onJoin={() => onJoinChallenge(challenge.id)}
            onViewLeaderboard={() => handleViewLeaderboard(challenge.id)}
            onFindBuddy={() => handleFindBuddy(challenge.id)}
            style={{ marginBottom: index < challengesWithState.length - 1 ? 12 : 32 }}
          />
        ))}
      </View>

      {/* Photo Upload Modal */}
      <PhotoUploadModal
        visible={showPhotoModal !== null}
        challengeId={showPhotoModal || ''}
        onClose={() => setShowPhotoModal(null)}
        onUpload={(photoUri, caption) => {
          handleCompleteDay(showPhotoModal!, photoUri, caption);
          setShowPhotoModal(null);
        }}
      />

      {/* Leaderboard Modal */}
      <LeaderboardModal
        visible={showLeaderboard !== null}
        challenge={challengesWithState.find(c => c.id === showLeaderboard)}
        onClose={() => setShowLeaderboard(null)}
      />

      {/* Buddy Finder Modal */}
      <BuddyFinderModal
        visible={showBuddyModal !== null}
        challenge={challengesWithState.find(c => c.id === showBuddyModal)}
        onClose={() => setShowBuddyModal(null)}
      />
    </ScrollView>
  );
}

// Enhanced User Active Challenge Card
function EnhancedUserChallengeCard({ 
  challenge, 
  onCompleteDay,
  onPhotoUpload,
  onViewLeaderboard,
  onFindBuddy,
  style 
}: { 
  challenge: any;
  onCompleteDay: () => void;
  onPhotoUpload: () => void;
  onViewLeaderboard: () => void;
  onFindBuddy: () => void;
  style?: any;
}) {
  return (
    <View style={[{
      width: 240,
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      padding: 16,
      borderWidth: 2,
      borderColor: challenge.color + '30',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    }, style]}>
      {/* Header with Streak */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
        <Text style={{ fontSize: 24, marginRight: 8 }}>{challenge.emoji}</Text>
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: '#111827',
          }} numberOfLines={2}>
            {challenge.title}
          </Text>
        </View>
        {challenge.userStreak > 0 && (
          <View style={{
            backgroundColor: '#F59E0B',
            paddingHorizontal: 6,
            paddingVertical: 2,
            borderRadius: 10,
          }}>
            <Text style={{
              fontSize: 10,
              fontWeight: 'bold',
              color: '#FFFFFF',
            }}>
              🔥{challenge.userStreak}
            </Text>
          </View>
        )}
      </View>

      {/* Progress with Streak Info */}
      <View style={{ marginBottom: 12 }}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 6,
        }}>
          <Text style={{ fontSize: 12, color: '#6B7280' }}>Progress</Text>
          <Text style={{ fontSize: 12, fontWeight: '600', color: challenge.color }}>
            {challenge.progress}%
          </Text>
        </View>
        <View style={{
          height: 6,
          backgroundColor: '#F3F4F6',
          borderRadius: 3,
          overflow: 'hidden',
        }}>
          <View style={{
            height: '100%',
            width: `${challenge.progress}%`,
            backgroundColor: challenge.color,
            borderRadius: 3,
          }} />
        </View>
        {challenge.userStreak > 0 && (
          <Text style={{
            fontSize: 10,
            color: '#6B7280',
            marginTop: 4,
          }}>
            🔥 {challenge.userStreak}-day streak • Best: {challenge.userBestStreak}
          </Text>
        )}
      </View>

      {/* Buddies Preview */}
      {challenge.buddies?.length > 0 && (
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 12,
        }}>
          <Text style={{ fontSize: 10, color: '#6B7280', marginRight: 6 }}>
            Challenge buddies:
          </Text>
          <View style={{ flexDirection: 'row' }}>
            {challenge.buddies.slice(0, 3).map((buddy, idx) => (
              <View
                key={buddy.id}
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 8,
                  backgroundColor: challenge.color,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: idx > 0 ? -4 : 0,
                  borderWidth: 1,
                  borderColor: '#FFFFFF',
                }}
              >
                <Text style={{
                  fontSize: 8,
                  fontWeight: 'bold',
                  color: '#FFFFFF',
                }}>
                  {buddy.userAvatar}
                </Text>
              </View>
            ))}
            {challenge.buddies.length > 3 && (
              <Text style={{ fontSize: 10, color: '#6B7280', marginLeft: 4 }}>
                +{challenge.buddies.length - 3}
              </Text>
            )}
          </View>
        </View>
      )}

      {/* Recent Photos Preview */}
      {challenge.photos?.length > 0 && (
        <View style={{ marginBottom: 12 }}>
          <Text style={{
            fontSize: 10,
            color: '#6B7280',
            marginBottom: 6,
          }}>
            Recent challenge photos:
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {challenge.photos.slice(0, 3).map((photo, idx) => (
              <View
                key={photo.id}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 6,
                  backgroundColor: '#F3F4F6',
                  marginRight: 4,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 12 }}>📸</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      )}
      {/* Action Buttons */}
      <View style={{ flexDirection: 'row', marginBottom: 8 }}>
        <TouchableOpacity
          onPress={onCompleteDay}
          style={{
            flex: 1,
            backgroundColor: challenge.color,
            borderRadius: 8,
            paddingVertical: 8,
            alignItems: 'center',
            marginRight: 4,
          }}
        >
          <Text style={{
            color: '#FFFFFF',
            fontWeight: '600',
            fontSize: 12,
          }}>
            Complete ✓
          </Text>
        </TouchableOpacity>

        {challenge.allowPhotos && (
          <TouchableOpacity
            onPress={onPhotoUpload}
            style={{
              backgroundColor: '#F3F4F6',
              borderRadius: 8,
              paddingVertical: 8,
              paddingHorizontal: 8,
              marginLeft: 4,
            }}
          >
            <Ionicons name="camera" size={14} color="#6B7280" />
          </TouchableOpacity>
        )}
      </View>

      {/* Secondary Actions */}
      <View style={{ flexDirection: 'row' }}>
        {challenge.leaderboardEnabled && (
          <TouchableOpacity
            onPress={onViewLeaderboard}
            style={{
              flex: 1,
              backgroundColor: '#F8F9FA',
              borderRadius: 6,
              paddingVertical: 6,
              alignItems: 'center',
              marginRight: 4,
            }}
          >
            <Text style={{
              fontSize: 10,
              color: '#6B7280',
              fontWeight: '600',
            }}>
              🏆 Leaderboard
            </Text>
          </TouchableOpacity>
        )}

        {challenge.allowBuddies && (
          <TouchableOpacity
            onPress={onFindBuddy}
            style={{
              flex: 1,
              backgroundColor: '#F8F9FA',
              borderRadius: 6,
              paddingVertical: 6,
              alignItems: 'center',
              marginLeft: 4,
            }}
          >
            <Text style={{
              fontSize: 10,
              color: '#6B7280',
              fontWeight: '600',
            }}>
              👥 Buddies
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

// Enhanced Featured Challenge Card
function EnhancedFeaturedChallengeCard({ 
  challenge, 
  onJoin,
  onViewLeaderboard,
  onFindBuddy,
}: { 
  challenge: any;
  onJoin: () => void;
  onViewLeaderboard: () => void;
  onFindBuddy: () => void;
}) {
  return (
    <View style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      overflow: 'hidden',
      borderWidth: 2,
      borderColor: challenge.color + '30',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 6,
    }}>
      {/* Header */}
      <View style={{
        backgroundColor: challenge.color + '10',
        paddingHorizontal: 20,
        paddingVertical: 16,
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
          <Text style={{ fontSize: 32, marginRight: 12 }}>{challenge.emoji}</Text>
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 4,
            }}>
              {challenge.title}
            </Text>
            <Text style={{
              fontSize: 16,
              color: '#6B7280',
            }}>
              {challenge.description}
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}>
          <View style={{
            backgroundColor: challenge.color,
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 12,
            marginRight: 8,
            marginBottom: 4,
          }}>
            <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' }}>
              FEATURED
            </Text>
          </View>

          {challenge.streakEnabled && (
            <View style={{
              backgroundColor: '#F59E0B',
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 12,
              marginRight: 8,
              marginBottom: 4,
            }}>
              <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' }}>
                🔥 STREAKS
              </Text>
            </View>
          )}

          {challenge.allowPhotos && (
            <View style={{
              backgroundColor: '#EC4899',
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 12,
              marginRight: 8,
              marginBottom: 4,
            }}>
              <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' }}>
                📸 PHOTOS
              </Text>
            </View>
          )}

          {challenge.allowBuddies && (
            <View style={{
              backgroundColor: '#8B5CF6',
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 12,
              marginBottom: 4,
            }}>
              <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' }}>
                👥 BUDDIES
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Challenge Photos Preview */}
      {challenge.photos?.length > 0 && (
        <View style={{ paddingHorizontal: 20, paddingTop: 16 }}>
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#111827',
            marginBottom: 8,
          }}>
            Recent Photos from Community 📸
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {challenge.photos.map((photo, idx) => (
              <View
                key={photo.id}
                style={{
                  width: 80,
                  marginRight: 8,
                }}
              >
                <View style={{
                  width: 80,
                  height: 80,
                  borderRadius: 8,
                  backgroundColor: '#F3F4F6',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 4,
                }}>
                  <Text style={{ fontSize: 24 }}>📸</Text>
                </View>
                <Text style={{
                  fontSize: 10,
                  color: '#6B7280',
                  textAlign: 'center',
                }} numberOfLines={2}>
                  {photo.caption}
                </Text>
                <Text style={{
                  fontSize: 8,
                  color: '#9CA3AF',
                  textAlign: 'center',
                  marginTop: 2,
                }}>
                  by {photo.userName}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Content */}
      <View style={{ padding: 20 }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 16,
        }}>
          <ChallengeStatItem
            icon="calendar"
            label="Duration"
            value={challenge.duration}
            color={challenge.color}
          />
          <ChallengeStatItem
            icon="people"
            label="Participants"
            value={challenge.participants.toString()}
            color={challenge.color}
          />
          <ChallengeStatItem
            icon="star"
            label="Points"
            value={challenge.points.toString()}
            color={challenge.color}
          />
        </View>

        {/* Action Buttons */}
        {challenge.userStatus === 'joined' ? (
          <View>
            <View style={{
              backgroundColor: '#10B981' + '20',
              borderRadius: 12,
              padding: 12,
              alignItems: 'center',
              marginBottom: 12,
            }}>
              <Text style={{
                color: '#10B981',
                fontWeight: 'bold',
                fontSize: 16,
              }}>
                ✓ Joined - Keep it up!
              </Text>
            </View>

            <View style={{ flexDirection: 'row' }}>
              {challenge.leaderboardEnabled && (
                <TouchableOpacity
                  onPress={onViewLeaderboard}
                  style={{
                    flex: 1,
                    backgroundColor: challenge.color,
                    borderRadius: 8,
                    paddingVertical: 10,
                    alignItems: 'center',
                    marginRight: 6,
                  }}
                >
                  <Text style={{
                    color: '#FFFFFF',
                    fontWeight: '600',
                    fontSize: 14,
                  }}>
                    🏆 Leaderboard
                  </Text>
                </TouchableOpacity>
              )}

              {challenge.allowBuddies && (
                <TouchableOpacity
                  onPress={onFindBuddy}
                  style={{
                    flex: 1,
                    backgroundColor: '#8B5CF6',
                    borderRadius: 8,
                    paddingVertical: 10,
                    alignItems: 'center',
                    marginLeft: 6,
                  }}
                >
                  <Text style={{
                    color: '#FFFFFF',
                    fontWeight: '600',
                    fontSize: 14,
                  }}>
                    👥 Find Buddy
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ) : (
          <TouchableOpacity
            onPress={onJoin}
            style={{
              backgroundColor: challenge.color,
              borderRadius: 12,
              paddingVertical: 14,
              alignItems: 'center',
            }}
          >
            <Text style={{
              color: '#FFFFFF',
              fontWeight: 'bold',
              fontSize: 16,
            }}>
              Join Challenge 🚀
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

// Compact Challenge Card (like image - for Available Challenges section)
function EnhancedChallengeCard({ 
  challenge, 
  onJoin,
  onViewLeaderboard,
  onFindBuddy,
  style 
}: { 
  challenge: any;
  onJoin: () => void;
  onViewLeaderboard: () => void;
  onFindBuddy: () => void;
  style?: any;
}) {
  // Featured challenges only show featured badge if they're the first one
  const isFeatured = false; // Only featured challenge card should have this badge

  return (
    <View style={[{
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 16,
      borderWidth: 1,
      borderColor: '#E5E7EB',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 3,
    }, style]}>
      {/* Title */}
      <Text style={{
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 8,
      }}>
        {challenge.title}
      </Text>

      {/* Description */}
      <Text style={{
        fontSize: 15,
        color: '#6B7280',
        marginBottom: 12,
        lineHeight: 20,
      }}>
        {challenge.description}
      </Text>

      {/* Badges Row */}
      <View style={{ flexDirection: 'row', marginBottom: 16, flexWrap: 'wrap' }}>
        {isFeatured && (
          <View style={{
            backgroundColor: challenge.color,
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 12,
            marginRight: 8,
            marginBottom: 4,
          }}>
            <Text style={{
              fontSize: 11,
              fontWeight: 'bold',
              color: '#FFFFFF',
            }}>
              FEATURED
            </Text>
          </View>
        )}
        
        {challenge.streakEnabled && (
          <View style={{
            backgroundColor: '#F59E0B',
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 12,
            marginRight: 8,
            marginBottom: 4,
          }}>
            <Text style={{
              fontSize: 11,
              fontWeight: 'bold',
              color: '#FFFFFF',
            }}>
              🔥 STREAKS
            </Text>
          </View>
        )}
        
        {challenge.allowPhotos && (
          <View style={{
            backgroundColor: '#EC4899',
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 12,
            marginRight: 8,
            marginBottom: 4,
          }}>
            <Text style={{
              fontSize: 11,
              fontWeight: 'bold',
              color: '#FFFFFF',
            }}>
              📸 PHOTOS
            </Text>
          </View>
        )}
      </View>

      {/* Stats Row - Compact Design */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingVertical: 16,
        marginBottom: 16,
      }}>
        {/* Duration */}
        <View style={{ alignItems: 'center', flex: 1 }}>
          <Ionicons name="calendar-outline" size={24} color={challenge.color} />
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#6B7280',
            marginTop: 4,
          }}>
            Duration
          </Text>
          <Text style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: challenge.color,
            marginTop: 2,
          }}>
            {challenge.duration}
          </Text>
        </View>

        {/* Participants */}
        <View style={{ alignItems: 'center', flex: 1 }}>
          <Ionicons name="people-outline" size={24} color={challenge.color} />
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#6B7280',
            marginTop: 4,
          }}>
            Participants
          </Text>
          <Text style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: challenge.color,
            marginTop: 2,
          }}>
            {challenge.participants}
          </Text>
        </View>

        {/* Points */}
        <View style={{ alignItems: 'center', flex: 1 }}>
          <Ionicons name="star-outline" size={24} color={challenge.color} />
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: '#6B7280',
            marginTop: 4,
          }}>
            Points
          </Text>
          <Text style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: challenge.color,
            marginTop: 2,
          }}>
            {challenge.points}
          </Text>
        </View>
      </View>

      {/* Action Button */}
      {challenge.userStatus === 'joined' ? (
        <View>
          <View style={{
            backgroundColor: '#10B981',
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: 'center',
            marginBottom: 8,
          }}>
            <Text style={{
              color: '#FFFFFF',
              fontWeight: 'bold',
              fontSize: 16,
            }}>
              ✓ Joined - Keep Going!
            </Text>
          </View>

          {/* Secondary Actions */}
          {(challenge.leaderboardEnabled || challenge.allowBuddies) && (
            <View style={{ flexDirection: 'row' }}>
              {challenge.leaderboardEnabled && (
                <TouchableOpacity
                  onPress={onViewLeaderboard}
                  style={{
                    flex: 1,
                    backgroundColor: '#F8F9FA',
                    borderRadius: 8,
                    paddingVertical: 10,
                    alignItems: 'center',
                    marginRight: challenge.allowBuddies ? 4 : 0,
                  }}
                >
                  <Text style={{
                    fontSize: 13,
                    color: '#6B7280',
                    fontWeight: '600',
                  }}>
                    🏆 Leaderboard
                  </Text>
                </TouchableOpacity>
              )}

              {challenge.allowBuddies && (
                <TouchableOpacity
                  onPress={onFindBuddy}
                  style={{
                    flex: 1,
                    backgroundColor: '#F8F9FA',
                    borderRadius: 8,
                    paddingVertical: 10,
                    alignItems: 'center',
                    marginLeft: challenge.leaderboardEnabled ? 4 : 0,
                  }}
                >
                  <Text style={{
                    fontSize: 13,
                    color: '#6B7280',
                    fontWeight: '600',
                  }}>
                    👥 Find Buddy
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      ) : challenge.userStatus === 'completed' ? (
        <View style={{
          backgroundColor: '#F59E0B' + '20',
          borderRadius: 12,
          paddingVertical: 14,
          alignItems: 'center',
        }}>
          <Text style={{
            color: '#F59E0B',
            fontWeight: 'bold',
            fontSize: 16,
          }}>
            🏆 Completed
          </Text>
        </View>
      ) : (
        <TouchableOpacity
          onPress={onJoin}
          style={{
            backgroundColor: challenge.color,
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: 'center',
          }}
        >
          <Text style={{
            color: '#FFFFFF',
            fontWeight: 'bold',
            fontSize: 16,
          }}>
            Join Challenge 🚀
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// Challenge Stat Item Component
function ChallengeStatItem({ 
  icon, 
  label, 
  value, 
  color, 
  compact = false 
}: { 
  icon: string; 
  label: string; 
  value: string; 
  color: string; 
  compact?: boolean;
}) {
  return (
    <View style={{ 
      flexDirection: compact ? 'row' : 'column', 
      alignItems: 'center', 
      marginRight: compact ? 16 : 0,
      flex: compact ? 0 : 1,
    }}>
      <Ionicons 
        name={icon as any} 
        size={compact ? 14 : 16} 
        color={color} 
        style={{ marginBottom: compact ? 0 : 4, marginRight: compact ? 4 : 0 }} 
      />
      <Text style={{
        fontSize: compact ? 12 : 14,
        fontWeight: '600',
        color: '#6B7280',
        textAlign: 'center',
      }}>
        {compact ? `${label} ${value}` : label}
      </Text>
      {!compact && (
        <Text style={{
          fontSize: 12,
          color: color,
          fontWeight: '600',
          textAlign: 'center',
          marginTop: 2,
        }}>
          {value}
        </Text>
      )}
    </View>
  );
}

// Photo Upload Modal
function PhotoUploadModal({
  visible,
  challengeId,
  onClose,
  onUpload,
}: {
  visible: boolean;
  challengeId: string;
  onClose: () => void;
  onUpload: (photoUri: string, caption: string) => void;
}) {
  const [caption, setCaption] = useState('');

  const handleUpload = () => {
    if (caption.trim()) {
      onUpload('mock-photo-uri', caption.trim());
      setCaption('');
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
          backgroundColor: '#FFFFFF',
        }}>
          <TouchableOpacity onPress={onClose}>
            <Text style={{ fontSize: 16, color: '#6B7280' }}>Cancel</Text>
          </TouchableOpacity>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
          }}>
            Share Challenge Photo
          </Text>
          <TouchableOpacity onPress={handleUpload} disabled={!caption.trim()}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: caption.trim() ? '#5856D6' : '#9CA3AF',
            }}>
              Share
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={{ flex: 1, padding: 16 }}>
          {/* Mock Camera/Photo Picker */}
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            marginBottom: 16,
            borderWidth: 1,
            borderColor: '#E5E7EB',
          }}>
            <View style={{
              height: 200,
              borderRadius: 12,
              backgroundColor: '#F3F4F6',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Ionicons name="camera" size={48} color="#6B7280" />
              <Text style={{
                fontSize: 16,
                color: '#6B7280',
                marginTop: 8,
              }}>
                Tap to take photo or choose from gallery
              </Text>
            </View>
          </View>

          {/* Caption Input */}
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 16,
            borderWidth: 1,
            borderColor: '#E5E7EB',
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: '#111827',
              marginBottom: 8,
            }}>
              Add a caption
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                fontSize: 16,
                minHeight: 80,
                textAlignVertical: 'top',
              }}
              placeholder="Share your progress, what you learned, or how you feel..."
              value={caption}
              onChangeText={setCaption}
              multiline
              maxLength={200}
            />
            <Text style={{
              fontSize: 12,
              color: '#9CA3AF',
              textAlign: 'right',
              marginTop: 4,
            }}>
              {caption.length}/200
            </Text>
          </View>

          {/* Tips */}
          <View style={{
            backgroundColor: '#F0F9FF',
            borderRadius: 12,
            padding: 16,
            marginTop: 16,
            borderWidth: 1,
            borderColor: '#BAE6FD',
          }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '600',
              color: '#0369A1',
              marginBottom: 8,
            }}>
              💡 Photo Tips
            </Text>
            <Text style={{
              fontSize: 13,
              color: '#0369A1',
              lineHeight: 18,
            }}>
              • Show your progress in action{'\n'}
              • Include family members when appropriate{'\n'}
              • Share what made today special{'\n'}
              • Inspire others with your journey
            </Text>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

// Leaderboard Modal
function LeaderboardModal({
  visible,
  challenge,
  onClose,
}: {
  visible: boolean;
  challenge?: any;
  onClose: () => void;
}) {
  if (!challenge) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
          backgroundColor: '#FFFFFF',
        }}>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#6B7280" />
          </TouchableOpacity>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
          }}>
            🏆 Leaderboard
          </Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView style={{ flex: 1 }}>
          <View style={{ padding: 16 }}>
            <Text style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 4,
              textAlign: 'center',
            }}>
              {challenge.title}
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#6B7280',
              textAlign: 'center',
              marginBottom: 24,
            }}>
              See how you rank against other parents
            </Text>

            {/* Top 3 Podium */}
            {challenge.leaderboard?.length >= 3 && (
              <View style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 16,
                padding: 20,
                marginBottom: 20,
                borderWidth: 1,
                borderColor: '#E5E7EB',
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'end',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}>
                  {/* 2nd Place */}
                  <View style={{ alignItems: 'center', marginHorizontal: 8 }}>
                    <View style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      backgroundColor: '#D1D5DB',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 8,
                    }}>
                      <Text style={{
                        fontSize: 16,
                        fontWeight: 'bold',
                        color: '#FFFFFF',
                      }}>
                        {challenge.leaderboard[1].userAvatar}
                      </Text>
                    </View>
                    <View style={{
                      backgroundColor: '#D1D5DB',
                      width: 50,
                      height: 40,
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderTopLeftRadius: 8,
                      borderTopRightRadius: 8,
                    }}>
                      <Text style={{
                        fontSize: 18,
                        fontWeight: 'bold',
                        color: '#FFFFFF',
                      }}>
                        2
                      </Text>
                    </View>
                  </View>

                  {/* 1st Place */}
                  <View style={{ alignItems: 'center', marginHorizontal: 8 }}>
                    <View style={{
                      width: 48,
                      height: 48,
                      borderRadius: 24,
                      backgroundColor: '#F59E0B',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 8,
                    }}>
                      <Text style={{
                        fontSize: 20,
                        fontWeight: 'bold',
                        color: '#FFFFFF',
                      }}>
                        {challenge.leaderboard[0].userAvatar}
                      </Text>
                    </View>
                    <View style={{
                      backgroundColor: '#F59E0B',
                      width: 60,
                      height: 60,
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderTopLeftRadius: 8,
                      borderTopRightRadius: 8,
                    }}>
                      <Text style={{
                        fontSize: 24,
                        fontWeight: 'bold',
                        color: '#FFFFFF',
                      }}>
                        1
                      </Text>
                    </View>
                  </View>

                  {/* 3rd Place */}
                  <View style={{ alignItems: 'center', marginHorizontal: 8 }}>
                    <View style={{
                      width: 36,
                      height: 36,
                      borderRadius: 18,
                      backgroundColor: '#CD7F32',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 8,
                    }}>
                      <Text style={{
                        fontSize: 14,
                        fontWeight: 'bold',
                        color: '#FFFFFF',
                      }}>
                        {challenge.leaderboard[2].userAvatar}
                      </Text>
                    </View>
                    <View style={{
                      backgroundColor: '#CD7F32',
                      width: 45,
                      height: 30,
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderTopLeftRadius: 8,
                      borderTopRightRadius: 8,
                    }}>
                      <Text style={{
                        fontSize: 16,
                        fontWeight: 'bold',
                        color: '#FFFFFF',
                      }}>
                        3
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            )}

            {/* Full Leaderboard */}
            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}>
              {challenge.leaderboard?.map((entry, index) => (
                <View
                  key={entry.userId}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    borderBottomWidth: index < challenge.leaderboard.length - 1 ? 1 : 0,
                    borderBottomColor: '#F3F4F6',
                    backgroundColor: entry.userId === 'current-user' ? '#F0F9FF' : 'transparent',
                  }}
                >
                  <View style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    backgroundColor: entry.rank <= 3 
                      ? (entry.rank === 1 ? '#F59E0B' : entry.rank === 2 ? '#D1D5DB' : '#CD7F32')
                      : challenge.color,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 12,
                  }}>
                    <Text style={{
                      fontSize: 14,
                      fontWeight: 'bold',
                      color: '#FFFFFF',
                    }}>
                      {entry.rank <= 3 ? entry.rank : entry.userAvatar}
                    </Text>
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={{
                      fontSize: 16,
                      fontWeight: '600',
                      color: '#111827',
                      marginBottom: 2,
                    }}>
                      {entry.userName}
                      {entry.userId === 'current-user' && (
                        <Text style={{ color: '#5856D6' }}> (You)</Text>
                      )}
                    </Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontSize: 12, color: '#6B7280' }}>
                        {entry.progress}% complete
                      </Text>
                      {entry.streak > 0 && (
                        <Text style={{
                          fontSize: 12,
                          color: '#F59E0B',
                          marginLeft: 8,
                        }}>
                          🔥 {entry.streak} days
                        </Text>
                      )}
                    </View>
                  </View>

                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={{
                      fontSize: 16,
                      fontWeight: 'bold',
                      color: challenge.color,
                    }}>
                      {entry.points} pts
                    </Text>
                    <Text style={{
                      fontSize: 12,
                      color: '#6B7280',
                    }}>
                      #{entry.rank}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

// Buddy Finder Modal
function BuddyFinderModal({
  visible,
  challenge,
  onClose,
}: {
  visible: boolean;
  challenge?: any;
  onClose: () => void;
}) {
  if (!challenge) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
          backgroundColor: '#FFFFFF',
        }}>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#6B7280" />
          </TouchableOpacity>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
          }}>
            👥 Find Challenge Buddy
          </Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView style={{ flex: 1 }}>
          <View style={{ padding: 16 }}>
            <Text style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 4,
              textAlign: 'center',
            }}>
              {challenge.title}
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#6B7280',
              textAlign: 'center',
              marginBottom: 24,
            }}>
              Find accountability partners to stay motivated together
            </Text>

            {/* Current Buddies */}
            {challenge.buddies?.length > 0 && (
              <View style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 16,
                padding: 16,
                marginBottom: 20,
                borderWidth: 1,
                borderColor: '#E5E7EB',
              }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#111827',
                  marginBottom: 12,
                }}>
                  Your Challenge Buddies
                </Text>

                {challenge.buddies.map((buddy, index) => (
                  <View
                    key={buddy.id}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingVertical: 12,
                      borderBottomWidth: index < challenge.buddies.length - 1 ? 1 : 0,
                      borderBottomColor: '#F3F4F6',
                    }}
                  >
                    <View style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      backgroundColor: challenge.color,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 12,
                    }}>
                      <Text style={{
                        fontSize: 14,
                        fontWeight: 'bold',
                        color: '#FFFFFF',
                      }}>
                        {buddy.userAvatar}
                      </Text>
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={{
                        fontSize: 16,
                        fontWeight: '600',
                        color: '#111827',
                        marginBottom: 2,
                      }}>
                        {buddy.userName}
                      </Text>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={{
                          fontSize: 12,
                          color: '#6B7280',
                        }}>
                          {buddy.progress}% complete
                        </Text>
                        {buddy.streak > 0 && (
                          <Text style={{
                            fontSize: 12,
                            color: '#F59E0B',
                            marginLeft: 8,
                          }}>
                            🔥 {buddy.streak} days
                          </Text>
                        )}
                      </View>
                    </View>

                    <Text style={{
                      fontSize: 12,
                      color: '#9CA3AF',
                    }}>
                      {buddy.lastActivity}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* Available Buddies */}
            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              padding: 16,
              marginBottom: 20,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#111827',
                marginBottom: 12,
              }}>
                Available Challenge Partners
              </Text>

              {mockAvailableBuddies.map((buddy, index) => (
                <View
                  key={buddy.id}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: 12,
                    borderBottomWidth: index < mockAvailableBuddies.length - 1 ? 1 : 0,
                    borderBottomColor: '#F3F4F6',
                  }}
                >
                  <View style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: '#8B5CF6',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 12,
                  }}>
                    <Text style={{
                      fontSize: 14,
                      fontWeight: 'bold',
                      color: '#FFFFFF',
                    }}>
                      {buddy.avatar}
                    </Text>
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={{
                      fontSize: 16,
                      fontWeight: '600',
                      color: '#111827',
                      marginBottom: 2,
                    }}>
                      {buddy.name}
                    </Text>
                    <Text style={{
                      fontSize: 12,
                      color: '#6B7280',
                      marginBottom: 4,
                    }}>
                      {buddy.bio}
                    </Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{
                        fontSize: 12,
                        color: '#6B7280',
                      }}>
                        {buddy.completedChallenges} challenges completed
                      </Text>
                      {buddy.currentStreak > 0 && (
                        <Text style={{
                          fontSize: 12,
                          color: '#F59E0B',
                          marginLeft: 8,
                        }}>
                          🔥 {buddy.currentStreak} days
                        </Text>
                      )}
                    </View>
                  </View>

                  <TouchableOpacity
                    style={{
                      backgroundColor: '#8B5CF6',
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 16,
                    }}
                  >
                    <Text style={{
                      color: '#FFFFFF',
                      fontSize: 12,
                      fontWeight: '600',
                    }}>
                      Connect
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            {/* How Buddies Work */}
            <View style={{
              backgroundColor: '#F0F9FF',
              borderRadius: 12,
              padding: 16,
              borderWidth: 1,
              borderColor: '#BAE6FD',
            }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#0369A1',
                marginBottom: 8,
              }}>
                💡 How Challenge Buddies Work
              </Text>
              <Text style={{
                fontSize: 13,
                color: '#0369A1',
                lineHeight: 18,
              }}>
                • Get matched with parents doing the same challenge{'\n'}
                • Send encouragement and share progress{'\n'}
                • Hold each other accountable to daily goals{'\n'}
                • Share photos and celebrate milestones together{'\n'}
                • Build lasting friendships through shared goals
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

// Mock Data with Varied Features
const mockChallenges: Challenge[] = [
  {
    id: 'challenge-1',
    title: '30-Day Mindful Parenting',
    description: 'Practice 10 minutes of mindfulness daily to become a more present, patient parent.',
    category: 'parenting',
    duration: '30 days',
    participants: 1247,
    completionRate: 73,
    difficulty: 'easy',
    points: 300,
    startDate: new Date('2024-12-01'),
    endDate: new Date('2024-12-31'),
    status: 'active',
    userStatus: 'not-joined',
    progress: 0,
    emoji: '🧘‍♀️',
    color: '#8B5CF6',
    dailyGoal: 'Practice 10 minutes of mindfulness',
    milestones: ['Week 1: Building the habit', 'Week 2: Deeper awareness', 'Week 3: Emotional regulation', 'Week 4: Integration'],
    allowPhotos: true,
    allowBuddies: true,
    streakEnabled: true,
    leaderboardEnabled: true,
    buddyLimit: 3,
  },
  {
    id: 'challenge-2',
    title: 'Family Fitness Fun',
    description: '20 minutes of physical activity with your kids every day.',
    category: 'health',
    duration: '21 days',
    participants: 892,
    completionRate: 68,
    difficulty: 'medium',
    points: 210,
    startDate: new Date('2024-12-01'),
    endDate: new Date('2024-12-21'),
    status: 'active',
    userStatus: 'not-joined',
    progress: 0,
    emoji: '🏃‍♀️',
    color: '#10B981',
    dailyGoal: '20 minutes active play with kids',
    milestones: ['Week 1: Movement basics', 'Week 2: Fun games', 'Week 3: Healthy habits'],
    allowPhotos: true,
    allowBuddies: true,
    streakEnabled: true,
    leaderboardEnabled: false, // This one has no leaderboard
    buddyLimit: 5,
  },
  {
    id: 'challenge-3',
    title: 'Screen-Free Bedtime Stories',
    description: 'Replace screen time with reading together every night.',
    category: 'family-time',
    duration: '14 days',
    participants: 654,
    completionRate: 85,
    difficulty: 'easy',
    points: 140,
    startDate: new Date('2024-12-01'),
    endDate: new Date('2024-12-14'),
    status: 'active',
    userStatus: 'not-joined',
    progress: 0,
    emoji: '📚',
    color: '#F59E0B',
    dailyGoal: 'Read together for 15 minutes',
    milestones: ['Week 1: New routine', 'Week 2: Story magic'],
    allowPhotos: false, // This one has no photos
    allowBuddies: false, // This one has no buddies
    streakEnabled: true,
    leaderboardEnabled: true,
    buddyLimit: 0,
  },
  {
    id: 'challenge-4',
    title: 'Gratitude Journaling',
    description: 'Write down 3 things you\'re grateful for as a parent each day.',
    category: 'self-care',
    duration: '7 days',
    participants: 423,
    completionRate: 91,
    difficulty: 'easy',
    points: 70,
    startDate: new Date('2024-12-09'),
    endDate: new Date('2024-12-15'),
    status: 'active',
    userStatus: 'not-joined',
    progress: 0,
    emoji: '✨',
    color: '#EC4899',
    dailyGoal: 'Write 3 gratitude points',
    milestones: ['Day 3: Finding joy', 'Day 7: Appreciation mindset'],
    allowPhotos: true,
    allowBuddies: false, // This one has no buddies
    streakEnabled: false, // This one has no streaks
    leaderboardEnabled: false, // This one has no leaderboard
    buddyLimit: 0,
  },
  {
    id: 'challenge-5',
    title: 'Healthy Lunch Prep',
    description: 'Prepare nutritious lunches for the family every day this week.',
    category: 'health',
    duration: '7 days',
    participants: 789,
    completionRate: 79,
    difficulty: 'medium',
    points: 105,
    startDate: new Date('2024-12-09'),
    endDate: new Date('2024-12-15'),
    status: 'active',
    userStatus: 'not-joined',
    progress: 0,
    emoji: '🥗',
    color: '#059669',
    dailyGoal: 'Prepare healthy family lunch',
    milestones: ['Day 3: Recipe variety', 'Day 7: Meal planning'],
    allowPhotos: true,
    allowBuddies: true,
    streakEnabled: true,
    leaderboardEnabled: true,
    buddyLimit: 4,
  },
  {
    id: 'challenge-6',
    title: 'Learning Together Time',
    description: 'Spend 30 minutes learning something new with your child daily.',
    category: 'learning',
    duration: '10 days',
    participants: 567,
    completionRate: 82,
    difficulty: 'easy',
    points: 150,
    startDate: new Date('2024-12-06'),
    endDate: new Date('2024-12-15'),
    status: 'active',
    userStatus: 'not-joined',
    progress: 0,
    emoji: '🎓',
    color: '#3B82F6',
    dailyGoal: '30 minutes of learning together',
    milestones: ['Day 3: Curiosity sparked', 'Day 7: Knowledge shared', 'Day 10: Learning bond'],
    allowPhotos: true,
    allowBuddies: false, // This one has no buddies
    streakEnabled: true,
    leaderboardEnabled: true,
    buddyLimit: 0,
  },
];

const mockUserStreaks: Record<string, UserStreak> = {
  'challenge-1': {
    challengeId: 'challenge-1',
    currentStreak: 5,
    bestStreak: 12,
    lastCompletedDate: '2024-12-14',
  },
  'challenge-2': {
    challengeId: 'challenge-2',
    currentStreak: 3,
    bestStreak: 8,
    lastCompletedDate: '2024-12-13',
  },
};

const mockChallengePhotos: ChallengePhoto[] = [
  {
    id: 'photo-1',
    challengeId: 'challenge-1',
    userId: 'user-1',
    userName: 'Sarah M.',
    userAvatar: 'SM',
    photoUri: 'mock-photo-1',
    caption: 'Morning meditation with my little one 🧘‍♀️',
    timestamp: new Date('2024-12-14T08:30:00Z'),
    likes: 12,
    liked: false,
  },
  {
    id: 'photo-2',
    challengeId: 'challenge-1',
    userId: 'user-2',
    userName: 'Mike J.',
    userAvatar: 'MJ',
    photoUri: 'mock-photo-2',
    caption: 'Peaceful moment before the day starts',
    timestamp: new Date('2024-12-13T07:15:00Z'),
    likes: 8,
    liked: true,
  },
  {
    id: 'photo-3',
    challengeId: 'challenge-2',
    userId: 'user-3',
    userName: 'Emma L.',
    userAvatar: 'EL',
    photoUri: 'mock-photo-3',
    caption: 'Dance party in the living room! 💃',
    timestamp: new Date('2024-12-14T16:45:00Z'),
    likes: 15,
    liked: false,
  },
];

const mockBuddies: Record<string, ChallengeBuddy[]> = {
  'challenge-1': [
    {
      id: 'buddy-1',
      challengeId: 'challenge-1',
      userId: 'user-4',
      userName: 'Lisa W.',
      userAvatar: 'LW',
      progress: 67,
      streak: 5,
      lastActivity: '2 hours ago',
    },
    {
      id: 'buddy-2',
      challengeId: 'challenge-1',
      userId: 'user-5',
      userName: 'David K.',
      userAvatar: 'DK',
      progress: 45,
      streak: 3,
      lastActivity: '1 day ago',
    },
  ],
  'challenge-2': [
    {
      id: 'buddy-3',
      challengeId: 'challenge-2',
      userId: 'user-6',
      userName: 'Amy R.',
      userAvatar: 'AR',
      progress: 78,
      streak: 7,
      lastActivity: '4 hours ago',
    },
  ],
};

const mockLeaderboards: Record<string, LeaderboardEntry[]> = {
  'challenge-1': [
    {
      userId: 'user-7',
      userName: 'Jennifer S.',
      userAvatar: 'JS',
      points: 285,
      streak: 15,
      progress: 95,
      rank: 1,
      badge: '🏆',
    },
    {
      userId: 'user-8',
      userName: 'Carlos M.',
      userAvatar: 'CM',
      points: 270,
      streak: 12,
      progress: 90,
      rank: 2,
    },
    {
      userId: 'current-user',
      userName: 'You',
      userAvatar: 'U',
      points: 150,
      streak: 5,
      progress: 50,
      rank: 12,
    },
    {
      userId: 'user-9',
      userName: 'Rachel P.',
      userAvatar: 'RP',
      points: 255,
      streak: 10,
      progress: 85,
      rank: 3,
    },
  ],
  'challenge-3': [
    {
      userId: 'user-10',
      userName: 'Tom B.',
      userAvatar: 'TB',
      points: 140,
      streak: 14,
      progress: 100,
      rank: 1,
      badge: '🥇',
    },
    {
      userId: 'user-11',
      userName: 'Nina C.',
      userAvatar: 'NC',
      points: 135,
      streak: 13,
      progress: 93,
      rank: 2,
    },
    {
      userId: 'user-12',
      userName: 'Alex D.',
      userAvatar: 'AD',
      points: 128,
      streak: 12,
      progress: 86,
      rank: 3,
    },
  ],
  'challenge-5': [
    {
      userId: 'user-13',
      userName: 'Maria L.',
      userAvatar: 'ML',
      points: 105,
      streak: 7,
      progress: 100,
      rank: 1,
      badge: '🍎',
    },
    {
      userId: 'user-14',
      userName: 'John K.',
      userAvatar: 'JK',
      points: 95,
      streak: 6,
      progress: 86,
      rank: 2,
    },
  ],
  'challenge-6': [
    {
      userId: 'user-15',
      userName: 'Sophie T.',
      userAvatar: 'ST',
      points: 150,
      streak: 10,
      progress: 100,
      rank: 1,
      badge: '🎯',
    },
    {
      userId: 'user-16',
      userName: 'Ben H.',
      userAvatar: 'BH',
      points: 135,
      streak: 9,
      progress: 90,
      rank: 2,
    },
  ],
};

const mockAvailableBuddies = [
  {
    id: 'available-1',
    name: 'Jessica M.',
    avatar: 'JM',
    bio: 'Mom of 2, love mindfulness and yoga',
    completedChallenges: 8,
    currentStreak: 12,
  },
  {
    id: 'available-2',
    name: 'Ryan T.',
    avatar: 'RT',
    bio: 'Dad trying to be more present with kids',
    completedChallenges: 5,
    currentStreak: 7,
  },
  {
    id: 'available-3',
    name: 'Priya K.',
    avatar: 'PK',
    bio: 'Working mom seeking balance',
    completedChallenges: 12,
    currentStreak: 15,
  },
];