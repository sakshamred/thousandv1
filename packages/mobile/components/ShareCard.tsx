import React, { useRef } from 'react';
import { View, Text } from 'react-native';
import ViewShot from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { useTheme } from '../lib/ThemeContext';
import { F, TS, GRID } from '../lib/theme';
import { Btn } from './Btn';
import type { SimulationResult } from '../lib/types';
import { truncate } from '../lib/format';

interface ShareCardProps {
  idea: string;
  result: SimulationResult;
}

export function ShareCard({ idea, result }: ShareCardProps) {
  const { theme, themeKey } = useTheme();
  const viewShotRef = useRef<ViewShot>(null);

  const handleShare = async () => {
    try {
      if (viewShotRef.current?.capture) {
        const uri = await viewShotRef.current.capture();
        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(uri);
        }
      }
    } catch (e) {
      console.error('Share failed:', e);
    }
  };

  return (
    <View>
      <ViewShot
        ref={viewShotRef}
        options={{ format: 'png', quality: 1 }}
        style={{
          backgroundColor: theme.bg,
          padding: GRID.ph,
          paddingVertical: 32,
        }}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 24,
          }}
        >
          <Text
            style={{
              fontFamily: F.serif,
              fontSize: TS.display,
              color: theme.text.primary,
              letterSpacing: -3,
            }}
          >
            1000
          </Text>
          <Text
            style={{
              fontFamily: F.mono,
              fontSize: TS.micro,
              color: theme.text.secondary,
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            {themeKey}
          </Text>
        </View>

        {/* Idea */}
        <Text
          style={{
            fontFamily: F.serifItal,
            fontSize: 18,
            color: theme.text.primary,
            lineHeight: 26,
            marginBottom: 24,
          }}
        >
          "{truncate(idea, 80)}"
        </Text>

        {/* Divider */}
        <View style={{ height: 1, backgroundColor: theme.line, marginBottom: 24 }} />

        {/* Stats */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 24,
          }}
        >
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Text style={{ fontFamily: F.serif, fontSize: 28, color: theme.text.primary }}>
              {result.stats.retention}%
            </Text>
            <Text
              style={{
                fontFamily: F.mono,
                fontSize: TS.micro,
                color: theme.text.secondary,
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              retention
            </Text>
          </View>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Text style={{ fontFamily: F.serif, fontSize: 28, color: theme.text.primary }}>
              {result.stats.rageQuits}
            </Text>
            <Text
              style={{
                fontFamily: F.mono,
                fontSize: TS.micro,
                color: theme.text.secondary,
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              rage quits
            </Text>
          </View>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <Text style={{ fontFamily: F.serif, fontSize: 28, color: theme.text.primary }}>
              {result.stats.fans}
            </Text>
            <Text
              style={{
                fontFamily: F.mono,
                fontSize: TS.micro,
                color: theme.text.secondary,
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              fans
            </Text>
          </View>
        </View>

        {/* Divider */}
        <View style={{ height: 1, backgroundColor: theme.line, marginBottom: 24 }} />

        {/* Verdict */}
        <Text
          style={{
            fontFamily: F.serifReg,
            fontSize: 16,
            color: theme.text.primary,
            lineHeight: 24,
            marginBottom: 24,
          }}
        >
          "{truncate(result.report.verdict, 100)}"
        </Text>

        {/* Footer */}
        <Text
          style={{
            fontFamily: F.mono,
            fontSize: TS.micro,
            color: theme.text.tertiary,
            letterSpacing: 2,
          }}
        >
          1000.app
        </Text>
      </ViewShot>

      <View style={{ paddingHorizontal: GRID.ph, marginTop: 12 }}>
        <Btn label="share results" variant="secondary" onPress={handleShare} />
      </View>
    </View>
  );
}
