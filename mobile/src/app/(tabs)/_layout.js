import Feather from '@expo/vector-icons/Feather';
import { Tabs } from 'expo-router';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '../../components/Text';
import { colors, fonts } from '../../theme';

const MAX_LABEL_SCALE = 1.5;

const icon = (name) => function TabIcon({ color }) {
  return <Feather name={name} size={22} color={color} />;
};

function TabLabel({ color, children }) {
  return (
    <Text maxFontSizeMultiplier={MAX_LABEL_SCALE} numberOfLines={1} style={{ fontFamily: fonts.semibold, fontSize: 12, lineHeight: 18, color }}>
      {children}
    </Text>
  );
}

export default function TabsLayout() {
  const { bottom } = useSafeAreaInsets();
  const { fontScale } = useWindowDimensions();
  const labelHeight = 18 * Math.min(fontScale, MAX_LABEL_SCALE);
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: colors.soft,
        tabBarStyle: { height: 42 + labelHeight + bottom, paddingTop: 4, backgroundColor: colors.white, borderTopColor: colors.panelLine },
        tabBarLabel: TabLabel,
        tabBarHideOnKeyboard: true,
        sceneStyle: { backgroundColor: colors.page },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Search', tabBarIcon: icon('search') }} />
      <Tabs.Screen name="listing" options={{ title: 'My listing', tabBarIcon: icon('file-text') }} />
      <Tabs.Screen name="account" options={{ title: 'Account', tabBarIcon: icon('user') }} />
    </Tabs>
  );
}
