import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../lib/ThemeContext';
import { F, TS } from '../lib/theme';

interface StatBlockProps {
  label: string;
  value: string | number;
  suffix?: string;
}

export function StatBlock({ label, value, suffix }: StatBlockProps) {
  const { theme } = useTheme();
  return (
    <View style={{ flex: 1, alignItems: 'center' }}>
      <Text
        style={{
          fontFamily: F.serif,
          fontSize: TS.large,
          color: theme.text.primary,
          lineHeight: 44,
        }}
      >
        {value}{suffix}
      </Text>
      <Text
        style={{
          fontFamily: F.mono,
          fontSize: TS.label,
          color: theme.text.secondary,
          letterSpacing: 2,
          textTransform: 'uppercase',
          marginTop: 4,
        }}
      >
        {label}
      </Text>
    </View>
  );
}
