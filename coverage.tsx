import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const weekDays = [
  {
    day: 'Monday',
    date: 'Oct 16',
    coverage: 100,
    events: 6,
    needsCoverage: 0,
  },
  {
    day: 'Tuesday',
    date: 'Oct 17',
    coverage: 100,
    events: 5,
    needsCoverage: 0,
  },
  {
    day: 'Wednesday',
    date: 'Oct 18',
    coverage: 75,
    events: 8,
    needsCoverage: 2,
  },
  {
    day: 'Thursday',
    date: 'Oct 19',
    coverage: 85,
    events: 7,
    needsCoverage: 1,
  },
  {
    day: 'Friday',
    date: 'Oct 20',
    coverage: 100,
    events: 6,
    needsCoverage: 0,
  },
];

export default function CalendarCoverageScreen() {
  const totalCoverage = Math.round(
    weekDays.reduce((acc, day) => acc + day.coverage, 0) / weekDays.length
  );
  const totalNeedsCoverage = weekDays.reduce((acc, day) => acc + day.needsCoverage, 0);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      <View style={{ padding: 16 }}>
        {/* Summary Card */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 16,
          padding: 24,
          marginBottom: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
          elevation: 3,
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 20,
          }}>
            <View style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: totalCoverage >= 90 ? '#10B98120' : '#F59E0B20',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 16,
            }}>
              <Ionicons
                name={totalCoverage >= 90 ? 'shield-checkmark' : 'shield-half'}
                size={28}
                color={totalCoverage >= 90 ? '#10B981' : '#F59E0B'}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{
                fontSize: 42,
                fontWeight: 'bold',
                color: totalCoverage >= 90 ? '#10B981' : '#F59E0B',
                lineHeight: 48,
              }}>
                {totalCoverage}%
              </Text>
              <Text style={{
                fontSize: 15,
                color: '#6B7280',
              }}>
                Overall Coverage This Week
              </Text>
            </View>
          </View>

          {totalNeedsCoverage > 0 && (
            <View style={{
              backgroundColor: '#FEF3C7',
              borderRadius: 12,
              padding: 14,
              marginBottom: 16,
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <Ionicons name="alert-circle" size={20} color="#F59E0B" style={{ marginRight: 10 }} />
              <Text style={{
                flex: 1,
                fontSize: 13,
                color: '#92400E',
                fontWeight: '500',
              }}>
                {totalNeedsCoverage} {totalNeedsCoverage === 1 ? 'event needs' : 'events need'} coverage this week
              </Text>
            </View>
          )}

          <View style={{
            flexDirection: 'row',
            gap: 10,
          }}>
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: '#3B82F6',
                paddingVertical: 12,
                borderRadius: 10,
                alignItems: 'center',
              }}
            >
              <Text style={{
                color: '#FFFFFF',
                fontSize: 14,
                fontWeight: '600',
              }}>
                Find Coverage
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: '#F3F4F6',
                paddingVertical: 12,
                borderRadius: 10,
                alignItems: 'center',
              }}
            >
              <Text style={{
                color: '#111827',
                fontSize: 14,
                fontWeight: '600',
              }}>
                Share Calendar
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Daily Breakdown */}
        <Text style={{
          fontSize: 18,
          fontWeight: 'bold',
          color: '#111827',
          marginBottom: 16,
          paddingHorizontal: 4,
        }}>
          Daily Breakdown
        </Text>

        {weekDays.map((day, index) => (
          <TouchableOpacity
            key={day.day}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              padding: 18,
              marginBottom: 12,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 12,
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 17,
                  fontWeight: 'bold',
                  color: '#111827',
                  marginBottom: 2,
                }}>
                  {day.day}
                </Text>
                <Text style={{
                  fontSize: 13,
                  color: '#6B7280',
                }}>
                  {day.date} • {day.events} events
                </Text>
              </View>
              <View style={{
                alignItems: 'flex-end',
              }}>
                <Text style={{
                  fontSize: 28,
                  fontWeight: 'bold',
                  color: day.coverage === 100 ? '#10B981' : day.coverage >= 80 ? '#F59E0B' : '#DC2626',
                  lineHeight: 32,
                }}>
                  {day.coverage}%
                </Text>
              </View>
            </View>

            {/* Progress Bar */}
            <View style={{
              height: 8,
              backgroundColor: '#E5E7EB',
              borderRadius: 4,
              overflow: 'hidden',
              marginBottom: 12,
            }}>
              <View style={{
                height: '100%',
                width: `${day.coverage}%`,
                backgroundColor: day.coverage === 100 ? '#10B981' : day.coverage >= 80 ? '#F59E0B' : '#DC2626',
              }} />
            </View>

            {/* Status */}
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              {day.needsCoverage > 0 ? (
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: '#FEF3C7',
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 12,
                }}>
                  <Ionicons name="alert-circle" size={14} color="#F59E0B" style={{ marginRight: 6 }} />
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: '#F59E0B',
                  }}>
                    {day.needsCoverage} {day.needsCoverage === 1 ? 'needs' : 'need'} coverage
                  </Text>
                </View>
              ) : (
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: '#D1FAE5',
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 12,
                }}>
                  <Ionicons name="checkmark-circle" size={14} color="#10B981" style={{ marginRight: 6 }} />
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: '#10B981',
                  }}>
                    Fully covered
                  </Text>
                </View>
              )}
              <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
            </View>
          </TouchableOpacity>
        ))}

        {/* Coverage Insights */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 16,
          padding: 20,
          marginTop: 8,
          marginBottom: 24,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 4,
          elevation: 2,
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <View style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: '#8B5CF620',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}>
              <Ionicons name="sparkles" size={18} color="#8B5CF6" />
            </View>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: '#111827',
            }}>
              Coverage Insights
            </Text>
          </View>
          <Text style={{
            fontSize: 14,
            color: '#6B7280',
            lineHeight: 20,
            marginBottom: 12,
          }}>
            Wednesday has the lowest coverage at 75%. Consider:
          </Text>
          <View style={{ paddingLeft: 8 }}>
            <View style={{ flexDirection: 'row', marginBottom: 8 }}>
              <Text style={{ color: '#3B82F6', marginRight: 8 }}>•</Text>
              <Text style={{ flex: 1, fontSize: 13, color: '#6B7280', lineHeight: 18 }}>
                Coordinating with co-parents for overlapping activities
              </Text>
            </View>
            <View style={{ flexDirection: 'row', marginBottom: 8 }}>
              <Text style={{ color: '#3B82F6', marginRight: 8 }}>•</Text>
              <Text style={{ flex: 1, fontSize: 13, color: '#6B7280', lineHeight: 18 }}>
                Creating a Pod for shared transportation
              </Text>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <Text style={{ color: '#3B82F6', marginRight: 8 }}>•</Text>
              <Text style={{ flex: 1, fontSize: 13, color: '#6B7280', lineHeight: 18 }}>
                Reaching out to your extended family network
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
