import { View, Text, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../ui/Avatar';
import { useState, useEffect } from 'react';
import { Audio } from 'expo-av';

// Safe error conversion utility
const safeErrorMessage = (error: any): string => {
  if (!error) return 'Unknown error occurred';

  // Handle Error objects
  if (error instanceof Error) {
    return error.message || 'Unknown error';
  }

  // Handle strings
  if (typeof error === 'string') {
    return error;
  }

  // Handle objects with message property
  if (error && typeof error === 'object' && 'message' in error) {
    return String(error.message);
  }

  // Handle Event objects and other types
  try {
    return JSON.stringify(error);
  } catch {
    return String(error) || 'Unknown error occurred';
  }
};

interface EnhancedFamilyChatProps {
  messages: any[];
  onSendMessage: (message: string, media?: any) => void;
  onAddMedia: () => void;
  onViewMember: (memberId: string) => void;
}

export function EnhancedFamilyChat({
  messages: initialMessages,
  onSendMessage,
  onAddMedia,
  onViewMember,
}: EnhancedFamilyChatProps) {
  const [newMessage, setNewMessage] = useState('');
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [persistentMessages, setPersistentMessages] = useState(initialMessages);
  const [isRecording, setIsRecording] = useState(false);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);

  useEffect(() => {
    setPersistentMessages(initialMessages);
  }, [initialMessages]);

  const quickActions = [
    { id: 'photo', icon: 'image', label: 'Photo', color: '#3B82F6' },
    { id: 'video', icon: 'videocam', label: 'Video', color: '#8B5CF6' },
    { id: 'location', icon: 'location', label: 'Location', color: '#10B981' },
    { id: 'poll', icon: 'bar-chart', label: 'Poll', color: '#F59E0B' },
  ];

  const handleSend = () => {
    if (newMessage.trim()) {
      const newMsg = {
        id: `msg-${Date.now()}`,
        senderId: 'current-user',
        senderName: 'You',
        message: newMessage.trim(),
        timestamp: new Date().toISOString(),
        status: 'sent',
      };

      // Add to persistent state immediately
      setPersistentMessages([...persistentMessages, newMsg]);

      // Call the callback
      onSendMessage(newMessage.trim());

      // Clear input
      setNewMessage('');
    }
  };

  const startRecording = async () => {
    try {
      // Check if we're on web - audio recording not supported
      if (Platform.OS === 'web') {
        Alert.alert('Not Supported', 'Voice recording is not available on web. Please use the text message feature instead.');
        return;
      }

      try {
        const permission = await Audio.requestPermissionsAsync();

        if (!permission.granted) {
          Alert.alert('Permission Denied', 'Microphone access is required to record voice messages.');
          return;
        }
      } catch (permError) {
        console.error('Permission error:', safeErrorMessage(permError));
        Alert.alert('Permission Error', 'Failed to request microphone permission.');
        return;
      }

      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
          shouldDuckAndroid: true,
        });
      } catch (modeError) {
        console.error('Audio mode error:', safeErrorMessage(modeError));
        Alert.alert('Audio Error', 'Failed to configure audio settings.');
        return;
      }

      try {
        const newRecording = new Audio.Recording();
        await newRecording.prepareToRecordAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
        await newRecording.startAsync();

        setRecording(newRecording);
        setIsRecording(true);
        setRecordingTime(0);

        // Track recording time
        const interval = setInterval(() => {
          setRecordingTime((prev) => prev + 1);
        }, 1000);

        // Auto stop after 2 minutes
        const timeout = setTimeout(async () => {
          if (newRecording) {
            try {
              await stopRecording(newRecording);
            } catch (autoStopError) {
              console.error('Auto-stop error:', safeErrorMessage(autoStopError));
            }
            clearInterval(interval);
            clearTimeout(timeout);
          }
        }, 120000);

        console.log('Recording started successfully');
      } catch (recordError) {
        console.error('Recording preparation error:', safeErrorMessage(recordError));
        Alert.alert('Recording Error', 'Failed to start recording. Please try again.');
        setIsRecording(false);
        setRecording(null);
      }
    } catch (error) {
      console.error('Unexpected error in startRecording:', safeErrorMessage(error));
      Alert.alert('Recording Error', 'An unexpected error occurred. Please try again.');
      setIsRecording(false);
      setRecording(null);
    }
  };

  const stopRecording = async (rec: Audio.Recording) => {
    try {
      try {
        await rec.stopAndUnloadAsync();
      } catch (stopError) {
        console.error('Stop recording error:', safeErrorMessage(stopError));
        throw new Error('Failed to stop recording');
      }

      try {
        const uri = rec.getURI();

        if (!uri) {
          throw new Error('Recording URI is invalid');
        }

        console.log('Recording saved to:', uri);

        // Add voice message to chat
        const voiceMessage = {
          id: `msg-${Date.now()}`,
          senderId: 'current-user',
          senderName: 'You',
          message: `🎤 Voice message (${recordingTime}s)`,
          timestamp: new Date().toISOString(),
          status: 'sent',
          mediaUri: uri,
        };

        setPersistentMessages([...persistentMessages, voiceMessage]);
        onSendMessage(`🎤 Voice message (${recordingTime}s)`, { uri });

        setRecording(null);
        setIsRecording(false);
        setRecordingTime(0);

        console.log('Voice message sent successfully');
      } catch (uriError) {
        console.error('URI processing error:', safeErrorMessage(uriError));
        throw new Error('Failed to process recording');
      }
    } catch (error) {
      const errorMsg = safeErrorMessage(error);
      console.error('Failed to stop recording:', errorMsg);
      Alert.alert('Recording Error', 'Failed to send voice message. Please try again.');
      setRecording(null);
      setIsRecording(false);
      setRecordingTime(0);
    }
  };

  const handleMicPress = async () => {
    try {
      if (isRecording && recording) {
        await stopRecording(recording);
      } else {
        await startRecording();
      }
    } catch (error) {
      const errorMsg = safeErrorMessage(error);
      console.error('Mic press error:', errorMsg);
      Alert.alert('Error', 'An error occurred with voice recording.');
      setIsRecording(false);
      setRecording(null);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#F5F5F7' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      {/* Chat Header */}
      <View style={{
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <View>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 2,
            }}>
              <View style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: '#3B82F620',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 10,
              }}>
                <Ionicons name="chatbubbles" size={18} color="#3B82F6" />
              </View>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: '#111827',
              }}>
                Family Chat
              </Text>
            </View>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <View style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: '#10B981',
                marginRight: 6,
              }} />
              <Text style={{
                fontSize: 13,
                color: '#6B7280',
              }}>
                4 family members • All online
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={{
              backgroundColor: '#F3F4F6',
              width: 40,
              height: 40,
              borderRadius: 20,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="ellipsis-horizontal" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Messages */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingVertical: 20 }}
      >
        {/* Date Divider */}
        <View style={{
          alignItems: 'center',
          marginBottom: 20,
        }}>
          <View style={{
            backgroundColor: '#FFFFFF',
            paddingHorizontal: 16,
            paddingVertical: 6,
            borderRadius: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 1,
          }}>
            <Text style={{
              fontSize: 12,
              fontWeight: '600',
              color: '#6B7280',
            }}>
              Today
            </Text>
          </View>
        </View>

        {persistentMessages.map((message, index) => {
          const isCurrentUser = message.senderId === 'current-user';
          const showAvatar = !isCurrentUser && (
            index === persistentMessages.length - 1 ||
            persistentMessages[index + 1]?.senderId !== message.senderId
          );

          return (
            <View
              key={message.id}
              style={{
                paddingHorizontal: 16,
                marginBottom: 16,
                flexDirection: isCurrentUser ? 'row-reverse' : 'row',
                alignItems: 'flex-end',
              }}
            >
              {!isCurrentUser && (
                <TouchableOpacity
                  onPress={() => onViewMember(message.senderId)}
                  style={{ marginRight: 8 }}
                >
                  {showAvatar ? (
                    <Avatar
                      uri={message.senderId === 'parent-1'
                        ? 'https://images.unsplash.com/photo-1494790108755-2616b612b1e0?w=150&h=150&fit=crop&crop=face'
                        : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
                      }
                      size={32}
                    />
                  ) : (
                    <View style={{ width: 32 }} />
                  )}
                </TouchableOpacity>
              )}

              <View style={{
                maxWidth: '75%',
                alignItems: isCurrentUser ? 'flex-end' : 'flex-start',
              }}>
                {/* Sender Name */}
                {!isCurrentUser && showAvatar && (
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: '#6B7280',
                    marginBottom: 4,
                    marginLeft: 12,
                  }}>
                    {message.senderName}
                  </Text>
                )}

                {/* Message Bubble */}
                <View style={{
                  backgroundColor: isCurrentUser ? '#3B82F6' : '#FFFFFF',
                  borderRadius: 20,
                  borderTopRightRadius: isCurrentUser ? 4 : 20,
                  borderTopLeftRadius: isCurrentUser ? 20 : 4,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 2,
                  elevation: 1,
                }}>
                  <Text style={{
                    fontSize: 15,
                    color: isCurrentUser ? '#FFFFFF' : '#111827',
                    lineHeight: 20,
                  }}>
                    {message.message}
                  </Text>
                </View>

                {/* Message Footer */}
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 4,
                  marginLeft: isCurrentUser ? 0 : 12,
                  marginRight: isCurrentUser ? 12 : 0,
                }}>
                  <Text style={{
                    fontSize: 11,
                    color: '#9CA3AF',
                  }}>
                    {new Date(message.timestamp).toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true,
                    })}
                  </Text>
                  {isCurrentUser && message.status && (
                    <>
                      <Text style={{ fontSize: 11, color: '#9CA3AF', marginHorizontal: 4 }}>
                        •
                      </Text>
                      <Ionicons
                        name={
                          message.status === 'read' ? 'checkmark-done' :
                          message.status === 'delivered' ? 'checkmark' :
                          'time'
                        }
                        size={12}
                        color={message.status === 'read' ? '#3B82F6' : '#9CA3AF'}
                      />
                    </>
                  )}
                </View>
              </View>

              {isCurrentUser && <View style={{ width: 8 }} />}
            </View>
          );
        })}
      </ScrollView>

      {/* Quick Actions Bar */}
      {showQuickActions && (
        <View style={{
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 20,
          paddingVertical: 12,
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
        }}>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
          }}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={{
                  alignItems: 'center',
                }}
              >
                <View style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: action.color + '20',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 6,
                }}>
                  <Ionicons name={action.icon as any} size={24} color={action.color} />
                </View>
                <Text style={{
                  fontSize: 11,
                  color: '#6B7280',
                  fontWeight: '500',
                }}>
                  {action.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Recording Status */}
      {isRecording && (
        <View style={{
          backgroundColor: '#FEE2E2',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderTopWidth: 1,
          borderTopColor: '#FECACA',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: '#EF4444',
              marginRight: 8,
            }} />
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#DC2626' }}>
              Recording... {recordingTime}s
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              if (recording) stopRecording(recording);
            }}
          >
            <Text style={{ fontSize: 13, fontWeight: '700', color: '#DC2626' }}>Stop</Text>
          </TouchableOpacity>
        </View>
      )}
      {/* Input Bar */}
      <View style={{
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingBottom: Platform.OS === 'ios' ? 32 : 12,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'flex-end',
          backgroundColor: '#F9FAFB',
          borderRadius: 24,
          paddingHorizontal: 16,
          paddingVertical: 10,
          borderWidth: 1,
          borderColor: '#E5E7EB',
        }}>
          <TouchableOpacity
            onPress={() => setShowQuickActions(!showQuickActions)}
            style={{
              width: 32,
              height: 32,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 8,
            }}
          >
            <Ionicons
              name={showQuickActions ? "close-circle" : "add-circle"}
              size={28}
              color={showQuickActions ? "#EF4444" : "#3B82F6"}
            />
          </TouchableOpacity>

          <TextInput
            style={{
              flex: 1,
              fontSize: 16,
              color: '#111827',
              maxHeight: 100,
              paddingVertical: 0,
            }}
            placeholder="Type a message..."
            placeholderTextColor="#9CA3AF"
            value={newMessage}
            onChangeText={setNewMessage}
            multiline={true}
            textAlignVertical="center"
            editable={!isRecording}
          />

          {newMessage.trim() ? (
            <TouchableOpacity
              onPress={handleSend}
              style={{
                backgroundColor: '#3B82F6',
                width: 36,
                height: 36,
                borderRadius: 18,
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: 8,
              }}
            >
              <Ionicons name="send" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={handleMicPress}
              style={{
                width: 36,
                height: 36,
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: 8,
              }}
            >
              <Ionicons 
                name={isRecording ? "stop-circle" : "mic"} 
                size={24} 
                color={isRecording ? "#EF4444" : "#6B7280"} 
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}