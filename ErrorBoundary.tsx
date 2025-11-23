import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error?: Error; resetError: () => void }>;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    console.error('ErrorBoundary caught an error:', error);
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary error details:', {
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
    });
  }

  resetError = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return <FallbackComponent error={this.state.error} resetError={this.resetError} />;
      }

      return (
        <View style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
          backgroundColor: '#F8F9FA',
        }}>
          <Ionicons name="alert-circle" size={48} color="#DC2626" style={{ marginBottom: 16 }} />
          
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: 8,
            textAlign: 'center',
          }}>
            Something went wrong
          </Text>
          
          <Text style={{
            fontSize: 14,
            color: '#6B7280',
            textAlign: 'center',
            marginBottom: 20,
            lineHeight: 20,
          }}>
            We encountered an unexpected error.{'\n'}
            Please try refreshing or restart the app.
          </Text>
          
          <TouchableOpacity
            onPress={this.resetError}
            style={{
              backgroundColor: '#5856D6',
              paddingHorizontal: 24,
              paddingVertical: 12,
              borderRadius: 8,
              alignItems: 'center',
            }}
          >
            <Text style={{
              color: '#FFFFFF',
              fontSize: 16,
              fontWeight: '600',
            }}>
              Try Again
            </Text>
          </TouchableOpacity>
          
          {__DEV__ && this.state.error && (
            <View style={{
              marginTop: 20,
              padding: 16,
              backgroundColor: '#FEE2E2',
              borderRadius: 8,
              width: '100%',
            }}>
              <Text style={{
                fontSize: 12,
                color: '#DC2626',
                fontFamily: 'monospace',
              }}>
                {this.state.error.message}
              </Text>
            </View>
          )}
        </View>
      );
    }

    return this.props.children;
  }
}