import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, colors, typography } from '@/components/ui';
import { 
  SafetyMetrics, 
  IncidentType, 
  IncidentSeverity,
  getIncidentSeverityColor,
  getIncidentTypeLabel,
  calculateSafetyScore
} from '@/lib/safety-types';

interface SafetyMetricsCardProps {
  metrics: SafetyMetrics;
  onViewDetails?: () => void;
  compact?: boolean;
}

export function SafetyMetricsCard({ 
  metrics, 
  onViewDetails, 
  compact = false 
}: SafetyMetricsCardProps) {
  const getSafetyScoreColor = (score: number) => {
    if (score >= 90) return colors.semantic.success;
    if (score >= 70) return colors.semantic.warning;
    return colors.semantic.error;
  };

  const getSafetyGrade = (score: number) => {
    if (score >= 95) return 'A+';
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  return (
    <Card>
      {/* Header */}
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center">
          <View style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: getSafetyScoreColor(metrics.safetyScore) + '20',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12,
          }}>
            <Ionicons 
              name="shield-checkmark" 
              size={18} 
              color={getSafetyScoreColor(metrics.safetyScore)} 
            />
          </View>
          
          <View>
            <Text style={{
              fontSize: typography.fontSize.base,
              fontWeight: typography.fontWeight.semibold,
              color: colors.neutral[900],
            }}>
              Safety Overview
            </Text>
            <Text style={{
              fontSize: typography.fontSize.sm,
              color: colors.neutral[600],
            }}>
              Current safety metrics
            </Text>
          </View>
        </View>

        {onViewDetails && (
          <TouchableOpacity onPress={onViewDetails}>
            <Ionicons name="chevron-forward" size={16} color={colors.neutral[400]} />
          </TouchableOpacity>
        )}
      </View>

      {/* Safety Score */}
      <View className="flex-row items-center justify-center mb-6">
        <View className="items-center">
          <View style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: getSafetyScoreColor(metrics.safetyScore) + '20',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 8,
          }}>
            <Text style={{
              fontSize: typography.fontSize.xl,
              fontWeight: typography.fontWeight.bold,
              color: getSafetyScoreColor(metrics.safetyScore),
            }}>
              {getSafetyGrade(metrics.safetyScore)}
            </Text>
          </View>
          
          <Text style={{
            fontSize: typography.fontSize['2xl'],
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
          }}>
            {metrics.safetyScore}/100
          </Text>
          <Text style={{
            fontSize: typography.fontSize.sm,
            color: colors.neutral[600],
          }}>
            Safety Score
          </Text>
        </View>
      </View>

      {/* Key Metrics Grid */}
      <View className="flex-row flex-wrap mb-4">
        <MetricItem
          icon="warning-outline"
          label="Total Incidents"
          value={metrics.totalIncidents.toString()}
          color={metrics.totalIncidents > 0 ? colors.semantic.warning : colors.semantic.success}
        />
        
        <MetricItem
          icon="time-outline"
          label="Avg Resolution"
          value={`${Math.round(metrics.averageResolutionTime)}h`}
          color={metrics.averageResolutionTime <= 24 ? colors.semantic.success : colors.semantic.warning}
        />
        
        <MetricItem
          icon="alert-circle-outline"
          label="Pending"
          value={metrics.pendingIncidents.toString()}
          color={metrics.pendingIncidents > 0 ? colors.semantic.error : colors.semantic.success}
        />
        
        <MetricItem
          icon="shield-outline"
          label="Prevention"
          value={metrics.preventedIncidents.toString()}
          color={colors.primary[500]}
        />
      </View>

      {!compact && (
        <>
          {/* Incident Breakdown */}
          {metrics.incidentsByType.length > 0 && (
            <View className="mb-4">
              <Text style={{
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.medium,
                color: colors.neutral[700],
                marginBottom: 8,
              }}>
                Recent Incident Types
              </Text>
              
              <View className="flex-row flex-wrap">
                {metrics.incidentsByType.slice(0, 3).map((item, index) => (
                  <Badge
                    key={item.type}
                    size="sm"
                    style={{
                      marginRight: 6,
                      marginBottom: 4,
                      backgroundColor: colors.neutral[100],
                    }}
                  >
                    {getIncidentTypeLabel(item.type)} ({item.count})
                  </Badge>
                ))}
              </View>
            </View>
          )}

          {/* Compliance Indicators */}
          <View className="flex-row justify-between pt-4 border-t border-gray-200">
            <ComplianceIndicator
              label="Background Checks"
              percentage={metrics.backgroundCheckCoverage}
              icon="shield-checkmark-outline"
            />
            
            <ComplianceIndicator
              label="Training Complete"
              percentage={metrics.trainingCompliance}
              icon="school-outline"
            />
          </View>
        </>
      )}
    </Card>
  );
}

// Metric Item Component
function MetricItem({
  icon,
  label,
  value,
  color
}: {
  icon: string;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <View style={{ width: '50%', paddingRight: 8, marginBottom: 12 }}>
      <View className="flex-row items-center">
        <Ionicons name={icon as any} size={16} color={color} />
        <Text style={{
          marginLeft: 6,
          fontSize: typography.fontSize.sm,
          color: colors.neutral[600],
          flex: 1,
        }}>
          {label}
        </Text>
        <Text style={{
          fontSize: typography.fontSize.sm,
          fontWeight: typography.fontWeight.bold,
          color: colors.neutral[900],
        }}>
          {value}
        </Text>
      </View>
    </View>
  );
}

// Compliance Indicator Component
function ComplianceIndicator({
  label,
  percentage,
  icon
}: {
  label: string;
  percentage: number;
  icon: string;
}) {
  const getComplianceColor = (percentage: number) => {
    if (percentage >= 90) return colors.semantic.success;
    if (percentage >= 70) return colors.semantic.warning;
    return colors.semantic.error;
  };

  return (
    <View className="items-center flex-1">
      <View className="flex-row items-center mb-2">
        <Ionicons 
          name={icon as any} 
          size={14} 
          color={getComplianceColor(percentage)} 
        />
        <Text style={{
          marginLeft: 4,
          fontSize: typography.fontSize.xs,
          color: colors.neutral[600],
        }}>
          {label}
        </Text>
      </View>
      
      <View style={{
        width: 40,
        height: 4,
        backgroundColor: colors.neutral[200],
        borderRadius: 2,
        marginBottom: 4,
      }}>
        <View style={{
          width: `${percentage}%`,
          height: 4,
          backgroundColor: getComplianceColor(percentage),
          borderRadius: 2,
        }} />
      </View>
      
      <Text style={{
        fontSize: typography.fontSize.xs,
        fontWeight: typography.fontWeight.bold,
        color: colors.neutral[700],
      }}>
        {Math.round(percentage)}%
      </Text>
    </View>
  );
}