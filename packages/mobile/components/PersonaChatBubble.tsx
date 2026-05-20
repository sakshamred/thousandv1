import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../lib/ThemeContext';
import { F, TS } from '../lib/theme';

interface PersonaChatBubbleProps {
  text: string;
  isUser: boolean;
}

export function PersonaChatBubble({ text, isUser }: PersonaChatBubbleProps) {
  const { theme } = useTheme();

  return (
    <View
      style={{
        alignSelf: isUser ? 'flex-end' : 'flex-start',
        maxWidth: '80%',
        marginVertical: 4,
        backgroundColor: isUser ? theme.button.primary.bg : theme.surface,
        paddingHorizontal: 14,
        paddingVertical: 10,
      }}
    >
      <Text
        style={{
          fontFamily: F.mono,
          fontSize: TS.small,
          color: isUser ? theme.button.primary.text : theme.text.primary,
          lineHeight: 20,
        }}
      >
        {text}
      </Text>
    </View>
  );
}
