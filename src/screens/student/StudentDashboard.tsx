import React, { useLayoutEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { StudentStackParamList } from "../../navigation/StudentNavigator";
import { ListItem } from "../../components/ListItem";

type StudentDashboardNavigationProp = NativeStackNavigationProp<
  StudentStackParamList,
  "StudentDashboard"
>;

interface Props {
  navigation: StudentDashboardNavigationProp;
  route: any;
}

export const StudentDashboard: React.FC<Props> = ({ navigation, route }) => {
  const { user, logout } = useAuth();
  const { getLessonsByStudent } = useData();

  const targetStudentId = route.params?.studentId || user?.id;
  const isViewingSelf = targetStudentId === user?.id;

  useLayoutEffect(() => {
    if (isViewingSelf) {
      navigation.setOptions({
        headerRight: () => (
          <TouchableOpacity onPress={logout} style={styles.logoutButton}>
            <Text style={styles.logoutText}>Log out</Text>
          </TouchableOpacity>
        ),
      });
    }
  }, [navigation, logout, isViewingSelf]);

  if (!targetStudentId) return null;

  const lessons = getLessonsByStudent(targetStudentId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {isViewingSelf && user ? (
          <Text style={styles.greeting}>Hello, {user.name} 👋</Text>
        ) : null}
        <Text style={styles.subtitle}>Enrolled Lessons</Text>
      </View>

      <FlatList
        data={lessons}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <ListItem
            title={item.subject}
            subtitle={item.title}
            onPress={() =>
              navigation.navigate("LessonDetail", {
                lessonId: item.id,
                lessonTitle: item.subject,
              })
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No lessons found.</Text>
            <Text style={styles.emptySubtext}>
              You are not enrolled in any lessons yet.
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
  greeting: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 6,
    fontWeight: "500",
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
    fontSize: 18,
    fontWeight: "600",
    color: "#4B5563",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#9CA3AF",
  },
  logoutButton: {
    marginRight: 16,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  logoutText: {
    color: "#EF4444",
    fontSize: 15,
    fontWeight: "600",
  },
});
