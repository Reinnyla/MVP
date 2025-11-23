import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useRouter } from 'expo-router';

interface PodCardProps {
  pod: {
    id: string;
    name: string;
    description: string | null;
    pod_type: 'date-night' | 'after-school' | 'park-walk' | 'hybrid' | 'custom';
    status: 'draft' | 'active' | 'paused' | 'completed';
    location: string | null;
    anchor_spot?: string | null;
    visibility: 'private' | 'invite-link' | 'discoverable';
    max_families: number;
    requires_playdate: boolean;
    trial_period_days: number;
    pledge_signed: boolean;
    invite_code?: string | null;
    age_ranges: string[];
    creator?: {
      id: string;
      full_name: string;
      avatar_url?: string;
    };
    members?: Array<{
      id: string;
      status: 'pending' | 'trial' | 'active' | 'vacation' | 'left';
      trial_start_date?: string | null;
      trial_end_date?: string | null;
      pledge_signed_at?: string | null;
      playdate_completed?: boolean;
      role: 'host' | 'admin' | 'member';
      family: {
        id: string;
        name: string;
        avatar_url?: string;
      };
    }>;
    sessions?: Array<{
      id: string;
      session_type: string;
      name: string;
      frequency: string;
      start_time: string;
      end_time: string;
    }>;
  };
  onPress?: () => void;
  onJoinPod?: () => void;
  onLeavePod?: () => void;
  onSignPledge?: () => void;
  showJoinButton?: boolean;
  cardStyle?: object;
}

const POD_TYPE_CONFIG = {
  'date-night': { 
    label: 'Date Night Crew', 
    icon: 'moon', 
    color: '#8B5CF6',
    bgColor: '#F3F4F6' 
  },
  'after-school': { 
    label: 'After-School Play', 
    icon: 'backpack', 
    color: '#F59E0B',
    bgColor: '#FEF3C7' 
  },
  'park-walk': { 
    label: 'Park Walk', 
    icon: 'walk', 
    color: '#10B981',
    bgColor: '#D1FAE5' 
  },
  'hybrid': { 
    label: 'Hybrid', 
    icon: 'repeat', 
    color: '#3B82F6',
    bgColor: '#DBEAFE' 
  },
  'custom': { 
    label: 'Custom', 
    icon: 'star', 
    color: '#EF4444',
    bgColor: '#FEE2E2' 
  },
};

export function PodCard({ 
  pod, 
  onPress, 
  onJoinPod, 
  onLeavePod, 
  onSignPledge,
  showJoinButton = false,
  cardStyle = {}
}: PodCardProps) {
  const router = useRouter();
  const [showMembers, setShowMembers] = useState(false);

  const podTypeConfig = POD_TYPE_CONFIG[pod.pod_type] || POD_TYPE_CONFIG.custom;
  const activeMembers = pod.members?.filter(m => ['active', 'trial'].includes(m.status)) || [];
  const trialMembers = pod.members?.filter(m => m.status === 'trial') || [];
  const vacationMembers = pod.members?.filter(m => m.status === 'vacation') || [];
  const isFull = activeMembers.length >= pod.max_families;

  // Check if current user needs to sign pledge
  const needsPledgeSigning = pod.status === 'draft' && !pod.pledge_signed;

  // Calculate trial days remaining for trial members
  const getTrialDaysRemaining = (member: any) => {
    if (!member.trial_end_date) return 0;
    const endDate = new Date(member.trial_end_date);
    const now = new Date();
    const diffTime = endDate.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <TouchableOpacity
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#F1F1F1',
        ...cardStyle,
      }}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleSection}>
          {/* Pod Type Badge */}
          <View style={[styles.podTypeBadge, { backgroundColor: podTypeConfig.bgColor }]}>
            <Ionicons name={podTypeConfig.icon as any} size={14} color={podTypeConfig.color} />
            <Text style={[styles.podTypeText, { color: podTypeConfig.color }]}>
              {podTypeConfig.label}
            </Text>
          </View>

          {/* Status Badges */}
          <View style={styles.statusBadges}>
            <View style={[styles.statusBadge, getStatusBadgeStyle(pod.status)]}>
              <Text style={[styles.statusText, getStatusTextStyle(pod.status)]}>
                {pod.status.toUpperCase()}
              </Text>
            </View>

            {needsPledgeSigning && (
              <View style={[styles.statusBadge, { backgroundColor: '#FEF3C7', borderColor: '#F59E0B' }]}>
                <Text style={[styles.statusText, { color: '#92400E' }]}>
                  PLEDGE PENDING
                </Text>
              </View>
            )}

            {pod.visibility === 'invite-link' && (
              <View style={[styles.statusBadge, { backgroundColor: '#EDE9FE', borderColor: '#8B5CF6' }]}>
                <Text style={[styles.statusText, { color: '#6D28D9' }]}>
                  INVITE ONLY
                </Text>
              </View>
            )}
          </View>

          <Text style={styles.podName}>{pod.name}</Text>

          {pod.description && (
            <Text style={styles.description} numberOfLines={2}>
              {pod.description}
            </Text>
          )}
        </View>

      </View>

      {/* Pod Details */}
      <View style={styles.details}>
        {/* Location */}
        {pod.location && (
          <View style={styles.detailRow}>
            <Ionicons name="location" size={16} color="#6B7280" />
            <Text style={styles.detailText}>
              {pod.location}{pod.anchor_spot ? ` • ${pod.anchor_spot}` : ''}
            </Text>
          </View>
        )}

        {/* Age Ranges */}
        <View style={styles.detailRow}>
          <Ionicons name="people" size={16} color="#6B7280" />
          <Text style={styles.detailText}>
            Ages: {pod.age_ranges.join(', ')} • Max {pod.max_families} families
          </Text>
        </View>

        {/* Sessions */}
        {pod.sessions && pod.sessions.length > 0 && (
          <View style={styles.detailRow}>
            <Ionicons name="calendar" size={16} color="#6B7280" />
            <Text style={styles.detailText}>
              {pod.sessions.length} session{pod.sessions.length > 1 ? 's' : ''} scheduled
            </Text>
          </View>
        )}

        {/* Special Requirements */}
        {pod.requires_playdate && (
          <View style={styles.detailRow}>
            <Ionicons name="handshake" size={16} color="#10B981" />
            <Text style={[styles.detailText, { color: '#10B981' }]}>
              Playdate required before joining
            </Text>
          </View>
        )}
      </View>

      {/* Members Section */}
      {activeMembers.length > 0 && (
        <View style={styles.membersSection}>
          <TouchableOpacity
            style={styles.membersHeader}
            onPress={() => setShowMembers(!showMembers)}
          >
            <Text style={styles.membersTitle}>
              Active Members ({activeMembers.length}/{pod.max_families})
            </Text>
            <Ionicons 
              name={showMembers ? "chevron-up" : "chevron-down"} 
              size={16} 
              color="#6B7280" 
            />
          </TouchableOpacity>

          {showMembers && (
            <View style={styles.membersList}>
              {activeMembers.slice(0, 6).map((member) => (
                <View key={member.id} style={styles.memberItem}>
                  <View style={styles.memberInfo}>
                    <View style={[styles.memberAvatar, getMemberAvatarStyle(member.status)]}>
                      <Text style={styles.memberInitials}>
                        {member.family.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </Text>
                    </View>

                    <View style={styles.memberDetails}>
                      <Text style={styles.memberName}>{member.family.name}</Text>
                      <View style={styles.memberMeta}>
                        <Text style={[styles.memberStatus, getMemberStatusStyle(member.status)]}>
                          {member.status.toUpperCase()}
                        </Text>
                        {member.role === 'host' && (
                          <View style={styles.hostBadge}>
                            <Text style={styles.hostBadgeText}>HOST</Text>
                          </View>
                        )}
                        {member.status === 'trial' && (
                          <Text style={styles.trialInfo}>
                            {getTrialDaysRemaining(member)} days left
                          </Text>
                        )}
                      </View>
                    </View>
                  </View>

                  {/* Member Status Indicators */}
                  <View style={styles.memberIndicators}>
                    {!member.pledge_signed_at && (
                      <Ionicons name="contract" size={14} color="#F59E0B" />
                    )}
                    {member.status === 'trial' && (
                      <Ionicons name="timer" size={14} color="#3B82F6" />
                    )}
                    {member.status === 'vacation' && (
                      <Ionicons name="airplane" size={14} color="#8B5CF6" />
                    )}
                  </View>
                </View>
              ))}

              {activeMembers.length > 6 && (
                <Text style={styles.moreMembers}>
                  +{activeMembers.length - 6} more members
                </Text>
              )}
            </View>
          )}
        </View>
      )}

      {/* Special Status Alerts */}
      {trialMembers.length > 0 && (
        <View style={styles.alertSection}>
          <Ionicons name="information-circle" size={16} color="#3B82F6" />
          <Text style={styles.alertText}>
            {trialMembers.length} famil{trialMembers.length > 1 ? 'ies' : 'y'} in trial period
          </Text>
        </View>
      )}

      {vacationMembers.length > 0 && (
        <View style={styles.alertSection}>
          <Ionicons name="airplane" size={16} color="#8B5CF6" />
          <Text style={styles.alertText}>
            {vacationMembers.length} famil{vacationMembers.length > 1 ? 'ies' : 'y'} on vacation
          </Text>
        </View>
      )}

      {/* Invite Code (for invite-only pods) */}
      {pod.visibility === 'invite-link' && pod.invite_code && (
        <View style={styles.inviteSection}>
          <Text style={styles.inviteLabel}>Invite Code:</Text>
          <View style={styles.inviteCode}>
            <Text style={styles.inviteCodeText}>{pod.invite_code}</Text>
            <TouchableOpacity style={styles.copyButton}>
              <Ionicons name="copy" size={14} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Actions */}
      <View style={styles.actions}>
        <View style={styles.nextInfo}>
          <Text style={styles.nextLabel}>Next:</Text>
          <Text style={styles.nextValue}>
            {getNextAction(pod)}
          </Text>
        </View>

        <View style={styles.actionButtons}>
          {showJoinButton && onJoinPod && (
            <TouchableOpacity
              style={[
                styles.actionButton,
                styles.joinButton,
                isFull && styles.disabledButton
              ]}
              onPress={onJoinPod}
              disabled={isFull}
            >
              <Text style={[styles.actionButtonText, styles.joinButtonText]}>
                {isFull ? 'Full' : 'Join Pod'}
              </Text>
            </TouchableOpacity>
          )}

          {needsPledgeSigning && onSignPledge && (
            <TouchableOpacity
              style={[styles.actionButton, styles.pledgeButton]}
              onPress={onSignPledge}
            >
              <Text style={[styles.actionButtonText, styles.pledgeButtonText]}>
                Sign Pledge
              </Text>
            </TouchableOpacity>
          )}

          {!showJoinButton && (
            <TouchableOpacity
              style={[styles.actionButton, styles.viewButton]}
              onPress={() => {
                console.log('View Details pressed for pod:', pod.id);
                if (onPress) {
                  onPress();
                }
                router.push(`/pods/${pod.id}`);
              }}
            >
              <Text style={[styles.actionButtonText, styles.viewButtonText]}>
                View Details
              </Text>
            </TouchableOpacity>
          )}

          {onLeavePod && !showJoinButton && (
            <TouchableOpacity
              style={[styles.actionButton, styles.leaveButton]}
              onPress={onLeavePod}
            >
              <Text style={[styles.actionButtonText, styles.leaveButtonText]}>
                Leave
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

// Helper functions
const getStatusBadgeStyle = (status: string) => {
  switch (status) {
    case 'active':
      return { backgroundColor: '#D1FAE5', borderColor: '#10B981' };
    case 'draft':
      return { backgroundColor: '#FEF3C7', borderColor: '#F59E0B' };
    case 'paused':
      return { backgroundColor: '#FEE2E2', borderColor: '#EF4444' };
    default:
      return { backgroundColor: '#F3F4F6', borderColor: '#6B7280' };
  }
};

const getStatusTextStyle = (status: string) => {
  switch (status) {
    case 'active':
      return { color: '#065F46' };
    case 'draft':
      return { color: '#92400E' };
    case 'paused':
      return { color: '#991B1B' };
    default:
      return { color: '#374151' };
  }
};

const getMemberAvatarStyle = (status: string) => {
  switch (status) {
    case 'active':
      return { backgroundColor: '#10B981' };
    case 'trial':
      return { backgroundColor: '#3B82F6' };
    case 'vacation':
      return { backgroundColor: '#8B5CF6' };
    default:
      return { backgroundColor: '#6B7280' };
  }
};

const getMemberStatusStyle = (status: string) => {
  switch (status) {
    case 'active':
      return { color: '#065F46' };
    case 'trial':
      return { color: '#1E40AF' };
    case 'vacation':
      return { color: '#6D28D9' };
    default:
      return { color: '#374151' };
  }
};

const getNextAction = (pod: any) => {
  if (pod.status === 'draft') return 'Complete setup & sign pledge';
  if (pod.sessions && pod.sessions.length > 0) return 'Next scheduled session';
  return 'Set up first session';
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  titleSection: {
    flex: 1,
    marginRight: 16,
  },
  podTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  podTypeText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  statusBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 1,
    marginRight: 6,
    marginBottom: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  podName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  iconSection: {
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  details: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
    flex: 1,
  },
  membersSection: {
    marginBottom: 16,
  },
  membersHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  membersTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  membersList: {
    marginTop: 8,
  },
  memberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  memberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  memberAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  memberInitials: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  memberDetails: {
    flex: 1,
  },
  memberName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  memberMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  memberStatus: {
    fontSize: 10,
    fontWeight: '600',
    marginRight: 8,
  },
  hostBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
    marginRight: 8,
  },
  hostBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#92400E',
  },
  trialInfo: {
    fontSize: 10,
    color: '#6B7280',
  },
  memberIndicators: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moreMembers: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    paddingTop: 8,
  },
  alertSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  alertText: {
    fontSize: 12,
    color: '#1E40AF',
    marginLeft: 6,
  },
  inviteSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  inviteLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  inviteCode: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inviteCodeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
    letterSpacing: 2,
    marginRight: 8,
  },
  copyButton: {
    padding: 4,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  nextInfo: {
    flex: 1,
  },
  nextLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  nextValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginLeft: 8,
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },
  joinButton: {
    backgroundColor: '#10B981',
  },
  joinButtonText: {
    color: '#FFFFFF',
  },
  pledgeButton: {
    backgroundColor: '#F59E0B',
  },
  pledgeButtonText: {
    color: '#FFFFFF',
  },
  viewButton: {
    backgroundColor: '#3B82F6',
  },
  viewButtonText: {
    color: '#FFFFFF',
  },
  leaveButton: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  leaveButtonText: {
    color: '#EF4444',
  },
  disabledButton: {
    backgroundColor: '#E5E7EB',
  },
});