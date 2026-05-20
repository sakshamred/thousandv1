import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '../../lib/ThemeContext';
import { F, TS, GRID } from '../../lib/theme';
import { Btn } from '../../components/Btn';
import { Label } from '../../components/Label';
import { getApiKey, setApiKey, deleteApiKey } from '../../lib/storage';

export default function SetupScreen() {
  const { theme } = useTheme();
  const [key, setKey] = useState('');
  const [hasKey, setHasKey] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getApiKey().then((k) => {
      if (k) {
        setHasKey(true);
        setKey('sk-ant-•••••••••••••••');
      }
    });
  }, []);

  const handleSave = async () => {
    if (!key.trim() || key.startsWith('sk-ant-•')) return;
    await setApiKey(key.trim());
    setHasKey(true);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClear = () => {
    Alert.alert('Remove API Key', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          await deleteApiKey();
          setHasKey(false);
          setKey('');
        },
      },
    ]);
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.bg }}
      edges={['top', 'left', 'right']}
    >
      <StatusBar style={theme.statusBar === 'light-content' ? 'light' : 'dark'} />
      <View
        style={{
          flex: 1,
          paddingHorizontal: GRID.ph,
          paddingTop: GRID.pt,
          justifyContent: 'space-between',
        }}
      >
        <View>
          <Text
            style={{
              fontFamily: F.serif,
              fontSize: TS.hero,
              color: theme.text.primary,
              letterSpacing: -4,
              lineHeight: 88,
              marginBottom: GRID.section,
            }}
          >
            1000
          </Text>

          <Label style={{ marginBottom: GRID.gap }}>
            enter your anthropic api key.
          </Label>

          <TextInput
            value={key}
            onChangeText={(t) => {
              if (!key.startsWith('sk-ant-•')) {
                setKey(t);
              } else {
                setKey(t.replace('sk-ant-•••••••••••••••', ''));
              }
            }}
            onFocus={() => {
              if (key.startsWith('sk-ant-•')) setKey('');
            }}
            placeholder="sk-ant-..."
            placeholderTextColor={theme.text.ghost}
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={!key.startsWith('sk-ant-•')}
            style={{
              fontFamily: F.mono,
              fontSize: TS.body,
              color: theme.text.primary,
              borderBottomWidth: 1,
              borderBottomColor: theme.line,
              paddingVertical: 16,
              marginBottom: GRID.gap,
            }}
          />

          {saved && (
            <Text
              style={{
                fontFamily: F.mono,
                fontSize: TS.small,
                color: theme.sentiment.loved.text,
                marginBottom: GRID.gap,
              }}
            >
              key saved.
            </Text>
          )}

          <Btn
            label={hasKey ? 'update key' : 'continue'}
            variant="secondary"
            disabled={!key.trim() || key.startsWith('sk-ant-•')}
            onPress={handleSave}
          />

          {hasKey && (
            <View style={{ marginTop: GRID.gap }}>
              <Btn label="remove key" variant="ghost" onPress={handleClear} />
            </View>
          )}
        </View>

        <View style={{ paddingBottom: 32 }}>
          <Text
            style={{
              fontFamily: F.mono,
              fontSize: TS.micro,
              color: theme.text.tertiary,
              lineHeight: 16,
            }}
          >
            your key is stored only on this device.{'\n'}we never see it.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
