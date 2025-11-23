import { View, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Slot, useRouter, usePathname, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { GlobalHeader } from '@/components/navigation/GlobalHeader';
import { MessagesPanel } from '@/components/messages/MessagesPanel';
import { PipPanel } from '@/components/pip/PipPanel';
import { UserDrawer } from '@/components/profile/UserDrawer';

export default function PodsLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useLocalSearchParams();
  const podId = params.id as string;
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('overview');
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [messagesVisible, setMessagesVisible] = useState(false);
  const [pipVisible, setPipVisible] = useState(false);

  // Update active tab based on pathname
  useEffect(() => {
    console.log('Match pathname changed:', pathname);
    if (pathname.includes('/sync-contacts')) {
      // Don't update tab for nested routes
      console.log('Ignoring sync-contacts route');
      return;
    }
    if (pathname.includes('/swipe')) {
      console.log('Setting active tab to swipe');
      setActiveTab('swipe');
    } else if (pathname.includes('/chat')) {
      console.log('Setting active tab to chat');
      setActiveTab('chat');
    } else if (pathname.includes('/suggestions')) {
      console.log('Setting active tab to suggestions');
      setActiveTab('suggestions');
    } else if (pathname.includes('/rotations')) {
      console.log('Setting active tab to rotations');
      setActiveTab('rotations');
    } else if (pathname.includes('/calendar')) {
      console.log('Setting active tab to calendar');
      setActiveTab('calendar');
    } else if (pathname.includes('/analytics')) {
      console.log('Setting active tab to analytics');
      setActiveTab('analytics');
    } else if (pathname.includes('/discover')) {
      console.log('Setting active tab to discover');
      setActiveTab('discover');
    } else {
      console.log('Default tab to overview');
      setActiveTab('overview');
    }
  }, [pathname]);

  const handleTabPress = (tabId: string) => {
    setActiveTab(tabId);
    if (!podId) return;
    if (tabId === 'overview') {
      router.push(`/pods/${podId}` as any);
    } else {
      router.push(`/pods/${podId}/${tabId}` as any);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'information-circle' },
    { id: 'calendar', label: 'Calendar', icon: 'calendar' },
    { id: 'rotations', label: 'Rotations', icon: 'repeat' },
    { id: 'suggestions', label: 'Suggestions', icon: 'bulb' },
    { id: 'chat', label: 'Chat', icon: 'chatbubbles' },
    { id: 'analytics', label: 'Analytics', icon: 'stats-chart' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#F5F5F7' }}>
      {/* Header */}
      <View style={{
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 12,
        paddingTop: insets.top + 16,
        paddingBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
      }}>
        {/* Back Button */}
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 12 }}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>

        {/* Title */}
        <Text style={{
          fontSize: 16,
          fontWeight: 'bold',
          color: '#111827',
          flex: 1,
        }}>
          Pod Details
        </Text>

        {/* Global Header Icons */}
        <GlobalHeader
          onPipPress={() => setPipVisible(true)}
          onMessagesPress={() => setMessagesVisible(true)}
          onProfilePress={() => setDrawerVisible(true)}
          unreadMessages={3}
          hasNotifications={true}
        />
      </View>

      {/* Premium Pill-Style Tab Bar */}
      <View style={{
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
      }}>
        <View style={{
          flexDirection: 'row',
          backgroundColor: '#F3F4F6',
          borderRadius: 25,
          padding: 4,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              onPress={() => handleTabPress(tab.id)}
              style={{
                flex: 1,
                paddingVertical: 12,
                borderRadius: 20,
                backgroundColor: activeTab === tab.id ? '#5856D6' : 'transparent',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              activeOpacity={0.7}
            >
              <Ionicons 
                name={tab.icon as any} 
                size={20} 
                color={activeTab === tab.id ? '#FFFFFF' : '#6B7280'}
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Content */}
      <Slot />

      {/* Global Panels */}
      <UserDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
      <MessagesPanel visible={messagesVisible} onClose={() => setMessagesVisible(false)} />
      <PipPanel visible={pipVisible} onClose={() => setPipVisible(false)} />
    </View>
  );
}