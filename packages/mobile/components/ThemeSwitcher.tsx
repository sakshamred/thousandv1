import React from 'react';
import { View, Pressable, Text } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../lib/ThemeContext';
import { F, TS, type ThemeKey } from '../lib/theme';

const options: { key: ThemeKey; label: string; color: string }[] = [
  { key: 'black', label: 'B', color: '#F5F2ED' },
  { key: 'white', label: 'W', color: '#0A0A0A' },
  { key: 'red', label: 'R', color: '#E82020' },
];

export function ThemeSwitcher() {
  const { themeKey, theme, setThemeKey } = useTheme();

  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {options.map((o) => {
        const active = themeKey === o.key;
        return (
          <Pressable
            key={o.key}
            onPress={() => {
              Haptics.selectionAsync();
              setThemeKey(o.key);
            }}
            style={{
              width: 28,
              height: 28,
              borderWidth: 1,
              borderColor: active ? theme.text.primary : theme.line,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              style={{
                fontFamily: F.monoBold,
                fontSize: TS.micro,
                color: active ? theme.text.primary : theme.text.tertiary,
              }}
            >
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
