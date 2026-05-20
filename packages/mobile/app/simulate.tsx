import React, { useState, useEffect, useRef } from 'react';
import { View, Text, FlatList, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
  useDerivedValue,
  useAnimatedReaction,
  runOnJS,
} from 'react-native-reanimated';
import { useTheme } from '../lib/ThemeContext';
import { useSimulation } from '../lib/SimulationContext';
import { F, TS, GRID } from '../lib/theme';
import { IdeaDNA } from '../components/IdeaDNA';
import { StatBlock } from '../components/StatBlock';
import { PersonaCard } from '../components/PersonaCard';
import { TickerBar } from '../components/TickerBar';
import { Btn } from '../components/Btn';
import { Label } from '../components/Label';
import { runSimulation } from '../lib/api';
import { getApiKey } from '../lib/storage';
import type { SimulationResult } from '../lib/types';

type Phase = 'boot' | 'dna' | 'counter' | 'stats' | 'feed' | 'done' | 'error';

const BOOT_LINES = [
  'loading idea...',
  'parsing intent...',
  'generating 1000 users...',
  'distributing across demographics...',
  'launching simulation.',
];

export default function SimulateScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { currentIdea, setCurrentResult, saveResult } = useSimulation();
  const [phase, setPhase] = useState<Phase>('boot');
  const [bootText, setBootText] = useState('');
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [visiblePersonas, setVisiblePersonas] = useState(0);
  const [error, setError] = useState('');
  const [counterDisplay, setCounterDisplay] = useState('0');
  const [historyId, setHistoryId] = useState('');

  // Counter animation
  const counterVal = useSharedValue(0);

  // Boot typewriter
  useEffect(() => {
    let cancelled = false;
    let lineIdx = 0;
    let charIdx = 0;
    let current = '';

    const iv = setInterval(() => {
      if (cancelled) return;
      if (lineIdx >= BOOT_LINES.length) {
        clearInterval(iv);
        return;
      }
      const line = BOOT_LINES[lineIdx];
      if (charIdx < line.length) {
        current += line[charIdx];
        charIdx++;
        setBootText(
          BOOT_LINES.slice(0, lineIdx).join('\n') + (lineIdx > 0 ? '\n' : '') + current
        );
      } else {
        lineIdx++;
        charIdx = 0;
        current = '';
        if (lineIdx < BOOT_LINES.length) {
          setBootText(BOOT_LINES.slice(0, lineIdx).join('\n') + '\n');
        }
      }
    }, 32);

    return () => {
      cancelled = true;
      clearInterval(iv);
    };
  }, []);

  // Start simulation API call
  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      try {
        const apiKey = await getApiKey();
        if (!apiKey) {
          setError('no api key found. go to settings.');
          setPhase('error');
          return;
        }
        const data = await runSimulation(currentIdea, apiKey);
        if (cancelled) return;
        setResult(data);
        setCurrentResult(data);

        // Save to history
        const id = await saveResult(currentIdea, data);
        setHistoryId(id);

        // Phase transitions
        setTimeout(() => !cancelled && setPhase('dna'), 2000);
        setTimeout(() => !cancelled && setPhase('counter'), 4500);
        setTimeout(() => !cancelled && setPhase('stats'), 7000);
        setTimeout(() => !cancelled && setPhase('feed'), 8000);
        setTimeout(() => {
          if (!cancelled) {
            setPhase('done');
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          }
        }, 10000);
      } catch (e: any) {
        if (cancelled) return;
        setError(e.message || 'simulation failed.');
        setPhase('error');
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  // Counter animation when entering counter phase
  useEffect(() => {
    if (phase === 'counter') {
      counterVal.value = withTiming(1000, {
        duration: 2500,
        easing: Easing.out(Easing.expo),
      });
    }
  }, [phase]);

  // Track counter value on JS thread
  useEffect(() => {
    if (phase !== 'counter' && phase !== 'stats' && phase !== 'feed' && phase !== 'done') return;
    const iv = setInterval(() => {
      // We'll just show 1000 after the animation
    }, 50);

    // Simple approach: animate display via setTimeout
    if (phase === 'counter') {
      let start = Date.now();
      const duration = 2500;
      const tick = () => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        // expo easing approximation
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounterDisplay(Math.floor(eased * 1000).toString());
        if (progress < 1) requestAnimationFrame(tick);
      };
      tick();
    }

    return () => clearInterval(iv);
  }, [phase]);

  // Show personas one by one
  useEffect(() => {
    if (phase === 'feed' && result) {
      let idx = 0;
      const iv = setInterval(() => {
        idx++;
        setVisiblePersonas(idx);
        if (idx >= result.personas.length) clearInterval(iv);
      }, 180);
      return () => clearInterval(iv);
    }
  }, [phase, result]);

  // Phase-based fade animations
  const dnaOpacity = useSharedValue(0);
  const statsOpacity = useSharedValue(0);

  useEffect(() => {
    if (phase === 'dna') dnaOpacity.value = withTiming(1, { duration: 400 });
    if (phase === 'stats') statsOpacity.value = withTiming(1, { duration: 400 });
  }, [phase]);

  const dnaStyle = useAnimatedStyle(() => ({ opacity: dnaOpacity.value }));
  const statsStyle = useAnimatedStyle(() => ({ opacity: statsOpacity.value }));

  if (phase === 'error') {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} edges={['top', 'left', 'right']}>
        <StatusBar style={theme.statusBar === 'light-content' ? 'light' : 'dark'} />
        <View style={{ flex: 1, paddingHorizontal: GRID.ph, paddingTop: GRID.pt, justifyContent: 'center' }}>
          <Text style={{ fontFamily: F.mono, fontSize: TS.body, color: theme.sentiment.bounced.text, marginBottom: GRID.gap }}>
            {error}
          </Text>
          <Btn label="go back" variant="secondary" onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} edges={['top', 'left', 'right']}>
      <StatusBar style={theme.statusBar === 'light-content' ? 'light' : 'dark'} />
      <FlatList
        data={phase === 'feed' || phase === 'done' ? result?.personas.slice(0, visiblePersonas) ?? [] : []}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: GRID.ph, paddingBottom: 100 }}
        ListHeaderComponent={
          <View style={{ paddingTop: GRID.pt }}>
            {/* Boot Phase */}
            {(phase === 'boot' || !result) && (
              <View style={{ marginBottom: GRID.section }}>
                <Text
                  style={{
                    fontFamily: F.mono,
                    fontSize: 13,
                    color: theme.text.secondary,
                    lineHeight: 22,
                  }}
                >
                  {bootText}
                </Text>
                {!result && phase === 'boot' && (
                  <ActivityIndicator
                    color={theme.text.secondary}
                    style={{ marginTop: 20, alignSelf: 'flex-start' }}
                  />
                )}
              </View>
            )}

            {/* DNA Phase */}
            {result && (phase === 'dna' || phase === 'counter' || phase === 'stats' || phase === 'feed' || phase === 'done') && (
              <Animated.View style={[dnaStyle, { marginBottom: GRID.section }]}>
                <Label style={{ marginBottom: GRID.tight }}>idea dna</Label>
                <IdeaDNA dna={result.dna} />
              </Animated.View>
            )}

            {/* Counter Phase */}
            {(phase === 'counter' || phase === 'stats' || phase === 'feed' || phase === 'done') && (
              <View style={{ alignItems: 'center', marginBottom: GRID.section }}>
                <Text
                  style={{
                    fontFamily: F.serif,
                    fontSize: TS.hero,
                    color: theme.text.primary,
                    letterSpacing: -4,
                  }}
                >
                  {phase === 'counter' ? counterDisplay : '1000'}
                </Text>
                <Label>users reached</Label>
              </View>
            )}

            {/* Stats Phase */}
            {result && (phase === 'stats' || phase === 'feed' || phase === 'done') && (
              <Animated.View style={[statsStyle, { marginBottom: GRID.section }]}>
                <View style={{ flexDirection: 'row', gap: 4 }}>
                  <StatBlock label="retention" value={`${result.stats.retention}%`} />
                  <StatBlock label="rage quits" value={result.stats.rageQuits} />
                  <StatBlock label="fans" value={result.stats.fans} />
                  <StatBlock label="confused" value={result.stats.confused} />
                </View>
              </Animated.View>
            )}

            {/* Ticker */}
            {(phase === 'feed' || phase === 'done') && (
              <View style={{ marginBottom: GRID.gap, marginHorizontal: -GRID.ph }}>
                <TickerBar />
              </View>
            )}

            {/* Feed header */}
            {(phase === 'feed' || phase === 'done') && (
              <Label style={{ marginBottom: GRID.tight }}>live reactions</Label>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <PersonaCard
            persona={item}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push(`/persona/${item.id}`);
            }}
          />
        )}
        ListFooterComponent={
          phase === 'done' && result ? (
            <View style={{ paddingTop: GRID.section, gap: GRID.tight }}>
              <Btn
                label="see full report"
                variant="secondary"
                onPress={() => router.push(`/report/${historyId}`)}
              />
              <Btn
                label="chat with a persona"
                variant="ghost"
                onPress={() => {
                  if (result.personas.length > 0) {
                    router.push(`/persona/${result.personas[0].id}`);
                  }
                }}
              />
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}
