import React from 'react';
import { Platform } from 'react-native';

export interface DateTimePickerProps {
  mode: 'date' | 'time';
  value: Date;
  onChange: (date: Date) => void;
  placeholder?: string;
  style?: any;
}

// Platform-specific component loading with proper error handling
const DateTimePickerComponent: React.ComponentType<DateTimePickerProps> = (() => {
  try {
    if (Platform.OS === 'web') {
      const { DateTimePicker: WebPicker } = require('./DateTimePicker.web');
      return WebPicker;
    } else {
      const { DateTimePicker: NativePicker } = require('./DateTimePicker.native');
      return NativePicker;
    }
  } catch (error) {
    console.error('Error loading DateTimePicker component:', error);
    // Fallback component in case of loading errors
    return (props: DateTimePickerProps) => {
      const { value, mode } = props;
      const displayValue = mode === 'date' 
        ? value.toLocaleDateString() 
        : value.toLocaleTimeString();

      return React.createElement('div', {
        style: {
          padding: 12,
          borderWidth: 1,
          borderColor: '#E5E7EB',
          borderRadius: 8,
          backgroundColor: '#F3F4F6',
        }
      }, displayValue);
    };
  }
})();

export const DateTimePicker = DateTimePickerComponent;