import { useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "../../ui/ThemedText";

export default function Stats() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.sheet}>
      <ThemedText style={styles.title}>Stats</ThemedText>
      <ThemedText muted style={styles.mono} numberOfLines={1}>
        {id}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    padding: 24,
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
  mono: {
    fontFamily: "monospace",
    fontSize: 13,
  },
});
