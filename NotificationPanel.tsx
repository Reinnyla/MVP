import { View, Text, ScrollView, TouchableOpacity, Modal, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, Button, colors, typography } from '@/components/ui';
import { useNotifications } from '@/providers/NotificationProvider';
import { NotificationData, NotificationType } from '@/lib/notifications';

interface NotificationPanelProps {
  visible: boolean;
  onClose: () => void;
}

export function NotificationPanel({ visible, onClose }: NotificationPanelProps) {
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAllNotifications,
  } = useNotifications();

  const slideAnim = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    } else {
      Animated.spring(slideAnim, {
        toValue: 300,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    }
  }, [visible]);

  const getNotificationIcon = (type: NotificationType): string => {
    switch (type) {
      case 'booking_request':
        return 'calendar-outline';
      case 'booking_confirmed':
        return 'checkmark-circle-outline';
      case 'booking_cancelled':
      case 'booking_rejected':
        return 'close-circle-outline';
      case 'booking_reminder':
        return 'alarm-outline';
      case 'message_received':
        return 'chatbubble-outline';
      case 'caregiver_available':
        return 'person-add-outline';
      case 'payment_processed':
        return 'card-outline';
      case 'emergency_alert':
        return 'warning-outline';
      default:
        return 'notifications-outline';
    }
  };

  const getNotificationColor = (type: NotificationType): string => {
    switch (type) {
      case 'booking_confirmed':
        return colors.semantic.success;
      case 'booking_cancelled':
      case 'booking_rejected':
        return colors.semantic.error;
      case 'booking_request':
      case 'caregiver_available':
        return colors.primary[500];
      case 'booking_reminder':
        return colors.semantic.warning;
      case 'message_received':
        return colors.secondary[500];
      case 'emergency_alert':
        return colors.semantic.error;
      default:
        return colors.neutral[500];
    }
  };

  const formatNotificationTime = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString();
  };

  const handleNotificationPress = (notification: NotificationData) => {
    markAsRead(notification.id);
    
    // Handle navigation based on notification type
    switch (notification.type) {
      case 'booking_request':
      case 'booking_confirmed':
      case 'booking_cancelled':
      case 'booking_rejected':
        console.log('Navigate to booking:', notification.data.bookingId);
        break;
      case 'message_received':
        console.log('Navigate to conversation:', notification.data.conversationId);
        break;
      case 'caregiver_available':
        console.log('Navigate to caregiver:', notification.data.caregiverId);
        break;
    }
    
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={{ 
        flex: 1, 
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'flex-end' 
      }}>
        <TouchableOpacity 
          style={{ flex: 1 }} 
          activeOpacity={1} 
          onPress={onClose}
        />
        
        <Animated.View 
          style={{
            transform: [{ translateY: slideAnim }],
            backgroundColor: colors.neutral[0],
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            maxHeight: '80%',
          }}
        >
          <SafeAreaView>
            {/* Header */}
            <View className="flex-row justify-between items-center px-6 py-4 border-b border-gray-200">
              <View className="flex-row items-center">
                <Text style={{
                  fontSize: typography.fontSize.xl,
                  fontWeight: typography.fontWeight.bold,
                  color: colors.neutral[900],
                  marginRight: 8,
                }}>
                  Notifications
                </Text>
                {unreadCount > 0 && (
                  <Badge size="sm" style={{
                    backgroundColor: colors.semantic.error,
                    minWidth: 20,
                    height: 20,
                  }}>
                    <Text style={{ color: colors.neutral[0], fontSize: typography.fontSize.xs }}>
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </Text>
                  </Badge>
                )}
              </View>
              
              <View className="flex-row items-center space-x-3">
                {unreadCount > 0 && (
                  <TouchableOpacity onPress={markAllAsRead}>
                    <Text style={{
                      fontSize: typography.fontSize.sm,
                      color: colors.primary[600],
                      fontWeight: typography.fontWeight.medium,
                    }}>
                      Mark All Read
                    </Text>
                  </TouchableOpacity>
                )}
                
                <TouchableOpacity onPress={onClose}>
                  <Ionicons name="close" size={24} color={colors.neutral[600]} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Notifications List */}
            <ScrollView 
              className="px-4" 
              style={{ maxHeight: 500 }}
              showsVerticalScrollIndicator={false}
            >
              {notifications.length > 0 ? (
                <View className="py-4">
                  {notifications.map((notification, index) => (
                    <NotificationCard
                      key={notification.id}
                      notification={notification}
                      onPress={() => handleNotificationPress(notification)}
                      onDelete={() => deleteNotification(notification.id)}
                      isFirst={index === 0}
                    />
                  ))}
                  
                  {/* Clear All Button */}
                  {notifications.length > 5 && (
                    <TouchableOpacity
                      onPress={clearAllNotifications}
                      style={{
                        paddingVertical: 16,
                        alignItems: 'center',
                        borderTopWidth: 1,
                        borderTopColor: colors.neutral[200],
                        marginTop: 16,
                      }}
                    >
                      <Text style={{
                        fontSize: typography.fontSize.sm,
                        color: colors.semantic.error,
                        fontWeight: typography.fontWeight.medium,
                      }}>
                        Clear All Notifications
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              ) : (
                <View className="py-12 items-center">
                  <Ionicons 
                    name="notifications-off-outline" 
                    size={48} 
                    color={colors.neutral[400]} 
                  />
                  <Text style={{
                    fontSize: typography.fontSize.lg,
                    fontWeight: typography.fontWeight.medium,
                    color: colors.neutral[600],
                    marginTop: 12,
                    marginBottom: 4,
                  }}>
                    No notifications
                  </Text>
                  <Text style={{
                    fontSize: typography.fontSize.sm,
                    color: colors.neutral[500],
                    textAlign: 'center',
                  }}>
                    You're all caught up! New notifications will appear here.
                  </Text>
                </View>
              )}
            </ScrollView>
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
}

interface NotificationCardProps {
  notification: NotificationData;
  onPress: () => void;
  onDelete: () => void;
  isFirst?: boolean;
}

function NotificationCard({ notification, onPress, onDelete, isFirst }: NotificationCardProps) {
  const getNotificationIcon = (type: NotificationType): string => {
    switch (type) {
      case 'booking_request':
        return 'calendar-outline';
      case 'booking_confirmed':
        return 'checkmark-circle-outline';
      case 'booking_cancelled':
      case 'booking_rejected':
        return 'close-circle-outline';
      case 'booking_reminder':
        return 'alarm-outline';
      case 'message_received':
        return 'chatbubble-outline';
      case 'caregiver_available':
        return 'person-add-outline';
      case 'payment_processed':
        return 'card-outline';
      case 'emergency_alert':
        return 'warning-outline';
      default:
        return 'notifications-outline';
    }
  };

  const getNotificationColor = (type: NotificationType): string => {
    switch (type) {
      case 'booking_confirmed':
        return colors.semantic.success;
      case 'booking_cancelled':
      case 'booking_rejected':
        return colors.semantic.error;
      case 'booking_request':
      case 'caregiver_available':
        return colors.primary[500];
      case 'booking_reminder':
        return colors.semantic.warning;
      case 'message_received':
        return colors.secondary[500];
      case 'emergency_alert':
        return colors.semantic.error;
      default:
        return colors.neutral[500];
    }
  };

  const formatNotificationTime = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString();
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        marginBottom: 12,
        opacity: notification.isRead ? 0.6 : 1,
      }}
      activeOpacity={0.7}
    >
      <Card style={{
        backgroundColor: notification.isRead ? colors.neutral[50] : colors.neutral[0],
        borderLeftWidth: 3,
        borderLeftColor: notification.isRead ? colors.neutral[300] : getNotificationColor(notification.type),
      }}>
        <View className="flex-row items-start">
          <View style={{
            width: 40,
            height: 40,
            backgroundColor: getNotificationColor(notification.type) + '20',
            borderRadius: 20,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12,
          }}>
            <Ionicons 
              name={getNotificationIcon(notification.type) as any} 
              size={20} 
              color={getNotificationColor(notification.type)} 
            />
          </View>
          
          <View className="flex-1">
            <View className="flex-row items-start justify-between">
              <Text style={{
                fontSize: typography.fontSize.base,
                fontWeight: typography.fontWeight.semibold,
                color: colors.neutral[900],
                flex: 1,
                marginBottom: 4,
              }}>
                {notification.title}
              </Text>
              
              <View className="flex-row items-center ml-2">
                <Text style={{
                  fontSize: typography.fontSize.xs,
                  color: colors.neutral[500],
                  marginRight: 8,
                }}>
                  {formatNotificationTime(notification.timestamp)}
                </Text>
                
                <TouchableOpacity onPress={onDelete} style={{ padding: 4 }}>
                  <Ionicons name="close" size={16} color={colors.neutral[400]} />
                </TouchableOpacity>
              </View>
            </View>
            
            <Text style={{
              fontSize: typography.fontSize.sm,
              color: colors.neutral[600],
              lineHeight: typography.lineHeight.relaxed * typography.fontSize.sm,
            }}>
              {notification.body}
            </Text>
            
            {/* Priority indicator */}
            {notification.priority === 'high' && (
              <Badge 
                size="sm" 
                style={{ 
                  marginTop: 8,
                  backgroundColor: colors.semantic.error + '20',
                  alignSelf: 'flex-start',
                }}
              >
                <Text style={{ color: colors.semantic.error }}>High Priority</Text>
              </Badge>
            )}
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

// Notification Bell Icon Component
interface NotificationBellProps {
  onPress: () => void;
  style?: any;
}

export function NotificationBell({ onPress, style }: NotificationBellProps) {
  const { unreadCount } = useNotifications();

  return (
    <TouchableOpacity onPress={onPress} style={style} activeOpacity={0.7}>
      <View style={{ position: 'relative' }}>
        <Ionicons name="notifications-outline" size={24} color={colors.neutral[700]} />
        
        {unreadCount > 0 && (
          <View style={{
            position: 'absolute',
            top: -6,
            right: -6,
            backgroundColor: colors.semantic.error,
            borderRadius: 10,
            minWidth: 20,
            height: 20,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 2,
            borderColor: colors.neutral[0],
          }}>
            <Text style={{
              color: colors.neutral[0],
              fontSize: 10,
              fontWeight: typography.fontWeight.bold,
            }}>
              {unreadCount > 99 ? '99+' : unreadCount}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}