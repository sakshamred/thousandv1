import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  useFonts,
  EBGaramond_400Regular,
  EBGaramond_400Regular_Italic,
  EBGaramond_700Bold,
} from '@expo-google-fonts/eb-garamond';
import {
  GeistMono_400Regular,
  GeistMono_700Bold,
} from '@expo-google-fonts/geist-mono';
import * as SplashScreen from 'expo-splash-screen';
import { ThemeProvider, useTheme } from '../lib/ThemeContext';
import { SimulationProvider } from '../lib/SimulationContext';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function InnerLayout() {
  const { theme } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.bg },
        animation: 'fade',
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="simulate" options={{ gestureEnabled: false }} />
      <Stack.Screen name="report/[id]" />
      <Stack.Screen name="report/pivots" />
      <Stack.Screen name="report/market" />
      <Stack.Screen name="report/headline" />
      <Stack.Screen name="persona/[id]" />
      <Stack.Screen name="compare" />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    EBGaramond_400Regular,
    EBGaramond_400Regular_Italic,
    EBGaramond_700Bold,
    GeistMono_400Regular,
    GeistMono_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <SimulationProvider>
            <InnerLayout />
          </SimulationProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
