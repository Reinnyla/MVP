import { View, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabBarBackground() {
  const { bottom } = useSafeAreaInsets();
  
  return (
    <BlurView
      style={[styles.background, { paddingBottom: bottom }]}
      intensity={80}
      tint="light"
    >
      <View style={styles.overlay} />
    </BlurView>
  );
}

const styles = StyleSheet.create({
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
});