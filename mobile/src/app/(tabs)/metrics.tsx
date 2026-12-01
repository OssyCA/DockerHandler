import { FlatList, Pressable, StyleSheet } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import type { ContainerStatsSummary } from "../../api/types";
import { streamStatusText, useHubStream } from "../../api/useHubStream";
import { StatsMeters } from "../../ui/StatsMeters";
import { ErrorView, LoadingView } from "../../ui/StatusView";
import { ThemedText } from "../../ui/ThemedText";
import { colors } from "../../ui/theme";

export default function Metrics() {
  const router = useRouter();
  const [focused, setFocused] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setFocused(true);
      return () => setFocused(false);
    }, []),
  );

  const { data, status, problem, retry } = useHubStream<ContainerStatsSummary[]>(
    "StreamManagedContainerStats",
    undefined,
    focused,
  );

  if (problem) {
    return <ErrorView problem={problem} onRetry={retry} />;
  }

  if (data === null) {
    return <LoadingView />;
  }

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={data}
      ListHeaderComponent={<ThemedText muted>{streamStatusText[status]}</ThemedText>}
      ListEmptyComponent={<ThemedText muted>Inga hanterade containers kör.</ThemedText>}
      keyExtractor={(entry) => entry.id}
      renderItem={({ item }) => (
        <Pressable
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: "/stats/[id]",
              params: { id: item.id, name: item.name },
            })
          }
        >
          <ThemedText style={styles.name} numberOfLines={1}>
            {item.name}
          </ThemedText>
          <StatsMeters stats={item.stats} />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    gap: 10,
  },
  card: {
    gap: 14,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
});
