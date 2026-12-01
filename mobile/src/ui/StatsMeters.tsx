import { StyleSheet, View } from "react-native";
import type { ContainerStats } from "../api/types";
import { Meter } from "./Meter";

export function StatsMeters({ stats }: { stats: ContainerStats }) {
  return (
    <View style={styles.meters}>
      <Meter
        label="CPU"
        value={`${stats.cpuPercent.toFixed(1)} %`}
        fraction={stats.cpuPercent / 100}
      />
      <Meter
        label="Minne"
        value={`${formatBytes(stats.memoryUsageBytes)} av ${formatBytes(stats.memoryLimitBytes)}`}
        fraction={
          stats.memoryLimitBytes > 0
            ? stats.memoryUsageBytes / stats.memoryLimitBytes
            : 0
        }
      />
    </View>
  );
}

function formatBytes(bytes: number) {
  const megabytes = bytes / 1024 / 1024;

  return megabytes >= 1024
    ? `${(megabytes / 1024).toFixed(1)} GB`
    : `${megabytes.toFixed(0)} MB`;
}

const styles = StyleSheet.create({
  meters: { gap: 16 },
});
