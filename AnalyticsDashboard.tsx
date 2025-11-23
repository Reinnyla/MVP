import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, Button, colors, typography } from '@/components/ui';
import { 
  AnalyticsMetric, 
  ChartData, 
  Dashboard,
  DashboardWidget,
  formatMetricValue,
  getTrendDirection,
  getMetricColor,
  DEFAULT_DASHBOARDS,
  COMMON_METRICS
} from '@/lib/analytics-types';

const { width: screenWidth } = Dimensions.get('window');

interface AnalyticsDashboardProps {
  dashboardType: 'overview' | 'booking' | 'caregiver' | 'family' | 'financial' | 'safety';
  userId?: string;
  dateRange?: {
    start: string;
    end: string;
  };
}

export function AnalyticsDashboard({ 
  dashboardType, 
  userId,
  dateRange = {
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    end: new Date().toISOString()
  }
}: AnalyticsDashboardProps) {
  const [metrics, setMetrics] = useState<AnalyticsMetric[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<'day' | 'week' | 'month' | 'quarter'>('month');
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);

  useEffect(() => {
    loadDashboard();
  }, [dashboardType, selectedPeriod, dateRange]);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      
      // Load dashboard configuration
      const dashboardConfig = await loadDashboardConfig(dashboardType);
      setDashboard(dashboardConfig);
      
      // Load metrics data
      const dashboardMetrics = await loadMetricsData(dashboardType, selectedPeriod, dateRange);
      setMetrics(dashboardMetrics);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadDashboardConfig = async (type: string): Promise<Dashboard> => {
    // In real app, this would load from API
    return getDashboardConfig(type);
  };

  const loadMetricsData = async (
    type: string, 
    period: string, 
    range: { start: string; end: string }
  ): Promise<AnalyticsMetric[]> => {
    // In real app, this would load from analytics API
    return generateMockMetrics(type);
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Loading analytics...</Text>
      </View>
    );
  }

  if (!dashboard) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Dashboard not found</Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      {/* Header */}
      <DashboardHeader
        title={dashboard.name}
        description={dashboard.description}
        selectedPeriod={selectedPeriod}
        onPeriodChange={setSelectedPeriod}
      />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Key Metrics Row */}
        <View className="px-4 mb-6">
          <Text style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
            marginBottom: 16,
          }}>
            Key Metrics
          </Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row">
              {metrics.filter(m => m.category === getMainCategory(dashboardType)).slice(0, 4).map((metric, index) => (
                <MetricCard key={metric.id} metric={metric} isFirst={index === 0} />
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Dashboard Widgets */}
        <View className="px-4">
          {dashboard.widgets.map((widget, index) => (
            <DashboardWidgetComponent
              key={widget.id}
              widget={widget}
              metrics={metrics}
              isLast={index === dashboard.widgets.length - 1}
            />
          ))}
        </View>

        {/* Quick Insights */}
        <QuickInsights metrics={metrics} dashboardType={dashboardType} />
      </ScrollView>
    </View>
  );
}

// Dashboard Header Component
function DashboardHeader({
  title,
  description,
  selectedPeriod,
  onPeriodChange
}: {
  title: string;
  description: string;
  selectedPeriod: string;
  onPeriodChange: (period: 'day' | 'week' | 'month' | 'quarter') => void;
}) {
  const periods = [
    { value: 'day', label: '24H' },
    { value: 'week', label: '7D' },
    { value: 'month', label: '30D' },
    { value: 'quarter', label: '3M' },
  ];

  return (
    <View className="px-4 py-4 bg-white border-b border-gray-200">
      <View className="flex-row justify-between items-start mb-4">
        <View className="flex-1">
          <Text style={{
            fontSize: typography.fontSize['2xl'],
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
          }}>
            {title}
          </Text>
          <Text style={{
            fontSize: typography.fontSize.sm,
            color: colors.neutral[600],
            marginTop: 2,
          }}>
            {description}
          </Text>
        </View>

        <TouchableOpacity
          style={{
            padding: 8,
            backgroundColor: colors.neutral[100],
            borderRadius: 8,
          }}
        >
          <Ionicons name="download-outline" size={20} color={colors.neutral[700]} />
        </TouchableOpacity>
      </View>

      {/* Period Selector */}
      <View className="flex-row bg-gray-100 rounded-lg p-1">
        {periods.map((period) => (
          <TouchableOpacity
            key={period.value}
            onPress={() => onPeriodChange(period.value as any)}
            style={{
              flex: 1,
              paddingVertical: 6,
              paddingHorizontal: 12,
              backgroundColor: selectedPeriod === period.value ? colors.neutral[0] : 'transparent',
              borderRadius: 6,
              alignItems: 'center',
            }}
            activeOpacity={0.7}
          >
            <Text style={{
              fontSize: typography.fontSize.sm,
              fontWeight: typography.fontWeight.medium,
              color: selectedPeriod === period.value ? colors.neutral[900] : colors.neutral[600],
            }}>
              {period.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// Metric Card Component
function MetricCard({ metric, isFirst }: { metric: AnalyticsMetric; isFirst: boolean }) {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'trending-up';
      case 'down':
        return 'trending-down';
      default:
        return 'remove';
    }
  };

  return (
    <Card style={{ 
      width: 160, 
      marginRight: isFirst ? 16 : 12, 
      padding: 16 
    }}>
      <View className="flex-row justify-between items-start mb-2">
        <Text style={{
          fontSize: typography.fontSize.xs,
          color: colors.neutral[600],
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        }}>
          {metric.name}
        </Text>
        <View style={{
          width: 20,
          height: 20,
          borderRadius: 10,
          backgroundColor: getMetricColor(metric) + '20',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Ionicons 
            name={getTrendIcon(metric.trend) as any} 
            size={12} 
            color={getMetricColor(metric)} 
          />
        </View>
      </View>

      <Text style={{
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.neutral[900],
        marginBottom: 4,
      }}>
        {formatMetricValue(metric.value, metric.unit)}
      </Text>

      <View className="flex-row items-center">
        <Text style={{
          fontSize: typography.fontSize.xs,
          color: getMetricColor(metric),
          fontWeight: typography.fontWeight.medium,
        }}>
          {metric.change > 0 ? '+' : ''}{metric.change.toFixed(1)}%
        </Text>
        <Text style={{
          fontSize: typography.fontSize.xs,
          color: colors.neutral[500],
          marginLeft: 4,
        }}>
          vs last {metric.period}
        </Text>
      </View>

      {metric.target && (
        <View className="mt-3">
          <View className="flex-row justify-between items-center mb-1">
            <Text style={{
              fontSize: typography.fontSize.xs,
              color: colors.neutral[600],
            }}>
              Target
            </Text>
            <Text style={{
              fontSize: typography.fontSize.xs,
              color: colors.neutral[600],
            }}>
              {formatMetricValue(metric.target, metric.unit)}
            </Text>
          </View>
          <View style={{
            height: 4,
            backgroundColor: colors.neutral[200],
            borderRadius: 2,
          }}>
            <View style={{
              height: 4,
              width: `${Math.min((metric.value / metric.target) * 100, 100)}%`,
              backgroundColor: getMetricColor(metric),
              borderRadius: 2,
            }} />
          </View>
        </View>
      )}
    </Card>
  );
}

// Dashboard Widget Component
function DashboardWidgetComponent({ 
  widget, 
  metrics, 
  isLast 
}: { 
  widget: DashboardWidget; 
  metrics: AnalyticsMetric[];
  isLast: boolean;
}) {
  const getWidgetData = (widget: DashboardWidget) => {
    // In real app, this would fetch specific widget data
    return generateMockChartData(widget.type);
  };

  const chartData = getWidgetData(widget);

  return (
    <Card style={{ marginBottom: isLast ? 20 : 16 }}>
      <View className="flex-row justify-between items-center mb-4">
        <View>
          <Text style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
          }}>
            {widget.title}
          </Text>
          {widget.subtitle && (
            <Text style={{
              fontSize: typography.fontSize.sm,
              color: colors.neutral[600],
              marginTop: 2,
            }}>
              {widget.subtitle}
            </Text>
          )}
        </View>

        <TouchableOpacity style={{ padding: 4 }}>
          <Ionicons name="ellipsis-horizontal" size={20} color={colors.neutral[500]} />
        </TouchableOpacity>
      </View>

      {/* Widget Content */}
      {widget.type === 'chart' && <ChartWidget data={chartData} />}
      {widget.type === 'table' && <TableWidget data={metrics.slice(0, 5)} />}
      {widget.type === 'gauge' && <GaugeWidget value={85} max={100} />}
      {widget.type === 'progress' && <ProgressWidget items={generateProgressItems()} />}
    </Card>
  );
}

// Chart Widget Component
function ChartWidget({ data }: { data: ChartData }) {
  // Mock chart implementation - in real app would use react-native-chart-kit or similar
  return (
    <View style={{ height: 200, backgroundColor: colors.neutral[50], borderRadius: 8 }}>
      <View className="flex-1 items-center justify-center">
        <Ionicons name="bar-chart" size={48} color={colors.neutral[400]} />
        <Text style={{
          fontSize: typography.fontSize.sm,
          color: colors.neutral[600],
          marginTop: 8,
        }}>
          {data.type.charAt(0).toUpperCase() + data.type.slice(1)} Chart
        </Text>
        <Text style={{
          fontSize: typography.fontSize.xs,
          color: colors.neutral[500],
          marginTop: 4,
        }}>
          {data.datasets.length} dataset(s), {data.labels.length} data points
        </Text>
      </View>
    </View>
  );
}

// Table Widget Component
function TableWidget({ data }: { data: AnalyticsMetric[] }) {
  return (
    <View>
      {data.map((metric, index) => (
        <View 
          key={metric.id}
          className="flex-row justify-between items-center py-3"
          style={{
            borderBottomWidth: index < data.length - 1 ? 1 : 0,
            borderBottomColor: colors.neutral[200],
          }}
        >
          <Text style={{
            fontSize: typography.fontSize.sm,
            color: colors.neutral[900],
            flex: 1,
          }}>
            {metric.name}
          </Text>
          <Text style={{
            fontSize: typography.fontSize.sm,
            fontWeight: typography.fontWeight.medium,
            color: colors.neutral[700],
          }}>
            {formatMetricValue(metric.value, metric.unit)}
          </Text>
        </View>
      ))}
    </View>
  );
}

// Gauge Widget Component
function GaugeWidget({ value, max }: { value: number; max: number }) {
  const percentage = (value / max) * 100;
  
  return (
    <View className="items-center py-8">
      <View style={{
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: colors.neutral[200],
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}>
        <View style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: colors.neutral[0],
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Text style={{
            fontSize: typography.fontSize['2xl'],
            fontWeight: typography.fontWeight.bold,
            color: colors.neutral[900],
          }}>
            {value}%
          </Text>
        </View>
      </View>
      
      <Text style={{
        fontSize: typography.fontSize.sm,
        color: colors.neutral[600],
        marginTop: 12,
      }}>
        Performance Score
      </Text>
    </View>
  );
}

// Progress Widget Component
function ProgressWidget({ items }: { items: Array<{ label: string; value: number; color: string }> }) {
  return (
    <View>
      {items.map((item, index) => (
        <View key={index} className="mb-4">
          <View className="flex-row justify-between items-center mb-2">
            <Text style={{
              fontSize: typography.fontSize.sm,
              color: colors.neutral[900],
            }}>
              {item.label}
            </Text>
            <Text style={{
              fontSize: typography.fontSize.sm,
              fontWeight: typography.fontWeight.medium,
              color: colors.neutral[700],
            }}>
              {item.value}%
            </Text>
          </View>
          <View style={{
            height: 6,
            backgroundColor: colors.neutral[200],
            borderRadius: 3,
          }}>
            <View style={{
              height: 6,
              width: `${item.value}%`,
              backgroundColor: item.color,
              borderRadius: 3,
            }} />
          </View>
        </View>
      ))}
    </View>
  );
}

// Quick Insights Component
function QuickInsights({ 
  metrics, 
  dashboardType 
}: { 
  metrics: AnalyticsMetric[];
  dashboardType: string;
}) {
  const insights = generateInsights(metrics, dashboardType);

  if (insights.length === 0) return null;

  return (
    <View className="px-4 mb-8">
      <Text style={{
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.neutral[900],
        marginBottom: 16,
      }}>
        Quick Insights
      </Text>

      {insights.map((insight, index) => (
        <Card key={index} style={{ marginBottom: 12, padding: 16 }}>
          <View className="flex-row items-start">
            <View style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: insight.color + '20',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}>
              <Ionicons name={insight.icon as any} size={18} color={insight.color} />
            </View>
            
            <View className="flex-1">
              <Text style={{
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.medium,
                color: colors.neutral[900],
                marginBottom: 4,
              }}>
                {insight.title}
              </Text>
              <Text style={{
                fontSize: typography.fontSize.sm,
                color: colors.neutral[600],
                lineHeight: typography.lineHeight.relaxed * typography.fontSize.sm,
              }}>
                {insight.description}
              </Text>
            </View>
          </View>
        </Card>
      ))}
    </View>
  );
}

// Helper functions
function getMainCategory(dashboardType: string): string {
  const categoryMap: Record<string, string> = {
    'overview': 'booking',
    'booking': 'booking',
    'caregiver': 'caregiver',
    'family': 'family',
    'financial': 'financial',
    'safety': 'safety',
  };
  return categoryMap[dashboardType] || 'booking';
}

function getDashboardConfig(type: string): Dashboard {
  const configs: Record<string, Dashboard> = {
    overview: {
      id: 'overview',
      name: 'Platform Overview',
      description: 'Key metrics and trends across the platform',
      widgets: [
        {
          id: 'bookings-chart',
          type: 'chart',
          title: 'Booking Trends',
          subtitle: 'Daily bookings over time',
          size: 'large',
          position: { x: 0, y: 0, w: 2, h: 1 },
          dataSource: 'bookings',
          metrics: ['total_bookings'],
          chartType: 'line',
        },
        {
          id: 'top-metrics',
          type: 'table',
          title: 'Top Metrics',
          size: 'medium',
          position: { x: 0, y: 1, w: 1, h: 1 },
          dataSource: 'metrics',
          metrics: COMMON_METRICS.PLATFORM,
        }
      ],
      layout: { cols: 2, rows: 2, margin: [10, 10], containerPadding: [20, 20] },
      filters: [],
      refreshInterval: 300,
      lastUpdated: new Date().toISOString(),
    },
    // Add more dashboard configs...
  };

  return configs[type] || configs.overview;
}

function generateMockMetrics(dashboardType: string): AnalyticsMetric[] {
  const baseMetrics: AnalyticsMetric[] = [
    {
      id: 'total_bookings',
      name: 'Total Bookings',
      description: 'Total number of bookings',
      type: 'count',
      value: 1247,
      change: 12.3,
      trend: 'up',
      period: 'month',
      lastUpdated: new Date().toISOString(),
      target: 1500,
      unit: 'number',
      category: 'booking',
    },
    {
      id: 'revenue',
      name: 'Revenue',
      description: 'Total revenue generated',
      type: 'sum',
      value: 45670,
      change: 8.7,
      trend: 'up',
      period: 'month',
      lastUpdated: new Date().toISOString(),
      target: 50000,
      unit: 'currency',
      category: 'financial',
    },
    {
      id: 'avg_rating',
      name: 'Average Rating',
      description: 'Average caregiver rating',
      type: 'average',
      value: 4.7,
      change: 2.1,
      trend: 'up',
      period: 'month',
      lastUpdated: new Date().toISOString(),
      target: 4.8,
      unit: 'number',
      category: 'caregiver',
    },
    {
      id: 'response_time',
      name: 'Avg Response Time',
      description: 'Average response time to bookings',
      type: 'average',
      value: 23,
      change: -15.2,
      trend: 'down',
      period: 'month',
      lastUpdated: new Date().toISOString(),
      target: 20,
      unit: 'time_minutes',
      category: 'caregiver',
    },
  ];

  return baseMetrics.filter(m => 
    dashboardType === 'overview' || m.category === getMainCategory(dashboardType)
  );
}

function generateMockChartData(chartType: string): ChartData {
  return {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Dataset 1',
      data: [12, 19, 3, 5, 2, 3],
      backgroundColor: colors.primary[500],
      borderColor: colors.primary[600],
    }],
    type: chartType as any,
    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  };
}

function generateProgressItems() {
  return [
    { label: 'Booking Completion', value: 92, color: colors.semantic.success },
    { label: 'Customer Satisfaction', value: 87, color: colors.primary[500] },
    { label: 'Response Rate', value: 76, color: colors.semantic.warning },
  ];
}

function generateInsights(metrics: AnalyticsMetric[], dashboardType: string) {
  const insights = [];

  const bookingMetric = metrics.find(m => m.id === 'total_bookings');
  if (bookingMetric && bookingMetric.change > 10) {
    insights.push({
      title: 'Strong Booking Growth',
      description: `Bookings increased by ${bookingMetric.change.toFixed(1)}% this month, indicating strong platform adoption.`,
      icon: 'trending-up',
      color: colors.semantic.success,
    });
  }

  const ratingMetric = metrics.find(m => m.id === 'avg_rating');
  if (ratingMetric && ratingMetric.value >= 4.5) {
    insights.push({
      title: 'High Quality Caregivers',
      description: `Average caregiver rating is ${ratingMetric.value}, showing excellent service quality.`,
      icon: 'star',
      color: colors.semantic.warning,
    });
  }

  return insights.slice(0, 3);
}