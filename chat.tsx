import { View, Text, ScrollView, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { usePods } from '@/hooks/usePods';
import { useState } from 'react';
import { Platform } from 'react-native';

export default function PodChatScreen() {
  const { id } = useLocalSearchParams();
  const { pods } = usePods();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      author: 'Family B',
      avatar: 'FB',
      text: 'Who\'s hosting this weekend? We\'re flexible!',
      timestamp: '2:30 PM',
      time: 'today',
    },
    {
      id: 2,
      author: 'Your Family',
      avatar: 'YF',
      text: 'We can host! Thinking Saturday afternoon at the park.',
      timestamp: '2:45 PM',
      time: 'today',
    },
    {
      id: 3,
      author: 'Family A',
      avatar: 'FA',
      text: 'Love it! How many kids are we thinking?',
      timestamp: '3:00 PM',
      time: 'today',
    },
    {
      id: 4,
      author: 'Family C',
      avatar: 'FC',
      text: 'Count us in 🎉 Can we bring snacks?',
      timestamp: '3:15 PM',
      time: 'today',
    },
    {
      id: 5,
      author: 'Your Family',
      avatar: 'YF',
      text: 'Yes please! We\'ll do sandwiches, you bring dessert?',
      timestamp: '3:20 PM',
      time: 'today',
    },
  ]);

  const pod = pods.find(p => p.id === id);

  if (!pod) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F5F7' }}>
        <Ionicons name="alert-circle" size={48} color="#EF4444" />
        <Text style={{ fontSize: 18, color: '#6B7280', marginTop: 16 }}>Pod not found</Text>
      </View>
    );
  }

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      author: 'Your Family',
      avatar: 'YF',
      text: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      time: 'now',
    };

    setMessages([...messages, newMessage]);
    setMessage('');
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1, backgroundColor: '#FFFDFB' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={120}
    >
      <View style={{ flex: 1 }}>
        {/* Chat Header */}
        <View style={{
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 20,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: '#F0E8E5',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.04,
          shadowRadius: 2,
          elevation: 1,
        }}>
          <View>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222' }}>Pod Chat</Text>
            <Text style={{ fontSize: 12, color: '#999999', marginTop: 2 }}>
              {pod.members?.length} members online
            </Text>
          </View>
          <Ionicons name="information-circle" size={20} color="#FF7043" />
        </View>

        {/* Messages List */}
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                {/* Avatar */}
                <View style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: item.author === 'Your Family' ? '#FF7043' : '#E6D9F5',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Text style={{
                    fontSize: 12,
                    fontWeight: '700',
                    color: item.author === 'Your Family' ? '#FFFFFF' : '#7E57C2',
                  }}>
                    {item.avatar}
                  </Text>
                </View>

                {/* Message Content */}
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <Text style={{ fontSize: 13, fontWeight: '600', color: '#222222' }}>
                      {item.author}
                    </Text>
                    <Text style={{ fontSize: 11, color: '#999999' }}>
                      {item.timestamp}
                    </Text>
                  </View>

                  {/* Message Bubble */}
                  <View style={{
                    backgroundColor: item.author === 'Your Family' ? '#FFEDE5' : '#FFFFFF',
                    borderRadius: 14,
                    paddingHorizontal: 14,
                    paddingVertical: 12,
                    borderWidth: 1,
                    borderColor: item.author === 'Your Family' ? '#FF7043' : '#F0E8E5',
                  }}>
                    <Text style={{
                      fontSize: 13,
                      color: '#222222',
                      lineHeight: 18,
                    }}>
                      {item.text}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 16 }}
          scrollEnabled={true}
        />

        {/* Message Input */}
        <View style={{
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderTopWidth: 1,
          borderTopColor: '#F0E8E5',
          flexDirection: 'row',
          alignItems: 'flex-end',
          gap: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -1 },
          shadowOpacity: 0.04,
          shadowRadius: 2,
          elevation: 1,
        }}>
          <TextInput
            style={{
              flex: 1,
              backgroundColor: '#FFFDFB',
              borderRadius: 20,
              paddingHorizontal: 16,
              paddingVertical: 10,
              fontSize: 14,
              color: '#222222',
              maxHeight: 100,
              borderWidth: 1,
              borderColor: '#F0E8E5',
            }}
            placeholder="Type a message..."
            placeholderTextColor="#999999"
            value={message}
            onChangeText={setMessage}
            multiline
          />

          <TouchableOpacity
            onPress={handleSendMessage}
            disabled={!message.trim()}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: message.trim() ? '#FF7043' : '#F0E8E5',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons
              name="send"
              size={18}
              color={message.trim() ? '#FFFFFF' : '#999999'}
            />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}