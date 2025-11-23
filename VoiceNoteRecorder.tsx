import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Audio } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '@/components/ui';

interface VoiceNoteRecorderProps {
  onRecordingComplete: (uri: string, duration: number) => void;
  onCancel?: () => void;
  maxDuration?: number; // in seconds
}

export function VoiceNoteRecorder({ 
  onRecordingComplete, 
  onCancel, 
  maxDuration = 120 // 2 minutes default
}: VoiceNoteRecorderProps) {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordedUri, setRecordedUri] = useState<string | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingDuration(prev => {
          if (prev >= maxDuration) {
            stopRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, maxDuration]);

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  const startRecording = async () => {
    try {
      const permissionResponse = await Audio.requestPermissionsAsync();
      if (permissionResponse.status !== 'granted') {
        Alert.alert('Permission Required', 'Please allow microphone access to record voice notes.');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      
      setRecording(recording);
      setIsRecording(true);
      setRecordingDuration(0);
      setRecordedUri(null);
      
      console.log('Recording started');
    } catch (err) {
      console.error('Failed to start recording', err);
      Alert.alert('Error', 'Failed to start recording. Please try again.');
    }
  };

  const stopRecording = async () => {
    if (!recording) return;

    try {
      setIsRecording(false);
      await recording.stopAndUnloadAsync();
      
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
      });
      
      const uri = recording.getURI();
      if (uri) {
        setRecordedUri(uri);
        console.log('Recording stopped and stored at', uri);
      }
      
      setRecording(null);
    } catch (error) {
      console.error('Error stopping recording:', error);
    }
  };

  const playRecording = async () => {
    if (!recordedUri) return;

    try {
      if (sound) {
        await sound.unloadAsync();
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: recordedUri },
        { shouldPlay: true }
      );
      
      setSound(newSound);
      setIsPlaying(true);

      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && !status.isPlaying && status.didJustFinish) {
          setIsPlaying(false);
        }
      });
    } catch (error) {
      console.error('Error playing recording:', error);
    }
  };

  const stopPlayback = async () => {
    if (sound) {
      await sound.stopAsync();
      setIsPlaying(false);
    }
  };

  const discardRecording = () => {
    setRecordedUri(null);
    setRecordingDuration(0);
    setIsRecording(false);
    if (sound) {
      sound.unloadAsync();
      setSound(null);
    }
    setIsPlaying(false);
  };

  const confirmRecording = () => {
    if (recordedUri) {
      onRecordingComplete(recordedUri, recordingDuration);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View 
      style={{
        backgroundColor: colors.neutral[50],
        borderRadius: 16,
        padding: 16,
        marginVertical: 8,
        borderWidth: 1,
        borderColor: colors.neutral[200],
      }}
    >
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center">
          <Ionicons name="mic-outline" size={20} color={colors.primary[600]} />
          <Text 
            style={{
              marginLeft: 8,
              fontSize: typography.fontSize.base,
              fontWeight: typography.fontWeight.semibold,
              color: colors.neutral[900],
            }}
          >
            Voice Note
          </Text>
        </View>
        
        <Text 
          style={{
            fontSize: typography.fontSize.sm,
            color: colors.neutral[600],
          }}
        >
          {formatDuration(recordingDuration)} / {formatDuration(maxDuration)}
        </Text>
      </View>

      {!recordedUri ? (
        <View className="items-center">
          <TouchableOpacity
            onPress={isRecording ? stopRecording : startRecording}
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: isRecording ? colors.semantic.error : colors.primary[500],
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
            }}
            activeOpacity={0.7}
          >
            <Ionicons 
              name={isRecording ? 'stop' : 'mic'} 
              size={32} 
              color={colors.neutral[0]} 
            />
          </TouchableOpacity>
          
          <Text 
            style={{
              fontSize: typography.fontSize.sm,
              color: colors.neutral[600],
              textAlign: 'center',
            }}
          >
            {isRecording ? 'Tap to stop recording' : 'Tap to start recording'}
          </Text>
        </View>
      ) : (
        <View>
          <View className="flex-row items-center justify-center mb-4">
            <TouchableOpacity
              onPress={isPlaying ? stopPlayback : playRecording}
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: colors.semantic.success,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 16,
              }}
              activeOpacity={0.7}
            >
              <Ionicons 
                name={isPlaying ? 'pause' : 'play'} 
                size={24} 
                color={colors.neutral[0]} 
              />
            </TouchableOpacity>
            
            <View className="flex-1">
              <View 
                style={{
                  height: 4,
                  backgroundColor: colors.neutral[200],
                  borderRadius: 2,
                }}
              >
                <View 
                  style={{
                    height: 4,
                    backgroundColor: colors.semantic.success,
                    borderRadius: 2,
                    width: '100%', // Would be dynamic based on playback progress
                  }}
                />
              </View>
              <Text 
                style={{
                  fontSize: typography.fontSize.xs,
                  color: colors.neutral[600],
                  marginTop: 4,
                }}
              >
                {formatDuration(recordingDuration)}
              </Text>
            </View>
          </View>

          <View className="flex-row justify-between">
            <TouchableOpacity
              onPress={discardRecording}
              style={{
                flex: 1,
                paddingVertical: 12,
                backgroundColor: colors.neutral[200],
                borderRadius: 8,
                alignItems: 'center',
                marginRight: 8,
              }}
              activeOpacity={0.7}
            >
              <Text 
                style={{
                  fontSize: typography.fontSize.sm,
                  fontWeight: typography.fontWeight.medium,
                  color: colors.neutral[700],
                }}
              >
                Discard
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={confirmRecording}
              style={{
                flex: 1,
                paddingVertical: 12,
                backgroundColor: colors.primary[500],
                borderRadius: 8,
                alignItems: 'center',
                marginLeft: 8,
              }}
              activeOpacity={0.7}
            >
              <Text 
                style={{
                  fontSize: typography.fontSize.sm,
                  fontWeight: typography.fontWeight.medium,
                  color: colors.neutral[0],
                }}
              >
                Use Recording
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {onCancel && (
        <TouchableOpacity
          onPress={onCancel}
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
          }}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={20} color={colors.neutral[500]} />
        </TouchableOpacity>
      )}
    </View>
  );
}