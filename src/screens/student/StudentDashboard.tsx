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

  // If a studentId is passed via params (from Mentor view), use it. Otherwise use logged-in user.
  const targetStudentId = route.params?.studentId || user?.id;
  const isViewingSelf = targetStudentId === user?.id;

  useLayoutEffect(() => {
    if (isViewingSelf) {
      navigation.setOptions({
        headerRight: () => (
          <TouchableOpacity onPress={logout} style={styles.logoutButton}>
            <Text style={styles.logoutText}>Logout</Text>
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
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
  },
  header: {
    padding: 24,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EAEAEA",
  },
  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  listContainer: {
    paddingVertical: 8,
  },
  emptyContainer: {
    padding: 32,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
  },
  logoutButton: {
    marginRight: 16,
  },
  logoutText: {
    color: "#FF3B30",
    fontSize: 16,
    fontWeight: "500",
  },
});
