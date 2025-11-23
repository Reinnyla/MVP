import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  Switch,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

interface AddCalendarActivityModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd?: (activity: any) => void;
}

const activityTypes = [
  { id: 'school', name: 'School', icon: 'book', color: '#10B981' },
  { id: 'activity', name: 'Activity', icon: 'trophy', color: '#3B82F6' },
  { id: 'meal', name: 'Meal', icon: 'restaurant', color: '#F59E0B' },
  { id: 'medical', name: 'Medical', icon: 'medkit', color: '#EF4444' },
  { id: 'other', name: 'Other', icon: 'help-circle', color: '#8B5CF6' },
];

const mockChildren = [
  { id: '1', name: 'Emma', age: 7 },
  { id: '2', name: 'Lily', age: 5 },
];

export default function AddCalendarActivityModal({
  visible,
  onClose,
  onAdd,
}: AddCalendarActivityModalProps) {
  const [activityName, setActivityName] = useState('');
  const [selectedType, setSelectedType] = useState('activity');
  const [selectedChild, setSelectedChild] = useState('1');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date(new Date().getTime() + 60 * 60 * 1000));
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [needsCoverage, setNeedsCoverage] = useState(true);
  const [recurring, setRecurring] = useState(false);

  const handleStartDateChange = (event: any, selectedDate?: Date) => {
    if (selectedDate) {
      setStartDate(selectedDate);
    }
    if (Platform.OS === 'android') {
      setShowStartPicker(false);
    } else {
      // iOS: Close picker after selection
      setShowStartPicker(false);
    }
  };

  const handleEndDateChange = (event: any, selectedDate?: Date) => {
    if (selectedDate) {
      setEndDate(selectedDate);
    }
    if (Platform.OS === 'android') {
      setShowEndPicker(false);
    } else {
      // iOS: Close picker after selection
      setShowEndPicker(false);
    }
  };

  const handleAddActivity = () => {
    if (!activityName.trim()) {
      Alert.alert('Missing Info', 'Please enter an activity name');
      return;
    }

    const newActivity = {
      id: Date.now().toString(),
      title: activityName,
      type: selectedType,
      childId: selectedChild,
      childName: mockChildren.find(c => c.id === selectedChild)?.name,
      startTime: startDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      endTime: endDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: startDate.toLocaleDateString(),
      location: location || 'Not specified',
      needsCoverage,
      recurring,
    };

    if (onAdd) {
      onAdd(newActivity);
    }

    Alert.alert('Success', `"${activityName}" has been added to the calendar!`);
    handleReset();
    onClose();
  };

  const handleReset = () => {
    setActivityName('');
    setSelectedType('activity');
    setSelectedChild('1');
    setLocation('');
    setNeedsCoverage(true);
    setRecurring(false);
    setStartDate(new Date());
    setEndDate(new Date(new Date().getTime() + 60 * 60 * 1000));
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Add Activity</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#111827" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          {/* Activity Name */}
          <View style={styles.section}>
            <Text style={styles.label}>Activity Name *</Text>
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="e.g., Soccer Practice, Doctor Appointment"
                value={activityName}
                onChangeText={setActivityName}
                style={styles.input}
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          {/* Activity Type */}
          <View style={styles.section}>
            <Text style={styles.label}>Activity Type</Text>
            <View style={styles.typeGrid}>
              {activityTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  onPress={() => setSelectedType(type.id)}
                  style={[
                    styles.typeButton,
                    selectedType === type.id && styles.typeButtonActive,
                  ]}
                >
                  <View
                    style={[
                      styles.typeIcon,
                      selectedType === type.id && styles.typeIconActive,
                    ]}
                  >
                    <Ionicons
                      name={type.icon as any}
                      size={20}
                      color={selectedType === type.id ? '#FFFFFF' : type.color}
                    />
                  </View>
                  <Text
                    style={[
                      styles.typeLabel,
                      selectedType === type.id && styles.typeLabelActive,
                    ]}
                  >
                    {type.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Child Selection */}
          <View style={styles.section}>
            <Text style={styles.label}>Which Child?</Text>
            <View style={styles.childGrid}>
              {mockChildren.map((child) => (
                <TouchableOpacity
                  key={child.id}
                  onPress={() => setSelectedChild(child.id)}
                  style={[
                    styles.childButton,
                    selectedChild === child.id && styles.childButtonActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.childName,
                      selectedChild === child.id && styles.childNameActive,
                    ]}
                  >
                    {child.name}
                  </Text>
                  <Text style={styles.childAge}>{child.age} years</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Location */}
          <View style={styles.section}>
            <Text style={styles.label}>Location</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="location" size={18} color="#9CA3AF" style={styles.inputIcon} />
              <TextInput
                placeholder="Where is this activity?"
                value={location}
                onChangeText={setLocation}
                style={[styles.input, { paddingLeft: 36 }]}
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          {/* Start Time */}
          <View style={styles.section}>
            <Text style={styles.label}>Start Time</Text>
            <TouchableOpacity
              onPress={() => setShowStartPicker(true)}
              style={styles.dateButton}
            >
              <Ionicons name="time" size={18} color="#3B82F6" />
              <Text style={styles.dateButtonText}>
                {startDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </TouchableOpacity>
            {showStartPicker && (
              <DateTimePicker
                value={startDate}
                mode="time"
                display="default"
                onChange={handleStartDateChange}
              />
            )}
          </View>

          {/* End Time */}
          <View style={styles.section}>
            <Text style={styles.label}>End Time</Text>
            <TouchableOpacity
              onPress={() => setShowEndPicker(true)}
              style={styles.dateButton}
            >
              <Ionicons name="time" size={18} color="#3B82F6" />
              <Text style={styles.dateButtonText}>
                {endDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </TouchableOpacity>
            {showEndPicker && (
              <DateTimePicker
                value={endDate}
                mode="time"
                display="default"
                onChange={handleEndDateChange}
              />
            )}
          </View>

          {/* Coverage Toggle */}
          <View style={styles.section}>
            <View style={styles.toggleRow}>
              <View>
                <Text style={styles.label}>Needs Coverage</Text>
                <Text style={styles.sublabel}>Assign a caregiver to this activity</Text>
              </View>
              <Switch
                value={needsCoverage}
                onValueChange={setNeedsCoverage}
                trackColor={{ false: '#E5E7EB', true: '#3B82F620' }}
                thumbColor={needsCoverage ? '#3B82F6' : '#D1D5DB'}
              />
            </View>
          </View>

          {/* Recurring Toggle */}
          <View style={styles.section}>
            <View style={styles.toggleRow}>
              <View>
                <Text style={styles.label}>Recurring Activity</Text>
                <Text style={styles.sublabel}>Repeat this activity regularly</Text>
              </View>
              <Switch
                value={recurring}
                onValueChange={setRecurring}
                trackColor={{ false: '#E5E7EB', true: '#3B82F620' }}
                thumbColor={recurring ? '#3B82F6' : '#D1D5DB'}
              />
            </View>
          </View>

          {/* Info Box */}
          <View style={styles.infoBox}>
            <Ionicons name="information-circle" size={16} color="#3B82F6" />
            <Text style={styles.infoText}>
              This activity will be added to the calendar and visible to all family members.
            </Text>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.addButton} onPress={handleAddActivity}>
            <Ionicons name="add" size={18} color="#FFFFFF" />
            <Text style={styles.addButtonText}>Add Activity</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 120,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  sublabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  inputContainer: {
    position: 'relative',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    overflow: 'hidden',
  },
  inputIcon: {
    position: 'absolute',
    left: 12,
    top: 12,
    zIndex: 1,
  },
  input: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#111827',
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  typeButton: {
    width: '32%',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 10,
    backgroundColor: '#F9FAFB',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  typeButtonActive: {
    backgroundColor: '#F0F4FF',
    borderColor: '#3B82F6',
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  typeIconActive: {
    backgroundColor: '#3B82F6',
  },
  typeLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
    textAlign: 'center',
  },
  typeLabelActive: {
    color: '#3B82F6',
  },
  childGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  childButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#F9FAFB',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  childButtonActive: {
    backgroundColor: '#F0F4FF',
    borderColor: '#3B82F6',
  },
  childName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  childNameActive: {
    color: '#3B82F6',
  },
  childAge: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
  },
  dateButtonText: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    borderRadius: 10,
    padding: 12,
    gap: 10,
    marginTop: 20,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: '#1E40AF',
    lineHeight: 16,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  addButton: {
    flex: 1,
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});