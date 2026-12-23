import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { Inter_800ExtraBold } from '@expo-google-fonts/inter/800ExtraBold';
import { focusManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppState } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Unreachable } from '../components/Unreachable';
import { SessionProvider, useSession } from '../context/session';
import { colors, fonts } from '../theme';

export { ErrorBoundary } from '../components/ErrorBoundary';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({
  defaultOptions: {
    // Every screen shows its error with a "Try again" button, also when the phone is offline.
    queries: { retry: false, networkMode: 'always', staleTime: 30000 },
    mutations: { networkMode: 'always' },
  },
});

const screenOptions = {
  headerStyle: { backgroundColor: colors.page },
  headerTintColor: colors.text,
  headerTitleStyle: { fontFamily: fonts.bold, fontSize: 19 },
  headerShadowVisible: false,
  headerBackButtonDisplayMode: 'minimal',
  contentStyle: { backgroundColor: colors.page },
};

// The signed-out screens have their title on the card.
const cardScreen = { title: '', headerStyle: { backgroundColor: colors.welcome }, contentStyle: { backgroundColor: colors.welcome } };

function Navigator() {
  const { status } = useSession();
  const [fontsLoaded, fontError] = useFonts({ Inter_400Regular, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold });
  const ready = status !== 'loading' && (fontsLoaded || fontError);

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  if (!ready) return null;
  if (status === 'unreachable') return <Unreachable />;

  return (
    <Stack screenOptions={screenOptions}>
      <Stack.Protected guard={status === 'in'} redirectTo="welcome">
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Back' }} />
        <Stack.Screen name="listing-form" options={{ title: 'Your listing' }} />
        <Stack.Screen name="change-name" options={{ title: 'Change your name' }} />
        <Stack.Screen name="change-password" options={{ title: 'Change your password' }} />
        <Stack.Screen name="delete-account" options={{ title: 'Delete your account' }} />
      </Stack.Protected>
      <Stack.Protected guard={status === 'out'} redirectTo="(tabs)">
        <Stack.Screen name="welcome" options={{ ...cardScreen, headerShown: false }} />
        <Stack.Screen name="sign-up" options={cardScreen} />
        <Stack.Screen name="verify" options={cardScreen} />
        <Stack.Screen name="sign-in" options={cardScreen} />
        <Stack.Screen name="forgot-password" options={cardScreen} />
        <Stack.Screen name="reset-password" options={cardScreen} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => focusManager.setFocused(state === 'active'));
    return () => subscription.remove();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <QueryClientProvider client={queryClient}>
        <SessionProvider>
          <Navigator />
        </SessionProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
