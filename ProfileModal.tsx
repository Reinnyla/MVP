import { View, Text, ScrollView, TouchableOpacity, Modal, Alert, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useRef, useEffect } from 'react';

interface ProfileModalProps {
  visible: boolean;
  onClose: () => void;
}

export function ProfileModal({ visible, onClose }: ProfileModalProps) {
  const router = useRouter();
  const slideAnim = useRef(new Animated.Value(-300)).current;

  // Mock user data - replace with real auth hooks when available
  const user = { name: 'John Doe', email: 'john@example.com' };
  const currentTenant = { name: 'Nyla Family Hub' };

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -300,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => {
          console.log('Sign out');
          onClose();
        }}
      ]
    );
  };

  const menuSections = [
    {
      title: 'PERSONAL',
      items: [
        { 
          icon: 'settings-outline', 
          title: 'Program settings', 
          onPress: () => {
            onClose();
            console.log('Program settings');
          }
        },
        { 
          icon: 'card-outline', 
          title: 'Monthly pass', 
          onPress: () => {
            onClose();
            console.log('Monthly pass');
          }
        },
        { 
          icon: 'bookmark-outline', 
          title: 'Saved', 
          onPress: () => {
            onClose();
            console.log('Saved items');
          }
        },
        { 
          icon: 'restaurant-outline', 
          title: 'My food', 
          onPress: () => {
            onClose();
            console.log('My food');
          }
        },
        { 
          icon: 'calendar-outline', 
          title: 'Weekly plan', 
          onPress: () => {
            onClose();
            console.log('Weekly plan');
          }
        },
      ]
    },
    {
      title: 'DISCOVER',
      items: [
        { 
          icon: 'leaf-outline', 
          title: 'Family Activities', 
          badge: 'NEW!',
          badgeColor: '#E91E63',
          onPress: () => {
            onClose();
            router.push('/events');
          }
        },
        { 
          icon: 'location-outline', 
          title: 'Find a Playgroup', 
          onPress: () => {
            onClose();
            router.push('/pods');
          }
        },
        { 
          icon: 'book-outline', 
          title: 'Parenting Tips', 
          onPress: () => {
            onClose();
            console.log('Parenting tips');
          }
        },
        { 
          icon: 'storefront-outline', 
          title: 'Local Services', 
          onPress: () => {
            onClose();
            router.push('/discover');
          }
        },
        { 
          icon: 'help-circle-outline', 
          title: 'Family Resources', 
          onPress: () => {
            onClose();
            console.log('Family resources');
          }
        },
      ]
    }
  ];

  if (!visible) return null;
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="none"
      onRequestClose={onClose}
    >
      {/* Backdrop */}
      <TouchableOpacity 
        style={{ 
          flex: 1, 
          backgroundColor: 'rgba(0,0,0,0.5)' 
        }}
        activeOpacity={1}
        onPress={onClose}
      >
        {/* Sidebar */}
        <Animated.View
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: 280,
            backgroundColor: '#FFFFFF',
            transform: [{ translateX: slideAnim }],
          }}
        >
          <SafeAreaView style={{ flex: 1 }}>
            {/* Header */}
            <View style={{
              paddingHorizontal: 16,
              paddingVertical: 20,
              borderBottomWidth: 1,
              borderBottomColor: '#F3F4F6',
            }}>
              {/* User Info */}
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                <View style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  backgroundColor: '#3B82F6',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}>
                  <Text style={{
                    fontSize: 18,
                    fontWeight: 'bold',
                    color: '#FFFFFF',
                  }}>
                    {user?.name?.charAt(0) || 'U'}
                  </Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#111827',
                  }}>
                    {user?.name || 'REIN236181'}
                  </Text>
                  <TouchableOpacity style={{ marginTop: 2 }}>
                    <Text style={{
                      fontSize: 12,
                      color: '#6B7280',
                    }}>
                      View profile →
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Notification Badge */}
                <View style={{
                  position: 'absolute',
                  top: -8,
                  right: 0,
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: '#EF4444',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Text style={{
                    fontSize: 10,
                    fontWeight: 'bold',
                    color: '#FFFFFF',
                  }}>
                    3
                  </Text>
                </View>
              </View>
            </View>

            <ScrollView style={{ flex: 1 }}>
              {/* Menu Sections */}
              {menuSections.map((section) => (
                <View key={section.title} style={{ marginTop: 24 }}>
                  <Text style={{
                    fontSize: 12,
                    fontWeight: 'bold',
                    color: '#6B7280',
                    paddingHorizontal: 16,
                    marginBottom: 12,
                    letterSpacing: 0.5,
                  }}>
                    {section.title}
                  </Text>

                  <View style={{
                    backgroundColor: '#FFFFFF',
                    marginHorizontal: 16,
                    borderRadius: 12,
                    overflow: 'hidden',
                  }}>
                    {section.items.map((item, index) => (
                      <TouchableOpacity
                        key={item.title}
                        onPress={item.onPress}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          paddingVertical: 16,
                          paddingHorizontal: 16,
                          borderBottomWidth: index < section.items.length - 1 ? 1 : 0,
                          borderBottomColor: '#F9FAFB',
                        }}
                        activeOpacity={0.7}
                      >
                        <View style={{
                          width: 24,
                          height: 24,
                          marginRight: 16,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                          <Ionicons 
                            name={item.icon as any} 
                            size={20} 
                            color="#3B82F6" 
                          />
                        </View>

                        <Text style={{
                          fontSize: 15,
                          color: '#111827',
                          flex: 1,
                        }}>
                          {item.title}
                        </Text>

                        {item.badge && (
                          <View style={{
                            backgroundColor: item.badgeColor,
                            paddingHorizontal: 8,
                            paddingVertical: 4,
                            borderRadius: 12,
                            marginLeft: 8,
                          }}>
                            <Text style={{
                              fontSize: 10,
                              fontWeight: 'bold',
                              color: '#FFFFFF',
                            }}>
                              {item.badge}
                            </Text>
                          </View>
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              ))}
            </ScrollView>

            {/* Footer */}
            <View style={{
              borderTopWidth: 1,
              borderTopColor: '#F3F4F6',
              paddingHorizontal: 16,
              paddingVertical: 16,
            }}>
              <TouchableOpacity onPress={handleSignOut}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                  <Ionicons name="log-out-outline" size={20} color="#EF4444" />
                  <Text style={{
                    marginLeft: 12,
                    fontSize: 15,
                    color: '#EF4444',
                  }}>
                    Sign Out
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </Animated.View>
      </TouchableOpacity>
    </Modal>
  );
}