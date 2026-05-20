import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useTheme } from '../lib/ThemeContext';
import { F, TS } from '../lib/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface RetentionRingProps {
  percent: number;
  size?: number;
}

export function RetentionRing({ percent, size = 200 }: RetentionRingProps) {
  const { theme } = useTheme();
  const strokeWidth = 2;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(percent / 100, {
      duration: 1500,
      easing: Easing.out(Easing.expo),
    });
  }, [percent]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - progress.value),
  }));

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        {/* Background track */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={theme.line}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Animated arc */}
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={theme.text.primary}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          animatedProps={animatedProps}
          strokeLinecap="butt"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      {/* Center text */}
      <View
        style={{
          position: 'absolute',
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            fontFamily: F.serif,
            fontSize: 52,
            color: theme.text.primary,
          }}
        >
          {percent}%
        </Text>
      </View>
    </View>
  );
}
