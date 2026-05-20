import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter, useFocusEffect } from 'expo-router';
import { useTheme } from '../../lib/ThemeContext';
import { useSimulation } from '../../lib/SimulationContext';
import { F, TS, GRID } from '../../lib/theme';
import { Label } from '../../components/Label';
import { getHistory, clearHistory, type HistoryEntry } from '../../lib/storage';
import { formatDate, truncate } from '../../lib/format';

export default function HistoryScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { setCurrentIdea, setCurrentResult, setCompareA, setCompareB } = useSimulation();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [compareMode, setCompareMode] = useState(false);
  const [selected, setSelected] = useState<HistoryEntry[]>([]);

  useFocusEffect(
    useCallback(() => {
      getHistory().then(setHistory);
    }, [])
  );

  const handleTap = (entry: HistoryEntry) => {
    if (compareMode) {
      if (selected.find((s) => s.id === entry.id)) {
        setSelected(selected.filter((s) => s.id !== entry.id));
      } else if (selected.length < 2) {
        const next = [...selected, entry];
        setSelected(next);
        if (next.length === 2) {
          setCompareA(next[0]);
          setCompareB(next[1]);
          setCompareMode(false);
          setSelected([]);
          router.push('/compare');
        }
      }
    } else {
      setCurrentIdea(entry.idea);
      setCurrentResult(entry.result);
      router.push(`/report/${entry.id}`);
    }
  };

  const handleLongPress = (entry: HistoryEntry) => {
    setCompareMode(true);
    setSelected([entry]);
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
            marginBottom: 8,
          }}
        >
          history
        </Text>

        {compareMode && (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            <Label>select two to compare</Label>
            <Pressable onPress={() => { setCompareMode(false); setSelected([]); }}>
              <Text style={{ fontFamily: F.mono, fontSize: TS.small, color: theme.text.secondary }}>
                cancel
              </Text>
            </Pressable>
          </View>
        )}

        {history.length === 0 ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text
              style={{
                fontFamily: F.mono,
                fontSize: TS.small,
                color: theme.text.tertiary,
              }}
            >
              no simulations yet.
            </Text>
          </View>
        ) : (
          <FlatList
            data={history}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isSelected = selected.find((s) => s.id === item.id);
              return (
                <Pressable
                  onPress={() => handleTap(item)}
                  onLongPress={() => handleLongPress(item)}
                  style={({ pressed }) => ({
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingVertical: 16,
                    borderBottomWidth: 1,
                    borderBottomColor: theme.line,
                    opacity: pressed ? 0.7 : 1,
                    backgroundColor: isSelected ? theme.surface : 'transparent',
                  })}
                >
                  <View style={{ flex: 1, marginRight: 12 }}>
                    <Text
                      style={{
                        fontFamily: F.mono,
                        fontSize: TS.small,
                        color: theme.text.primary,
                        lineHeight: 20,
                      }}
                      numberOfLines={2}
                    >
                      {truncate(item.idea, 60)}
                    </Text>
                    <Text
                      style={{
                        fontFamily: F.mono,
                        fontSize: TS.micro,
                        color: theme.text.tertiary,
                        marginTop: 4,
                      }}
                    >
                      {formatDate(item.timestamp)}
                    </Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text
                      style={{
                        fontFamily: F.serif,
                        fontSize: 20,
                        color: theme.text.primary,
                      }}
                    >
                      {item.result?.stats?.retention ?? '—'}%
                    </Text>
                    <Text
                      style={{
                        fontFamily: F.mono,
                        fontSize: TS.micro,
                        color: theme.text.secondary,
                      }}
                    >
                      →
                    </Text>
                  </View>
                </Pressable>
              );
            }}
            ListFooterComponent={
              history.length > 0 ? (
                <Pressable
                  onPress={() => {
                    Alert.alert('Clear History', 'Delete all simulation history?', [
                      { text: 'Cancel', style: 'cancel' },
                      {
                        text: 'Clear',
                        style: 'destructive',
                        onPress: async () => {
                          await clearHistory();
                          setHistory([]);
                        },
                      },
                    ]);
                  }}
                  style={{ paddingVertical: 24, alignItems: 'center' }}
                >
                  <Text
                    style={{
                      fontFamily: F.mono,
                      fontSize: TS.micro,
                      color: theme.text.tertiary,
                      letterSpacing: 2,
                      textTransform: 'uppercase',
                    }}
                  >
                    clear all
                  </Text>
                </Pressable>
              ) : null
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
