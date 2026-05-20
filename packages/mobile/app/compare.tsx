import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useTheme } from '../lib/ThemeContext';
import { useSimulation } from '../lib/SimulationContext';
import { F, TS, GRID } from '../lib/theme';
import { Label } from '../components/Label';
import { truncate } from '../lib/format';

export default function CompareScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { compareA, compareB } = useSimulation();

  if (!compareA || !compareB) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} edges={['top', 'left', 'right']}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontFamily: F.mono, fontSize: TS.small, color: theme.text.tertiary }}>
            select two simulations from history.
          </Text>
          <Pressable onPress={() => router.back()} style={{ marginTop: 20 }}>
            <Text style={{ fontFamily: F.mono, fontSize: TS.small, color: theme.text.primary }}>
              ← back
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const a = compareA.result;
  const b = compareB.result;
  const aWins = a.stats.retention > b.stats.retention;
  const diff = Math.abs(a.stats.retention - b.stats.retention);

  const CompareRow = ({
    label,
    valueA,
    valueB,
  }: {
    label: string;
    valueA: string | number;
    valueB: string | number;
  }) => (
    <View
      style={{
        flexDirection: 'row',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: theme.line,
      }}
    >
      <View style={{ flex: 1, alignItems: 'center' }}>
        <Text
          style={{
            fontFamily: F.serif,
            fontSize: TS.title,
            color: theme.text.primary,
            opacity: aWins ? 1 : 0.4,
          }}
        >
          {valueA}
        </Text>
      </View>
      <View style={{ width: 80, alignItems: 'center', justifyContent: 'center' }}>
        <Label>{label}</Label>
      </View>
      <View style={{ flex: 1, alignItems: 'center' }}>
        <Text
          style={{
            fontFamily: F.serif,
            fontSize: TS.title,
            color: theme.text.primary,
            opacity: !aWins ? 1 : 0.4,
          }}
        >
          {valueB}
        </Text>
      </View>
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
              marginBottom: GRID.section,
            }}
          >
            compare
          </Text>

          {/* Ideas */}
          <View
            style={{
              flexDirection: 'row',
              marginBottom: GRID.gap,
              gap: GRID.tight,
            }}
          >
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: F.mono,
                  fontSize: TS.small,
                  color: theme.text.primary,
                  opacity: aWins ? 1 : 0.4,
                  lineHeight: 20,
                }}
                numberOfLines={3}
              >
                {truncate(compareA.idea, 50)}
              </Text>
            </View>
            <View style={{ width: 40, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: F.mono, fontSize: TS.label, color: theme.text.tertiary }}>
                vs
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: F.mono,
                  fontSize: TS.small,
                  color: theme.text.primary,
                  opacity: !aWins ? 1 : 0.4,
                  lineHeight: 20,
                }}
                numberOfLines={3}
              >
                {truncate(compareB.idea, 50)}
              </Text>
            </View>
          </View>

          <View style={{ height: 1, backgroundColor: theme.line, marginBottom: GRID.gap }} />

          <CompareRow label="retention" valueA={`${a.stats.retention}%`} valueB={`${b.stats.retention}%`} />
          <CompareRow label="rage quits" valueA={a.stats.rageQuits} valueB={b.stats.rageQuits} />
          <CompareRow label="fans" valueA={a.stats.fans} valueB={b.stats.fans} />
          <CompareRow label="confused" valueA={a.stats.confused} valueB={b.stats.confused} />
          <CompareRow label="would pay" valueA={`${a.stats.wouldPay}%`} valueB={`${b.stats.wouldPay}%`} />

          {/* Verdicts */}
          <View style={{ flexDirection: 'row', gap: GRID.tight, marginTop: GRID.gap }}>
            <View style={{ flex: 1 }}>
              <Label style={{ marginBottom: 8 }}>verdict</Label>
              <Text
                style={{
                  fontFamily: F.serifReg,
                  fontSize: TS.small,
                  color: theme.text.primary,
                  opacity: aWins ? 1 : 0.4,
                  lineHeight: 20,
                }}
              >
                {a.report.verdict}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Label style={{ marginBottom: 8 }}>verdict</Label>
              <Text
                style={{
                  fontFamily: F.serifReg,
                  fontSize: TS.small,
                  color: theme.text.primary,
                  opacity: !aWins ? 1 : 0.4,
                  lineHeight: 20,
                }}
              >
                {b.report.verdict}
              </Text>
            </View>
          </View>

          {/* Winner */}
          <View
            style={{
              marginTop: GRID.section,
              paddingVertical: GRID.gap,
              borderTopWidth: 1,
              borderBottomWidth: 1,
              borderColor: theme.line,
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontFamily: F.serifReg,
                fontSize: TS.body,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              ← {aWins ? 'A' : 'B'} WINS (retention +{diff}%) →
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
