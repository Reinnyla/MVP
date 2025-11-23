import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '@/components/ui';
import { VoiceNoteRecorder } from './VoiceNoteRecorder';
import { VideoRecorder } from './VideoRecorder';

interface MediaPickerProps {
  visible: boolean;
  onClose: () => void;
  onMediaSelected: (media: {
    type: 'text' | 'voice' | 'video';
    uri?: string;
    duration?: number;
    text?: string;
  }) => void;
  title?: string;
  placeholder?: string;
}

type MediaType = 'text' | 'voice' | 'video';

export function MediaPicker({ 
  visible, 
  onClose, 
  onMediaSelected, 
  title = "Create Post",
  placeholder = "What's on your mind?"
}: MediaPickerProps) {
  const [selectedType, setSelectedType] = useState<MediaType>('text');
  const [textContent, setTextContent] = useState('');

  const handleMediaTypeSelect = (type: MediaType) => {
    setSelectedType(type);
  };

  const handleVoiceNoteComplete = (uri: string, duration: number) => {
    onMediaSelected({
      type: 'voice',
      uri,
      duration,
    });
    onClose();
  };

  const handleVideoComplete = (uri: string, duration: number) => {
    onMediaSelected({
      type: 'video',
      uri,
      duration,
    });
    onClose();
  };

  const handleTextPost = () => {
    if (textContent.trim()) {
      onMediaSelected({
        type: 'text',
        text: textContent.trim(),
      });
      setTextContent('');
      onClose();
    }
  };

  const getTypeConfig = (type: MediaType) => {
    switch (type) {
      case 'text':
        return {
          icon: 'create-outline',
          label: 'Text Post',
          color: colors.primary[500],
          bgColor: colors.primary[50],
        };
      case 'voice':
        return {
          icon: 'mic-outline',
          label: 'Voice Note',
          color: colors.semantic.success,
          bgColor: colors.semantic.success + '15',
        };
      case 'video':
        return {
          icon: 'videocam-outline',
          label: 'Video',
          color: colors.semantic.error,
          bgColor: colors.semantic.error + '15',
        };
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-white">
        {/* Header */}
        <View className="flex-row justify-between items-center p-4 border-b border-gray-200">
          <Text 
            style={{
              fontSize: typography.fontSize.lg,
              fontWeight: typography.fontWeight.bold,
              color: colors.neutral[900],
            }}
          >
            {title}
          </Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={colors.neutral[600]} />
          </TouchableOpacity>
        </View>

        {/* Media Type Selector */}
        <View className="p-4 border-b border-gray-100">
          <Text 
            style={{
              fontSize: typography.fontSize.base,
              fontWeight: typography.fontWeight.medium,
              color: colors.neutral[900],
              marginBottom: 12,
            }}
          >
            Choose media type:
          </Text>
          
          <View className="flex-row space-x-3">
            {(['text', 'voice', 'video'] as MediaType[]).map((type) => {
              const config = getTypeConfig(type);
              const isSelected = selectedType === type;
              
              return (
                <TouchableOpacity
                  key={type}
                  onPress={() => handleMediaTypeSelect(type)}
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    paddingHorizontal: 8,
                    backgroundColor: isSelected ? config.bgColor : colors.neutral[50],
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: isSelected ? config.color : colors.neutral[200],
                    alignItems: 'center',
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons 
                    name={config.icon as any} 
                    size={24} 
                    color={isSelected ? config.color : colors.neutral[500]} 
                  />
                  <Text 
                    style={{
                      marginTop: 4,
                      fontSize: typography.fontSize.sm,
                      fontWeight: typography.fontWeight.medium,
                      color: isSelected ? config.color : colors.neutral[600],
                      textAlign: 'center',
                    }}
                  >
                    {config.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Content Area */}
        <View className="flex-1 p-4">
          {selectedType === 'text' && (
            <View className="flex-1">
              <View 
                style={{
                  flex: 1,
                  borderWidth: 1,
                  borderColor: colors.neutral[200],
                  borderRadius: 12,
                  padding: 16,
                  backgroundColor: colors.neutral[50],
                }}
              >
                <Text
                  style={{
                    fontSize: typography.fontSize.base,
                    color: colors.neutral[700],
                    lineHeight: typography.lineHeight.relaxed * typography.fontSize.base,
                    minHeight: 120,
                  }}
                  // This would be a TextInput in a real implementation
                  onChangeText={setTextContent}
                >
                  {textContent || placeholder}
                </Text>
              </View>
              
              <TouchableOpacity
                onPress={handleTextPost}
                style={{
                  marginTop: 16,
                  paddingVertical: 14,
                  backgroundColor: textContent.trim() ? colors.primary[500] : colors.neutral[300],
                  borderRadius: 8,
                  alignItems: 'center',
                }}
                activeOpacity={0.7}
                disabled={!textContent.trim()}
              >
                <Text 
                  style={{
                    fontSize: typography.fontSize.base,
                    fontWeight: typography.fontWeight.medium,
                    color: textContent.trim() ? colors.neutral[0] : colors.neutral[500],
                  }}
                >
                  Share Post
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {selectedType === 'voice' && (
            <VoiceNoteRecorder
              onRecordingComplete={handleVoiceNoteComplete}
              onCancel={onClose}
              maxDuration={120} // 2 minutes
            />
          )}

          {selectedType === 'video' && (
            <VideoRecorder
              onVideoComplete={handleVideoComplete}
              onCancel={onClose}
              maxDuration={60} // 1 minute
            />
          )}
        </View>

        {/* Tips */}
        <View 
          style={{
            padding: 16,
            backgroundColor: colors.neutral[50],
            borderTopWidth: 1,
            borderTopColor: colors.neutral[200],
          }}
        >
          <View className="flex-row items-center mb-2">
            <Ionicons name="information-circle-outline" size={16} color={colors.neutral[500]} />
            <Text 
              style={{
                marginLeft: 6,
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.medium,
                color: colors.neutral[700],
              }}
            >
              Tips for great content:
            </Text>
          </View>
          
          <Text 
            style={{
              fontSize: typography.fontSize.sm,
              color: colors.neutral[600],
              lineHeight: typography.lineHeight.relaxed * typography.fontSize.sm,
            }}
          >
            {selectedType === 'text' && '• Keep posts genuine and engaging\n• Ask questions to start conversations\n• Share your authentic parenting experiences'}
            {selectedType === 'voice' && '• Speak clearly and at a comfortable pace\n• Find a quiet space for better audio quality\n• Keep messages under 2 minutes when possible'}
            {selectedType === 'video' && '• Ensure good lighting for clear video\n• Hold your phone steady while recording\n• Keep videos engaging and under 1 minute'}
          </Text>
        </View>
      </SafeAreaView>
    </Modal>
  );
}