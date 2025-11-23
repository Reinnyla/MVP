import React from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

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
  const formatValue = () => {
    if (mode === 'date') {
      const year = value.getFullYear();
      const month = String(value.getMonth() + 1).padStart(2, '0');
      const day = String(value.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    } else {
      const hours = String(value.getHours()).padStart(2, '0');
      const minutes = String(value.getMinutes()).padStart(2, '0');
      return `${hours}:${minutes}`;
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const inputValue = event.target.value;
      console.log(`DateTimePicker ${mode} input value:`, inputValue);

      if (!inputValue) {
        console.warn(`DateTimePicker ${mode}: Empty input value received`);
        return;
      }

      let newDate: Date;

      if (mode === 'date') {
        // Parse date input (YYYY-MM-DD format)
        const [year, month, day] = inputValue.split('-').map(Number);
        if (!year || !month || !day) {
          console.error(`DateTimePicker ${mode}: Invalid date format:`, inputValue);
          return;
        }
        newDate = new Date(year, month - 1, day); // month is 0-indexed
      } else {
        // Parse time input (HH:MM format)
        const [hours, minutes] = inputValue.split(':').map(Number);
        if (isNaN(hours) || isNaN(minutes)) {
          console.error(`DateTimePicker ${mode}: Invalid time format:`, inputValue);
          return;
        }
        newDate = new Date(value);
        newDate.setHours(hours, minutes, 0, 0);
      }

      // Validate the resulting date
      if (isNaN(newDate.getTime())) {
        console.error(`DateTimePicker ${mode}: Invalid date created from:`, inputValue);
        return;
      }

      console.log(`DateTimePicker ${mode} parsed date:`, newDate.toISOString());
      onChange(newDate);
    } catch (error) {
      console.error(`DateTimePicker ${mode} parsing error:`, error instanceof Error ? error.message : 'Unknown error');
    }
  };

  return (
    <View style={[{
      borderWidth: 1,
      borderColor: '#E5E7EB',
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 12,
      backgroundColor: '#FFFFFF',
      flexDirection: 'row',
      alignItems: 'center',
    }, style]}>
      <Ionicons 
        name={mode === 'date' ? 'calendar-outline' : 'time-outline'} 
        size={20} 
        color="#6B7280" 
        style={{ marginRight: 12 }}
      />

      <input
        type={mode}
        value={formatValue()}
        onChange={handleChange}
        placeholder={placeholder}
        style={{
          border: 'none',
          outline: 'none',
          fontSize: 16,
          color: '#111827',
          backgroundColor: 'transparent',
          flex: 1,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      />
    </View>
  );
}