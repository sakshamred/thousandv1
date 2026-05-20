import React, { useEffect, useRef } from 'react';
import { View, Text, Animated as RNAnimated, Dimensions } from 'react-native';
import { useTheme } from '../lib/ThemeContext';
import { F, TS } from '../lib/theme';

const TICKER_ITEMS = [
  '+1 signup',
  'rage quit @user_441',
  'shared the link',
  '+3 signups',
  'churned @209',
  'told a friend',
  '+2 signups',
  'bookmarked',
  'rage quit @user_88',
  'shared on twitter',
  '+5 signups',
  'uninstalled @312',
  'invited 3 friends',
];

export function TickerBar() {
  const { theme } = useTheme();
  const scrollX = useRef(new RNAnimated.Value(0)).current;
  const screenWidth = Dimensions.get('window').width;
  const content = TICKER_ITEMS.join('   ·   ');
  const contentWidth = content.length * 6.5; // approximate

  useEffect(() => {
    const anim = RNAnimated.loop(
      RNAnimated.timing(scrollX, {
        toValue: -contentWidth,
        duration: contentWidth * 40,
        useNativeDriver: true,
      })
    );
    anim.start();
    return () => anim.stop();
  }, []);

  return (
    <View
      style={{
        height: 32,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: theme.line,
        overflow: 'hidden',
        justifyContent: 'center',
      }}
    >
      <RNAnimated.View
        style={{
          flexDirection: 'row',
          transform: [{ translateX: scrollX }],
        }}
      >
        <Text
          style={{
            fontFamily: F.mono,
            fontSize: TS.label,
            color: theme.text.secondary,
            letterSpacing: 1,
          }}
        >
          {content}   ·   {content}
        </Text>
      </RNAnimated.View>
    </View>
  );
}
