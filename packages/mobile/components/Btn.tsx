import React from 'react';
import { Pressable, Text } from 'react-native';
import { useTheme } from '../lib/ThemeContext';
import { F, TS } from '../lib/theme';

type BtnVariant = 'primary' | 'secondary' | 'ghost';

interface BtnProps {
  label: string;
  onPress: () => void;
  variant?: BtnVariant;
  disabled?: boolean;
}

export function Btn({ label, onPress, variant = 'secondary', disabled }: BtnProps) {
  const { theme } = useTheme();
  const style = disabled ? theme.button.ghost : theme.button[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => ({
        borderWidth: 1,
        borderColor: style.border,
        backgroundColor: style.bg,
        paddingVertical: 18,
        opacity: pressed ? 0.65 : disabled ? 0.4 : 1,
      })}
    >
      <Text
        style={{
          fontFamily: F.monoBold,
          fontSize: TS.label,
          color: style.text,
          letterSpacing: 4,
          textTransform: 'uppercase',
          textAlign: 'center',
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
