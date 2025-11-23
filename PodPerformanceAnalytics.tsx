import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePodRotationAnalytics } from '@/hooks/usePodCalendar';
import { useCareGeniusInsights, useSentimentAnalysis } from '@/hooks/useCareGeniusAI';

interface PodPerformanceAnalyticsProps {
  podId: string;
  podName: string;
}

const { width } = Dimensions.get('window');

export default function PodPerformanceAnalytics({ podId, podName }: PodPerformanceAnalyticsProps) {
  const { data: analytics } = usePodRotationAnalytics(podId);
  const { data: insights } = useCareGeniusInsights();
  const { data: sentiment } = useSentimentAnalysis('pod', podId);

  // Filter insights relevant to this pod
  const podInsights = insights?.filter(insight => 
    insight.relevant_data?.pod_id === podId || 
    insight.category === 'pod'
  ) || [];

  const renderMetricCard = (title: string, value: string, subtitle: string, trend: 'up' | 'down' | 'stable', color: string) => (
    <View style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      padding: 16,
      marginRight: 12,
      minWidth: 140,
      borderLeftWidth: 4,
      borderLeftColor: color,
    }}>
      <Text style={{
        fontSize: 12,
        fontWeight: '600',
        color: '#6B7280',
        marginBottom: 4,
        textTransform: 'uppercase',
      }}>
        {title}
      </Text>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
      }}>
        <Text style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: '#111827',
          marginRight: 8,
        }}>
          {value}
        </Text>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <Ionicons 
            name={trend === 'up' ? 'trending-up' : trend === 'down' ? 'trending-down' : 'remove'} 
            size={16} 
            color={trend === 'up' ? '#10B981' : trend === 'down' ? '#EF4444' : '#6B7280'} 
          />
        </View>
      </View>
      <Text style={{
        fontSize: 11,
        color: '#6B7280',
      }}>
        {subtitle}
      </Text>
    </View>
  );

  const renderProgressBar = (label: string, percentage: number, color: string) => (
    <View style={{ marginBottom: 16 }}>
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
      }}>
        <Text style={{
          fontSize: 14,
          fontWeight: '600',
          color: '#111827',
        }}>
          {label}
        </Text>
        <Text style={{
          fontSize: 12,
          fontWeight: '600',
          color: '#6B7280',
        }}>
          {percentage}%
        </Text>
      </View>
      <View style={{
        backgroundColor: '#F3F4F6',
        borderRadius: 4,
        height: 6,
      }}>
        <View style={{
          backgroundColor: color,
          borderRadius: 4,
          height: 6,
          width: `${percentage}%`,
        }} />
      </View>
    </View>
  );

  if (!analytics) {
    return (
      <View style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 24,
        alignItems: 'center',
      }}>
        <Text style={{
          fontSize: 16,
          color: '#6B7280',
        }}>
          Loading pod analytics...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      {/* Header */}
      <View style={{
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingTop: 24,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
      }}>
        <Text style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: '#111827',
          marginBottom: 4,
        }}>
          Pod Performance Analytics
        </Text>
        <Text style={{
          fontSize: 16,
          color: '#6B7280',
        }}>
          {podName} • {analytics.period}
        </Text>
      </View>

      <View style={{ padding: 16 }}>
        {/* Key Metrics */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 12,
          }}>
            📊 Key Metrics
          </Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {renderMetricCard(
              'Overall Success',
              '87%',
              'Above average',
              'up',
              '#10B981'
            )}
            {renderMetricCard(
              'RSVP Rate',
              `${analytics.rsvp_rates.average}%`,
              'Consistent participation',
              'stable',
              '#3B82F6'
            )}
            {renderMetricCard(
              'Hosting Balance',
              '82%',
              'Good distribution',
              'up',
              '#F59E0B'
            )}
            {renderMetricCard(
              'Member Satisfaction',
              sentiment?.sentiment_score ? `${Math.round((sentiment.sentiment_score + 1) * 50)}%` : '76%',
              sentiment?.trend_direction === 'improving' ? 'Trending up' : 'Stable',
              sentiment?.trend_direction === 'improving' ? 'up' : 'stable',
              '#8B5CF6'
            )}
          </ScrollView>
        </View>

        {/* Hosting Distribution */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          padding: 16,
          marginBottom: 24,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 16,
          }}>
            🏠 Hosting Distribution
          </Text>
          
          {analytics.hosting_distribution.map((host, index) => (
            <View key={index} style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: '#111827',
                  marginBottom: 2,
                }}>
                  {host.family_name}
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: '#6B7280',
                }}>
                  {host.hosted_count} times hosted
                </Text>
              </View>
              
              <View style={{ width: 80, alignItems: 'flex-end' }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: host.percentage > 30 ? '#EF4444' : host.percentage < 20 ? '#F59E0B' : '#10B981',
                  marginBottom: 4,
                }}>
                  {host.percentage}%
                </Text>
                <View style={{
                  backgroundColor: '#F3F4F6',
                  borderRadius: 2,
                  height: 4,
                  width: 60,
                }}>
                  <View style={{
                    backgroundColor: host.percentage > 30 ? '#EF4444' : host.percentage < 20 ? '#F59E0B' : '#10B981',
                    borderRadius: 2,
                    height: 4,
                    width: `${Math.min(host.percentage * 2, 100)}%`,
                  }} />
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* RSVP Rates by Family */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          padding: 16,
          marginBottom: 24,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 16,
          }}>
            ✅ RSVP Reliability
          </Text>
          
          {analytics.rsvp_rates.by_family.map((family, index) => (
            <View key={index} style={{ marginBottom: 12 }}>
              {renderProgressBar(
                family.family_name,
                family.rate,
                family.rate >= 90 ? '#10B981' : family.rate >= 75 ? '#F59E0B' : '#EF4444'
              )}
            </View>
          ))}
        </View>

        {/* Engagement Patterns */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          padding: 16,
          marginBottom: 24,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 16,
          }}>
            📈 Engagement Patterns
          </Text>
          
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}>
            <View style={{
              backgroundColor: '#DBEAFE',
              borderRadius: 8,
              padding: 12,
              flex: 1,
              marginRight: 8,
            }}>
              <Text style={{
                fontSize: 12,
                fontWeight: '600',
                color: '#1E40AF',
                marginBottom: 4,
              }}>
                MOST ACTIVE DAY
              </Text>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: '#1E40AF',
              }}>
                {analytics.engagement_patterns.most_active_day}
              </Text>
            </View>
            
            <View style={{
              backgroundColor: '#D1FAE5',
              borderRadius: 8,
              padding: 12,
              flex: 1,
              marginLeft: 8,
            }}>
              <Text style={{
                fontSize: 12,
                fontWeight: '600',
                color: '#059669',
                marginBottom: 4,
              }}>
                PEAK TIME
              </Text>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: '#059669',
              }}>
                {analytics.engagement_patterns.most_active_time}
              </Text>
            </View>
          </View>
          
          <View style={{
            backgroundColor: '#FEF3C7',
            borderRadius: 8,
            padding: 12,
          }}>
            <Text style={{
              fontSize: 12,
              fontWeight: '600',
              color: '#92400E',
              marginBottom: 4,
            }}>
              SEASONAL TREND
            </Text>
            <Text style={{
              fontSize: 14,
              color: '#92400E',
            }}>
              {analytics.engagement_patterns.seasonal_trends}
            </Text>
          </View>
        </View>

        {/* Sentiment Analysis */}
        {sentiment && (
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
          }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 16,
            }}>
              💭 Member Sentiment
            </Text>
            
            <View style={{
              backgroundColor: sentiment.overall_sentiment === 'positive' ? '#F0FDF4' : 
                             sentiment.overall_sentiment === 'negative' ? '#FEF2F2' : '#F9FAFB',
              borderRadius: 8,
              padding: 12,
              marginBottom: 16,
            }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: sentiment.overall_sentiment === 'positive' ? '#059669' : 
                       sentiment.overall_sentiment === 'negative' ? '#DC2626' : '#6B7280',
                marginBottom: 4,
              }}>
                Overall Sentiment: {sentiment.overall_sentiment.replace('_', ' ').toUpperCase()}
              </Text>
              <Text style={{
                fontSize: 12,
                color: sentiment.overall_sentiment === 'positive' ? '#059669' : 
                       sentiment.overall_sentiment === 'negative' ? '#DC2626' : '#6B7280',
              }}>
                Based on {sentiment.analyzed_content.reviews} reviews, {sentiment.analyzed_content.messages} messages
              </Text>
            </View>

            {sentiment.key_themes.map((theme, index) => (
              <View key={index} style={{ marginBottom: 12 }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 4,
                }}>
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '600',
                    color: '#111827',
                  }}>
                    {theme.theme}
                  </Text>
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: theme.sentiment > 0.5 ? '#059669' : theme.sentiment < -0.1 ? '#DC2626' : '#6B7280',
                  }}>
                    {theme.sentiment > 0.5 ? 'Positive' : theme.sentiment < -0.1 ? 'Negative' : 'Neutral'}
                  </Text>
                </View>
                <View style={{
                  backgroundColor: '#F3F4F6',
                  borderRadius: 4,
                  height: 4,
                }}>
                  <View style={{
                    backgroundColor: theme.sentiment > 0.5 ? '#10B981' : theme.sentiment < -0.1 ? '#EF4444' : '#6B7280',
                    borderRadius: 4,
                    height: 4,
                    width: `${Math.abs(theme.sentiment) * 100}%`,
                  }} />
                </View>
              </View>
            ))}
          </View>
        )}

        {/* AI Insights & Recommendations */}
        {podInsights.length > 0 && (
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
          }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 16,
            }}>
              🤖 AI Insights & Recommendations
            </Text>
            
            {podInsights.map((insight) => (
              <View
                key={insight.id}
                style={{
                  backgroundColor: insight.priority === 'high' ? '#FEF2F2' : 
                                 insight.priority === 'medium' ? '#FEF3C7' : '#F0F9FF',
                  borderWidth: 1,
                  borderColor: insight.priority === 'high' ? '#FECACA' : 
                               insight.priority === 'medium' ? '#FDE68A' : '#BAE6FD',
                  borderRadius: 8,
                  padding: 12,
                  marginBottom: 12,
                }}
              >
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 8,
                }}>
                  <Text style={{
                    fontSize: 14,
                    fontWeight: 'bold',
                    color: '#111827',
                    flex: 1,
                  }}>
                    {insight.title}
                  </Text>
                  <View style={{
                    backgroundColor: insight.priority === 'high' ? '#EF4444' : 
                                   insight.priority === 'medium' ? '#F59E0B' : '#3B82F6',
                    paddingHorizontal: 6,
                    paddingVertical: 2,
                    borderRadius: 4,
                  }}>
                    <Text style={{
                      fontSize: 9,
                      fontWeight: '600',
                      color: '#FFFFFF',
                      textTransform: 'uppercase',
                    }}>
                      {insight.priority}
                    </Text>
                  </View>
                </View>
                
                <Text style={{
                  fontSize: 13,
                  color: '#6B7280',
                  marginBottom: 8,
                  lineHeight: 18,
                }}>
                  {insight.message}
                </Text>

                {insight.actionable_suggestions.length > 0 && (
                  <View style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 6,
                    padding: 8,
                  }}>
                    <Text style={{
                      fontSize: 11,
                      fontWeight: '600',
                      color: '#374151',
                      marginBottom: 4,
                    }}>
                      SUGGESTED ACTIONS:
                    </Text>
                    {insight.actionable_suggestions.map((suggestion, index) => (
                      <Text
                        key={index}
                        style={{
                          fontSize: 11,
                          color: '#6B7280',
                          marginBottom: 2,
                        }}
                      >
                        • {suggestion.description}
                      </Text>
                    ))}
                  </View>
                )}

                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 8,
                }}>
                  <Text style={{
                    fontSize: 10,
                    color: '#9CA3AF',
                  }}>
                    Confidence: {insight.confidence_score}%
                  </Text>
                  <TouchableOpacity
                    style={{
                      backgroundColor: '#10B981',
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 4,
                    }}
                  >
                    <Text style={{
                      fontSize: 10,
                      fontWeight: '600',
                      color: '#FFFFFF',
                    }}>
                      Take Action
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Optimization Opportunities */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          padding: 16,
          marginBottom: 32,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 16,
          }}>
            🎯 Optimization Opportunities
          </Text>
          
          {analytics.optimization_opportunities.map((opportunity, index) => (
            <View
              key={index}
              style={{
                flexDirection: 'row',
                alignItems: 'flex-start',
                backgroundColor: '#F0F9FF',
                borderRadius: 8,
                padding: 12,
                marginBottom: 8,
              }}
            >
              <View style={{
                backgroundColor: '#3B82F6',
                width: 6,
                height: 6,
                borderRadius: 3,
                marginTop: 6,
                marginRight: 12,
              }} />
              <Text style={{
                fontSize: 13,
                color: '#1E40AF',
                flex: 1,
                lineHeight: 18,
              }}>
                {opportunity}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}