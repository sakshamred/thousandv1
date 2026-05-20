import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Dimensions,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from '../../lib/ThemeContext';
import { useSimulation } from '../../lib/SimulationContext';
import { F, TS, GRID } from '../../lib/theme';
import { Label } from '../../components/Label';
import { generateHeadlines } from '../../lib/api';
import { getApiKey } from '../../lib/storage';
import type { Headline } from '../../lib/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function HeadlineScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { currentIdea, currentResult } = useSimulation();
  const [headlines, setHeadlines] = useState<Headline[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const apiKey = await getApiKey();
        if (!apiKey || !currentResult) return;
        const data = await generateHeadlines(currentIdea, currentResult.report, apiKey);
        setHeadlines(data);
      } catch (e: any) {
        setError(e.message || 'failed to generate headlines.');
      }
      setLoading(false);
    };
    load();
  }, []);

  const handleCopy = async (text: string, idx: number) => {
    try {
      await Clipboard.setStringAsync(text);
      Haptics.selectionAsync();
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    } catch {}
  };

  const cardWidth = SCREEN_WIDTH - GRID.ph * 2;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} edges={['top', 'left', 'right']}>
      <StatusBar style={theme.statusBar === 'light-content' ? 'light' : 'dark'} />
      <View style={{ flex: 1 }}>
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
            headlines
          </Text>
          <Label>landing page copy</Label>
        </View>

        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator color={theme.text.secondary} />
            <Text
              style={{
                fontFamily: F.mono,
                fontSize: TS.small,
                color: theme.text.tertiary,
                marginTop: 12,
              }}
            >
              writing headlines...
            </Text>
          </View>
        ) : error ? (
          <View style={{ padding: GRID.ph }}>
            <Text
              style={{
                fontFamily: F.mono,
                fontSize: TS.small,
                color: theme.sentiment.bounced.text,
              }}
            >
              {error}
            </Text>
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            data={headlines}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, i) => i.toString()}
            contentContainerStyle={{ paddingVertical: GRID.section }}
            onMomentumScrollEnd={(e) => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
              setCurrentIndex(idx);
            }}
            renderItem={({ item, index }) => (
              <Pressable
                onPress={() => handleCopy(`${item.headline}\n${item.subheadline}`, index)}
                style={{
                  width: SCREEN_WIDTH,
                  paddingHorizontal: GRID.ph,
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    fontFamily: F.mono,
                    fontSize: TS.micro,
                    color: theme.text.tertiary,
                    letterSpacing: 2,
                    marginBottom: GRID.gap,
                  }}
                >
                  {String(index + 1).padStart(2, '0')} / {String(headlines.length).padStart(2, '0')}
                </Text>

                <Text
                  style={{
                    fontFamily: F.serifItal,
                    fontSize: 28,
                    color: theme.text.primary,
                    lineHeight: 38,
                    marginBottom: GRID.gap,
                  }}
                >
                  "{item.headline}"
                </Text>

                <Text
                  style={{
                    fontFamily: F.mono,
                    fontSize: TS.small,
                    color: theme.text.secondary,
                    lineHeight: 22,
                    marginBottom: GRID.section,
                  }}
                >
                  {item.subheadline}
                </Text>

                <View
                  style={{
                    borderWidth: 1,
                    borderColor: theme.text.primary,
                    paddingVertical: 14,
                    alignSelf: 'flex-start',
                    paddingHorizontal: 20,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: F.monoBold,
                      fontSize: TS.label,
                      color: theme.text.primary,
                      letterSpacing: 3,
                      textTransform: 'uppercase',
                    }}
                  >
                    {item.cta}
                  </Text>
                </View>

                {copiedIdx === index && (
                  <Text
                    style={{
                      fontFamily: F.mono,
                      fontSize: TS.micro,
                      color: theme.sentiment.loved.text,
                      marginTop: 12,
                    }}
                  >
                    copied to clipboard
                  </Text>
                )}
              </Pressable>
            )}
          />
        )}

        {/* Swipe indicator */}
        {headlines.length > 0 && (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              paddingBottom: 32,
              gap: 8,
            }}
          >
            <Text
              style={{
                fontFamily: F.mono,
                fontSize: TS.micro,
                color: theme.text.tertiary,
                letterSpacing: 2,
              }}
            >
              ← swipe →
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
