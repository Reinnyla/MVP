import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, TextInput, Alert, StyleSheet, Switch } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { getCategoryById, getTemplateById, BlockTemplate } from '@/lib/block-system';

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MOCK_CHILDREN = [
  { id: '1', name: 'Emma', age: 7 },
  { id: '2', name: 'Lily', age: 5 },
];
const MOCK_ADULTS = [
  { id: 'p1', name: 'You (Parent)' },
  { id: 'p2', name: 'Sarah (Co-Parent)' },
  { id: 'p3', name: 'Grandma' },
];

export default function BlockDetailsScreen() {
  const router = useRouter();
  const { categoryId, templateId, isCustom } = useLocalSearchParams();

  const category = getCategoryById(categoryId as string);
  const template = templateId && !isCustom ? getTemplateById(categoryId as string, templateId as string) : null;

  // Form state
  const [title, setTitle] = useState(template?.name || '');
  const [selectedChildren, setSelectedChildren] = useState<string[]>([]);
  const [selectedDays, setSelectedDays] = useState<string[]>(template?.defaultDays || []);
  const [startTime, setStartTime] = useState(template?.defaultStartTime || '09:00');
  const [endTime, setEndTime] = useState(template?.defaultEndTime || '10:00');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedColor, setSelectedColor] = useState(template?.color || category?.color || '#3B82F6');

  // Transportation
  const [transportNeeded, setTransportNeeded] = useState(template?.requiresTransportation || false);
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [transportResponsible, setTransportResponsible] = useState('');

  // Supervision
  const [supervisionNeeded, setSupervisionNeeded] = useState(template?.requiresSupervision || false);
  const [supervisionResponsible, setSupervisionResponsible] = useState('');

  const [expandedSections, setExpandedSections] = useState({
    transportation: false,
    supervision: false,
  });

  const toggleDay = (day: string) => {
    setSelectedDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const toggleChild = (childId: string) => {
    setSelectedChildren(prev =>
      prev.includes(childId) ? prev.filter(id => id !== childId) : [...prev, childId]
    );
  };

  const toggleSection = (section: 'transportation' | 'supervision') => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleSaveBlock = () => {
    if (!title.trim()) {
      Alert.alert('Missing Title', 'Please enter a block title');
      return;
    }
    if (selectedChildren.length === 0) {
      Alert.alert('No Children', 'Please select at least one child for this block');
      return;
    }
    if (selectedDays.length === 0) {
      Alert.alert('No Days', 'Please select at least one day for this block');
      return;
    }

    // Save block logic would go here
    console.log('Saving block:', {
      title,
      children: selectedChildren,
      days: selectedDays,
      startTime,
      endTime,
      location,
      notes,
      color: selectedColor,
      transportation: transportNeeded ? { pickupLocation, dropoffLocation, responsible: transportResponsible } : null,
      supervision: supervisionNeeded ? { responsible: supervisionResponsible } : null,
    });

    Alert.alert(
      'Block Created! 🎉',
      `"${title}" has been added to your family calendar`,
      [
        {
          text: 'Great!',
          onPress: () => router.push('/(tabs)/family'),
        },
      ]
    );
  };

  if (!category) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F7', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 16, color: '#6B7280' }}>Category not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: '#E5E7EB',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: '#F3F4F6',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="chevron-back" size={20} color="#6B7280" />
        </TouchableOpacity>
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827', flex: 1, marginLeft: 12 }}>
          Create Block
        </Text>
        <TouchableOpacity
          onPress={() => router.push('/family/blocks/categories')}
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: '#F3F4F6',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="close" size={20} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={{ padding: 16, gap: 16 }}>
          {/* Block Title */}
          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#6B7280', marginBottom: 8 }}>
              BLOCK TITLE
            </Text>
            <TextInput
              style={{
                fontSize: 16,
                color: '#111827',
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
              }}
              placeholder="e.g., Soccer Practice, School Day, Math Tutoring"
              placeholderTextColor="#9CA3AF"
              value={title}
              onChangeText={setTitle}
            />
          </View>

          {/* Child Selection */}
          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#6B7280', marginBottom: 12 }}>
              WHICH CHILDREN?
            </Text>
            <View style={{ gap: 10 }}>
              {MOCK_CHILDREN.map(child => (
                <TouchableOpacity
                  key={child.id}
                  onPress={() => toggleChild(child.id)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 12,
                    backgroundColor: selectedChildren.includes(child.id) ? '#F0FDF4' : '#F9FAFB',
                    borderRadius: 10,
                    borderWidth: 1,
                    borderColor: selectedChildren.includes(child.id) ? '#10B981' : '#E5E7EB',
                  }}
                >
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      backgroundColor: selectedChildren.includes(child.id) ? '#10B981' : '#E5E7EB',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 10,
                    }}
                  >
                    {selectedChildren.includes(child.id) && (
                      <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                    )}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>
                      {child.name}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#9CA3AF' }}>Age {child.age}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Days of Week */}
          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#6B7280', marginBottom: 12 }}>
              WHICH DAYS?
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {DAYS_OF_WEEK.map(day => (
                <TouchableOpacity
                  key={day}
                  onPress={() => toggleDay(day)}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: 10,
                    backgroundColor: selectedDays.includes(day) ? '#3B82F6' : '#F3F4F6',
                    borderWidth: 1,
                    borderColor: selectedDays.includes(day) ? '#3B82F6' : '#E5E7EB',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '600',
                      color: selectedDays.includes(day) ? '#FFFFFF' : '#6B7280',
                    }}
                  >
                    {day.slice(0, 3)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Time */}
          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#6B7280', marginBottom: 12 }}>
              TIME
            </Text>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 11, color: '#9CA3AF', fontWeight: '600', marginBottom: 6 }}>
                  START
                </Text>
                <TextInput
                  style={{
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                    borderRadius: 8,
                    paddingHorizontal: 10,
                    paddingVertical: 10,
                    fontSize: 14,
                    color: '#111827',
                  }}
                  value={startTime}
                  onChangeText={setStartTime}
                  placeholder="09:00"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 11, color: '#9CA3AF', fontWeight: '600', marginBottom: 6 }}>
                  END
                </Text>
                <TextInput
                  style={{
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                    borderRadius: 8,
                    paddingHorizontal: 10,
                    paddingVertical: 10,
                    fontSize: 14,
                    color: '#111827',
                  }}
                  value={endTime}
                  onChangeText={setEndTime}
                  placeholder="10:00"
                />
              </View>
            </View>
          </View>

          {/* Location */}
          {(template?.requiresLocation || true) && (
            <View
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                padding: 16,
                borderWidth: 1,
                borderColor: '#E5E7EB',
              }}
            >
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#6B7280', marginBottom: 8 }}>
                LOCATION
              </Text>
              <TextInput
                style={{
                  fontSize: 14,
                  color: '#111827',
                  borderWidth: 1,
                  borderColor: '#E5E7EB',
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                }}
                placeholder="e.g., Riverside Park, School, Home"
                placeholderTextColor="#9CA3AF"
                value={location}
                onChangeText={setLocation}
              />
            </View>
          )}

          {/* Notes */}
          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#6B7280', marginBottom: 8 }}>
              NOTES (OPTIONAL)
            </Text>
            <TextInput
              style={{
                fontSize: 14,
                color: '#111827',
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                minHeight: 80,
                textAlignVertical: 'top',
              }}
              placeholder="Add any special instructions or reminders"
              placeholderTextColor="#9CA3AF"
              value={notes}
              onChangeText={setNotes}
              multiline
            />
          </View>

          {/* TRANSPORTATION SECTION */}
          <TouchableOpacity
            onPress={() => toggleSection('transportation')}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: '#14B8A620',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="car" size={18} color="#14B8A6" />
                </View>
                <View>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>
                    Transportation
                  </Text>
                  <Text style={{ fontSize: 11, color: '#6B7280', marginTop: 2 }}>
                    {transportNeeded ? 'Pickup/Dropoff needed' : 'Not required'}
                  </Text>
                </View>
              </View>
              <Ionicons
                name={expandedSections.transportation ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#9CA3AF"
              />
            </View>

            {expandedSections.transportation && (
              <View style={{ marginTop: 16, gap: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB', paddingTop: 16 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <Switch
                    value={transportNeeded}
                    onValueChange={setTransportNeeded}
                    trackColor={{ false: '#E5E7EB', true: '#14B8A6' }}
                    thumbColor={transportNeeded ? '#FFFFFF' : '#9CA3AF'}
                  />
                  <Text style={{ fontSize: 13, color: '#111827', fontWeight: '500' }}>
                    Pickup/Dropoff required
                  </Text>
                </View>

                {transportNeeded && (
                  <>
                    <TextInput
                      style={{
                        borderWidth: 1,
                        borderColor: '#E5E7EB',
                        borderRadius: 8,
                        paddingHorizontal: 12,
                        paddingVertical: 10,
                        fontSize: 13,
                        color: '#111827',
                      }}
                      placeholder="Pickup location"
                      placeholderTextColor="#9CA3AF"
                      value={pickupLocation}
                      onChangeText={setPickupLocation}
                    />
                    <TextInput
                      style={{
                        borderWidth: 1,
                        borderColor: '#E5E7EB',
                        borderRadius: 8,
                        paddingHorizontal: 12,
                        paddingVertical: 10,
                        fontSize: 13,
                        color: '#111827',
                      }}
                      placeholder="Dropoff location"
                      placeholderTextColor="#9CA3AF"
                      value={dropoffLocation}
                      onChangeText={setDropoffLocation}
                    />
                    <View>
                      <Text style={{ fontSize: 11, color: '#6B7280', fontWeight: '600', marginBottom: 8 }}>
                        WHO'S DRIVING?
                      </Text>
                      <View style={{ gap: 8 }}>
                        {MOCK_ADULTS.map(adult => (
                          <TouchableOpacity
                            key={adult.id}
                            onPress={() => setTransportResponsible(adult.id)}
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              padding: 10,
                              backgroundColor: transportResponsible === adult.id ? '#F0FDF4' : '#F9FAFB',
                              borderRadius: 8,
                              borderWidth: 1,
                              borderColor: transportResponsible === adult.id ? '#10B981' : '#E5E7EB',
                            }}
                          >
                            <View
                              style={{
                                width: 16,
                                height: 16,
                                borderRadius: 8,
                                backgroundColor: transportResponsible === adult.id ? '#10B981' : '#E5E7EB',
                                marginRight: 10,
                              }}
                            />
                            <Text style={{ fontSize: 13, color: '#111827', fontWeight: '500' }}>
                              {adult.name}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>
                  </>
                )}
              </View>
            )}
          </TouchableOpacity>

          {/* SUPERVISION SECTION */}
          <TouchableOpacity
            onPress={() => toggleSection('supervision')}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              borderWidth: 1,
              borderColor: '#E5E7EB',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: '#EC489920',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="eye" size={18} color="#EC4899" />
                </View>
                <View>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>
                    Supervision
                  </Text>
                  <Text style={{ fontSize: 11, color: '#6B7280', marginTop: 2 }}>
                    {supervisionNeeded ? 'Adult required' : 'Not required'}
                  </Text>
                </View>
              </View>
              <Ionicons
                name={expandedSections.supervision ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#9CA3AF"
              />
            </View>

            {expandedSections.supervision && (
              <View style={{ marginTop: 16, gap: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB', paddingTop: 16 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <Switch
                    value={supervisionNeeded}
                    onValueChange={setSupervisionNeeded}
                    trackColor={{ false: '#E5E7EB', true: '#EC4899' }}
                    thumbColor={supervisionNeeded ? '#FFFFFF' : '#9CA3AF'}
                  />
                  <Text style={{ fontSize: 13, color: '#111827', fontWeight: '500' }}>
                    Adult supervision required
                  </Text>
                </View>

                {supervisionNeeded && (
                  <View>
                    <Text style={{ fontSize: 11, color: '#6B7280', fontWeight: '600', marginBottom: 8 }}>
                      WHO'S SUPERVISING?
                    </Text>
                    <View style={{ gap: 8 }}>
                      {MOCK_ADULTS.map(adult => (
                        <TouchableOpacity
                          key={adult.id}
                          onPress={() => setSupervisionResponsible(adult.id)}
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            padding: 10,
                            backgroundColor: supervisionResponsible === adult.id ? '#FCE7F3' : '#F9FAFB',
                            borderRadius: 8,
                            borderWidth: 1,
                            borderColor: supervisionResponsible === adult.id ? '#EC4899' : '#E5E7EB',
                          }}
                        >
                          <View
                            style={{
                              width: 16,
                              height: 16,
                              borderRadius: 8,
                              backgroundColor: supervisionResponsible === adult.id ? '#EC4899' : '#E5E7EB',
                              marginRight: 10,
                            }}
                          />
                          <Text style={{ fontSize: 13, color: '#111827', fontWeight: '500' }}>
                            {adult.name}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                )}
              </View>
            )}
          </TouchableOpacity>

          <View style={{ height: 20 }} />
        </View>
      </ScrollView>

      {/* Bottom Save Button */}
      <View
        style={{
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
          paddingHorizontal: 16,
          paddingVertical: 16,
          gap: 12,
        }}
      >
        <TouchableOpacity
          onPress={handleSaveBlock}
          style={{
            backgroundColor: selectedColor || '#3B82F6',
            borderRadius: 10,
            paddingVertical: 14,
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>
            Save Rhythm Block
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            borderRadius: 10,
            paddingVertical: 12,
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#6B7280' }}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
