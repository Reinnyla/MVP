import { View, Text } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

interface Child {
  id: string;
  name: string;
  age: number;
  grade?: string;
  school?: string;
}

interface MultiFamilyCalendarViewProps {
  familyId?: string;
  children?: Child[];
}

export function MultiFamilyCalendarView({ 
  familyId = 'default-family',
  children = []
}: MultiFamilyCalendarViewProps) {

  // Add error handling wrapper
  const renderSafely = () => {
    try {
      return (
        <View style={{
          backgroundColor: '#F9FAFB',
          borderRadius: 8,
          padding: 16,
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 200,
          borderWidth: 1,
          borderColor: '#E5E7EB',
        }}>
          <Ionicons name="calendar" size={48} color="#6B7280" style={{ marginBottom: 12 }} />

          <Text style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: '#111827',
            textAlign: 'center',
            marginBottom: 8,
          }}>
            📅 Family Calendar
          </Text>

          <Text style={{
            fontSize: 14,
            color: '#6B7280',
            textAlign: 'center',
            lineHeight: 20,
            marginBottom: 12,
          }}>
            Multi-family calendar integration{'\n'}
            Connect with Google Calendar, iCloud, and more.
          </Text>

          {children && children.length > 0 && (
            <View style={{
              backgroundColor: '#EFF6FF',
              padding: 8,
              borderRadius: 6,
              marginTop: 8,
            }}>
              <Text style={{
                fontSize: 12,
                color: '#1E40AF',
                textAlign: 'center',
              }}>
                Tracking {children.length} child{children.length === 1 ? '' : 'ren'}
              </Text>
            </View>
          )}

          <Text style={{
            fontSize: 12,
            color: '#9CA3AF',
            textAlign: 'center',
            marginTop: 8,
            fontStyle: 'italic',
          }}>
            Coming soon: Sync with external calendars
          </Text>
        </View>
      );
    } catch (error) {
      console.error('MultiFamilyCalendarView render error:', error);
      return (
        <View style={{
          backgroundColor: '#FEE2E2',
          borderRadius: 8,
          padding: 16,
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 120,
          borderWidth: 1,
          borderColor: '#FECACA',
        }}>
          <Ionicons name="alert-circle" size={32} color="#DC2626" style={{ marginBottom: 8 }} />
          <Text style={{
            fontSize: 14,
            color: '#DC2626',
            textAlign: 'center',
            fontWeight: '600',
          }}>
            Calendar Error
          </Text>
          <Text style={{
            fontSize: 12,
            color: '#B91C1C',
            textAlign: 'center',
            marginTop: 4,
          }}>
            Unable to load calendar view
          </Text>
        </View>
      );
    }
  };

  return renderSafely();
}

export default MultiFamilyCalendarView;