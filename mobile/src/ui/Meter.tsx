import { StyleSheet, View } from "react-native";
import { colors } from "./theme";
import { ThemedText } from "./ThemedText";

export function Meter({
  label,
  value,
  fraction,
}: {
  label: string;
  value: string;
  fraction: number;
}) {
  const filled = Math.min(Math.max(fraction, 0), 1);

  return (
    <View style={styles.meter}>
      <View style={styles.row}>
        <ThemedText muted>{label}</ThemedText>
        <ThemedText style={styles.value}>{value}</ThemedText>
      </View>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: `${filled * 100}%` },
            filled >= 0.9 && styles.high,
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  meter: { gap: 8 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  value: {
    fontVariant: ["tabular-nums"],
    fontWeight: "600",
  },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  high: { backgroundColor: colors.danger },
});
