import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useTheme } from '../../lib/ThemeContext';
import { useSimulation } from '../../lib/SimulationContext';
import { F, TS, GRID } from '../../lib/theme';
import { Label } from '../../components/Label';
import { generateMarketSize } from '../../lib/api';
import { getApiKey } from '../../lib/storage';
import type { MarketSize } from '../../lib/types';

export default function MarketScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { currentIdea, currentResult } = useSimulation();
  const [market, setMarket] = useState<MarketSize | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const apiKey = await getApiKey();
        if (!apiKey || !currentResult) return;
        const data = await generateMarketSize(currentIdea, currentResult.report, apiKey);
        setMarket(data);
      } catch (e: any) {
        setError(e.message || 'failed to estimate market size.');
      }
      setLoading(false);
    };
    load();
  }, []);

  const MarketRow = ({
    label,
    size,
    description,
  }: {
    label: string;
    size: string;
    description: string;
  }) => (
    <View style={{ marginBottom: GRID.gap }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 4,
        }}
      >
        <Label>{label}</Label>
        <Text
          style={{
            fontFamily: F.serif,
            fontSize: 32,
            color: theme.text.primary,
          }}
        >
          {size}
        </Text>
      </View>
      <Text
        style={{
          fontFamily: F.mono,
          fontSize: TS.small,
          color: theme.text.secondary,
          lineHeight: 20,
        }}
      >
        {description}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} edges={['top', 'left', 'right']}>
      <StatusBar style={theme.statusBar === 'light-content' ? 'light' : 'dark'} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 60 }}
      >
        {/* Back */}
        <Pressable
          onPress={() => router.back()}
          style={{ paddingHorizontal: GRID.ph, paddingTop: GRID.pt - 20 }}
        >
          <Text style={{ fontFamily: F.mono, fontSize: TS.small, color: theme.text.secondary }}>
            ← back
          </Text>
        </Pressable>

        <View style={{ paddingHorizontal: GRID.ph, paddingTop: GRID.gap }}>
          <Text
            style={{
              fontFamily: F.serif,
              fontSize: TS.large,
              color: theme.text.primary,
              letterSpacing: -2,
              marginBottom: 4,
            }}
          >
            market size
          </Text>
          <Label style={{ marginBottom: GRID.section }}>estimate</Label>

          {loading ? (
            <View style={{ paddingTop: 40 }}>
              <ActivityIndicator color={theme.text.secondary} />
              <Text
                style={{
                  fontFamily: F.mono,
                  fontSize: TS.small,
                  color: theme.text.tertiary,
                  textAlign: 'center',
                  marginTop: 12,
                }}
              >
                estimating market...
              </Text>
            </View>
          ) : error ? (
            <Text
              style={{
                fontFamily: F.mono,
                fontSize: TS.small,
                color: theme.sentiment.bounced.text,
              }}
            >
              {error}
            </Text>
          ) : market ? (
            <View>
              <MarketRow label="TAM" size={market.tam.size} description={market.tam.description} />
              <MarketRow label="SAM" size={market.sam.size} description={market.sam.description} />
              <MarketRow label="SOM" size={market.som.size} description={market.som.description} />

              <View style={{ height: 1, backgroundColor: theme.line, marginVertical: GRID.gap }} />

              <Text
                style={{
                  fontFamily: F.mono,
                  fontSize: TS.small,
                  color: theme.text.secondary,
                  marginBottom: 8,
                }}
              >
                confidence:{' '}
                <Text style={{ color: theme.text.primary }}>{market.confidence}</Text>
              </Text>

              <Text
                style={{
                  fontFamily: F.serifItal,
                  fontSize: TS.label,
                  color: theme.text.tertiary,
                  lineHeight: 16,
                }}
              >
                {market.note}
              </Text>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
