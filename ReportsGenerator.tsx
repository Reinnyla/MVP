import { View, Text, ScrollView, TouchableOpacity, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, Button, colors, typography, EmptyState } from '@/components/ui';
import { 
  AnalyticsReport, 
  AnalyticsMetric,
  formatMetricValue,
  DEFAULT_DASHBOARDS,
  COMMON_METRICS
} from '@/lib/analytics-types';
import { useAuth } from '@/providers/AuthProvider';
import { useTenant } from '@/providers/TenantProvider';

interface ReportsGeneratorProps {
  userId?: string;
  userType: 'admin' | 'caregiver' | 'family';
}

export function ReportsGenerator({ userId, userType }: ReportsGeneratorProps) {
  const { user } = useAuth();
  const { currentTenant } = useTenant();
  const [reports, setReports] = useState<AnalyticsReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState<AnalyticsReport | null>(null);

  useEffect(() => {
    loadReports();
  }, [userId]);

  const loadReports = async () => {
    try {
      setLoading(true);
      // In real app, this would load from API
      const mockReports = generateMockReports(userId || user?.id || '');
      setReports(mockReports);
    } catch (error) {
      console.error('Error loading reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateReport = async (reportConfig: Partial<AnalyticsReport>) => {
    try {
      const newReport: AnalyticsReport = {
        id: `report_${Date.now()}`,
        name: reportConfig.name!,
        description: reportConfig.description!,
        type: 'custom',
        category: reportConfig.category!,
        dateRange: reportConfig.dateRange!,
        filters: reportConfig.filters || {},
        metrics: reportConfig.metrics || [],
        format: reportConfig.format || 'pdf',
        schedule: reportConfig.schedule,
        recipients: reportConfig.recipients,
        status: 'generating',
        generatedAt: new Date().toISOString(),
      };

      setReports(prev => [newReport, ...prev]);
      setShowCreateModal(false);

      // Simulate report generation
      setTimeout(() => {
        setReports(prev => prev.map(r => 
          r.id === newReport.id 
            ? { ...r, status: 'completed', fileUrl: '/reports/sample.pdf' }
            : r
        ));

        Alert.alert(
          'Report Generated',
          'Your report has been generated successfully and is ready for download.',
          [{ text: 'OK' }]
        );
      }, 3000);

    } catch (error) {
      console.error('Error generating report:', error);
      Alert.alert('Error', 'Failed to generate report. Please try again.');
    }
  };

  const handleDownloadReport = (report: AnalyticsReport) => {
    if (report.status !== 'completed' || !report.fileUrl) {
      Alert.alert('Report Not Ready', 'This report is still being generated.');
      return;
    }

    // In real app, this would download the file
    Alert.alert(
      'Download Report',
      `Download ${report.name} (${report.format.toUpperCase()})?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Download', onPress: () => {
          console.log('Downloading report:', report.fileUrl);
          Alert.alert('Success', 'Report downloaded to your device.');
        }}
      ]
    );
  };

  const handleScheduleReport = (report: AnalyticsReport) => {
    Alert.alert(
      'Schedule Report',
      'Set up automatic report generation?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Schedule', onPress: () => {
          console.log('Scheduling report:', report.id);
          Alert.alert('Scheduled', 'Report has been scheduled for automatic generation.');
        }}
      ]
    );
  };

  const activeReports = reports.filter(r => r.status === 'generating');
  const completedReports = reports.filter(r => r.status === 'completed');
  const scheduledReports = reports.filter(r => r.schedule);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Loading reports...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-4 py-6 bg-white border-b border-gray-200">
          <View className="flex-row justify-between items-start">
            <View className="flex-1">
              <Text style={{
                fontSize: typography.fontSize['2xl'],
                fontWeight: typography.fontWeight.bold,
                color: colors.neutral[900],
              }}>
                Analytics Reports
              </Text>
              <Text style={{
                fontSize: typography.fontSize.base,
                color: colors.neutral[600],
                marginTop: 2,
              }}>
                Generate and download detailed analytics reports
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => setShowCreateModal(true)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 10,
                backgroundColor: colors.primary[500],
                borderRadius: 8,
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="add" size={18} color={colors.neutral[0]} />
              <Text style={{
                marginLeft: 6,
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.medium,
                color: colors.neutral[0],
              }}>
                New Report
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Stats */}
        <View className="px-4 py-6">
          <View className="flex-row space-x-3">
            <Card style={{ flex: 1, alignItems: 'center', padding: 16 }}>
              <Text style={{
                fontSize: typography.fontSize.xl,
                fontWeight: typography.fontWeight.bold,
                color: colors.primary[600],
              }}>
                {completedReports.length}
              </Text>
              <Text style={{
                fontSize: typography.fontSize.sm,
                color: colors.neutral[600],
                textAlign: 'center',
              }}>
                Completed
              </Text>
            </Card>

            <Card style={{ flex: 1, alignItems: 'center', padding: 16 }}>
              <Text style={{
                fontSize: typography.fontSize.xl,
                fontWeight: typography.fontWeight.bold,
                color: colors.semantic.warning,
              }}>
                {activeReports.length}
              </Text>
              <Text style={{
                fontSize: typography.fontSize.sm,
                color: colors.neutral[600],
                textAlign: 'center',
              }}>
                Generating
              </Text>
            </Card>

            <Card style={{ flex: 1, alignItems: 'center', padding: 16 }}>
              <Text style={{
                fontSize: typography.fontSize.xl,
                fontWeight: typography.fontWeight.bold,
                color: colors.secondary[600],
              }}>
                {scheduledReports.length}
              </Text>
              <Text style={{
                fontSize: typography.fontSize.sm,
                color: colors.neutral[600],
                textAlign: 'center',
              }}>
                Scheduled
              </Text>
            </Card>
          </View>
        </View>

        {/* Quick Report Templates */}
        <View className="px-4 mb-6">
          <Text style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
            marginBottom: 16,
          }}>
            Quick Reports
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row">
              {getQuickReportTemplates(userType).map((template, index) => (
                <QuickReportCard
                  key={template.id}
                  template={template}
                  onGenerate={() => handleGenerateReport(template)}
                  isFirst={index === 0}
                />
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Active Reports */}
        {activeReports.length > 0 && (
          <View className="px-4 mb-6">
            <Text style={{
              fontSize: typography.fontSize.lg,
              fontWeight: typography.fontWeight.bold,
              color: colors.neutral[900],
              marginBottom: 16,
            }}>
              Generating Reports ({activeReports.length})
            </Text>

            {activeReports.map((report) => (
              <ReportCard
                key={report.id}
                report={report}
                onDownload={() => handleDownloadReport(report)}
                onSchedule={() => handleScheduleReport(report)}
                onView={() => setSelectedReport(report)}
              />
            ))}
          </View>
        )}

        {/* Recent Reports */}
        <View className="px-4 mb-6">
          <Text style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
            marginBottom: 16,
          }}>
            Recent Reports
          </Text>

          {completedReports.length > 0 ? (
            completedReports.slice(0, 10).map((report) => (
              <ReportCard
                key={report.id}
                report={report}
                onDownload={() => handleDownloadReport(report)}
                onSchedule={() => handleScheduleReport(report)}
                onView={() => setSelectedReport(report)}
              />
            ))
          ) : (
            <EmptyState
              icon="document-text-outline"
              title="No Reports Yet"
              description="Create your first analytics report to get insights into your data"
              actionLabel="Create Report"
              onAction={() => setShowCreateModal(true)}
            />
          )}
        </View>

        {/* Scheduled Reports */}
        {scheduledReports.length > 0 && (
          <View className="px-4 mb-8">
            <Text style={{
              fontSize: typography.fontSize.lg,
              fontWeight: typography.fontWeight.bold,
              color: colors.neutral[900],
              marginBottom: 16,
            }}>
              Scheduled Reports ({scheduledReports.length})
            </Text>

            {scheduledReports.map((report) => (
              <ReportCard
                key={report.id}
                report={report}
                onDownload={() => handleDownloadReport(report)}
                onSchedule={() => handleScheduleReport(report)}
                onView={() => setSelectedReport(report)}
                isScheduled
              />
            ))}
          </View>
        )}
      </ScrollView>

      {/* Create Report Modal */}
      <CreateReportModal
        visible={showCreateModal}
        userType={userType}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleGenerateReport}
      />

      {/* Report Details Modal */}
      <ReportDetailsModal
        visible={!!selectedReport}
        report={selectedReport}
        onClose={() => setSelectedReport(null)}
      />
    </View>
  );
}

// Quick Report Card Component
function QuickReportCard({ 
  template, 
  onGenerate, 
  isFirst 
}: { 
  template: any;
  onGenerate: () => void;
  isFirst: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onGenerate}
      style={{
        width: 200,
        marginRight: isFirst ? 16 : 12,
      }}
      activeOpacity={0.8}
    >
      <Card style={{ padding: 16 }}>
        <View style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: template.color + '20',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 12,
        }}>
          <Ionicons name={template.icon} size={20} color={template.color} />
        </View>

        <Text style={{
          fontSize: typography.fontSize.base,
          fontWeight: typography.fontWeight.semibold,
          color: colors.neutral[900],
          marginBottom: 4,
        }}>
          {template.name}
        </Text>

        <Text style={{
          fontSize: typography.fontSize.sm,
          color: colors.neutral[600],
          marginBottom: 12,
        }}>
          {template.description}
        </Text>

        <View className="flex-row items-center">
          <Ionicons name="download-outline" size={14} color={colors.primary[600]} />
          <Text style={{
            marginLeft: 4,
            fontSize: typography.fontSize.sm,
            color: colors.primary[600],
            fontWeight: typography.fontWeight.medium,
          }}>
            Generate
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

// Report Card Component
function ReportCard({ 
  report, 
  onDownload, 
  onSchedule, 
  onView,
  isScheduled = false 
}: {
  report: AnalyticsReport;
  onDownload: () => void;
  onSchedule: () => void;
  onView: () => void;
  isScheduled?: boolean;
}) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return 'checkmark-circle';
      case 'generating':
        return 'refresh';
      case 'failed':
        return 'warning';
      default:
        return 'document';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return colors.semantic.success;
      case 'generating':
        return colors.semantic.warning;
      case 'failed':
        return colors.semantic.error;
      default:
        return colors.neutral[500];
    }
  };

  return (
    <TouchableOpacity onPress={onView} activeOpacity={0.7}>
      <Card style={{ marginBottom: 12 }}>
        <View className="flex-row items-start justify-between">
          <View className="flex-row items-start flex-1">
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: getStatusColor(report.status) + '20',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}>
              <Ionicons 
                name={getStatusIcon(report.status) as any} 
                size={20} 
                color={getStatusColor(report.status)} 
              />
            </View>

            <View className="flex-1">
              <Text style={{
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.semibold,
                color: colors.neutral[900],
                marginBottom: 4,
              }}>
                {report.name}
              </Text>

              <Text style={{
                fontSize: typography.fontSize.sm,
                color: colors.neutral[600],
                marginBottom: 8,
              }}>
                {report.description}
              </Text>

              <View className="flex-row items-center flex-wrap">
                <Badge
                  size="sm"
                  style={{
                    backgroundColor: getStatusColor(report.status) + '20',
                    marginRight: 6,
                    marginBottom: 4,
                  }}
                >
                  <Text style={{ color: getStatusColor(report.status) }}>
                    {report.status.toUpperCase()}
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
                  {report.format.toUpperCase()}
                </Badge>

                {isScheduled && (
                  <Badge
                    size="sm"
                    style={{
                      backgroundColor: colors.secondary[100],
                      marginRight: 6,
                      marginBottom: 4,
                    }}
                  >
                    <Text style={{ color: colors.secondary[700] }}>
                      {report.schedule?.toUpperCase()}
                    </Text>
                  </Badge>
                )}
              </View>

              <Text style={{
                fontSize: typography.fontSize.xs,
                color: colors.neutral[500],
              }}>
                Generated {new Date(report.generatedAt!).toLocaleDateString()}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center">
            {report.status === 'completed' && (
              <TouchableOpacity onPress={onDownload} style={{ padding: 8 }}>
                <Ionicons name="download-outline" size={18} color={colors.primary[600]} />
              </TouchableOpacity>
            )}
            
            <TouchableOpacity onPress={onSchedule} style={{ padding: 8 }}>
              <Ionicons name="calendar-outline" size={18} color={colors.secondary[600]} />
            </TouchableOpacity>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

// Create Report Modal Component (simplified for brevity)
function CreateReportModal({
  visible,
  userType,
  onClose,
  onSubmit
}: {
  visible: boolean;
  userType: string;
  onClose: () => void;
  onSubmit: (data: Partial<AnalyticsReport>) => void;
}) {
  const [reportName, setReportName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('booking');

  const handleSubmit = () => {
    if (!reportName.trim()) {
      Alert.alert('Missing Information', 'Please enter a report name.');
      return;
    }

    onSubmit({
      name: reportName.trim(),
      description: `Custom ${selectedCategory} report`,
      category: selectedCategory as any,
      dateRange: {
        start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        end: new Date().toISOString(),
      },
      metrics: COMMON_METRICS.BOOKING,
      format: 'pdf',
    });

    setReportName('');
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
            Create Custom Report
          </Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={colors.neutral[600]} />
          </TouchableOpacity>
        </View>

        <View className="flex-1 items-center justify-center p-8">
          <Text style={{ color: colors.neutral[600], textAlign: 'center' }}>
            Custom report builder interface coming soon...
          </Text>
        </View>

        <View className="p-4 border-t border-gray-200">
          <Button onPress={handleSubmit} style={{ marginBottom: 8 }}>
            Create Report
          </Button>
          <Button variant="outline" onPress={onClose}>
            Cancel
          </Button>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

// Report Details Modal Component (simplified for brevity)
function ReportDetailsModal({
  visible,
  report,
  onClose
}: {
  visible: boolean;
  report: AnalyticsReport | null;
  onClose: () => void;
}) {
  if (!report) return null;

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
            Report Details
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
              {report.name}
            </Text>
            <Text style={{
              fontSize: typography.fontSize.base,
              color: colors.neutral[700],
            }}>
              {report.description}
            </Text>
          </Card>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

// Helper functions
function getQuickReportTemplates(userType: string) {
  const baseTemplates = [
    {
      id: 'monthly-overview',
      name: 'Monthly Overview',
      description: 'Comprehensive monthly performance summary',
      category: 'booking',
      icon: 'calendar-outline',
      color: colors.primary[500],
      dateRange: {
        start: new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1).toISOString(),
        end: new Date(new Date().getFullYear(), new Date().getMonth(), 0).toISOString(),
      },
      metrics: COMMON_METRICS.BOOKING,
      format: 'pdf',
    },
    {
      id: 'safety-report',
      name: 'Safety Report',
      description: 'Safety incidents and compliance overview',
      category: 'safety',
      icon: 'shield-checkmark-outline',
      color: colors.semantic.error,
      dateRange: {
        start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        end: new Date().toISOString(),
      },
      metrics: ['background_checks', 'incident_reports', 'safety_score'],
      format: 'pdf',
    },
  ];

  if (userType === 'caregiver') {
    baseTemplates.push({
      id: 'earnings-report',
      name: 'Earnings Report',
      description: 'Detailed earnings and booking history',
      category: 'financial',
      icon: 'card-outline',
      color: colors.semantic.success,
      dateRange: {
        start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        end: new Date().toISOString(),
      },
      metrics: COMMON_METRICS.CAREGIVER,
      format: 'excel',
    });
  }

  return baseTemplates;
}

function generateMockReports(userId: string): AnalyticsReport[] {
  return [
    {
      id: 'report_1',
      name: 'January 2024 Overview',
      description: 'Monthly booking and performance summary',
      type: 'standard',
      category: 'booking',
      dateRange: {
        start: '2024-01-01T00:00:00Z',
        end: '2024-01-31T23:59:59Z',
      },
      filters: {},
      metrics: COMMON_METRICS.BOOKING,
      format: 'pdf',
      status: 'completed',
      generatedAt: '2024-02-01T10:00:00Z',
      fileUrl: '/reports/january-overview.pdf',
    },
    {
      id: 'report_2',
      name: 'Weekly Safety Report',
      description: 'Safety incidents and compliance tracking',
      type: 'standard',
      category: 'safety',
      dateRange: {
        start: '2024-01-22T00:00:00Z',
        end: '2024-01-28T23:59:59Z',
      },
      filters: {},
      metrics: ['incident_count', 'resolution_time', 'safety_score'],
      format: 'excel',
      status: 'generating',
      schedule: 'weekly',
      generatedAt: '2024-01-29T09:00:00Z',
    },
  ];
}