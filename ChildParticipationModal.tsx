import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Modal, 
  TouchableOpacity, 
  ScrollView,
  TextInput,
  Alert 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '@/components/ui/Avatar';

interface Child {
  id: string;
  name: string;
  age: number;
  avatar?: string;
}

interface ChildParticipationModalProps {
  visible: boolean;
  onClose: () => void;
  podId: string;
  podName: string;
  eventDate: string;
  children: Child[];
  onSelectionComplete: (selectedChildren: string[], notes: string) => void;
}

export default function ChildParticipationModal({
  visible,
  onClose,
  podId,
  podName,
  eventDate,
  children,
  onSelectionComplete
}: ChildParticipationModalProps) {
  const [selectedChildren, setSelectedChildren] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  const toggleChildSelection = (childId: string) => {
    setSelectedChildren(prev => 
      prev.includes(childId) 
        ? prev.filter(id => id !== childId)
        : [...prev, childId]
    );
  };

  const handleComplete = () => {
    if (selectedChildren.length === 0) {
      Alert.alert(
        'No Children Selected',
        'Please select at least one child to participate in this pod event.',
        [{ text: 'OK', style: 'default' }]
      );
      return;
    }

    onSelectionComplete(selectedChildren, notes);
  };

  const handleDecline = () => {
    Alert.alert(
      'Decline Pod Event',
      'Are you sure you want to decline this pod event? The organizer will be notified.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Decline', 
          style: 'destructive',
          onPress: () => {
            onSelectionComplete([], 'Family declined to participate');
          }
        }
      ]
    );
  };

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
            <Ionicons name="close" size={24} color="#6B7280" />
          </TouchableOpacity>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
          }}>
            Pod Participation
          </Text>

          <View style={{ width: 24 }} />
        </View>

        <ScrollView style={{ flex: 1 }}>
          {/* Event Info */}
          <View style={{
            backgroundColor: '#FFFFFF',
            margin: 16,
            borderRadius: 12,
            padding: 16,
            borderWidth: 1,
            borderColor: '#F1F3F4',
          }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 12,
            }}>
              <Ionicons name="people" size={20} color="#10B981" style={{ marginRight: 8 }} />
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: '#111827',
              }}>
                {podName}
              </Text>
            </View>

            <Text style={{
              fontSize: 14,
              color: '#6B7280',
              marginBottom: 8,
            }}>
              📅 {new Date(eventDate).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </Text>

            <Text style={{
              fontSize: 13,
              color: '#9CA3AF',
              lineHeight: 18,
            }}>
              Select which children will participate in this pod event. 
              You can add special notes or requests for the organizer.
            </Text>
          </View>

          {/* Child Selection */}
          <View style={{
            backgroundColor: '#FFFFFF',
            marginHorizontal: 16,
            marginBottom: 16,
            borderRadius: 12,
            padding: 16,
            borderWidth: 1,
            borderColor: '#F1F3F4',
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 16,
            }}>
              Select Children
            </Text>

            {children.map((child) => (
              <TouchableOpacity
                key={child.id}
                onPress={() => toggleChildSelection(child.id)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 12,
                  paddingHorizontal: 4,
                  borderBottomWidth: 1,
                  borderBottomColor: '#F9FAFB',
                }}
              >
                <Avatar
                  uri={child.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(child.name)}&size=128`}
                  size={40}
                  style={{ marginRight: 12 }}
                />

                <View style={{ flex: 1 }}>
                  <Text style={{
                    fontSize: 16,
                    fontWeight: '600',
                    color: '#111827',
                    marginBottom: 2,
                  }}>
                    {child.name}
                  </Text>
                  <Text style={{
                    fontSize: 14,
                    color: '#6B7280',
                  }}>
                    {child.age} years old
                  </Text>
                </View>

                <View style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  borderWidth: 2,
                  borderColor: selectedChildren.includes(child.id) ? '#10B981' : '#D1D5DB',
                  backgroundColor: selectedChildren.includes(child.id) ? '#10B981' : '#FFFFFF',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {selectedChildren.includes(child.id) && (
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Notes Section */}
          <View style={{
            backgroundColor: '#FFFFFF',
            marginHorizontal: 16,
            marginBottom: 16,
            borderRadius: 12,
            padding: 16,
            borderWidth: 1,
            borderColor: '#F1F3F4',
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: '#111827',
              marginBottom: 12,
            }}>
              Special Notes (Optional)
            </Text>

            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 8,
                padding: 12,
                fontSize: 14,
                color: '#111827',
                textAlignVertical: 'top',
                minHeight: 80,
              }}
              placeholder="Any special requests, dietary restrictions, or notes for the organizer..."
              placeholderTextColor="#9CA3AF"
              value={notes}
              onChangeText={setNotes}
              multiline
            />
          </View>
        </ScrollView>

        {/* Actions */}
        <View style={{
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderTopWidth: 1,
          borderTopColor: '#F1F3F4',
        }}>
          <View style={{
            flexDirection: 'row',
            gap: 12,
          }}>
            <TouchableOpacity
              onPress={handleDecline}
              style={{
                flex: 1,
                backgroundColor: '#FEE2E2',
                paddingVertical: 14,
                borderRadius: 8,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#FECACA',
              }}
            >
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#DC2626',
              }}>
                Decline
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleComplete}
              style={{
                flex: 1,
                backgroundColor: '#10B981',
                paddingVertical: 14,
                borderRadius: 8,
                alignItems: 'center',
                opacity: selectedChildren.length === 0 ? 0.5 : 1,
              }}
              disabled={selectedChildren.length === 0}
            >
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#FFFFFF',
              }}>
                Confirm RSVP
              </Text>
            </TouchableOpacity>
          </View>

          {selectedChildren.length > 0 && (
            <Text style={{
              fontSize: 12,
              color: '#6B7280',
              textAlign: 'center',
              marginTop: 8,
            }}>
              {selectedChildren.length} child{selectedChildren.length === 1 ? '' : 'ren'} selected
            </Text>
          )}
        </View>
      </SafeAreaView>
    </Modal>
  );
}