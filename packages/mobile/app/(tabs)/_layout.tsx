import React from 'react';
import { Text } from 'react-native';
import { Tabs } from 'expo-router';
import { useTheme } from '../../lib/ThemeContext';
import { F, TS } from '../../lib/theme';

const tabs = [
  { name: 'index', label: '◎', title: 'simulate' },
  { name: 'history', label: '⊟', title: 'history' },
  { name: 'leaderboard', label: '⊤', title: 'top' },
  { name: 'setup', label: '◷', title: 'settings' },
];

export default function TabLayout() {
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.bg,
          borderTopWidth: 1,
          borderTopColor: theme.line,
          height: 72,
          paddingTop: 8,
        },
        tabBarActiveTintColor: theme.text.primary,
        tabBarInactiveTintColor: theme.text.tertiary,
        tabBarLabelStyle: {
          fontFamily: F.mono,
          fontSize: TS.micro,
          letterSpacing: 2,
          textTransform: 'uppercase',
          marginTop: 4,
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 18, color }}>{tab.label}</Text>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
