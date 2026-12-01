import { useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";
import type { ContainerStats } from "../../api/types";
import { streamStatusText, useHubStream } from "../../api/useHubStream";
import { StatsMeters } from "../../ui/StatsMeters";
import { ErrorView } from "../../ui/StatusView";
import { ThemedText } from "../../ui/ThemedText";

export default function Stats() {
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();
  const { data, status, problem, retry } = useHubStream<ContainerStats>(
    "StreamContainerStats",
    id,
  );

  if (problem) {
    return <ErrorView problem={problem} onRetry={retry} />;
  }

  return (
    <View style={styles.sheet}>
      <ThemedText style={styles.title} numberOfLines={1}>
        {name ?? id}
      </ThemedText>
      <ThemedText muted>{streamStatusText[status]}</ThemedText>
      {data && (
        <View style={styles.meters}>
          <StatsMeters stats={data} />
        </View>
      )}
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
  meters: {
    marginTop: 16,
  },
});
