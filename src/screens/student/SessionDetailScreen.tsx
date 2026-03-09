import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useData } from "../../context/DataContext";

interface Props {
  route: any;
}

export const SessionDetailScreen: React.FC<Props> = ({ route }) => {
  const { sessions } = useData();
  const { sessionId } = route.params;

  const session = sessions.find((s) => s.id === sessionId);

  if (!session) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Session not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.topic}>{session.topic}</Text>
          <View style={styles.dateBadge}>
            <Text style={styles.dateText}>{session.date}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.summaryTitle}>Summary</Text>
        <Text style={styles.summaryText}>{session.summary}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  content: {
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 16,
    color: "#EF4444",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#1F2937",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  topic: {
    flex: 1,
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginRight: 12,
  },
  dateBadge: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  dateText: {
    color: "#4F46E5",
    fontSize: 12,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginVertical: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 12,
  },
  summaryText: {
    fontSize: 16,
    color: "#4B5563",
    lineHeight: 26,
  },
});
