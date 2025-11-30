import { Redirect } from 'expo-router';
import { useEffect } from 'react';

export default function FamilyIndex() {
  useEffect(() => {
    console.log('Family index - redirecting to today');
  }, []);

  return <Redirect href="/family/today" />;
}
