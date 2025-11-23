import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { Video } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '@/components/ui';

interface VideoRecorderProps {
  onVideoComplete: (uri: string, duration: number) => void;
  onCancel?: () => void;
  maxDuration?: number; // in seconds
}

const { width: screenWidth } = Dimensions.get('window');

export function VideoRecorder({ 
  onVideoComplete, 
  onCancel, 
  maxDuration = 60 // 1 minute default
}: VideoRecorderProps) {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [videoUri, setVideoUri] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);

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

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View 
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
          backgroundColor: colors.neutral[50],
          borderRadius: 16,
          margin: 16,
        }}
      >
        <Ionicons name="camera-outline" size={48} color={colors.neutral[400]} />
        <Text 
          style={{
            fontSize: typography.fontSize.lg,
            fontWeight: typography.fontWeight.semibold,
            color: colors.neutral[900],
            textAlign: 'center',
            marginVertical: 16,
          }}
        >
          Camera Permission Required
        </Text>
        <Text 
          style={{
            fontSize: typography.fontSize.base,
            color: colors.neutral[600],
            textAlign: 'center',
            marginBottom: 20,
          }}
        >
          We need access to your camera to record videos for your posts.
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          style={{
            backgroundColor: colors.primary[500],
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderRadius: 8,
          }}
          activeOpacity={0.7}
        >
          <Text 
            style={{
              color: colors.neutral[0],
              fontSize: typography.fontSize.base,
              fontWeight: typography.fontWeight.medium,
            }}
          >
            Grant Permission
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const startRecording = async () => {
    if (cameraRef.current) {
      try {
        setIsRecording(true);
        setRecordingDuration(0);
        const result = await cameraRef.current.recordAsync({
          maxDuration: maxDuration * 1000, // convert to milliseconds
        });
        setVideoUri(result.uri);
        console.log('Video recorded:', result.uri);
      } catch (error) {
        console.error('Error recording video:', error);
        Alert.alert('Error', 'Failed to record video. Please try again.');
        setIsRecording(false);
      }
    }
  };

  const stopRecording = async () => {
    if (cameraRef.current && isRecording) {
      try {
        await cameraRef.current.stopRecording();
        setIsRecording(false);
      } catch (error) {
        console.error('Error stopping video recording:', error);
      }
    }
  };

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  const discardVideo = () => {
    setVideoUri(null);
    setRecordingDuration(0);
  };

  const confirmVideo = () => {
    if (videoUri) {
      onVideoComplete(videoUri, recordingDuration);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (videoUri) {
    return (
      <View 
        style={{
          backgroundColor: colors.neutral[50],
          borderRadius: 16,
          padding: 16,
          marginVertical: 8,
        }}
      >
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center">
            <Ionicons name="videocam-outline" size={20} color={colors.primary[600]} />
            <Text 
              style={{
                marginLeft: 8,
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.semibold,
                color: colors.neutral[900],
              }}
            >
              Video Preview
            </Text>
          </View>
          
          <Text 
            style={{
              fontSize: typography.fontSize.sm,
              color: colors.neutral[600],
            }}
          >
            {formatDuration(recordingDuration)}
          </Text>
        </View>

        <Video
          source={{ uri: videoUri }}
          useNativeControls
          resizeMode="contain"
          style={{
            width: '100%',
            height: 200,
            borderRadius: 8,
            marginBottom: 16,
          }}
        />

        <View className="flex-row justify-between">
          <TouchableOpacity
            onPress={discardVideo}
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
            onPress={confirmVideo}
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
              Use Video
            </Text>
          </TouchableOpacity>
        </View>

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

  return (
    <View 
      style={{
        backgroundColor: colors.neutral[50],
        borderRadius: 16,
        padding: 16,
        marginVertical: 8,
      }}
    >
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center">
          <Ionicons name="videocam-outline" size={20} color={colors.primary[600]} />
          <Text 
            style={{
              marginLeft: 8,
              fontSize: typography.fontSize.base,
              fontWeight: typography.fontWeight.semibold,
              color: colors.neutral[900],
            }}
          >
            Record Video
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

      <CameraView 
        ref={cameraRef}
        style={{
          width: '100%',
          height: 300,
          borderRadius: 8,
          marginBottom: 16,
        }}
        facing={facing}
      >
        {/* Camera Controls Overlay */}
        <View 
          style={{
            position: 'absolute',
            bottom: 20,
            left: 0,
            right: 0,
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignItems: 'center',
          }}
        >
          <TouchableOpacity
            onPress={toggleCameraFacing}
            style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: 'rgba(0,0,0,0.5)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="camera-reverse-outline" size={24} color={colors.neutral[0]} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={isRecording ? stopRecording : startRecording}
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: isRecording ? colors.semantic.error : colors.semantic.error,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 4,
              borderColor: colors.neutral[0],
            }}
            activeOpacity={0.7}
          >
            {isRecording ? (
              <View 
                style={{
                  width: 20,
                  height: 20,
                  backgroundColor: colors.neutral[0],
                  borderRadius: 2,
                }}
              />
            ) : (
              <View 
                style={{
                  width: 20,
                  height: 20,
                  backgroundColor: colors.neutral[0],
                  borderRadius: 10,
                }}
              />
            )}
          </TouchableOpacity>

          <View style={{ width: 50 }} /> {/* Spacer for alignment */}
        </View>

        {isRecording && (
          <View 
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              backgroundColor: 'rgba(255,0,0,0.8)',
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 16,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <View 
              style={{
                width: 8,
                height: 8,
                backgroundColor: colors.neutral[0],
                borderRadius: 4,
                marginRight: 6,
              }}
            />
            <Text 
              style={{
                color: colors.neutral[0],
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.medium,
              }}
            >
              REC {formatDuration(recordingDuration)}
            </Text>
          </View>
        )}
      </CameraView>

      <Text 
        style={{
          fontSize: typography.fontSize.sm,
          color: colors.neutral[600],
          textAlign: 'center',
        }}
      >
        {isRecording ? 'Tap the red button to stop' : 'Tap the red button to start recording'}
      </Text>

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