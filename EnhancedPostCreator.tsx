import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState, useRef } from 'react';
import { Audio } from 'expo-av';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';

interface PostCreatorProps {
  visible: boolean;
  onClose: () => void;
  onPost: (post: PostData) => void;
}

interface PostData {
  type: 'text' | 'image' | 'video' | 'voice' | 'poll';
  content: string;
  hashtags: string[];
  media?: {
    type: 'image' | 'video' | 'voice';
    uri: string;
    duration?: number; // for voice/video
    thumbnail?: string; // for video
  };
  poll?: {
    question: string;
    options: string[];
    allowMultiple: boolean;
    expiresAt: Date;
  };
}

export function EnhancedPostCreator({ visible, onClose, onPost }: PostCreatorProps) {
  const [postText, setPostText] = useState('');
  const [activeTab, setActiveTab] = useState<'text' | 'photo' | 'video' | 'voice' | 'poll'>('text');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [media, setMedia] = useState<PostData['media'] | null>(null);
  const [poll, setPoll] = useState<PostData['poll'] | null>(null);
  // Camera states
  const [showCamera, setShowCamera] = useState(false);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [cameraType, setCameraType] = useState<'photo' | 'video'>('photo');
  // Voice recording states
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  // Poll states
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '']);
  const [allowMultiplePoll, setAllowMultiplePoll] = useState(false);

  // Extract hashtags from text
  const extractHashtags = (text: string): string[] => {
    const hashtagRegex = /#(\w+)/g;
    const matches = text.match(hashtagRegex);
    return matches ? matches.map(tag => tag.slice(1)) : [];
  };

  // Handle text change and hashtag extraction
  const handleTextChange = (text: string) => {
    setPostText(text);
    const extractedHashtags = extractHashtags(text);
    setHashtags(extractedHashtags);
  };

  // Camera functions
  const openCamera = async () => {
    if (!cameraPermission?.granted) {
      const permission = await requestCameraPermission();
      if (!permission.granted) {
        Alert.alert('Permission needed', 'Camera permission is required to take photos and videos.');
        return;
      }
    }
    setShowCamera(true);
  };

  const takePicture = async (cameraRef: any) => {
    if (cameraRef) {
      try {
        const photo = await cameraRef.takePictureAsync({
          quality: 0.8,
          base64: false,
        });
        setMedia({
          type: 'image',
          uri: photo.uri,
        });
        setActiveTab('photo');
        setShowCamera(false);
      } catch (error) {
        console.error('Error taking picture:', error);
        Alert.alert('Error', 'Failed to take picture');
      }
    }
  };

  const recordVideo = async (cameraRef: any) => {
    if (cameraRef && !isRecording) {
      try {
        setIsRecording(true);
        const video = await cameraRef.recordAsync({
          maxDuration: 60, // 60 second limit
          quality: '720p',
        });
        setMedia({
          type: 'video',
          uri: video.uri,
        });
        setActiveTab('video');
        setIsRecording(false);
        setShowCamera(false);
      } catch (error) {
        console.error('Error recording video:', error);
        Alert.alert('Error', 'Failed to record video');
        setIsRecording(false);
      }
    } else if (cameraRef && isRecording) {
      cameraRef.stopRecording();
      setIsRecording(false);
    }
  };

  // Voice recording functions
  const startVoiceRecording = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Microphone permission is required to record voice notes.');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording: newRecording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(newRecording);
      setIsRecording(true);
      setActiveTab('voice');

      // Start duration counter
      const interval = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);

      // Store interval reference
      (newRecording as any).durationInterval = interval;
    } catch (error) {
      console.error('Error starting recording:', error);
      Alert.alert('Error', 'Failed to start recording');
    }
  };

  const stopVoiceRecording = async () => {
    if (recording) {
      try {
        await recording.stopAndUnloadAsync();
        const uri = recording.getURI();
        if ((recording as any).durationInterval) {
          clearInterval((recording as any).durationInterval);
        }

        if (uri) {
          setMedia({
            type: 'voice',
            uri,
            duration: recordingDuration,
          });
        }

        setRecording(null);
        setIsRecording(false);
        setRecordingDuration(0);
      } catch (error) {
        console.error('Error stopping recording:', error);
        Alert.alert('Error', 'Failed to stop recording');
      }
    }
  };

  // Gallery picker
  const pickFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Gallery permission is required to select media.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      setMedia({
        type: asset.type === 'video' ? 'video' : 'image',
        uri: asset.uri,
        duration: asset.duration,
      });
      setActiveTab(asset.type === 'video' ? 'video' : 'photo');
    }
  };

  // Poll functions
  const addPollOption = () => {
    if (pollOptions.length < 6) {
      setPollOptions([...pollOptions, '']);
    }
  };

  const updatePollOption = (index: number, text: string) => {
    const newOptions = [...pollOptions];
    newOptions[index] = text;
    setPollOptions(newOptions);
  };

  const removePollOption = (index: number) => {
    if (pollOptions.length > 2) {
      const newOptions = pollOptions.filter((_, i) => i !== index);
      setPollOptions(newOptions);
    }
  };

  // Handle post submission
  const handlePost = () => {
    if (!postText.trim() && !media && activeTab !== 'poll') {
      Alert.alert('Empty post', 'Please add some content to your post.');
      return;
    }

    if (activeTab === 'poll' && (!pollQuestion.trim() || pollOptions.filter(opt => opt.trim()).length < 2)) {
      Alert.alert('Incomplete poll', 'Please add a question and at least 2 options.');
      return;
    }

    const postData: PostData = {
      type: activeTab === 'photo' ? 'image' : 
            activeTab === 'video' ? 'video' : 
            activeTab === 'voice' ? 'voice' :
            activeTab === 'poll' ? 'poll' : 'text',
      content: postText,
      hashtags,
      media,
    };

    if (activeTab === 'poll') {
      postData.poll = {
        question: pollQuestion,
        options: pollOptions.filter(opt => opt.trim()),
        allowMultiple: allowMultiplePoll,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      };
    }

    onPost(postData);
    // Reset form
    setPostText('');
    setHashtags([]);
    setMedia(null);
    setPoll(null);
    setPollQuestion('');
    setPollOptions(['', '']);
    setActiveTab('text');
    onClose();
  };

  // Format duration for voice notes
  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!visible) return null;

  return (
    <>
      <Modal
        visible={visible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={onClose}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
          {/* Header */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: 16,
            borderBottomWidth: 1,
            borderBottomColor: '#F3F4F6',
          }}>
            <TouchableOpacity onPress={onClose}>
              <Text style={{ fontSize: 16, color: '#3B82F6' }}>Cancel</Text>
            </TouchableOpacity>

            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}>
              Create Post
            </Text>

            <TouchableOpacity
              onPress={handlePost}
              disabled={!postText.trim() && !media && activeTab !== 'poll'}
              style={{ opacity: (postText.trim() || media || activeTab === 'poll') ? 1 : 0.5 }}
            >
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#3B82F6' }}>
                Post
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={{ flex: 1 }}>
            {/* Post Type Tabs */}
            <View style={{
              flexDirection: 'row',
              paddingHorizontal: 16,
              paddingVertical: 12,
              borderBottomWidth: 1,
              borderBottomColor: '#F3F4F6',
            }}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {[
                  { key: 'text', icon: 'text', label: 'Text' },
                  { key: 'photo', icon: 'camera', label: 'Photo' },
                  { key: 'video', icon: 'videocam', label: 'Video' },
                  { key: 'voice', icon: 'mic', label: 'Voice' },
                  { key: 'poll', icon: 'bar-chart', label: 'Poll' },
                ].map((tab) => (
                  <TouchableOpacity
                    key={tab.key}
                    onPress={() => setActiveTab(tab.key as any)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingHorizontal: 16,
                      paddingVertical: 8,
                      marginRight: 8,
                      borderRadius: 20,
                      backgroundColor: activeTab === tab.key ? '#3B82F6' : '#F3F4F6',
                    }}
                  >
                    <Ionicons 
                      name={tab.icon as any} 
                      size={16} 
                      color={activeTab === tab.key ? '#FFFFFF' : '#6B7280'} 
                    />
                    <Text style={{
                      marginLeft: 6,
                      fontSize: 14,
                      fontWeight: '600',
                      color: activeTab === tab.key ? '#FFFFFF' : '#6B7280',
                    }}>
                      {tab.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Content Area */}
            <View style={{ padding: 16 }}>
              {/* Text Input (always visible) */}
              {activeTab !== 'poll' && (
                <TextInput
                  style={{
                    fontSize: 16,
                    color: '#111827',
                    minHeight: 100,
                    textAlignVertical: 'top',
                    marginBottom: 16,
                  }}
                  placeholder="What's on your mind?"
                  placeholderTextColor="#9CA3AF"
                  multiline
                  value={postText}
                  onChangeText={handleTextChange}
                  autoFocus={activeTab === 'text'}
                />
              )}

              {/* Hashtag Preview */}
              {hashtags.length > 0 && (
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16 }}>
                  {hashtags.map((tag, index) => (
                    <View key={index} style={{
                      backgroundColor: '#EBF4FF',
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 12,
                      marginRight: 8,
                      marginBottom: 4,
                    }}>
                      <Text style={{ color: '#3B82F6', fontSize: 12, fontWeight: '600' }}>
                        #{tag}
                      </Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Media Content */}
              {activeTab === 'photo' && (
                <View>
                  {media?.type === 'image' ? (
                    <View style={{ marginBottom: 16 }}>
                      <Image 
                        source={{ uri: media.uri }} 
                        style={{ 
                          width: '100%', 
                          height: 200, 
                          borderRadius: 12,
                          backgroundColor: '#F3F4F6',
                        }} 
                        resizeMode="cover"
                      />
                      <TouchableOpacity 
                        onPress={() => setMedia(null)}
                        style={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          backgroundColor: 'rgba(0,0,0,0.5)',
                          borderRadius: 16,
                          width: 32,
                          height: 32,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Ionicons name="close" size={20} color="#FFFFFF" />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <View style={{ gap: 12 }}>
                      <TouchableOpacity 
                        onPress={openCamera}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          padding: 16,
                          backgroundColor: '#F3F4F6',
                          borderRadius: 12,
                        }}
                      >
                        <Ionicons name="camera" size={24} color="#3B82F6" />
                        <Text style={{ marginLeft: 12, fontSize: 16, color: '#111827' }}>
                          Take Photo
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        onPress={pickFromGallery}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          padding: 16,
                          backgroundColor: '#F3F4F6',
                          borderRadius: 12,
                        }}
                      >
                        <Ionicons name="images" size={24} color="#3B82F6" />
                        <Text style={{ marginLeft: 12, fontSize: 16, color: '#111827' }}>
                          Choose from Gallery
                        </Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              )}

              {/* Voice Recording */}
              {activeTab === 'voice' && (
                <View style={{ alignItems: 'center', paddingVertical: 24 }}>
                  {isRecording ? (
                    <View style={{ alignItems: 'center' }}>
                      <TouchableOpacity 
                        onPress={stopVoiceRecording}
                        style={{
                          width: 80,
                          height: 80,
                          borderRadius: 40,
                          backgroundColor: '#EF4444',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: 16,
                        }}
                      >
                        <Ionicons name="stop" size={32} color="#FFFFFF" />
                      </TouchableOpacity>
                      <Text style={{ fontSize: 18, fontWeight: '600', color: '#111827' }}>
                        {formatDuration(recordingDuration)}
                      </Text>
                      <Text style={{ fontSize: 14, color: '#6B7280', marginTop: 8 }}>
                        Tap to stop recording
                      </Text>
                    </View>
                  ) : media?.type === 'voice' ? (
                    <View style={{ alignItems: 'center' }}>
                      <View style={{
                        width: 80,
                        height: 80,
                        borderRadius: 40,
                        backgroundColor: '#10B981',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 16,
                      }}>
                        <Ionicons name="checkmark" size={32} color="#FFFFFF" />
                      </View>
                      <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827' }}>
                        Voice note recorded
                      </Text>
                      <Text style={{ fontSize: 14, color: '#6B7280' }}>
                        Duration: {formatDuration(media.duration || 0)}
                      </Text>
                      <TouchableOpacity 
                        onPress={() => setMedia(null)}
                        style={{ marginTop: 12 }}
                      >
                        <Text style={{ color: '#EF4444', fontWeight: '600' }}>Delete</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <View style={{ alignItems: 'center' }}>
                      <TouchableOpacity 
                        onPress={startVoiceRecording}
                        style={{
                          width: 80,
                          height: 80,
                          borderRadius: 40,
                          backgroundColor: '#3B82F6',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: 16,
                        }}
                      >
                        <Ionicons name="mic" size={32} color="#FFFFFF" />
                      </TouchableOpacity>
                      <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827' }}>
                        Record Voice Note
                      </Text>
                      <Text style={{ fontSize: 14, color: '#6B7280', textAlign: 'center', marginTop: 8 }}>
                        Hold and speak to record a voice message
                      </Text>
                    </View>
                  )}
                </View>
              )}

              {/* Poll Creation */}
              {activeTab === 'poll' && (
                <View>
                  <TextInput
                    style={{
                      fontSize: 18,
                      fontWeight: '600',
                      color: '#111827',
                      marginBottom: 20,
                      padding: 12,
                      backgroundColor: '#F9FAFB',
                      borderRadius: 12,
                    }}
                    placeholder="Ask a question..."
                    placeholderTextColor="#9CA3AF"
                    value={pollQuestion}
                    onChangeText={setPollQuestion}
                    autoFocus
                  />

                  {pollOptions.map((option, index) => (
                    <View key={index} style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: 12,
                    }}>
                      <TextInput
                        style={{
                          flex: 1,
                          fontSize: 16,
                          color: '#111827',
                          padding: 12,
                          backgroundColor: '#F9FAFB',
                          borderRadius: 12,
                        }}
                        placeholder={`Option ${index + 1}`}
                        value={option}
                        onChangeText={(text) => updatePollOption(index, text)}
                      />
                      {pollOptions.length > 2 && (
                        <TouchableOpacity
                          onPress={() => removePollOption(index)}
                          style={{ marginLeft: 8 }}
                        >
                          <Ionicons name="remove-circle" size={24} color="#EF4444" />
                        </TouchableOpacity>
                      )}
                    </View>
                  ))}

                  {pollOptions.length < 6 && (
                    <TouchableOpacity
                      onPress={addPollOption}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        padding: 12,
                        backgroundColor: '#F3F4F6',
                        borderRadius: 12,
                        marginBottom: 16,
                      }}
                    >
                      <Ionicons name="add-circle" size={24} color="#3B82F6" />
                      <Text style={{ marginLeft: 8, color: '#3B82F6', fontWeight: '600' }}>
                        Add option
                      </Text>
                    </TouchableOpacity>
                  )}

                  <TouchableOpacity
                    onPress={() => setAllowMultiplePoll(!allowMultiplePoll)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      padding: 12,
                    }}
                  >
                    <Ionicons 
                      name={allowMultiplePoll ? "checkbox" : "square-outline"} 
                      size={24} 
                      color="#3B82F6" 
                    />
                    <Text style={{ marginLeft: 8, fontSize: 16, color: '#111827' }}>
                      Allow multiple selections
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </ScrollView>

          {/* Community Notice */}
          <View style={{
            backgroundColor: '#F9FAFB',
            padding: 16,
            borderTopWidth: 1,
            borderTopColor: '#F3F4F6',
          }}>
            <Text style={{ fontSize: 14, color: '#6B7280', textAlign: 'center' }}>
              This post will be visible to the Nyla community.
            </Text>
          </View>
        </SafeAreaView>
      </Modal>

      {/* Camera Modal */}
      <Modal visible={showCamera} onRequestClose={() => setShowCamera(false)}>
        <CameraModal 
          onClose={() => setShowCamera(false)}
          onCapture={(mediaData) => {
            setMedia(mediaData);
            setActiveTab(mediaData.type === 'video' ? 'video' : 'photo');
            setShowCamera(false);
          }}
        />
      </Modal>
    </>
  );
}

// Camera Modal Component
function CameraModal({ 
  onClose, 
  onCapture 
}: { 
  onClose: () => void;
  onCapture: (media: { type: 'image' | 'video'; uri: string; duration?: number }) => void;
}) {
  const [cameraType, setCameraType] = useState<'photo' | 'video'>('photo');
  const [isRecording, setIsRecording] = useState(false);
  const cameraRef = useRef<any>(null);

  const handleCapture = async () => {
    if (cameraType === 'photo') {
      try {
        const photo = await cameraRef.current?.takePictureAsync({
          quality: 0.8,
        });
        if (photo) {
          onCapture({ type: 'image', uri: photo.uri });
        }
      } catch (error) {
        console.error('Error taking picture:', error);
      }
    } else {
      if (isRecording) {
        cameraRef.current?.stopRecording();
      } else {
        try {
          setIsRecording(true);
          const video = await cameraRef.current?.recordAsync({
            maxDuration: 60,
            quality: '720p',
          });
          if (video) {
            onCapture({ type: 'video', uri: video.uri });
          }
        } catch (error) {
          console.error('Error recording video:', error);
        } finally {
          setIsRecording(false);
        }
      }
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#000000' }}>
      <CameraView 
        ref={cameraRef}
        style={{ flex: 1 }}
        facing="back"
        mode={cameraType === 'video' ? 'video' : 'picture'}
      >
        {/* Header Controls */}
        <SafeAreaView>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingVertical: 16,
          }}>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color="#FFFFFF" />
            </TouchableOpacity>

            <View style={{
              flexDirection: 'row',
              backgroundColor: 'rgba(0,0,0,0.5)',
              borderRadius: 20,
              padding: 4,
            }}>
              <TouchableOpacity
                onPress={() => setCameraType('photo')}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 16,
                  backgroundColor: cameraType === 'photo' ? '#3B82F6' : 'transparent',
                }}
              >
                <Text style={{ color: '#FFFFFF', fontWeight: '600' }}>Photo</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setCameraType('video')}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 16,
                  backgroundColor: cameraType === 'video' ? '#3B82F6' : 'transparent',
                }}
              >
                <Text style={{ color: '#FFFFFF', fontWeight: '600' }}>Video</Text>
              </TouchableOpacity>
            </View>

            <View style={{ width: 28 }} />
          </View>
        </SafeAreaView>

        {/* Bottom Controls */}
        <View style={{
          position: 'absolute',
          bottom: 50,
          left: 0,
          right: 0,
          alignItems: 'center',
        }}>
          <TouchableOpacity
            onPress={handleCapture}
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: isRecording ? '#EF4444' : '#FFFFFF',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: isRecording ? 0 : 4,
              borderColor: 'rgba(255,255,255,0.5)',
            }}
          >
            {isRecording ? (
              <View style={{
                width: 32,
                height: 32,
                backgroundColor: '#FFFFFF',
                borderRadius: 4,
              }} />
            ) : (
              <View style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: cameraType === 'video' ? '#EF4444' : '#3B82F6',
              }} />
            )}
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}