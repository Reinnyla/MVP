import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
  FlatList,
  Image,
  Platform,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import AddressManagement from '@/components/AddressManagement'; // Assuming the path to AddressManagement component

// Mock child data
const mockChildren = [
  {
    id: '1',
    name: 'Emma',
    age: 7,
    school: 'Riverside Elementary',
    dateOfBirth: '2017-03-15',
    allergies: 'Peanuts, Tree Nuts',
    medicalConditions: 'None',
    specialNeeds: 'None',
    preferences: 'Vegetarian meals, no spicy food',
    avatar: '👧',
    gallery: ['📸', '🎨', '⚽'],
    coParents: ['Sarah Martinez', 'David Chen'],
    providers: [
      { id: '1', name: 'Sunny Days Childcare', type: 'childcare', status: 'active' },
      { id: '2', name: 'Soccer Academy', type: 'sports', status: 'active' },
    ],
  },
  {
    id: '2',
    name: 'Lily',
    age: 5,
    school: 'Sunshine Preschool',
    dateOfBirth: '2019-07-22',
    allergies: 'Dairy',
    medicalConditions: 'Asthma (mild)',
    specialNeeds: 'Uses inhaler during activities',
    preferences: 'Gluten-free options',
    avatar: '👧',
    gallery: ['🎭', '💃', '🎨'],
    coParents: ['Sarah Martinez', 'Emily Wilson'],
    providers: [
      { id: '3', name: 'Dance Studio Elite', type: 'sports', status: 'active' },
    ],
  },
];

const mockSuggestions = [
  { id: '1', author: 'Sarah Martinez', text: 'New soccer cleats', category: 'shopping', votes: 5, status: 'pending', price: '$65.99' },
  { id: '2', author: 'David Chen', text: 'Art supplies for summer', category: 'shopping', votes: 3, status: 'pending', price: '$45.00' },
  { id: '3', author: 'You', text: 'Dentist appointment - 2pm Tuesday', category: 'todo', votes: 2, status: 'pending', completed: false, completedBy: null },
  { id: '4', author: 'Sarah Martinez', text: 'Buy new sneakers', category: 'shopping', votes: 1, status: 'bought', boughtBy: 'David Chen', boughtDate: '2024-10-20' },
  { id: '5', author: 'You', text: 'Schedule haircut', category: 'todo', votes: 0, status: 'pending', completed: false, completedBy: null },
];

export default function ChildProfileScreen() {
  const { childId, tab } = useLocalSearchParams();
  const router = useRouter();
  const child = mockChildren.find(c => c.id === childId as string);
  const [activeTab, setActiveTab] = useState((tab as string) || 'details');
  const [suggestions, setSuggestions] = useState(mockSuggestions);
  const [newSuggestion, setNewSuggestion] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [schoolCalendars, setSchoolCalendars] = useState<{ id: string; name: string; url: string }[]>([]);
  const [activityCalendars, setActivityCalendars] = useState<{ id: string; name: string; url: string }[]>([]);
  const [calendarNameInput, setCalendarNameInput] = useState('');
  const [showAddCalendarModal, setShowAddCalendarModal] = useState(false);
  const [calendarType, setCalendarType] = useState<'school' | 'activity'>('school');
  const [newsletters, setNewsletters] = useState<{ id: string; name: string; url: string; uploadedDate: string }[]>([]);
  const [showNewsletterModal, setShowNewsletterModal] = useState(false);
  const [newsletterInput, setNewsletterInput] = useState('');
  const [extractedEvents, setExtractedEvents] = useState<{ id: string; title: string; date: string; type: 'dress-up' | 'event' | 'holiday' | 'trip' }[]>([
    { id: '1', title: 'Pajama Day', date: 'Monday, Oct 28', type: 'dress-up' },
    { id: '2', title: 'Halloween Celebration', date: 'Wednesday, Oct 30', type: 'event' },
    { id: '3', title: 'Field Trip to Science Museum', date: 'Friday, Nov 1', type: 'trip' },
    { id: '4', title: 'Thanksgiving Holiday', date: 'Thursday, Nov 23', type: 'holiday' },
  ]);
  const [addresses, setAddresses] = useState<{ id: string; label: string; address: string }[]>([]);

  const handleUploadPhoto = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.cancelled && result.assets && result.assets[0]) {
        setProfileImage(result.assets[0].uri);
        Alert.alert('✅ Photo Updated', 'Profile photo updated successfully');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  if (!child) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 18, color: '#6B7280' }}>Child not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleAddSuggestion = () => {
    if (!newSuggestion.trim()) {
      Alert.alert('Empty suggestion', 'Please enter a suggestion');
      return;
    }
    const newItem = {
      id: String(suggestions.length + 1),
      author: 'You',
      text: newSuggestion,
      votes: 0,
      status: 'pending',
      category: 'todo',
      completed: false,
      completedBy: null,
    };
    setSuggestions([newItem, ...suggestions]);
    setNewSuggestion('');
  };

  const handleVote = (suggestionId: string) => {
    setSuggestions(suggestions.map(s => 
      s.id === suggestionId ? { ...s, votes: s.votes + 1 } : s
    ));
  };

  const handleAssign = (suggestionId: string) => {
    setSuggestions(suggestions.map(s =>
      s.id === suggestionId ? { ...s, status: 'assigned', assignedTo: 'Sarah Martinez' } : s
    ));
    Alert.alert('✅ Assigned', 'Suggestion assigned to co-parent');
  };

  const handleToggleComplete = (suggestionId: string) => {
    setSuggestions(suggestions.map(s => {
      if (s.id === suggestionId && s.category === 'todo') {
        const completed = !s.completed;
        return {
          ...s,
          completed,
          completedBy: completed ? 'You' : null,
          status: completed ? 'completed' : 'pending',
        };
      }
      return s;
    }));
  };

  const handleMarkBought = (suggestionId: string) => {
    setSuggestions(suggestions.map(s => {
      if (s.id === suggestionId && s.category === 'shopping') {
        return {
          ...s,
          status: 'bought',
          boughtBy: 'You',
          boughtDate: new Date().toISOString().split('T')[0],
        };
      }
      return s;
    }));
  };

  const handleAddCalendar = () => {
    if (!calendarNameInput.trim()) {
      Alert.alert('Empty name', 'Please enter a calendar name');
      return;
    }

    const newCalendar = {
      id: String(Date.now()),
      name: calendarNameInput,
      url: `https://calendar.example.com/${calendarNameInput.toLowerCase().replace(/\s/g, '-')}`,
    };

    if (calendarType === 'school') {
      setSchoolCalendars([...schoolCalendars, newCalendar]);
    } else {
      setActivityCalendars([...activityCalendars, newCalendar]);
    }

    setCalendarNameInput('');
    setShowAddCalendarModal(false);
    Alert.alert('✅ Calendar Added', `${calendarNameInput} calendar linked successfully`);
  };

  const handleRemoveCalendar = (calendarId: string, type: 'school' | 'activity') => {
    if (type === 'school') {
      setSchoolCalendars(schoolCalendars.filter(c => c.id !== calendarId));
    } else {
      setActivityCalendars(activityCalendars.filter(c => c.id !== calendarId));
    }
  };

  const handleAddNewsletter = async () => {
    if (!newsletterInput.trim()) {
      Alert.alert('Empty input', 'Please enter a newsletter URL or upload a file');
      return;
    }

    const newNewsletter = {
      id: String(Date.now()),
      name: `${child?.school} Newsletter`,
      url: newsletterInput,
      uploadedDate: new Date().toLocaleDateString(),
    };

    setNewsletters([newNewsletter, ...newsletters]);
    setNewsletterInput('');
    setShowNewsletterModal(false);
    Alert.alert('✅ Newsletter Added', 'We\'ve extracted upcoming events from the newsletter');
  };

  const handleRemoveNewsletter = (newsletterId: string) => {
    setNewsletters(newsletters.filter(n => n.id !== newsletterId));
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'dress-up':
        return '👕';
      case 'event':
        return '🎉';
      case 'trip':
        return '🚌';
      case 'holiday':
        return '🏫';
      default:
        return '📅';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{child.name}'s Profile</Text>
        <TouchableOpacity 
          onPress={() => setActiveTab('details')}
          style={styles.headerButton}
        >
          <Ionicons name="create" size={24} color="#5856D6" />
        </TouchableOpacity>
      </View>

      {/* Premium Profile Header with Gradient */}
      <LinearGradient
        colors={['#5856D6', '#7C3AED']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.profileHeaderGradient}
      >
        <View style={styles.profileHeader}>
          {/* Circular Profile Image Placeholder */}
          <TouchableOpacity onPress={handleUploadPhoto} style={styles.profileImageContainer}>
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={styles.profileImage} />
            ) : (
              <View style={styles.profileImagePlaceholder}>
                <Text style={styles.avatar}>{child.avatar}</Text>
              </View>
            )}
            <View style={styles.uploadBadge}>
              <Ionicons name="camera" size={16} color="#FFFFFF" />
            </View>
          </TouchableOpacity>

          <View style={{ flex: 1, marginLeft: 16 }}>
            <Text style={styles.childNameProfile}>{child.name}</Text>
            <Text style={styles.childAgeProfile}>{child.age} years old • {child.school}</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Tab Navigation */}
      <View style={styles.tabs}>
        {['overview', 'calendar', 'suggestions', 'addresses'].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
          >
            <View style={styles.tabLabelContainer}>
              <Ionicons 
                name={
                  tab === 'overview' ? 'home' :
                  tab === 'calendar' ? 'calendar' :
                  tab === 'suggestions' ? 'bulb' :
                  tab === 'addresses' ? 'location' :
                  'ellipse'
                } 
                size={16} 
                color={activeTab === tab ? '#5856D6' : '#9CA3AF'} 
              />
              <Text style={[styles.tabLabel, activeTab === tab && styles.tabLabelActive]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <View style={styles.overviewContainer}>
            {/* Latest Daily Review - Premium Card */}
            <View style={styles.premiumReviewCard}>
              <View style={styles.reviewHeaderPremium}>
                <View>
                  <Text style={styles.reviewProviderName}>{child.providers?.[0]?.name || 'ABC Daycare'}</Text>
                </View>
                <View style={styles.moodBadgePremium}>
                  <Text style={styles.moodEmojiLarge}>😊</Text>
                  <Text style={styles.moodLabelPremium}>Happy</Text>
                </View>
              </View>
              <Text style={styles.reviewContentPremium}>
                {child.name} had a wonderful day! She was very engaged during art time and created a beautiful painting.
              </Text>
              <View style={styles.activitiesListPremium}>
                <Text style={styles.activitiesLabel}>Activities:</Text>
                <Text style={styles.activitiesText}>Art project, Outdoor play, Story time</Text>
              </View>
              <TouchableOpacity style={styles.viewDetailsButtonPremium}>
                <Text style={styles.viewDetailsTextPremium}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* ADDRESSES TAB */}
        {activeTab === 'addresses' && (
          <View style={styles.section}>
            <AddressManagement childId={child.id} />
          </View>
        )}

        {/* DETAILS TAB */}
        {activeTab === 'details' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Basic Information</Text>

            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Date of Birth</Text>
                <Text style={styles.infoValue}>{child.dateOfBirth}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>School</Text>
                <Text style={styles.infoValue}>{child.school}</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Medical & Health</Text>
            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Allergies</Text>
                <Text style={styles.infoValue}>{child.allergies}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Medical Conditions</Text>
                <Text style={styles.infoValue}>{child.medicalConditions}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Special Needs</Text>
                <Text style={styles.infoValue}>{child.specialNeeds}</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Preferences</Text>
            <View style={styles.infoCard}>
              <Text style={styles.infoValue}>{child.preferences}</Text>
            </View>

            <Text style={styles.sectionTitle}>Gallery</Text>
            <View style={styles.galleryContainer}>
              {child.gallery.map((item, idx) => (
                <TouchableOpacity key={idx} style={styles.galleryItem}>
                  <Text style={{ fontSize: 32 }}>{item}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={[styles.galleryItem, styles.addGalleryItem]}>
                <Ionicons name="add" size={24} color="#9CA3AF" />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* CALENDAR TAB */}
        {activeTab === 'calendar' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>School Calendar & Events</Text>

            <TouchableOpacity 
              onPress={() => {
                setCalendarType('school');
                setShowAddCalendarModal(true);
              }}
              style={styles.calendarButton}
            >
              <Ionicons name="link" size={20} color="#5856D6" />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.buttonText}>Link School Calendar</Text>
                <Text style={styles.buttonDesc}>Import from school or paste URL</Text>
              </View>
              <Ionicons name="add" size={20} color="#5856D6" />
            </TouchableOpacity>

            {schoolCalendars.length > 0 && (
              <View style={{ marginBottom: 16 }}>
                {schoolCalendars.map(cal => (
                  <View key={cal.id} style={styles.linkedCalendarCard}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.linkedCalendarName}>{cal.name}</Text>
                      <Text style={styles.linkedCalendarUrl} numberOfLines={1}>{cal.url}</Text>
                    </View>
                    <TouchableOpacity onPress={() => handleRemoveCalendar(cal.id, 'school')}>
                      <Ionicons name="close-circle" size={20} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            <TouchableOpacity 
              onPress={() => setShowNewsletterModal(true)}
              style={styles.calendarButton}
            >
              <Ionicons name="document-text" size={20} color="#5856D6" />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.buttonText}>Add School Events from Newsletter</Text>
                <Text style={styles.buttonDesc}>Extract dress-up days, events & holidays</Text>
              </View>
              <Ionicons name="add" size={20} color="#5856D6" />
            </TouchableOpacity>

            {newsletters.length > 0 && (
              <View style={{ marginBottom: 12 }}>
                {newsletters.map(newsletter => (
                  <View key={newsletter.id} style={styles.linkedCalendarCard}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.linkedCalendarName}>Newsletter</Text>
                      <Text style={styles.linkedCalendarUrl}>Uploaded {newsletter.uploadedDate}</Text>
                    </View>
                    <TouchableOpacity onPress={() => handleRemoveNewsletter(newsletter.id)}>
                      <Ionicons name="close-circle" size={20} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {extractedEvents.length > 0 && (
              <View style={styles.eventCard}>
                <Text style={[styles.sectionTitle, { marginBottom: 12, marginTop: 0 }]}>School Events</Text>
                {extractedEvents.map((event, idx) => (
                  <View key={event.id}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: idx < extractedEvents.length - 1 ? 12 : 0 }}>
                      <View style={[styles.eventIconBg, { backgroundColor: event.type === 'dress-up' ? '#FEF3C7' : event.type === 'event' ? '#DBEAFE' : event.type === 'trip' ? '#F0FDF4' : '#FCE7F3' }]}>
                        <Text style={{ fontSize: 18 }}>{getEventIcon(event.type)}</Text>
                      </View>
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={styles.eventTitle}>{event.title}</Text>
                        <Text style={styles.eventTime}>{event.date}</Text>
                      </View>
                      <View style={[styles.eventTypeBadge, { backgroundColor: event.type === 'dress-up' ? '#FEF3C7' : event.type === 'event' ? '#DBEAFE' : event.type === 'trip' ? '#F0FDF4' : '#FCE7F3' }]}>
                        <Text style={[styles.eventTypeText, { color: event.type === 'dress-up' ? '#92400E' : event.type === 'event' ? '#0C4A6E' : event.type === 'trip' ? '#166534' : '#831843' }]}>
                          {event.type.charAt(0).toUpperCase() + event.type.slice(1).replace('-', ' ')}
                        </Text>
                      </View>
                    </View>
                    {idx < extractedEvents.length - 1 && <View style={{ height: 1, backgroundColor: '#F3F4F6', marginVertical: 12 }} />}
                  </View>
                ))}
              </View>
            )}

            <Text style={styles.sectionTitle}>Sports & Activities</Text>

            <TouchableOpacity 
              onPress={() => {
                setCalendarType('activity');
                setShowAddCalendarModal(true);
              }}
              style={styles.calendarButton}
            >
              <Ionicons name="link" size={20} color="#5856D6" />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.buttonText}>Link Activity Calendars</Text>
                <Text style={styles.buttonDesc}>Import from providers</Text>
              </View>
              <Ionicons name="add" size={20} color="#5856D6" />
            </TouchableOpacity>

            {activityCalendars.length > 0 && (
              <View style={{ marginBottom: 16 }}>
                {activityCalendars.map(cal => (
                  <View key={cal.id} style={styles.linkedCalendarCard}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.linkedCalendarName}>{cal.name}</Text>
                      <Text style={styles.linkedCalendarUrl} numberOfLines={1}>{cal.url}</Text>
                    </View>
                    <TouchableOpacity onPress={() => handleRemoveCalendar(cal.id, 'activity')}>
                      <Ionicons name="close-circle" size={20} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            <Text style={styles.sectionTitle}>Activity Events</Text>
            <View style={styles.eventCard}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                <View style={{ backgroundColor: '#F0FDF4', padding: 8, borderRadius: 8 }}>
                  <Ionicons name="school" size={20} color="#10B981" />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.eventTitle}>Math Test</Text>
                  <Text style={styles.eventTime}>Monday, 10:30 AM</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ backgroundColor: '#FFFBEB', padding: 8, borderRadius: 8 }}>
                  <Ionicons name="trophy" size={20} color="#F59E0B" />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.eventTitle}>Soccer Game</Text>
                  <Text style={styles.eventTime}>Saturday, 3:00 PM</Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* PROVIDERS TAB */}
        {activeTab === 'providers' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Connected Providers</Text>

            {child.providers.map(provider => (
              <View key={provider.id} style={styles.providerCard}>
                <View>
                  <Text style={styles.providerName}>{provider.name}</Text>
                  <Text style={styles.providerType}>{provider.type} • {provider.status}</Text>
                </View>
                <TouchableOpacity>
                  <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
                </TouchableOpacity>
              </View>
            ))}

            <TouchableOpacity style={styles.addButton}>
              <Ionicons name="add" size={20} color="#5856D6" />
              <Text style={styles.addButtonText}>Add Provider</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* CO-PARENTS TAB */}
        {activeTab === 'co-parents' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Co-Parents</Text>

            {child.coParents.map((parent, idx) => (
              <View key={idx} style={styles.coParentCard}>
                <View style={styles.coParentAvatar}>
                  <Text style={{ fontSize: 24 }}>👤</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.coParentName}>{parent}</Text>
                  <Text style={styles.coParentRole}>Primary Caregiver</Text>
                </View>
                <TouchableOpacity>
                  <Ionicons name="remove-circle-outline" size={20} color="#EF4444" />
                </TouchableOpacity>
              </View>
            ))}

            <TouchableOpacity style={styles.addButton}>
              <Ionicons name="add" size={20} color="#5856D6" />
              <Text style={styles.addButtonText}>Add Co-Parent</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* SUGGESTIONS TAB */}
        {activeTab === 'suggestions' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Family Suggestions & Tasks</Text>

            {/* Input Area */}
            <View style={styles.premiumInputContainer}>
              <View style={styles.premiumInputField}>
                <Ionicons name="bulb-outline" size={18} color="#5856D6" />
                <TextInput
                  placeholder="Add a suggestion, item to buy, or task..."
                  value={newSuggestion}
                  onChangeText={setNewSuggestion}
                  style={{ flex: 1, marginLeft: 10, fontSize: 14, color: '#111827' }}
                />
              </View>
              <TouchableOpacity
                onPress={handleAddSuggestion}
                style={[styles.premiumSubmitButton, !newSuggestion.trim() && { opacity: 0.5 }]}
                disabled={!newSuggestion.trim()}
              >
                <Ionicons name="send" size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            {/* Category Tabs */}
            <View style={styles.categoryTabsContainer}>
              {['shopping', 'todo', 'other'].map(cat => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => {}}
                  style={[styles.categoryTab, { backgroundColor: '#F3F4F6' }]}
                >
                  <Text style={styles.categoryTabText}>
                    {cat === 'shopping' && '🛒 Shopping'}
                    {cat === 'todo' && '✓ To Do'}
                    {cat === 'other' && '💡 Other'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Suggestions List */}
            {suggestions.map((suggestion) => (
              <View key={suggestion.id} style={styles.premiumSuggestionCard}>
                {/* Header */}
                <View style={styles.suggestionHeaderPremium}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                    <View style={[
                      styles.categoryBadge,
                      {
                        backgroundColor: suggestion.category === 'shopping' ? '#FEF3C7' : 
                                       suggestion.category === 'todo' ? '#DBEAFE' : '#F3E8FF'
                      }
                    ]}>
                      <Text style={styles.categoryBadgeEmoji}>
                        {suggestion.category === 'shopping' && '🛒'}
                        {suggestion.category === 'todo' && '✓'}
                        {suggestion.category === 'other' && '💡'}
                      </Text>
                    </View>
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={styles.suggestionTitlePremium}>{suggestion.text}</Text>
                      <Text style={styles.suggestionAuthorPremium}>{suggestion.author}</Text>
                    </View>
                  </View>
                </View>

                {/* Status/Details */}
                {suggestion.category === 'shopping' && (
                  <View style={styles.suggestionDetailsPremium}>
                    <Text style={styles.priceTextPremium}>{suggestion.price}</Text>
                    {suggestion.status === 'bought' && (
                      <View style={styles.boughtBadge}>
                        <Ionicons name="checkmark-circle" size={14} color="#10B981" />
                        <Text style={styles.boughtByText}>Bought by {suggestion.boughtBy}</Text>
                      </View>
                    )}
                  </View>
                )}

                {suggestion.category === 'todo' && (
                  <View style={styles.todoStatusPremium}>
                    {suggestion.completed ? (
                      <View style={styles.completedBadge}>
                        <Ionicons name="checkmark-circle" size={14} color="#10B981" />
                        <Text style={styles.completedByText}>Completed by {suggestion.completedBy}</Text>
                      </View>
                    ) : (
                      <Text style={styles.pendingText}>Pending</Text>
                    )}
                  </View>
                )}

                {/* Actions */}
                <View style={styles.suggestionActionsPremium}>
                  {suggestion.category === 'shopping' && suggestion.status === 'pending' && (
                    <>
                      <TouchableOpacity 
                        onPress={() => handleVote(suggestion.id)}
                        style={styles.premiumActionButton}
                      >
                        <Ionicons name="thumbs-up-outline" size={16} color="#3B82F6" />
                        <Text style={styles.actionButtonText}>{suggestion.votes}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        onPress={() => handleMarkBought(suggestion.id)}
                        style={styles.premiumActionButtonBuy}
                      >
                        <Ionicons name="bag-check-outline" size={16} color="#FFFFFF" />
                        <Text style={styles.buyButtonText}>Mark Bought</Text>
                      </TouchableOpacity>
                    </>
                  )}

                  {suggestion.category === 'todo' && !suggestion.completed && (
                    <>
                      <TouchableOpacity 
                        onPress={() => handleVote(suggestion.id)}
                        style={styles.premiumActionButton}
                      >
                        <Ionicons name="thumbs-up-outline" size={16} color="#3B82F6" />
                        <Text style={styles.actionButtonText}>{suggestion.votes}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        onPress={() => handleToggleComplete(suggestion.id)}
                        style={styles.premiumActionButtonComplete}
                      >
                        <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                        <Text style={styles.completeButtonText}>Mark Done</Text>
                      </TouchableOpacity>
                    </>
                  )}

                  {suggestion.status === 'pending' && suggestion.category === 'other' && (
                    <TouchableOpacity 
                      onPress={() => handleVote(suggestion.id)}
                      style={styles.premiumActionButton}
                    >
                      <Ionicons name="thumbs-up-outline" size={16} color="#3B82F6" />
                      <Text style={styles.actionButtonText}>{suggestion.votes}</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Add Newsletter Modal */}
      {showNewsletterModal && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add School Newsletter</Text>
              <TouchableOpacity onPress={() => setShowNewsletterModal(false)}>
                <Ionicons name="close" size={24} color="#111827" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <Text style={styles.modalLabel}>Newsletter Link or Upload</Text>
              <View style={styles.modalInput}>
                <TextInput
                  placeholder="Paste newsletter URL or file path..."
                  value={newsletterInput}
                  onChangeText={setNewsletterInput}
                  style={{ flex: 1, fontSize: 14 }}
                />
              </View>

              <Text style={[styles.modalLabel, { marginTop: 16 }]}>What we'll extract:</Text>
              <View style={styles.extractionInfo}>
                <View style={styles.extractionItem}>
                  <Text style={{ fontSize: 16, marginRight: 8 }}>👕</Text>
                  <Text style={styles.extractionItemText}>Dress-up days</Text>
                </View>
                <View style={styles.extractionItem}>
                  <Text style={{ fontSize: 16, marginRight: 8 }}>🎉</Text>
                  <Text style={styles.extractionItemText}>School events</Text>
                </View>
                <View style={styles.extractionItem}>
                  <Text style={{ fontSize: 16, marginRight: 8 }}>🚌</Text>
                  <Text style={styles.extractionItemText}>Field trips</Text>
                </View>
                <View style={styles.extractionItem}>
                  <Text style={{ fontSize: 16, marginRight: 8 }}>🏫</Text>
                  <Text style={styles.extractionItemText}>Holidays & closures</Text>
                </View>
              </View>

              <View style={styles.modalActions}>
                <TouchableOpacity 
                  onPress={() => setShowNewsletterModal(false)}
                  style={styles.modalButtonCancel}
                >
                  <Text style={styles.modalButtonCancelText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  onPress={handleAddNewsletter}
                  style={styles.modalButtonAdd}
                >
                  <Ionicons name="add" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                  <Text style={styles.modalButtonAddText}>Add Newsletter</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* Add Calendar Modal */}
      {showAddCalendarModal && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add {calendarType === 'school' ? 'School' : 'Activity'} Calendar</Text>
              <TouchableOpacity onPress={() => setShowAddCalendarModal(false)}>
                <Ionicons name="close" size={24} color="#111827" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <Text style={styles.modalLabel}>Calendar Name</Text>
              <View style={styles.modalInput}>
                <TextInput
                  placeholder={calendarType === 'school' ? 'e.g., Riverside Elementary' : 'e.g., Soccer Academy'}
                  value={calendarNameInput}
                  onChangeText={setCalendarNameInput}
                  style={{ flex: 1, fontSize: 14 }}
                />
              </View>

              <View style={styles.modalActions}>
                <TouchableOpacity 
                  onPress={() => setShowAddCalendarModal(false)}
                  style={styles.modalButtonCancel}
                >
                  <Text style={styles.modalButtonCancelText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  onPress={handleAddCalendar}
                  style={styles.modalButtonAdd}
                >
                  <Ionicons name="add" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                  <Text style={styles.modalButtonAddText}>Add Calendar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F1F3',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    textAlign: 'center',
  },
  profileHeaderGradient: {
    paddingTop: 16,
    paddingBottom: 24,
    paddingHorizontal: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  profileImageContainer: {
    position: 'relative',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  profileImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  uploadBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#5856D6',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    fontSize: 36,
  },
  childNameProfile: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  childAgeProfile: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  childName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  childAge: {
    fontSize: 13,
    color: '#6B7280',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingHorizontal: 8,
  },
  tabsScroll: {
    flexDirection: 'row',
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: '#5856D6',
  },
  tabLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  tabLabelActive: {
    color: '#5856D6',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'right',
    flex: 1,
    marginLeft: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 8,
  },
  galleryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  galleryItem: {
    width: '31%',
    aspectRatio: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 32,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  addGalleryItem: {
    borderStyle: 'dashed',
  },
  calendarButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  buttonDesc: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  eventTime: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  providerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  providerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  providerType: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  coParentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  coParentAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  coParentName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  coParentRole: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  addButton: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#5856D6',
    borderStyle: 'dashed',
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#5856D6',
    marginLeft: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  submitButton: {
    backgroundColor: '#5856D6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  suggestionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  suggestionShopping: {
    borderColor: '#10B981',
    backgroundColor: '#ECFDF5',
  },
  suggestionTodo: {
    borderColor: '#3B82F6',
    backgroundColor: '#EFF6FF',
  },
  suggestionAuthor: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
    marginRight: 8,
  },
  assignedBadge: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  assignedText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#065F46',
  },
  boughtBadge: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 6,
  },
  boughtText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#065F46',
  },
  completedBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 6,
  },
  completedText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1E40AF',
  },
  suggestionText: {
    fontSize: 14,
    color: '#111827',
    lineHeight: 20,
  },
  suggestionPrice: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '600',
    color: '#065F46',
  },
  suggestionActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
  },
  voteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
  },
  voteCount: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3B82F6',
  },
  assignButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#F0FDF4',
    borderRadius: 8,
  },
  completeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#6B7280',
    alignItems: 'center',
    justifyContent: 'center',
  },
  completeButtonActive: {
    backgroundColor: '#D1FAE5',
    borderColor: '#10B981',
  },
  boughtButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#D1FAE5',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overviewContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 24,
  },
  premiumReviewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  reviewHeaderPremium: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  reviewProviderName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  moodBadgePremium: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  moodEmojiLarge: {
    fontSize: 24,
  },
  moodLabelPremium: {
    fontSize: 13,
    fontWeight: '600',
    color: '#10B981',
  },
  reviewContentPremium: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 14,
    fontWeight: '500',
  },
  activitiesListPremium: {
    marginBottom: 14,
  },
  activitiesLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 4,
  },
  activitiesText: {
    fontSize: 13,
    color: '#374151',
    fontWeight: '500',
  },
  viewDetailsButtonPremium: {
    backgroundColor: '#5856D6',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  viewDetailsTextPremium: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sectionTitlePremium: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 14,
  },
  quickActionsGridPremium: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  quickActionCardPremium: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  quickActionIconContainerPremium: {
    marginBottom: 12,
  },
  quickActionIconPremium: {
    width: 60,
    height: 60,
    borderRadius: 14,
    backgroundColor: '#F0FDF4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionLabelPremium: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  providersContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  premiumProviderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  providerIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#E0E7FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerNameText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  providerTypeText: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  addProviderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#5856D6',
    borderStyle: 'dashed',
    borderRadius: 16,
    paddingVertical: 12,
    marginTop: 8,
  },
  addProviderText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#5856D6',
    marginLeft: 8,
  },
  coParentsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  premiumCoParentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  coParentIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#EDE9FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coParentIconText: {
    fontSize: 20,
  },
  coParentNameText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  coParentRoleText: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  addCoParentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#5856D6',
    borderStyle: 'dashed',
    borderRadius: 16,
    paddingVertical: 12,
    marginTop: 8,
  },
  addCoParentText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#5856D6',
    marginLeft: 8,
  },

  // New styles for premium suggestions tab
  premiumInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  premiumInputField: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  premiumSubmitButton: {
    backgroundColor: '#5856D6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  categoryTabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  categoryTab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  categoryTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  premiumSuggestionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  suggestionHeaderPremium: {
    marginBottom: 12,
  },
  categoryBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryBadgeEmoji: {
    fontSize: 16,
  },
  suggestionTitlePremium: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  suggestionAuthorPremium: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  suggestionDetailsPremium: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  priceTextPremium: {
    fontSize: 14,
    fontWeight: '600',
    color: '#065F46',
  },
  boughtBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  boughtByText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#065F46',
    marginLeft: 6,
  },
  todoStatusPremium: {
    marginBottom: 12,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  completedByText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E40AF',
    marginLeft: 6,
  },
  pendingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  suggestionActionsPremium: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  premiumActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3B82F6',
    marginLeft: 6,
  },
  premiumActionButtonBuy: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  buyButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 6,
  },
  premiumActionButtonComplete: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  completeButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 6,
  },
  linkedCalendarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  linkedCalendarName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
  },
  linkedCalendarUrl: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  eventIconBg: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  eventTypeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F1F3',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  modalBody: {
    padding: 20,
  },
  modalLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  modalInput: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  extractionInfo: {
    gap: 8,
    marginBottom: 16,
  },
  extractionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  extractionItemText: {
    fontSize: 13,
    color: '#374151',
    fontWeight: '500',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 8,
  },
  modalButtonCancel: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  modalButtonCancelText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  modalButtonAdd: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5856D6',
    flexDirection: 'row',
  },
  modalButtonAddText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});