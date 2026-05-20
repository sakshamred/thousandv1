import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useTheme } from '../lib/ThemeContext';
import { F, TS, GRID } from '../lib/theme';
import { getInitials } from '../lib/format';
import type { Persona } from '../lib/types';

interface PersonaCardProps {
  persona: Persona;
  onPress?: () => void;
}

export function PersonaCard({ persona, onPress }: PersonaCardProps) {
  const { theme } = useTheme();
  const sentiment = theme.sentiment[persona.sentiment];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        gap: GRID.tight,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: theme.line,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      {/* Avatar */}
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          borderWidth: 1,
          borderColor: sentiment.text,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: sentiment.bg,
        }}
      >
        <Text
          style={{
            fontFamily: F.monoBold,
            fontSize: TS.micro,
            color: sentiment.text,
          }}
        >
          {getInitials(persona.name)}
        </Text>
      </View>

      {/* Content */}
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text
            style={{
              fontFamily: F.monoBold,
              fontSize: TS.small,
              color: theme.text.primary,
            }}
          >
            {persona.name}
          </Text>
          <View
            style={{
              backgroundColor: sentiment.bg,
              paddingHorizontal: 6,
              paddingVertical: 2,
            }}
          >
            <Text
              style={{
                fontFamily: F.mono,
                fontSize: TS.micro,
                color: sentiment.text,
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}
            >
              {persona.sentiment}
            </Text>
          </View>
        </View>
        <Text
          style={{
            fontFamily: F.mono,
            fontSize: TS.micro,
            color: theme.text.secondary,
            marginTop: 2,
          }}
        >
          {persona.role}
        </Text>
        <Text
          style={{
            fontFamily: F.mono,
            fontSize: TS.small,
            color: theme.text.primary,
            marginTop: 6,
            lineHeight: 20,
          }}
        >
          {persona.reaction}
        </Text>
      </View>
    </Pressable>
  );
}
