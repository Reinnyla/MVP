import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOnboarding } from '@/hooks/useOnboarding';
import { useState } from 'react';

type PlanType = 'FREE' | 'CONNECT' | 'FAMILY_PLUS';

const PLANS = {
  FREE: {
    name: 'FREE Plan',
    price: '$0',
    period: '/month',
    popular: false,
    features: [
      '1 Household',
      '2 Extended Family Members',
      'Up to 2 Children',
      'No Active Pods',
      'No Pod Hosting',
      '5 AI Prompts/month',
      '100MB Storage',
    ],
    cta: 'Get Started Free',
  },
  CONNECT: {
    name: 'CONNECT Plan',
    price: '$8.99',
    period: '/month',
    popular: true,
    trial: '7-day free trial',
    features: [
      '2 Households',
      '5 Extended Family Members',
      'Up to 5 Children',
      '2 Active Pods',
      'Pod Hosting (2/mo)',
      'Host 2 Events/month',
      'Unlimited Event RSVPs',
      '1 Co-Parent Link',
      '15 AI Prompts/month',
      '1GB Storage',
    ],
    cta: 'Start 7-Day Trial',
  },
  FAMILY_PLUS: {
    name: 'FAMILY_PLUS Plan',
    price: '$17.99',
    period: '/month',
    popular: false,
    trial: '7-day free trial',
    features: [
      'Unlimited Households',
      'Unlimited Extended Family',
      'Unlimited Children',
      'Unlimited Active Pods',
      'Unlimited Pod Hosting',
      'Unlimited Events',
      'Unlimited Event RSVPs',
      'Unlimited Co-Parent Links',
      'Unlimited AI Prompts',
      '5GB Storage',
      'Community Groups',
    ],
    cta: 'Start 7-Day Trial',
  },
};

export default function SelectPlanScreen() {
  const router = useRouter();
  const { state, selectPlan, nextStep } = useOnboarding();
  const [selectedPlan, setSelectedPlan] = useState<PlanType>('FREE');

  const handleSelectPlan = (plan: PlanType) => {
    selectPlan(plan);
    Alert.alert(
      `${PLANS[plan].name} Selected`,
      plan === 'FREE'
        ? 'You can upgrade anytime from Settings.'
        : `You'll start a 7-day free trial (after background check completes).`,
      [
        {
          text: 'Continue',
          onPress: () => {
            nextStep();
            router.push('/onboarding/completion');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFDFB' }}>
      <View style={{ padding: 20, paddingTop: 40 }}>
        {/* Progress Bar */}
        <View style={{ marginBottom: 32 }}>
          <View style={{ height: 4, backgroundColor: '#F0E8E5', borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
            <View style={{ width: '100%', height: '100%', backgroundColor: '#FF7043' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#222222' }}>13 of 13</Text>
            <Text style={{ fontSize: 12, color: '#666666' }}></Text>
          </View>
        </View>

        {/* Header */}
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#222222', marginBottom: 8 }}>
          Choose Your Perfect Plan
        </Text>
        <Text style={{ fontSize: 14, color: '#666666', marginBottom: 28 }}>
          Select a plan that matches your family needs
        </Text>

        {/* Plans */}
        <View style={{ gap: 16, marginBottom: 32 }}>
          {/* FREE Plan */}
          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              borderWidth: 2,
              borderColor: selectedPlan === 'FREE' ? '#FF7043' : '#F0E8E5',
            }}
          >
            <View style={{ marginBottom: 12 }}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222' }}>
                {PLANS.FREE.name}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4 }}>
                <Text style={{ fontSize: 24, fontWeight: '700', color: '#FF7043' }}>
                  {PLANS.FREE.price}
                </Text>
                <Text style={{ fontSize: 12, color: '#999999', marginLeft: 2 }}>
                  {PLANS.FREE.period}
                </Text>
              </View>
            </View>

            <View style={{ gap: 8, marginBottom: 16 }}>
              {PLANS.FREE.features.map((feature, i) => (
                <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Ionicons name="checkmark" size={14} color="#4CAF93" />
                  <Text style={{ fontSize: 12, color: '#555555' }}>{feature}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              onPress={() => handleSelectPlan('FREE')}
              style={{
                backgroundColor: selectedPlan === 'FREE' ? '#FF7043' : '#FFFFFF',
                borderRadius: 8,
                paddingVertical: 10,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#FF7043',
              }}
            >
              <Text style={{ fontSize: 13, fontWeight: '600', color: selectedPlan === 'FREE' ? '#FFFFFF' : '#FF7043' }}>
                {PLANS.FREE.cta}
              </Text>
            </TouchableOpacity>
          </View>

          {/* CONNECT Plan */}
          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              borderWidth: 3,
              borderColor: '#FF7043',
              shadowColor: '#FF7043',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <View
              style={{
                backgroundColor: '#FF7043',
                borderRadius: 20,
                paddingHorizontal: 10,
                paddingVertical: 4,
                alignSelf: 'flex-start',
                marginBottom: 12,
              }}
            >
              <Text style={{ fontSize: 11, fontWeight: '700', color: '#FFFFFF' }}>⭐ MOST POPULAR</Text>
            </View>

            <View style={{ marginBottom: 12 }}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222' }}>
                {PLANS.CONNECT.name}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4 }}>
                <Text style={{ fontSize: 24, fontWeight: '700', color: '#FF7043' }}>
                  {PLANS.CONNECT.price}
                </Text>
                <Text style={{ fontSize: 12, color: '#999999', marginLeft: 2 }}>
                  {PLANS.CONNECT.period}
                </Text>
              </View>
              <Text style={{ fontSize: 12, color: '#4CAF93', fontWeight: '600', marginTop: 6 }}>
                {PLANS.CONNECT.trial}
              </Text>
            </View>

            <View style={{ gap: 8, marginBottom: 16 }}>
              {PLANS.CONNECT.features.map((feature, i) => (
                <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Ionicons name="checkmark" size={14} color="#4CAF93" />
                  <Text style={{ fontSize: 12, color: '#555555' }}>{feature}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              onPress={() => handleSelectPlan('CONNECT')}
              style={{
                backgroundColor: '#FF7043',
                borderRadius: 8,
                paddingVertical: 10,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 13, fontWeight: '600', color: '#FFFFFF' }}>
                {PLANS.CONNECT.cta}
              </Text>
            </TouchableOpacity>
          </View>

          {/* FAMILY_PLUS Plan */}
          <View
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: 16,
              borderWidth: 2,
              borderColor: selectedPlan === 'FAMILY_PLUS' ? '#FF7043' : '#F0E8E5',
            }}
          >
            <View style={{ marginBottom: 12 }}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#222222' }}>
                {PLANS.FAMILY_PLUS.name}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4 }}>
                <Text style={{ fontSize: 24, fontWeight: '700', color: '#FF7043' }}>
                  {PLANS.FAMILY_PLUS.price}
                </Text>
                <Text style={{ fontSize: 12, color: '#999999', marginLeft: 2 }}>
                  {PLANS.FAMILY_PLUS.period}
                </Text>
              </View>
              <Text style={{ fontSize: 12, color: '#4CAF93', fontWeight: '600', marginTop: 6 }}>
                {PLANS.FAMILY_PLUS.trial}
              </Text>
            </View>

            <View style={{ gap: 8, marginBottom: 16 }}>
              {PLANS.FAMILY_PLUS.features.map((feature, i) => (
                <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Ionicons name="checkmark" size={14} color="#4CAF93" />
                  <Text style={{ fontSize: 12, color: '#555555' }}>{feature}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              onPress={() => handleSelectPlan('FAMILY_PLUS')}
              style={{
                backgroundColor: selectedPlan === 'FAMILY_PLUS' ? '#FF7043' : '#FFFFFF',
                borderRadius: 8,
                paddingVertical: 10,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#FF7043',
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: '600',
                  color: selectedPlan === 'FAMILY_PLUS' ? '#FFFFFF' : '#FF7043',
                }}
              >
                {PLANS.FAMILY_PLUS.cta}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Info */}
        <View
          style={{
            backgroundColor: '#E9F6EC',
            borderRadius: 12,
            padding: 12,
            borderLeftWidth: 3,
            borderLeftColor: '#4CAF93',
          }}
        >
          <Text style={{ fontSize: 12, color: '#4CAF93', fontWeight: '500', lineHeight: 16 }}>
            ℹ️ You can upgrade, downgrade, or cancel anytime from Settings
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
