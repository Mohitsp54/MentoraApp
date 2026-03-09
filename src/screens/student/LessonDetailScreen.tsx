import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useData } from "../../context/DataContext";
import { StudentStackParamList } from "../../navigation/StudentNavigator";
import { ListItem } from "../../components/ListItem";

type LessonDetailNavigationProp = NativeStackNavigationProp<
  StudentStackParamList,
  "LessonDetail"
>;

interface Props {
  navigation: LessonDetailNavigationProp;
  route: any;
}

export const LessonDetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const { getSessionsByLesson } = useData();
  const { lessonId, lessonTitle } = route.params;

  const sessions = getSessionsByLesson(lessonId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{lessonTitle} Sessions</Text>
      </View>

      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item, index }) => (
          <ListItem
            title={`Session ${index + 1}: ${item.topic}`}
            subtitle={item.date}
            onPress={() =>
              navigation.navigate("SessionDetail", {
                sessionId: item.id,
                sessionTopic: item.topic,
              })
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No sessions found for this lesson.
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.3,
  },
  listContainer: {
    padding: 16,
  },
  emptyContainer: {
    padding: 32,
    alignItems: "center",
    marginTop: 40,
  },
  emptyText: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "500",
  },
});
