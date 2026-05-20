import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../lib/ThemeContext';
import { useSimulation } from '../../lib/SimulationContext';
import { F, TS, GRID } from '../../lib/theme';
import { RetentionRing } from '../../components/RetentionRing';
import { Label } from '../../components/Label';
import { Btn } from '../../components/Btn';
import { ShareCard } from '../../components/ShareCard';
import { getInitials, formatDate } from '../../lib/format';

export default function ReportScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { currentIdea, currentResult } = useSimulation();

  if (!currentResult) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} edges={['top', 'left', 'right']}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontFamily: F.mono, fontSize: TS.small, color: theme.text.tertiary }}>
            no report data.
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

  const { stats, report, personas } = currentResult;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} edges={['top', 'left', 'right']}>
      <StatusBar style={theme.statusBar === 'light-content' ? 'light' : 'dark'} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 60 }}
      >
        {/* Back button */}
        <Pressable
          onPress={() => router.back()}
          style={{ paddingHorizontal: GRID.ph, paddingTop: GRID.pt - 20 }}
        >
          <Text style={{ fontFamily: F.mono, fontSize: TS.small, color: theme.text.secondary }}>
            ← back
          </Text>
        </Pressable>

        <View style={{ paddingHorizontal: GRID.ph, paddingTop: GRID.gap }}>
          {/* Header */}
          <Label style={{ marginBottom: 8 }}>launch report</Label>
          <Text
            style={{
              fontFamily: F.serifItal,
              fontSize: 18,
              color: theme.text.primary,
              lineHeight: 26,
              marginBottom: 4,
            }}
          >
            "{currentIdea}"
          </Text>
          <Text
            style={{
              fontFamily: F.mono,
              fontSize: TS.micro,
              color: theme.text.tertiary,
              marginBottom: GRID.section,
            }}
          >
            {formatDate(Date.now())} · {personas.length} personas simulated
          </Text>

          {/* Retention Ring */}
          <View style={{ alignItems: 'center', marginBottom: GRID.section }}>
            <RetentionRing percent={stats.retention} />
            <Label style={{ marginTop: 12 }}>retention score</Label>
          </View>

          {/* Verdict */}
          <View style={{ marginBottom: GRID.section }}>
            <View style={{ height: 1, backgroundColor: theme.line, marginBottom: 24 }} />
            <Text
              style={{
                fontFamily: F.serifReg,
                fontSize: 22,
                color: theme.text.primary,
                lineHeight: 34,
                paddingHorizontal: 4,
              }}
            >
              "{report.verdict}"
            </Text>
            <View style={{ height: 1, backgroundColor: theme.line, marginTop: 24 }} />
          </View>

          {/* Persona Grid */}
          <Label style={{ marginBottom: GRID.tight }}>personas</Label>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: GRID.section,
            }}
          >
            {personas.map((p) => {
              const s = theme.sentiment[p.sentiment];
              return (
                <Pressable
                  key={p.id}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    router.push(`/persona/${p.id}`);
                  }}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    borderWidth: 1,
                    borderColor: s.text,
                    backgroundColor: s.bg,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ fontFamily: F.monoBold, fontSize: TS.micro, color: s.text }}>
                    {getInitials(p.name)}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* What Landed */}
          <Label style={{ marginBottom: GRID.tight }}>what landed</Label>
          {report.landed.map((item, i) => (
            <Text
              key={i}
              style={{
                fontFamily: F.mono,
                fontSize: TS.small,
                color: theme.text.primary,
                lineHeight: 22,
                marginBottom: 4,
              }}
            >
              — {item}
            </Text>
          ))}

          <View style={{ height: GRID.gap }} />

          {/* What Killed It */}
          <Label style={{ marginBottom: GRID.tight }}>what killed it</Label>
          {report.killed.map((item, i) => (
            <Text
              key={i}
              style={{
                fontFamily: F.mono,
                fontSize: TS.small,
                color: theme.text.primary,
                lineHeight: 22,
                marginBottom: 4,
              }}
            >
              — {item}
            </Text>
          ))}

          <View style={{ height: GRID.gap }} />

          {/* Who Gets It */}
          <Label style={{ marginBottom: GRID.tight }}>who gets it</Label>
          {report.getsIt.map((item, i) => (
            <Text
              key={i}
              style={{
                fontFamily: F.mono,
                fontSize: TS.small,
                color: theme.text.primary,
                lineHeight: 22,
                marginBottom: 4,
              }}
            >
              — {item}
            </Text>
          ))}

          <View style={{ height: GRID.gap }} />

          {/* Who Bounced */}
          <Label style={{ marginBottom: GRID.tight }}>who bounced</Label>
          {report.bounced.map((item, i) => (
            <Text
              key={i}
              style={{
                fontFamily: F.mono,
                fontSize: TS.small,
                color: theme.text.primary,
                lineHeight: 22,
                marginBottom: 4,
              }}
            >
              — {item}
            </Text>
          ))}

          <View style={{ height: GRID.section }} />

          {/* Action buttons 2x2 */}
          <View style={{ gap: GRID.tight }}>
            <View style={{ flexDirection: 'row', gap: GRID.tight }}>
              <View style={{ flex: 1 }}>
                <Btn
                  label="chat with personas"
                  variant="secondary"
                  onPress={() => {
                    if (personas.length > 0) router.push(`/persona/${personas[0].id}`);
                  }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Btn
                  label="see pivots"
                  variant="secondary"
                  onPress={() => router.push('/report/pivots')}
                />
              </View>
            </View>
            <View style={{ flexDirection: 'row', gap: GRID.tight }}>
              <View style={{ flex: 1 }}>
                <Btn
                  label="market size"
                  variant="ghost"
                  onPress={() => router.push('/report/market')}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Btn
                  label="headlines"
                  variant="ghost"
                  onPress={() => router.push('/report/headline')}
                />
              </View>
            </View>
          </View>

          <View style={{ height: GRID.section }} />

          {/* Share card */}
          <ShareCard idea={currentIdea} result={currentResult} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
