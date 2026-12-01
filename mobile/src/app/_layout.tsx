import { Stack } from "expo-router";
import { SettingsProvider } from "../settings/store";
import { colors } from "../ui/theme";

const sheet = {
  presentation: "formSheet" as const,
  sheetAllowedDetents: [0.6, 1],
  sheetCornerRadius: 24,
  headerShown: false,
  contentStyle: { backgroundColor: colors.card },
};

export default function RootLayout() {
  return (
    <SettingsProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="container/[id]" options={sheet} />
        <Stack.Screen name="stats/[id]" options={sheet} />
      </Stack>
    </SettingsProvider>
  );
}
