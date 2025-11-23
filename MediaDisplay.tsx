import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Audio } from 'expo-av';
import { Video } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '@/components/ui';

interface MediaDisplayProps {
  type: 'voice' | 'video';
  uri: string;
  duration?: number;
  size?: 'sm' | 'base' | 'lg';
}

export function MediaDisplay({ type, uri, duration = 0, size = 'base' }: MediaDisplayProps) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackPosition, setPlaybackPosition] = useState(0);
  const [playbackDuration, setPlaybackDuration] = useState(duration * 1000); // Convert to ms

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  const formatDuration = (milliseconds: number) => {
    const seconds = Math.floor(milliseconds / 1000);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getSizeConfig = () => {
    switch (size) {
      case 'sm':
        return {
          buttonSize: 32,
          iconSize: 16,
          height: type === 'video' ? 120 : 50,
          fontSize: typography.fontSize.sm,
        };
      case 'lg':
        return {
          buttonSize: 56,
          iconSize: 28,
          height: type === 'video' ? 250 : 70,
          fontSize: typography.fontSize.lg,
        };
      default:
        return {
          buttonSize: 44,
          iconSize: 22,
          height: type === 'video' ? 200 : 60,
          fontSize: typography.fontSize.base,
        };
    }
  };

  const config = getSizeConfig();

  const playAudio = async () => {
    try {
      if (sound) {
        await sound.unloadAsync();
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri },
        { shouldPlay: true }
      );
      
      setSound(newSound);
      setIsPlaying(true);

      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded) {
          setPlaybackPosition(status.positionMillis || 0);
          setPlaybackDuration(status.durationMillis || duration * 1000);
          
          if (!status.isPlaying && status.didJustFinish) {
            setIsPlaying(false);
            setPlaybackPosition(0);
          }
        }
      });
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  };

  const pauseAudio = async () => {
    if (sound) {
      await sound.pauseAsync();
      setIsPlaying(false);
    }
  };

  const stopAudio = async () => {
    if (sound) {
      await sound.stopAsync();
      setIsPlaying(false);
      setPlaybackPosition(0);
    }
  };

  if (type === 'voice') {
    return (
      <View 
        style={{
          backgroundColor: colors.primary[50],
          borderRadius: 16,
          padding: 12,
          marginVertical: 8,
          borderWidth: 1,
          borderColor: colors.primary[200],
          minHeight: config.height,
        }}
      >
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={isPlaying ? pauseAudio : playAudio}
            style={{
              width: config.buttonSize,
              height: config.buttonSize,
              borderRadius: config.buttonSize / 2,
              backgroundColor: colors.primary[500],
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}
            activeOpacity={0.7}
          >
            <Ionicons 
              name={isPlaying ? 'pause' : 'play'} 
              size={config.iconSize} 
              color={colors.neutral[0]} 
            />
          </TouchableOpacity>

          <View className="flex-1">
            <View className="flex-row items-center justify-between mb-2">
              <View className="flex-row items-center">
                <Ionicons name="mic" size={14} color={colors.primary[600]} />
                <Text 
                  style={{
                    marginLeft: 4,
                    fontSize: typography.fontSize.sm,
                    fontWeight: typography.fontWeight.medium,
                    color: colors.primary[600],
                  }}
                >
                  Voice Note
                </Text>
              </View>
              
              <Text 
                style={{
                  fontSize: typography.fontSize.xs,
                  color: colors.neutral[600],
                }}
              >
                {formatDuration(playbackPosition)} / {formatDuration(playbackDuration)}
              </Text>
            </View>

            <View 
              style={{
                height: 4,
                backgroundColor: colors.primary[200],
                borderRadius: 2,
              }}
            >
              <View 
                style={{
                  height: 4,
                  backgroundColor: colors.primary[500],
                  borderRadius: 2,
                  width: `${playbackDuration > 0 ? (playbackPosition / playbackDuration) * 100 : 0}%`,
                }}
              />
            </View>
          </View>

          {isPlaying && (
            <TouchableOpacity
              onPress={stopAudio}
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: colors.neutral[200],
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: 8,
              }}
              activeOpacity={0.7}
            >
              <Ionicons name="stop" size={14} color={colors.neutral[700]} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }

  if (type === 'video') {
    return (
      <View 
        style={{
          backgroundColor: colors.neutral[50],
          borderRadius: 16,
          padding: 8,
          marginVertical: 8,
          borderWidth: 1,
          borderColor: colors.neutral[200],
        }}
      >
        <View className="flex-row items-center justify-between mb-2">
          <View className="flex-row items-center">
            <Ionicons name="videocam" size={16} color={colors.semantic.error} />
            <Text 
              style={{
                marginLeft: 6,
                fontSize: typography.fontSize.sm,
                fontWeight: typography.fontWeight.medium,
                color: colors.semantic.error,
              }}
            >
              Video
            </Text>
          </View>
          
          {duration > 0 && (
            <Text 
              style={{
                fontSize: typography.fontSize.xs,
                color: colors.neutral[600],
              }}
            >
              {formatDuration(duration * 1000)}
            </Text>
          )}
        </View>

        <Video
          source={{ uri }}
          useNativeControls
          resizeMode="contain"
          style={{
            width: '100%',
            height: config.height,
            borderRadius: 8,
          }}
          onPlaybackStatusUpdate={(status) => {
            if (status.isLoaded) {
              setPlaybackPosition(status.positionMillis || 0);
              setPlaybackDuration(status.durationMillis || duration * 1000);
            }
          }}
        />
      </View>
    );
  }

  return null;
}