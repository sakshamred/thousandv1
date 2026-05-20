import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../lib/ThemeContext';
import { F, TS, GRID } from '../lib/theme';
import type { SimulationDNA } from '../lib/types';

interface IdeaDNAProps {
  dna: SimulationDNA;
}

const DNA_LABELS = ['PROBLEM', 'SOLUTION', 'NOVELTY', 'RISK'] as const;

export function IdeaDNA({ dna }: IdeaDNAProps) {
  const { theme } = useTheme();
  const values = [dna.problem, dna.solution, dna.novelty, dna.risk];

  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: GRID.tight,
      }}
    >
      {DNA_LABELS.map((label, i) => (
        <View
          key={label}
          style={{
            width: '48%',
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.line,
            padding: 14,
          }}
        >
          <Text
            style={{
              fontFamily: F.mono,
              fontSize: TS.label,
              color: theme.text.secondary,
              letterSpacing: 2,
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            {label}
          </Text>
          <Text
            style={{
              fontFamily: F.mono,
              fontSize: 13,
              color: theme.text.primary,
              lineHeight: 18,
            }}
          >
            {values[i]}
          </Text>
        </View>
      ))}
    </View>
  );
}
