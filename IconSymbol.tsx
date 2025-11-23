import { SymbolView, SymbolViewProps, SymbolWeight } from 'expo-symbols';
import { StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface IconSymbolProps {
  name: string;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
  weight?: SymbolWeight;
}

export function IconSymbol({ name, size = 24, color, style, weight = 'regular' }: IconSymbolProps) {
  // For iOS, try to use SF Symbols via expo-symbols
  // For other platforms, fallback to Ionicons
  
  try {
    // Use SF Symbols on iOS when available
    return (
      <SymbolView
        name={name}
        style={[{ width: size, height: size }, style]}
        size={size}
        tintColor={color}
        weight={weight}
        fallback={
          <Ionicons 
            name={name as any} 
            size={size} 
            color={color} 
            style={style}
          />
        }
      />
    );
  } catch (error) {
    // Fallback to Ionicons if SF Symbols are not available
    return (
      <Ionicons 
        name={name as any} 
        size={size} 
        color={color} 
        style={style}
      />
    );
  }
}