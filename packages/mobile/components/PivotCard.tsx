import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../lib/ThemeContext';
import { F, TS, GRID } from '../lib/theme';
import { Btn } from './Btn';
import type { PivotSuggestion } from '../lib/types';

interface PivotCardProps {
  index: number;
  pivot: PivotSuggestion;
  onSimulate?: () => void;
}

export function PivotCard({ index, pivot, onSimulate }: PivotCardProps) {
  const { theme } = useTheme();

  return (
    <View style={{ paddingVertical: GRID.gap }}>
      <Text
        style={{
          fontFamily: F.mono,
          fontSize: TS.label,
          color: theme.text.secondary,
          letterSpacing: 3,
          textTransform: 'uppercase',
          marginBottom: 12,
        }}
      >
        PIVOT {String(index + 1).padStart(2, '0')}
      </Text>

      <Text
        style={{
          fontFamily: F.serif,
          fontSize: TS.title,
          color: theme.text.primary,
          marginBottom: 12,
        }}
      >
        "{pivot.title}"
      </Text>

      <Text
        style={{
          fontFamily: F.mono,
          fontSize: TS.small,
          color: theme.text.primary,
          lineHeight: 22,
          marginBottom: 16,
        }}
      >
        {pivot.description}
      </Text>

      <View style={{ flexDirection: 'row', marginBottom: 4 }}>
        <Text
          style={{
            fontFamily: F.mono,
            fontSize: TS.label,
            color: theme.text.secondary,
            letterSpacing: 2,
            width: 90,
          }}
        >
          TARGETS
        </Text>
        <Text
          style={{
            fontFamily: F.mono,
            fontSize: TS.label,
            color: theme.text.secondary,
            marginRight: 8,
          }}
        >
          →
        </Text>
        <Text
          style={{
            fontFamily: F.mono,
            fontSize: TS.small,
            color: theme.text.primary,
            flex: 1,
          }}
        >
          {pivot.targetAudience}
        </Text>
      </View>

      <View style={{ flexDirection: 'row', marginBottom: 16 }}>
        <Text
          style={{
            fontFamily: F.mono,
            fontSize: TS.label,
            color: theme.text.secondary,
            letterSpacing: 2,
            width: 90,
          }}
        >
          TRADEOFF
        </Text>
        <Text
          style={{
            fontFamily: F.mono,
            fontSize: TS.label,
            color: theme.text.secondary,
            marginRight: 8,
          }}
        >
          →
        </Text>
        <Text
          style={{
            fontFamily: F.mono,
            fontSize: TS.small,
            color: theme.text.primary,
            flex: 1,
          }}
        >
          {pivot.tradeoff}
        </Text>
      </View>

      {onSimulate && (
        <Btn label="simulate this pivot" variant="ghost" onPress={onSimulate} />
      )}
    </View>
  );
}
