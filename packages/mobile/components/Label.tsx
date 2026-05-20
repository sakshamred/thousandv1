import React from 'react';
import { Text, type TextStyle } from 'react-native';
import { useTheme } from '../lib/ThemeContext';
import { F, TS } from '../lib/theme';

interface LabelProps {
  children: string;
  style?: TextStyle;
  color?: string;
}

export function Label({ children, style, color }: LabelProps) {
  const { theme } = useTheme();
  return (
    <Text
      style={[
        {
          fontFamily: F.mono,
          fontSize: TS.label,
          color: color ?? theme.text.secondary,
          letterSpacing: 3,
          textTransform: 'uppercase',
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
