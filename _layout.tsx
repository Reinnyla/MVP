import { Stack } from 'expo-router';

export default function BlocksLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen name="categories" options={{ title: 'Block Categories' }} />
      <Stack.Screen name="templates" options={{ title: 'Block Templates' }} />
      <Stack.Screen name="details" options={{ title: 'Create Block' }} />
    </Stack>
  );
}
