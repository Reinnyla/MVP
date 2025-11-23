import { View, Text, Modal, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

interface CalendarSettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

export function CalendarSettingsModal({ visible, onClose }: CalendarSettingsModalProps) {
  const [syncEnabled, setSyncEnabled] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showFamilyEvents, setShowFamilyEvents] = useState(true);
  const [showPodEvents, setShowPodEvents] = useState(true);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
        {/* Header */}
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: '#FFFFFF',
          borderBottomWidth: 1,
          borderBottomColor: '#F1F3F4',
        }}>
          <TouchableOpacity onPress={onClose}>
            <Text style={{ fontSize: 16, color: '#5856D6', fontWeight: '500' }}>
              Done
            </Text>
          </TouchableOpacity>

          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}>
            Calendar Settings
          </Text>

          <View style={{ width: 50 }} />
        </View>

        {/* Settings Content */}
        <View style={{ flex: 1, padding: 16 }}>
          {/* Sync Settings */}
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 16,
            marginBottom: 16,
          }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 12 }}>
              Sync Settings
            </Text>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827' }}>
                  Calendar Sync
                </Text>
                <Text style={{ fontSize: 12, color: '#6B7280' }}>
                  Sync events with your device calendar
                </Text>
              </View>
              <Switch
                value={syncEnabled}
                onValueChange={setSyncEnabled}
                trackColor={{ false: '#F3F4F6', true: '#5856D6' }}
              />
            </View>

            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827' }}>
                  Notifications
                </Text>
                <Text style={{ fontSize: 12, color: '#6B7280' }}>
                  Get notified about upcoming events
                </Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#F3F4F6', true: '#5856D6' }}
              />
            </View>
          </View>

          {/* Display Settings */}
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 16,
          }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 12 }}>
              Display Settings
            </Text>

            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827' }}>
                  Family Events
                </Text>
                <Text style={{ fontSize: 12, color: '#6B7280' }}>
                  Show family activities and appointments
                </Text>
              </View>
              <Switch
                value={showFamilyEvents}
                onValueChange={setShowFamilyEvents}
                trackColor={{ false: '#F3F4F6', true: '#5856D6' }}
              />
            </View>

            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827' }}>
                  Pod Events
                </Text>
                <Text style={{ fontSize: 12, color: '#6B7280' }}>
                  Show pod activities and rotations
                </Text>
              </View>
              <Switch
                value={showPodEvents}
                onValueChange={setShowPodEvents}
                trackColor={{ false: '#F3F4F6', true: '#5856D6' }}
              />
            </View>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}