import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../ui/Avatar';
import { MultiFamilyCalendarView } from '../calendar/MultiFamilyCalendarView';
import { useState } from 'react';

const { width } = Dimensions.get('window');

interface EnhancedCareStudioProps {
  familyData: any;
  selectedChild: any;
  onBack: () => void;
  onAddEvent: () => void;
  onCalendarSettings: () => void;
}

export function EnhancedCareStudio({
  familyData,
  selectedChild,
  onBack,
  onAddEvent,
  onCalendarSettings,
}: EnhancedCareStudioProps) {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'calendar' | 'insights'>('overview');

  if (!selectedChild) {
    return (
      <ScrollView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
        <View style={{ padding: 20 }}>
          {/* Header */}
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            padding: 24,
            marginBottom: 24,
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 8,
            elevation: 3,
          }}>
            <View style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: '#3B82F620',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}>
              <Ionicons name="person" size={40} color="#3B82F6" />
            </View>
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 8,
            }}>
              Care Studio
            </Text>
            <Text style={{
              fontSize: 15,
              color: '#6B7280',
              textAlign: 'center',
              lineHeight: 20,
            }}>
              Manage schedules, track activities, and get AI-powered insights for each child
            </Text>
          </View>

          {/* Children Grid */}
          <Text style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 16,
          }}>
            Select a Child
          </Text>

          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginHorizontal: -6,
          }}>
            {familyData.children.map((child: any) => (
              <TouchableOpacity
                key={child.id}
                style={{
                  width: (width - 52) / 2,
                  margin: 6,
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
                <Avatar
                  uri={child.avatar}
                  size={64}
                  style={{ marginBottom: 12 }}
                />
                <Text style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: '#111827',
                  marginBottom: 4,
                  textAlign: 'center',
                }}>
                  {child.name}
                </Text>
                <Text style={{
                  fontSize: 13,
                  color: '#6B7280',
                  marginBottom: 8,
                  textAlign: 'center',
                }}>
                  {child.age} years old
                </Text>
                <View style={{
                  backgroundColor: '#3B82F6',
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 12,
                }}>
                  <Text style={{
                    color: '#FFFFFF',
                    fontSize: 12,
                    fontWeight: '600',
                  }}>
                    View Details
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      {/* Child Header */}
      <View style={{
        backgroundColor: '#FFFFFF',
        paddingTop: 16,
        paddingHorizontal: 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
      }}>
        <TouchableOpacity
          onPress={onBack}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <Ionicons name="chevron-back" size={24} color="#3B82F6" />
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: '#3B82F6',
            marginLeft: 4,
          }}>
            Back
          </Text>
        </TouchableOpacity>

        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 16,
        }}>
          <Avatar
            uri={selectedChild.avatar}
            size={64}
            style={{ marginRight: 16 }}
          />
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 4,
            }}>
              {selectedChild.name}
            </Text>
            <Text style={{
              fontSize: 15,
              color: '#6B7280',
              marginBottom: 8,
            }}>
              {selectedChild.age} years old • {selectedChild.school?.name}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {selectedChild.interests?.map((interest: string, idx: number) => (
                <View
                  key={idx}
                  style={{
                    backgroundColor: '#3B82F620',
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 12,
                    marginRight: 6,
                    marginBottom: 4,
                  }}
                >
                  <Text style={{
                    fontSize: 12,
                    color: '#3B82F6',
                    fontWeight: '600',
                  }}>
                    {interest}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Tab Selector */}
        <View style={{
          flexDirection: 'row',
          backgroundColor: '#F9FAFB',
          borderRadius: 25,
          padding: 4,
        }}>
          {[
            { id: 'overview', label: 'Overview', icon: 'home' },
            { id: 'calendar', label: 'Calendar', icon: 'calendar' },
            { id: 'insights', label: 'AI Insights', icon: 'sparkles' },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setSelectedTab(tab.id as any)}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: 10,
                borderRadius: 20,
                backgroundColor: selectedTab === tab.id ? '#3B82F6' : 'transparent',
              }}
            >
              <Ionicons
                name={tab.icon as any}
                size={16}
                color={selectedTab === tab.id ? '#FFFFFF' : '#6B7280'}
                style={{ marginRight: 6 }}
              />
              <Text style={{
                fontSize: 13,
                fontWeight: '600',
                color: selectedTab === tab.id ? '#FFFFFF' : '#6B7280',
              }}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Tab Content */}
      <ScrollView style={{ flex: 1 }}>
        {selectedTab === 'overview' && (
          <View style={{ padding: 20 }}>
            {/* Today's Schedule */}
            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              padding: 20,
              marginBottom: 20,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 16,
              }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    backgroundColor: '#3B82F620',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 8,
                  }}>
                    <Ionicons name="calendar" size={18} color="#3B82F6" />
                  </View>
                  <Text style={{
                    fontSize: 18,
                    fontWeight: 'bold',
                    color: '#111827',
                  }}>
                    Today's Schedule
                  </Text>
                </View>
                <View style={{
                  backgroundColor: '#3B82F620',
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 12,
                }}>
                  <Text style={{
                    fontSize: 11,
                    fontWeight: '600',
                    color: '#3B82F6',
                  }}>
                    {selectedChild.todaysSchedule?.filter((e: any) => e.completed).length || 0}/
                    {selectedChild.todaysSchedule?.length || 0} Done
                  </Text>
                </View>
              </View>

              {selectedChild.todaysSchedule && selectedChild.todaysSchedule.length > 0 ? (
                selectedChild.todaysSchedule.map((event: any, index: number) => (
                  <View
                    key={index}
                    style={{
                      backgroundColor: '#F8F9FA',
                      borderRadius: 12,
                      padding: 16,
                      marginBottom: index < selectedChild.todaysSchedule.length - 1 ? 12 : 0,
                      borderLeftWidth: 4,
                      borderLeftColor: 
                        event.type === 'school' ? '#10B981' :
                        event.type === 'activity' ? '#3B82F6' :
                        '#F59E0B',
                    }}
                  >
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 8,
                    }}>
                      <Text style={{
                        fontSize: 16,
                        fontWeight: '600',
                        color: '#111827',
                      }}>
                        {event.activity}
                      </Text>
                      {event.completed && (
                        <View style={{
                          backgroundColor: '#D1FAE5',
                          width: 24,
                          height: 24,
                          borderRadius: 12,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                          <Ionicons name="checkmark" size={16} color="#059669" />
                        </View>
                      )}
                    </View>
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Ionicons name="time" size={14} color="#6B7280" style={{ marginRight: 6 }} />
                        <Text style={{
                          fontSize: 14,
                          color: '#6B7280',
                        }}>
                          {event.time}
                        </Text>
                      </View>
                      <View style={{
                        backgroundColor: event.covered ? '#D1FAE5' : '#FEE2E2',
                        paddingHorizontal: 10,
                        paddingVertical: 4,
                        borderRadius: 12,
                      }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Ionicons 
                            name={event.covered ? 'checkmark' : 'alert-circle'} 
                            size={12} 
                            color={event.covered ? '#059669' : '#DC2626'} 
                            style={{ marginRight: 4 }}
                          />
                          <Text style={{
                            fontSize: 11,
                            fontWeight: '600',
                            color: event.covered ? '#059669' : '#DC2626',
                          }}>
                            {event.covered ? 'Covered' : 'Need Coverage'}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                ))
              ) : (
                <View style={{
                  alignItems: 'center',
                  paddingVertical: 24,
                }}>
                  <Ionicons name="calendar-outline" size={48} color="#D1D5DB" />
                  <Text style={{
                    fontSize: 14,
                    color: '#9CA3AF',
                    marginTop: 12,
                  }}>
                    No activities scheduled for today
                  </Text>
                </View>
              )}

              <TouchableOpacity
                onPress={onAddEvent}
                style={{
                  backgroundColor: '#3B82F6',
                  borderRadius: 12,
                  paddingVertical: 12,
                  alignItems: 'center',
                  marginTop: 16,
                }}
              >
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: 15,
                  fontWeight: '600',
                }}>
                  + Add Activity
                </Text>
              </TouchableOpacity>
            </View>

            {/* Quick Stats */}
            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              padding: 20,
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
                  backgroundColor: '#3B82F620',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 8,
                }}>
                  <Ionicons name="bar-chart" size={18} color="#3B82F6" />
                </View>
                <Text style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  color: '#111827',
                }}>
                  This Week
                </Text>
              </View>

              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
                <View style={{ flex: 1, alignItems: 'center' }}>
                  <View style={{
                    width: 56,
                    height: 56,
                    borderRadius: 28,
                    backgroundColor: '#10B98120',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 8,
                  }}>
                    <Ionicons name="checkmark-done" size={24} color="#10B981" />
                  </View>
                  <Text style={{
                    fontSize: 20,
                    fontWeight: 'bold',
                    color: '#10B981',
                    marginBottom: 2,
                  }}>
                    12
                  </Text>
                  <Text style={{
                    fontSize: 12,
                    color: '#6B7280',
                    textAlign: 'center',
                  }}>
                    Activities{'\n'}Completed
                  </Text>
                </View>

                <View style={{ flex: 1, alignItems: 'center' }}>
                  <View style={{
                    width: 56,
                    height: 56,
                    borderRadius: 28,
                    backgroundColor: '#3B82F620',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 8,
                  }}>
                    <Ionicons name="time" size={24} color="#3B82F6" />
                  </View>
                  <Text style={{
                    fontSize: 20,
                    fontWeight: 'bold',
                    color: '#3B82F6',
                    marginBottom: 2,
                  }}>
                    4
                  </Text>
                  <Text style={{
                    fontSize: 12,
                    color: '#6B7280',
                    textAlign: 'center',
                  }}>
                    Upcoming{'\n'}Events
                  </Text>
                </View>

                <View style={{ flex: 1, alignItems: 'center' }}>
                  <View style={{
                    width: 56,
                    height: 56,
                    borderRadius: 28,
                    backgroundColor: '#F59E0B20',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 8,
                  }}>
                    <Ionicons name="star" size={24} color="#F59E0B" />
                  </View>
                  <Text style={{
                    fontSize: 20,
                    fontWeight: 'bold',
                    color: '#F59E0B',
                    marginBottom: 2,
                  }}>
                    89%
                  </Text>
                  <Text style={{
                    fontSize: 12,
                    color: '#6B7280',
                    textAlign: 'center',
                  }}>
                    On-Time{'\n'}Rate
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {selectedTab === 'calendar' && (
          <View style={{ padding: 20 }}>
            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              padding: 20,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <Text style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 16,
              }}>
                {selectedChild.name}'s Calendar
              </Text>

              <MultiFamilyCalendarView
                familyId="current-family"
                children={[selectedChild]}
              />

              <View style={{
                flexDirection: 'row',
                marginTop: 20,
                gap: 12,
              }}>
                <TouchableOpacity
                  onPress={onAddEvent}
                  style={{
                    flex: 1,
                    backgroundColor: '#3B82F6',
                    paddingVertical: 14,
                    borderRadius: 12,
                    alignItems: 'center',
                  }}
                >
                  <Text style={{
                    color: '#FFFFFF',
                    fontSize: 15,
                    fontWeight: '600',
                  }}>
                    + Add Event
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={onCalendarSettings}
                  style={{
                    flex: 1,
                    backgroundColor: '#F3F4F6',
                    paddingVertical: 14,
                    borderRadius: 12,
                    alignItems: 'center',
                  }}
                >
                  <Text style={{
                    color: '#111827',
                    fontSize: 15,
                    fontWeight: '600',
                  }}>
                    Settings
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {selectedTab === 'insights' && (
          <View style={{ padding: 20 }}>
            {/* AI Insights */}
            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              padding: 20,
              marginBottom: 16,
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
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: '#8B5CF620',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}>
                  <Ionicons name="sparkles" size={20} color="#8B5CF6" />
                </View>
                <View>
                  <Text style={{
                    fontSize: 18,
                    fontWeight: 'bold',
                    color: '#111827',
                  }}>
                    CareGenius™ AI Insights
                  </Text>
                  <Text style={{
                    fontSize: 13,
                    color: '#6B7280',
                  }}>
                    Powered by AI • Updated daily
                  </Text>
                </View>
              </View>

              {/* Activity Suggestions */}
              <View style={{
                backgroundColor: '#F0F9FF',
                borderRadius: 12,
                padding: 16,
                marginBottom: 12,
                borderLeftWidth: 4,
                borderLeftColor: '#3B82F6',
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 8,
                }}>
                  <View style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    backgroundColor: '#3B82F620',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 8,
                  }}>
                    <Ionicons name="color-palette" size={18} color="#3B82F6" />
                  </View>
                  <Text style={{
                    fontSize: 15,
                    fontWeight: 'bold',
                    color: '#1E40AF',
                  }}>
                    Activity Suggestion
                  </Text>
                </View>
                <Text style={{
                  fontSize: 14,
                  color: '#1E40AF',
                  lineHeight: 20,
                  marginBottom: 12,
                }}>
                  Based on {selectedChild.name}'s love for {selectedChild.interests?.[0]?.toLowerCase()}, 
                  consider the Saturday art workshop at Community Arts Center. Perfect for their age group!
                </Text>
                <TouchableOpacity style={{
                  backgroundColor: '#3B82F6',
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 20,
                  alignSelf: 'flex-start',
                }}>
                  <Text style={{
                    color: '#FFFFFF',
                    fontSize: 13,
                    fontWeight: '600',
                  }}>
                    Learn More
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Schedule Optimization */}
              <View style={{
                backgroundColor: '#F0FDF4',
                borderRadius: 12,
                padding: 16,
                marginBottom: 12,
                borderLeftWidth: 4,
                borderLeftColor: '#10B981',
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 8,
                }}>
                  <View style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    backgroundColor: '#10B98120',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 8,
                  }}>
                    <Ionicons name="flash" size={18} color="#10B981" />
                  </View>
                  <Text style={{
                    fontSize: 15,
                    fontWeight: 'bold',
                    color: '#059669',
                  }}>
                    Schedule Tip
                  </Text>
                </View>
                <Text style={{
                  fontSize: 14,
                  color: '#059669',
                  lineHeight: 20,
                }}>
                  You have a 45-minute gap on Tuesdays between activities. 
                  Consider scheduling a snack break or quiet time to avoid rushing.
                </Text>
              </View>

              {/* Development Milestone */}
              <View style={{
                backgroundColor: '#FEF3C7',
                borderRadius: 12,
                padding: 16,
                borderLeftWidth: 4,
                borderLeftColor: '#F59E0B',
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 8,
                }}>
                  <View style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    backgroundColor: '#F59E0B20',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 8,
                  }}>
                    <Ionicons name="trophy" size={18} color="#F59E0B" />
                  </View>
                  <Text style={{
                    fontSize: 15,
                    fontWeight: 'bold',
                    color: '#D97706',
                  }}>
                    Milestone Alert
                  </Text>
                </View>
                <Text style={{
                  fontSize: 14,
                  color: '#D97706',
                  lineHeight: 20,
                }}>
                  At age {selectedChild.age}, children typically enjoy group activities. 
                  Consider joining a local sports team or playgroup!
                </Text>
              </View>
            </View>

            {/* Personalized Recommendations */}
            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              padding: 20,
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
                  marginRight: 8,
                }}>
                  <Ionicons name="book" size={18} color="#8B5CF6" />
                </View>
                <Text style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  color: '#111827',
                }}>
                  Recommended Programs
                </Text>
              </View>

              {[
                {
                  name: 'Art & Swim Combo Class',
                  location: 'Community Center',
                  match: 92,
                  icon: 'color-palette',
                  color: '#3B82F6',
                },
                {
                  name: 'Youth Reading Club',
                  location: 'Public Library',
                  match: 88,
                  icon: 'book',
                  color: '#8B5CF6',
                },
              ].map((program, index) => (
                <View
                  key={index}
                  style={{
                    backgroundColor: '#F8F9FA',
                    borderRadius: 12,
                    padding: 16,
                    marginBottom: index === 0 ? 12 : 0,
                  }}
                >
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                      <View style={{
                        width: 48,
                        height: 48,
                        borderRadius: 24,
                        backgroundColor: program.color + '20',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: 12,
                      }}>
                        <Ionicons name={program.icon as any} size={24} color={program.color} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{
                          fontSize: 15,
                          fontWeight: '600',
                          color: '#111827',
                          marginBottom: 2,
                        }}>
                          {program.name}
                        </Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Ionicons name="location" size={13} color="#6B7280" style={{ marginRight: 4 }} />
                          <Text style={{
                            fontSize: 13,
                            color: '#6B7280',
                          }}>
                            {program.location}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={{
                      backgroundColor: program.color + '20',
                      paddingHorizontal: 10,
                      paddingVertical: 4,
                      borderRadius: 12,
                    }}>
                      <Text style={{
                        fontSize: 12,
                        fontWeight: 'bold',
                        color: program.color,
                      }}>
                        {program.match}% Match
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity style={{
                    backgroundColor: program.color,
                    paddingVertical: 10,
                    borderRadius: 10,
                    alignItems: 'center',
                  }}>
                    <Text style={{
                      color: '#FFFFFF',
                      fontSize: 14,
                      fontWeight: '600',
                    }}>
                      View Details
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}