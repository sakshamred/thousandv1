import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../lib/ThemeContext';
import { useSimulation } from '../../lib/SimulationContext';
import { F, TS, GRID } from '../../lib/theme';
import { PivotCard } from '../../components/PivotCard';
import { Label } from '../../components/Label';
import { generatePivots } from '../../lib/api';
import { getApiKey } from '../../lib/storage';
import type { PivotSuggestion } from '../../lib/types';

export default function PivotsScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { currentIdea, currentResult, setCurrentIdea } = useSimulation();
  const [pivots, setPivots] = useState<PivotSuggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const apiKey = await getApiKey();
        if (!apiKey || !currentResult) return;
        const data = await generatePivots(currentIdea, currentResult.report, apiKey);
        setPivots(data);
      } catch (e: any) {
        setError(e.message || 'failed to generate pivots.');
      }
      setLoading(false);
    };
    load();
  }, []);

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
            pivots
          </Text>
          <Label style={{ marginBottom: GRID.section }}>
            3 ways to reshape this idea
          </Label>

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
                generating pivots...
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
          ) : (
            pivots.map((pivot, i) => (
              <React.Fragment key={i}>
                <PivotCard
                  index={i}
                  pivot={pivot}
                  onSimulate={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                    setCurrentIdea(`${pivot.title}: ${pivot.description}`);
                    router.replace('/simulate');
                  }}
                />
                {i < pivots.length - 1 && (
                  <View style={{ height: 1, backgroundColor: theme.line }} />
                )}
              </React.Fragment>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
