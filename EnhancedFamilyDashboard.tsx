import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../ui/Avatar';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

interface EnhancedFamilyDashboardProps {
  familyData: any;
  onViewChild: (childId: string) => void;
  onQuickAction: (action: string) => void;
}

export function EnhancedFamilyDashboard({
  familyData,
  onViewChild,
  onQuickAction,
}: EnhancedFamilyDashboardProps) {
  const todayEvents = familyData.children.flatMap((child: any) => 
    child.todaysSchedule || []
  );
  
  const upcomingEvent = todayEvents.find((e: any) => !e.completed);
  const totalActivities = todayEvents.length;
  const completedActivities = todayEvents.filter((e: any) => e.completed).length;
  const needsCoverage = todayEvents.filter((e: any) => !e.covered).length;

  const quickActions = [
    { id: 'add-event', icon: 'calendar', label: 'Add Event', color: '#3B82F6' },
    { id: 'find-sitter', icon: 'people', label: 'Find Sitter', color: '#10B981' },
    { id: 'meal-plan', icon: 'restaurant', label: 'Meal Plan', color: '#F59E0B' },
    { id: 'activity-idea', icon: 'bulb', label: 'Activities', color: '#8B5CF6' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      {/* Greeting Hero Section */}
      <View style={{
        backgroundColor: '#FFFFFF',
        padding: 20,
        paddingTop: 24,
        paddingBottom: 32,
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}>
          <View>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 4,
            }}>
              <Text style={{
                fontSize: 28,
                fontWeight: 'bold',
                color: '#111827',
              }}>
                Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}!
              </Text>
              <View style={{
                marginLeft: 8,
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: '#F59E0B20',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Ionicons name="hand-right" size={18} color="#F59E0B" />
              </View>
            </View>
            <Text style={{
              fontSize: 16,
              color: '#6B7280',
            }}>
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric' 
              })}
            </Text>
          </View>
        </View>

        {/* Daily Summary Stats */}
        <View style={{
          flexDirection: 'row',
          backgroundColor: '#F8F9FA',
          borderRadius: 16,
          padding: 16,
          marginBottom: 16,
        }}>
          <View style={{ flex: 1, alignItems: 'center' }}>
            <View style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: '#3B82F620',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 8,
            }}>
              <Ionicons name="calendar" size={24} color="#3B82F6" />
            </View>
            <Text style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: '#3B82F6',
              marginBottom: 2,
            }}>
              {totalActivities}
            </Text>
            <Text style={{ fontSize: 11, color: '#6B7280', textAlign: 'center' }}>
              Activities{'\n'}Today
            </Text>
          </View>

          <View style={{ flex: 1, alignItems: 'center' }}>
            <View style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: '#10B98120',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 8,
            }}>
              <Ionicons name="checkbox" size={24} color="#10B981" />
            </View>
            <Text style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: '#10B981',
              marginBottom: 2,
            }}>
              {completedActivities}
            </Text>
            <Text style={{ fontSize: 11, color: '#6B7280', textAlign: 'center' }}>
              Completed{'\n'}Tasks
            </Text>
          </View>

          <View style={{ flex: 1, alignItems: 'center' }}>
            <View style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: needsCoverage > 0 ? '#EF444420' : '#10B98120',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 8,
            }}>
              <Ionicons 
                name={needsCoverage > 0 ? 'alert-circle' : 'checkmark-circle'} 
                size={24} 
                color={needsCoverage > 0 ? '#EF4444' : '#10B981'} 
              />
            </View>
            <Text style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: needsCoverage > 0 ? '#EF4444' : '#10B981',
              marginBottom: 2,
            }}>
              {needsCoverage}
            </Text>
            <Text style={{ fontSize: 11, color: '#6B7280', textAlign: 'center' }}>
              Need{'\n'}Coverage
            </Text>
          </View>

          <View style={{ flex: 1, alignItems: 'center' }}>
            <View style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: '#EC489920',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 8,
            }}>
              <Ionicons name="people" size={24} color="#EC4899" />
            </View>
            <Text style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: '#EC4899',
              marginBottom: 2,
            }}>
              {familyData.children.length}
            </Text>
            <Text style={{ fontSize: 11, color: '#6B7280', textAlign: 'center' }}>
              {familyData.children.length === 1 ? 'Child' : 'Children'}
            </Text>
          </View>
        </View>

        {/* Progress Bar */}
        {totalActivities > 0 && (
          <View>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: '#6B7280' }}>
                Today's Progress
              </Text>
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#3B82F6' }}>
                {Math.round((completedActivities / totalActivities) * 100)}%
              </Text>
            </View>
            <View style={{
              height: 8,
              backgroundColor: '#E5E7EB',
              borderRadius: 4,
              overflow: 'hidden',
            }}>
              <View style={{
                height: '100%',
                width: `${(completedActivities / totalActivities) * 100}%`,
                backgroundColor: '#3B82F6',
                borderRadius: 4,
              }} />
            </View>
          </View>
        )}
      </View>

      {/* Up Next Card */}
      {upcomingEvent && (
        <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
            paddingHorizontal: 4,
          }}>
            <View style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor: '#3B82F620',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 8,
            }}>
              <Ionicons name="notifications" size={16} color="#3B82F6" />
            </View>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: '#111827',
            }}>
              Up Next
            </Text>
          </View>
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            padding: 16,
            borderWidth: 2,
            borderColor: '#3B82F6',
            shadowColor: '#3B82F6',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 8,
            elevation: 4,
          }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 12,
            }}>
              <View style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: '#3B82F6',
                marginRight: 12,
              }} />
              <Text style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: '#111827',
                flex: 1,
              }}>
                {upcomingEvent.activity}
              </Text>
            </View>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <View>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 4,
                }}>
                  <Ionicons name="time" size={14} color="#6B7280" style={{ marginRight: 6 }} />
                  <Text style={{
                    fontSize: 14,
                    color: '#6B7280',
                  }}>
                    {upcomingEvent.time}
                  </Text>
                </View>
                {upcomingEvent.covered ? (
                  <View style={{
                    backgroundColor: '#D1FAE5',
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 12,
                    alignSelf: 'flex-start',
                  }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Ionicons name="checkmark" size={12} color="#059669" style={{ marginRight: 4 }} />
                      <Text style={{
                        fontSize: 11,
                        fontWeight: '600',
                        color: '#059669',
                      }}>
                        Covered
                      </Text>
                    </View>
                  </View>
                ) : (
                  <TouchableOpacity
                    onPress={() => onQuickAction('find-sitter')}
                    style={{
                      backgroundColor: '#FEE2E2',
                      paddingHorizontal: 10,
                      paddingVertical: 4,
                      borderRadius: 12,
                      alignSelf: 'flex-start',
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Ionicons name="alert-circle" size={12} color="#DC2626" style={{ marginRight: 4 }} />
                      <Text style={{
                        fontSize: 11,
                        fontWeight: '600',
                        color: '#DC2626',
                      }}>
                        Find Coverage
                      </Text>
                    </View>
                  </TouchableOpacity>
                )}
              </View>
              <TouchableOpacity
                style={{
                  backgroundColor: '#3B82F6',
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 20,
                }}
              >
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: 13,
                  fontWeight: '600',
                }}>
                  View Details
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* Quick Actions */}
      <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 12,
        }}>
          <View style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            backgroundColor: '#F59E0B20',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 8,
          }}>
            <Ionicons name="flash" size={16} color="#F59E0B" />
          </View>
          <Text style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: '#111827',
          }}>
            Quick Actions
          </Text>
        </View>
        <View style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          marginHorizontal: -4,
        }}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              onPress={() => onQuickAction(action.id)}
              style={{
                width: (width - 48) / 2,
                margin: 4,
                backgroundColor: '#FFFFFF',
                borderRadius: 16,
                padding: 16,
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.08,
                shadowRadius: 4,
                elevation: 2,
              }}
            >
              <View style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: action.color + '20',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}>
                <Ionicons name={action.icon as any} size={28} color={action.color} />
              </View>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#111827',
                textAlign: 'center',
              }}>
                {action.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Children Overview */}
      <View style={{ paddingHorizontal: 16, paddingBottom: 32 }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 12,
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <View style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor: '#EC489920',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 8,
            }}>
              <Ionicons name="people" size={16} color="#EC4899" />
            </View>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: '#111827',
            }}>
              Your Children
            </Text>
          </View>
          <TouchableOpacity onPress={() => onQuickAction('add-child')}>
            <Text style={{
              fontSize: 14,
              fontWeight: '600',
              color: '#3B82F6',
            }}>
              + Add Child
            </Text>
          </TouchableOpacity>
        </View>

        {familyData.children.map((child: any, index: number) => (
          <TouchableOpacity
            key={child.id}
            onPress={() => onViewChild(child.id)}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              padding: 16,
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
              <Avatar
                uri={child.avatar}
                size={56}
                style={{ marginRight: 12 }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  color: '#111827',
                  marginBottom: 2,
                }}>
                  {child.name}
                </Text>
                <Text style={{
                  fontSize: 14,
                  color: '#6B7280',
                  marginBottom: 4,
                }}>
                  {child.age} years old • {child.school?.grade}
                </Text>
                <View style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                }}>
                  {child.interests?.slice(0, 3).map((interest: string, idx: number) => (
                    <View
                      key={idx}
                      style={{
                        backgroundColor: '#F3F4F6',
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderRadius: 8,
                        marginRight: 4,
                        marginTop: 4,
                      }}
                    >
                      <Text style={{
                        fontSize: 11,
                        color: '#6B7280',
                      }}>
                        {interest}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#9CA3AF" />
            </View>

            {/* Today's Schedule Preview */}
            {child.todaysSchedule && child.todaysSchedule.length > 0 && (
              <View style={{
                backgroundColor: '#F8F9FA',
                borderRadius: 12,
                padding: 12,
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}>
                  <Text style={{
                    fontSize: 13,
                    fontWeight: '600',
                    color: '#6B7280',
                  }}>
                    Today's Schedule
                  </Text>
                  <Text style={{
                    fontSize: 12,
                    color: '#3B82F6',
                    fontWeight: '600',
                  }}>
                    {child.todaysSchedule.filter((e: any) => e.completed).length}/{child.todaysSchedule.length} Complete
                  </Text>
                </View>
                {child.todaysSchedule.slice(0, 2).map((event: any, idx: number) => (
                  <View
                    key={idx}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: idx < 1 ? 6 : 0,
                    }}
                  >
                    <View style={{
                      width: 6,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: event.completed ? '#10B981' : '#3B82F6',
                      marginRight: 8,
                    }} />
                    <Text style={{
                      flex: 1,
                      fontSize: 12,
                      color: '#374151',
                    }}>
                      {event.time} - {event.activity}
                    </Text>
                    {event.completed && (
                      <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                    )}
                  </View>
                ))}
                {child.todaysSchedule.length > 2 && (
                  <Text style={{
                    fontSize: 11,
                    color: '#9CA3AF',
                    marginTop: 6,
                    textAlign: 'center',
                  }}>
                    +{child.todaysSchedule.length - 2} more activities
                  </Text>
                )}
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}