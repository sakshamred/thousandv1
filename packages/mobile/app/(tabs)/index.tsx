import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../lib/ThemeContext';
import { useSimulation } from '../../lib/SimulationContext';
import { F, TS, GRID } from '../../lib/theme';
import { ThemeSwitcher } from '../../components/ThemeSwitcher';
import { Btn } from '../../components/Btn';
import { getApiKey } from '../../lib/storage';

export default function HomeScreen() {
  const { theme } = useTheme();
  const { setCurrentIdea } = useSimulation();
  const [idea, setIdea] = useState('');
  const [duration, setDuration] = useState<number | null>(null);
  const [hasKey, setHasKey] = useState(false);
  const router = useRouter();

  useEffect(() => {
    getApiKey().then((k) => setHasKey(!!k));
  }, []);

  const handleSimulate = async () => {
    if (!idea.trim()) return;
    if (!hasKey) {
      router.push('/(tabs)/setup');
      return;
    }
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setCurrentIdea(idea.trim());
    router.push('/simulate');
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.bg }}
      edges={['top', 'left', 'right']}
    >
      <StatusBar style={theme.statusBar === 'light-content' ? 'light' : 'dark'} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View
          style={{
            flex: 1,
            paddingHorizontal: GRID.ph,
            paddingTop: GRID.pt,
            paddingBottom: 32,
            justifyContent: 'space-between',
          }}
        >
          {/* Top row */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}
          >
            <Text
              style={{
                fontFamily: F.serif,
                fontSize: TS.hero,
                color: theme.text.primary,
                letterSpacing: -4,
                lineHeight: 88,
              }}
            >
              1000
            </Text>
            <View style={{ alignItems: 'flex-end', gap: 12, paddingTop: 8 }}>
              <ThemeSwitcher />
            </View>
          </View>

          {/* Input */}
          <View style={{ flex: 1, justifyContent: 'center', paddingVertical: 40 }}>
            <TextInput
              value={idea}
              onChangeText={setIdea}
              placeholder="what are you building?"
              placeholderTextColor={theme.text.ghost}
              multiline
              style={{
                fontFamily: F.mono,
                fontSize: 18,
                color: theme.text.primary,
                lineHeight: 28,
              }}
            />
            {idea.length > 0 && (
              <Text
                style={{
                  fontFamily: F.mono,
                  fontSize: TS.micro,
                  color: theme.text.tertiary,
                  marginTop: 12,
                }}
              >
                {idea.length} chars
              </Text>
            )}
          </View>

          {/* Duration + simulate */}
          <View>
            {/* Duration row */}
            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 20 }}>
              {[25, 45, 60, 90].map((d) => (
                <Pressable
                  key={d}
                  onPress={() => setDuration(duration === d ? null : d)}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderWidth: 1,
                    borderColor: duration === d ? theme.text.primary : theme.line,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: F.mono,
                      fontSize: TS.micro,
                      color: duration === d ? theme.text.primary : theme.text.secondary,
                      letterSpacing: 1,
                    }}
                  >
                    {d}m
                  </Text>
                </Pressable>
              ))}
              <Pressable
                onPress={() => setDuration(null)}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderWidth: 1,
                  borderColor: duration === null ? theme.text.primary : theme.line,
                }}
              >
                <Text
                  style={{
                    fontFamily: F.mono,
                    fontSize: TS.micro,
                    color: duration === null ? theme.text.primary : theme.text.secondary,
                    letterSpacing: 1,
                  }}
                >
                  open
                </Text>
              </Pressable>
            </View>

            <Btn
              label="simulate 1000 users"
              variant="secondary"
              disabled={!idea.trim()}
              onPress={handleSimulate}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
