import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePickerNative, { DateTimePickerEvent } from '@react-native-community/datetimepicker';

export interface DateTimePickerProps {
  mode: 'date' | 'time';
  value: Date;
  onChange: (date: Date) => void;
  placeholder?: string;
  style?: any;
}

export function DateTimePicker({
  mode,
  value,
  onChange,
  placeholder,
  style
}: DateTimePickerProps) {
  const [show, setShow] = useState(false);

  const formatDisplayValue = () => {
    if (mode === 'date') {
      return value.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } else {
      return value.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    }
  };

  const handleChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    try {
      console.log(`DateTimePicker ${mode} native event type:`, event.type);

      setShow(Platform.OS === 'ios');

      if (event.type === 'set' && selectedDate) {
        // Validate the selected date
        if (!selectedDate || isNaN(selectedDate.getTime())) {
          console.error(`DateTimePicker ${mode}: Invalid date selected`);
          return;
        }

        console.log(`DateTimePicker ${mode} selected date:`, selectedDate.toISOString());
        onChange(selectedDate);
      } else if (event.type === 'dismissed') {
        console.log(`DateTimePicker ${mode} dismissed by user`);
      } else {
        console.log(`DateTimePicker ${mode} unhandled event type:`, event.type);
      }
    } catch (error) {
      console.error(`DateTimePicker ${mode} native error:`, error instanceof Error ? error.message : 'Unknown error');
    }
  };

  const showPicker = () => {
    console.log(`Opening ${mode} picker`);
    setShow(true);
  };
  return (
    <View>
      <TouchableOpacity
        style={[{
          borderWidth: 1,
          borderColor: '#E5E7EB',
          borderRadius: 8,
          paddingHorizontal: 12,
          paddingVertical: 12,
          backgroundColor: '#FFFFFF',
          flexDirection: 'row',
          alignItems: 'center',
        }, style]}
        onPress={showPicker}
      >
        <Ionicons 
          name={mode === 'date' ? 'calendar-outline' : 'time-outline'} 
          size={20} 
          color="#6B7280" 
          style={{ marginRight: 12 }}
        />
        <Text style={{
          fontSize: 16,
          color: '#111827',
          flex: 1,
        }}>
          {formatDisplayValue()}
        </Text>
        <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
      </TouchableOpacity>

      {show && (
        <DateTimePickerNative
          value={value}
          mode={mode}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleChange}
          minimumDate={mode === 'date' ? new Date() : undefined}
        />
      )}
    </View>
  );
}