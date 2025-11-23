import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, Button, colors, typography, EmptyState } from '@/components/ui';
import { 
  SafetyIncident, 
  IncidentType, 
  IncidentSeverity, 
  IncidentStatus,
  EmergencyContact,
  getIncidentSeverityColor,
  getIncidentTypeLabel,
  getIncidentPriority,
  isEmergencyIncident,
  INCIDENT_TEMPLATES,
  SAFETY_GUIDELINES
} from '@/lib/safety-types';
import { useAuth } from '@/providers/AuthProvider';
import { useNotifications } from '@/providers/NotificationProvider';

interface IncidentReportingPanelProps {
  userType: 'family' | 'caregiver' | 'admin';
  userId: string;
}

export function IncidentReportingPanel({ userType, userId }: IncidentReportingPanelProps) {
  const { user } = useAuth();
  const { sendMessage } = useNotifications();
  const [incidents, setIncidents] = useState<SafetyIncident[]>([]);
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState<SafetyIncident | null>(null);

  useEffect(() => {
    loadSafetyData();
  }, [userId]);

  const loadSafetyData = async () => {
    try {
      setLoading(true);
      // In real app, these would be API calls
      const mockIncidents = generateMockIncidents(userId);
      const mockContacts = generateMockEmergencyContacts(userId);
      
      setIncidents(mockIncidents);
      setEmergencyContacts(mockContacts);
    } catch (error) {
      console.error('Error loading safety data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReportIncident = (incidentData: Partial<SafetyIncident>) => {
    const newIncident: SafetyIncident = {
      id: `incident_${Date.now()}`,
      reporterId: userId,
      reporterType: userType,
      reporterName: user?.name || 'Anonymous',
      incidentType: incidentData.incidentType!,
      severity: incidentData.severity!,
      status: 'reported',
      title: incidentData.title!,
      description: incidentData.description!,
      incidentDate: new Date().toISOString(),
      reportedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      priority: getIncidentPriority(incidentData.severity!, incidentData.incidentType!),
      tags: [],
      followUpRequired: isEmergencyIncident(incidentData as SafetyIncident),
      flaggedForReview: incidentData.severity === 'critical',
      ...incidentData,
    };

    setIncidents(prev => [newIncident, ...prev]);
    setShowReportModal(false);

    // Send notification for high priority incidents
    if (newIncident.priority === 'high' || newIncident.priority === 'urgent') {
      Alert.alert(
        'Incident Reported',
        'Your high-priority incident has been reported and will be reviewed immediately.',
        [{ text: 'OK' }]
      );
    }
  };

  const pendingIncidents = incidents.filter(i => i.status === 'reported' || i.status === 'investigating');
  const resolvedIncidents = incidents.filter(i => i.status === 'resolved' || i.status === 'closed');

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Loading safety information...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Emergency Banner */}
        <EmergencyBanner />

        {/* Quick Actions */}
        <View className="px-4 mb-6">
          <Text style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
            marginBottom: 16,
          }}>
            Safety Actions
          </Text>

          <View className="flex-row space-x-3 mb-4">
            <TouchableOpacity
              onPress={() => setShowReportModal(true)}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: 16,
                backgroundColor: colors.semantic.error,
                borderRadius: 12,
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="warning" size={20} color={colors.neutral[0]} />
              <Text style={{
                marginLeft: 8,
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.bold,
                color: colors.neutral[0],
              }}>
                Report Incident
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowEmergencyModal(true)}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: 16,
                backgroundColor: colors.primary[500],
                borderRadius: 12,
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="people" size={20} color={colors.neutral[0]} />
              <Text style={{
                marginLeft: 8,
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.bold,
                color: colors.neutral[0],
              }}>
                Emergency Contacts
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Safety Overview */}
        <SafetyOverview 
          incidents={incidents} 
          emergencyContacts={emergencyContacts} 
        />

        {/* Active Incidents */}
        {pendingIncidents.length > 0 && (
          <View className="px-4 mb-6">
            <Text style={{
              fontSize: typography.fontSize.lg,
              fontWeight: typography.fontWeight.bold,
              color: colors.neutral[900],
              marginBottom: 16,
            }}>
              Active Incidents ({pendingIncidents.length})
            </Text>

            {pendingIncidents.map((incident) => (
              <IncidentCard
                key={incident.id}
                incident={incident}
                onPress={() => setSelectedIncident(incident)}
              />
            ))}
          </View>
        )}

        {/* Recent Incidents */}
        <View className="px-4 mb-6">
          <Text style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
            marginBottom: 16,
          }}>
            Recent Reports
          </Text>

          {resolvedIncidents.length > 0 ? (
            resolvedIncidents.slice(0, 5).map((incident) => (
              <IncidentCard
                key={incident.id}
                incident={incident}
                onPress={() => setSelectedIncident(incident)}
                compact
              />
            ))
          ) : (
            <EmptyState
              icon="shield-checkmark"
              title="No Recent Incidents"
              description="Great! No safety incidents have been reported recently."
            />
          )}
        </View>

        {/* Safety Guidelines */}
        <SafetyGuidelines />
      </ScrollView>

      {/* Report Incident Modal */}
      <ReportIncidentModal
        visible={showReportModal}
        userType={userType}
        onClose={() => setShowReportModal(false)}
        onSubmit={handleReportIncident}
      />

      {/* Emergency Contacts Modal */}
      <EmergencyContactsModal
        visible={showEmergencyModal}
        contacts={emergencyContacts}
        onClose={() => setShowEmergencyModal(false)}
        onUpdate={setEmergencyContacts}
      />

      {/* Incident Details Modal */}
      <IncidentDetailsModal
        visible={!!selectedIncident}
        incident={selectedIncident}
        onClose={() => setSelectedIncident(null)}
      />
    </View>
  );
}

// Emergency Banner Component
function EmergencyBanner() {
  return (
    <View className="px-4 mb-6">
      <Card style={{ 
        backgroundColor: colors.semantic.error + '10',
        borderColor: colors.semantic.error,
        borderWidth: 1,
      }}>
        <View className="flex-row items-center p-4">
          <Ionicons name="warning" size={24} color={colors.semantic.error} />
          <View className="flex-1 ml-3">
            <Text style={{
              fontSize: typography.fontSize.base,
              fontWeight: typography.fontWeight.bold,
              color: colors.semantic.error,
            }}>
              Emergency? Call 911
            </Text>
            <Text style={{
              fontSize: typography.fontSize.sm,
              color: colors.neutral[700],
            }}>
              For immediate emergencies, call 911 first, then report here
            </Text>
          </View>
        </View>
      </Card>
    </View>
  );
}

// Safety Overview Component
function SafetyOverview({ 
  incidents, 
  emergencyContacts 
}: { 
  incidents: SafetyIncident[];
  emergencyContacts: EmergencyContact[];
}) {
  const activeIncidents = incidents.filter(i => i.status === 'reported' || i.status === 'investigating');
  const highPriorityIncidents = incidents.filter(i => i.priority === 'high' || i.priority === 'urgent');

  return (
    <View className="px-4 mb-6">
      <View className="flex-row space-x-3">
        <Card style={{ flex: 1, alignItems: 'center', padding: 16 }}>
          <Text style={{
            fontSize: typography.fontSize['2xl'],
            fontWeight: typography.fontWeight.bold,
            color: activeIncidents.length > 0 ? colors.semantic.warning : colors.semantic.success,
          }}>
            {activeIncidents.length}
          </Text>
          <Text style={{
            fontSize: typography.fontSize.sm,
            color: colors.neutral[600],
            textAlign: 'center',
          }}>
            Active Incidents
          </Text>
        </Card>

        <Card style={{ flex: 1, alignItems: 'center', padding: 16 }}>
          <Text style={{
            fontSize: typography.fontSize['2xl'],
            fontWeight: typography.fontWeight.bold,
            color: colors.primary[600],
          }}>
            {emergencyContacts.length}
          </Text>
          <Text style={{
            fontSize: typography.fontSize.sm,
            color: colors.neutral[600],
            textAlign: 'center',
          }}>
            Emergency Contacts
          </Text>
        </Card>

        <Card style={{ flex: 1, alignItems: 'center', padding: 16 }}>
          <Text style={{
            fontSize: typography.fontSize['2xl'],
            fontWeight: typography.fontWeight.bold,
            color: highPriorityIncidents.length > 0 ? colors.semantic.error : colors.semantic.success,
          }}>
            {highPriorityIncidents.length}
          </Text>
          <Text style={{
            fontSize: typography.fontSize.sm,
            color: colors.neutral[600],
            textAlign: 'center',
          }}>
            High Priority
          </Text>
        </Card>
      </View>
    </View>
  );
}

// Incident Card Component
function IncidentCard({ 
  incident, 
  onPress, 
  compact = false 
}: { 
  incident: SafetyIncident;
  onPress: () => void;
  compact?: boolean;
}) {
  const getStatusIcon = (status: IncidentStatus) => {
    switch (status) {
      case 'reported':
        return 'alert-circle';
      case 'investigating':
        return 'search';
      case 'resolved':
        return 'checkmark-circle';
      case 'closed':
        return 'archive';
      default:
        return 'help-circle';
    }
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={{ marginBottom: 12 }}>
        <View className="flex-row items-start justify-between">
          <View className="flex-row items-start flex-1">
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: getIncidentSeverityColor(incident.severity) + '20',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}>
              <Ionicons 
                name={getStatusIcon(incident.status) as any} 
                size={20} 
                color={getIncidentSeverityColor(incident.severity)} 
              />
            </View>

            <View className="flex-1">
              <Text style={{
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.semibold,
                color: colors.neutral[900],
                marginBottom: 4,
              }}>
                {incident.title}
              </Text>

              <View className="flex-row items-center flex-wrap mb-2">
                <Badge
                  size="sm"
                  style={{
                    backgroundColor: getIncidentSeverityColor(incident.severity) + '20',
                    marginRight: 6,
                    marginBottom: 4,
                  }}
                >
                  <Text style={{ color: getIncidentSeverityColor(incident.severity) }}>
                    {incident.severity.toUpperCase()}
                  </Text>
                </Badge>

                <Badge
                  size="sm"
                  style={{
                    backgroundColor: colors.neutral[100],
                    marginRight: 6,
                    marginBottom: 4,
                  }}
                >
                  {getIncidentTypeLabel(incident.incidentType)}
                </Badge>

                {incident.priority === 'urgent' && (
                  <Badge
                    size="sm"
                    style={{
                      backgroundColor: colors.semantic.error + '20',
                      marginBottom: 4,
                    }}
                  >
                    <Text style={{ color: colors.semantic.error }}>URGENT</Text>
                  </Badge>
                )}
              </View>

              {!compact && (
                <Text style={{
                  fontSize: typography.fontSize.sm,
                  color: colors.neutral[600],
                  marginBottom: 8,
                }}
                numberOfLines={2}
                >
                  {incident.description}
                </Text>
              )}

              <Text style={{
                fontSize: typography.fontSize.xs,
                color: colors.neutral[500],
              }}>
                Reported {new Date(incident.reportedAt).toLocaleDateString()} • {incident.status}
              </Text>
            </View>
          </View>

          <Ionicons name="chevron-forward" size={16} color={colors.neutral[400]} />
        </View>
      </Card>
    </TouchableOpacity>
  );
}

// Safety Guidelines Component
function SafetyGuidelines() {
  return (
    <View className="px-4 mb-8">
      <Text style={{
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.neutral[900],
        marginBottom: 16,
      }}>
        Safety Guidelines
      </Text>

      {Object.entries(SAFETY_GUIDELINES).map(([category, guidelines]) => (
        <Card key={category} style={{ marginBottom: 12 }}>
          <Text style={{
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.semibold,
            color: colors.neutral[900],
            marginBottom: 8,
            textTransform: 'capitalize',
          }}>
            {category.replace('_', ' ')}
          </Text>

          {guidelines.map((guideline, index) => (
            <View key={index} className="flex-row items-start mb-2">
              <Text style={{
                fontSize: typography.fontSize.sm,
                color: colors.primary[600],
                marginRight: 8,
              }}>
                •
              </Text>
              <Text style={{
                fontSize: typography.fontSize.sm,
                color: colors.neutral[700],
                flex: 1,
              }}>
                {guideline}
              </Text>
            </View>
          ))}
        </Card>
      ))}
    </View>
  );
}

// Report Incident Modal Component
function ReportIncidentModal({
  visible,
  userType,
  onClose,
  onSubmit
}: {
  visible: boolean;
  userType: string;
  onClose: () => void;
  onSubmit: (data: Partial<SafetyIncident>) => void;
}) {
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [incidentType, setIncidentType] = useState<IncidentType>('safety_concern');
  const [severity, setSeverity] = useState<IncidentSeverity>('medium');

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Missing Information', 'Please fill in all required fields.');
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      incidentType,
      severity,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setSelectedTemplate(null);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-row justify-between items-center p-4 border-b border-gray-200">
          <Text style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
          }}>
            Report Safety Incident
          </Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={colors.neutral[600]} />
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1 p-4">
          {/* Quick Templates */}
          <Text style={{
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.semibold,
            color: colors.neutral[900],
            marginBottom: 12,
          }}>
            Common Reports
          </Text>

          {INCIDENT_TEMPLATES.map((template) => (
            <TouchableOpacity
              key={template.type}
              onPress={() => {
                setSelectedTemplate(template);
                setTitle(template.title);
                setIncidentType(template.type);
                setSeverity(template.severity);
              }}
              style={{
                padding: 12,
                marginBottom: 8,
                backgroundColor: selectedTemplate?.type === template.type ? 
                  colors.primary[100] : colors.neutral[50],
                borderRadius: 8,
                borderWidth: selectedTemplate?.type === template.type ? 1 : 0,
                borderColor: colors.primary[200],
              }}
            >
              <Text style={{
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.medium,
                color: colors.neutral[900],
              }}>
                {template.title}
              </Text>
              <Text style={{
                fontSize: typography.fontSize.sm,
                color: colors.neutral[600],
                marginTop: 2,
              }}>
                {template.description}
              </Text>
            </TouchableOpacity>
          ))}

          {/* Custom Report Form */}
          <View className="mt-6">
            <Text style={{
              fontSize: typography.fontSize.base,
              fontWeight: typography.fontWeight.semibold,
              color: colors.neutral[900],
              marginBottom: 12,
            }}>
              Incident Details
            </Text>

            <TextInput
              style={{
                borderWidth: 1,
                borderColor: colors.neutral[300],
                borderRadius: 8,
                padding: 12,
                fontSize: typography.fontSize.base,
                marginBottom: 16,
              }}
              placeholder="Incident title"
              value={title}
              onChangeText={setTitle}
            />

            <TextInput
              style={{
                borderWidth: 1,
                borderColor: colors.neutral[300],
                borderRadius: 8,
                padding: 12,
                fontSize: typography.fontSize.base,
                height: 120,
                textAlignVertical: 'top',
                marginBottom: 16,
              }}
              placeholder="Describe what happened in detail..."
              multiline
              value={description}
              onChangeText={setDescription}
            />

            {/* Severity Selector */}
            <Text style={{
              fontSize: typography.fontSize.sm,
              fontWeight: typography.fontWeight.medium,
              color: colors.neutral[700],
              marginBottom: 8,
            }}>
              Severity Level
            </Text>
            <View className="flex-row mb-6">
              {(['low', 'medium', 'high', 'critical'] as IncidentSeverity[]).map((level) => (
                <TouchableOpacity
                  key={level}
                  onPress={() => setSeverity(level)}
                  style={{
                    flex: 1,
                    paddingVertical: 8,
                    paddingHorizontal: 12,
                    marginRight: level !== 'critical' ? 8 : 0,
                    backgroundColor: severity === level ? 
                      getIncidentSeverityColor(level) + '20' : colors.neutral[100],
                    borderRadius: 6,
                    alignItems: 'center',
                  }}
                >
                  <Text style={{
                    fontSize: typography.fontSize.sm,
                    fontWeight: typography.fontWeight.medium,
                    color: severity === level ? 
                      getIncidentSeverityColor(level) : colors.neutral[600],
                    textTransform: 'capitalize',
                  }}>
                    {level}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        <View className="p-4 border-t border-gray-200">
          <Button onPress={handleSubmit} style={{ marginBottom: 8 }}>
            Submit Report
          </Button>
          <Button variant="outline" onPress={onClose}>
            Cancel
          </Button>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

// Emergency Contacts Modal Component (simplified for brevity)
function EmergencyContactsModal({
  visible,
  contacts,
  onClose,
  onUpdate
}: {
  visible: boolean;
  contacts: EmergencyContact[];
  onClose: () => void;
  onUpdate: (contacts: EmergencyContact[]) => void;
}) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-row justify-between items-center p-4 border-b border-gray-200">
          <Text style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
          }}>
            Emergency Contacts
          </Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={colors.neutral[600]} />
          </TouchableOpacity>
        </View>

        <View className="flex-1 items-center justify-center p-8">
          <Text style={{ color: colors.neutral[600], textAlign: 'center' }}>
            Emergency contacts management interface coming soon...
          </Text>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

// Incident Details Modal Component (simplified for brevity)
function IncidentDetailsModal({
  visible,
  incident,
  onClose
}: {
  visible: boolean;
  incident: SafetyIncident | null;
  onClose: () => void;
}) {
  if (!incident) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-row justify-between items-center p-4 border-b border-gray-200">
          <Text style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
          }}>
            Incident Details
          </Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={colors.neutral[600]} />
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1 p-4">
          <Card>
            <Text style={{
              fontSize: typography.fontSize.lg,
              fontWeight: typography.fontWeight.bold,
              color: colors.neutral[900],
              marginBottom: 8,
            }}>
              {incident.title}
            </Text>
            <Text style={{
              fontSize: typography.fontSize.base,
              color: colors.neutral[700],
              lineHeight: typography.lineHeight.relaxed * typography.fontSize.base,
            }}>
              {incident.description}
            </Text>
          </Card>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

// Helper functions for mock data
function generateMockIncidents(userId: string): SafetyIncident[] {
  return [
    {
      id: 'incident_1',
      reporterId: userId,
      reporterType: 'family',
      reporterName: 'Sarah Johnson',
      incidentType: 'late_arrival',
      severity: 'low',
      status: 'resolved',
      title: 'Caregiver arrived 30 minutes late',
      description: 'The scheduled caregiver arrived significantly late without prior notice, causing scheduling issues.',
      incidentDate: '2024-01-15T09:30:00Z',
      reportedAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T14:30:00Z',
      resolvedAt: '2024-01-15T14:30:00Z',
      priority: 'low',
      tags: ['punctuality'],
      followUpRequired: false,
      flaggedForReview: false,
      resolution: 'Caregiver apologized and explained traffic delay. Reminder sent about communication policy.',
    }
  ];
}

function generateMockEmergencyContacts(familyId: string): EmergencyContact[] {
  return [
    {
      id: 'contact_1',
      familyId,
      name: 'Dr. Michael Smith',
      relationship: 'Family Physician',
      phone: '+1-555-0123',
      email: 'dr.smith@medical.com',
      isPrimary: false,
      isEmergencyAuthorized: false,
      medicalAuthority: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    }
  ];
}