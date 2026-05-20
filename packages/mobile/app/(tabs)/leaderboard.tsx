import React, { useState, useCallback } from 'react';
import { View, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect } from 'expo-router';
import { useTheme } from '../../lib/ThemeContext';
import { F, TS, GRID } from '../../lib/theme';
import { Label } from '../../components/Label';
import { getHistory } from '../../lib/storage';

interface LeaderboardEntry {
  rank: number;
  category: string;
  retention: number;
  fans: number;
  rageQuits: number;
}

export default function LeaderboardScreen() {
  const { theme } = useTheme();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [userBest, setUserBest] = useState<number>(0);
  const [userRank, setUserRank] = useState<number>(0);

  useFocusEffect(
    useCallback(() => {
      loadLeaderboard();
    }, [])
  );

  const loadLeaderboard = async () => {
    // Build leaderboard from local history (no Supabase)
    const history = await getHistory();
    const all: LeaderboardEntry[] = history
      .filter((h) => h.result?.stats?.retention != null)
      .map((h, i) => ({
        rank: 0,
        category: h.result?.report?.category ?? 'other',
        retention: h.result.stats.retention,
        fans: h.result.stats.fans,
        rageQuits: h.result.stats.rageQuits,
      }))
      .sort((a, b) => b.retention - a.retention);

    all.forEach((e, i) => (e.rank = i + 1));

    // Add some demo entries if none exist
    if (all.length === 0) {
      const demo: LeaderboardEntry[] = [
        { rank: 1, category: 'dev-tools', retention: 94, fans: 42, rageQuits: 8 },
        { rank: 2, category: 'social', retention: 88, fans: 35, rageQuits: 15 },
        { rank: 3, category: 'productivity', retention: 81, fans: 28, rageQuits: 22 },
        { rank: 4, category: 'health', retention: 76, fans: 24, rageQuits: 31 },
        { rank: 5, category: 'finance', retention: 71, fans: 19, rageQuits: 38 },
        { rank: 6, category: 'education', retention: 65, fans: 16, rageQuits: 44 },
        { rank: 7, category: 'entertainment', retention: 58, fans: 12, rageQuits: 52 },
      ];
      setEntries(demo);
      setUserBest(0);
      setUserRank(0);
      return;
    }

    setEntries(all);
    setUserBest(all[0]?.retention ?? 0);
    setUserRank(1);
  };

  const maxRetention = entries.length > 0 ? entries[0].retention : 100;

  const renderBar = (retention: number) => {
    const barLen = Math.round((retention / maxRetention) * 24);
    return '█'.repeat(barLen);
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.bg }}
      edges={['top', 'left', 'right']}
    >
      <StatusBar style={theme.statusBar === 'light-content' ? 'light' : 'dark'} />
      <View style={{ flex: 1, paddingHorizontal: GRID.ph, paddingTop: GRID.pt }}>
        <Text
          style={{
            fontFamily: F.serif,
            fontSize: TS.large,
            color: theme.text.primary,
            letterSpacing: -2,
            marginBottom: 4,
          }}
        >
          leaderboard
        </Text>
        <Label style={{ marginBottom: GRID.section }}>top ideas this week</Label>

        <FlatList
          data={entries}
          keyExtractor={(_, i) => i.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                borderBottomWidth: 1,
                borderBottomColor: theme.line,
              }}
            >
              {/* Rank */}
              <Text
                style={{
                  fontFamily: F.mono,
                  fontSize: TS.label,
                  color: theme.text.secondary,
                  width: 28,
                }}
              >
                {String(item.rank).padStart(2, '0')}
              </Text>

              {/* Category */}
              <Text
                style={{
                  fontFamily: F.mono,
                  fontSize: 13,
                  color: theme.text.primary,
                  width: 100,
                }}
              >
                {item.category}
              </Text>

              {/* Percentage */}
              <Text
                style={{
                  fontFamily: F.serif,
                  fontSize: 20,
                  color: theme.text.primary,
                  width: 50,
                  textAlign: 'right',
                }}
              >
                {item.retention}%
              </Text>

              {/* Bar */}
              <Text
                style={{
                  fontFamily: F.mono,
                  fontSize: TS.small,
                  color: theme.text.primary,
                  marginLeft: 12,
                  flex: 1,
                }}
              >
                {renderBar(item.retention)}
              </Text>
            </View>
          )}
          ListFooterComponent={
            userBest > 0 ? (
              <View style={{ paddingTop: GRID.gap, paddingBottom: GRID.section }}>
                <View style={{ height: 1, backgroundColor: theme.line, marginBottom: 16 }} />
                <Text
                  style={{
                    fontFamily: F.mono,
                    fontSize: TS.small,
                    color: theme.text.secondary,
                  }}
                >
                  your best: {userBest}% — ranked #{userRank} this week
                </Text>
              </View>
            ) : (
              <View style={{ paddingTop: GRID.gap, paddingBottom: GRID.section }}>
                <View style={{ height: 1, backgroundColor: theme.line, marginBottom: 16 }} />
                <Text
                  style={{
                    fontFamily: F.mono,
                    fontSize: TS.small,
                    color: theme.text.tertiary,
                  }}
                >
                  run a simulation to appear on the board.
                </Text>
              </View>
            )
          }
        />
      </View>
    </SafeAreaView>
  );
}
