import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useData } from "../../context/DataContext";

interface Props {
  route: any; // { params: { sessionId: string } }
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
    backgroundColor: "#F7F7F7",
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
    color: "#FF3B30",
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  topic: {
    flex: 1,
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginRight: 8,
  },
  dateBadge: {
    backgroundColor: "#E5F1FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  dateText: {
    color: "#007AFF",
    fontSize: 12,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#EAEAEA",
    marginVertical: 16,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 16,
    color: "#555",
    lineHeight: 24,
  },
});
