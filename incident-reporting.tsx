import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/providers/AuthProvider';
import { IncidentReportingPanel } from '@/components/safety/IncidentReportingPanel';

export default function IncidentReportingScreen() {
  const { user } = useAuth();

  // Determine user type based on user data
  // In real app, this would come from user profile/role
  const userType = user?.role === 'caregiver' ? 'caregiver' : 
                  user?.role === 'admin' ? 'admin' : 'family';

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <IncidentReportingPanel 
        userType={userType}
        userId={user?.id || 'mock-user-id'}
      />
    </SafeAreaView>
  );
}