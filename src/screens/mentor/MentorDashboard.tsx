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
import { MentorStackParamList } from "../../navigation/MentorNavigator";
import { ListItem } from "../../components/ListItem";

type MentorDashboardNavigationProp = NativeStackNavigationProp<
  MentorStackParamList,
  "MentorDashboard"
>;

interface Props {
  navigation: MentorDashboardNavigationProp;
}

export const MentorDashboard: React.FC<Props> = ({ navigation }) => {
  const { user, logout } = useAuth();
  const { getStudentsByMentor } = useData();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={logout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      ),
      headerStyle: {
        backgroundColor: "#FFFFFF",
      },
      headerShadowVisible: false,
    });
  }, [navigation, logout]);

  if (!user) return null;

  const assignedStudents = getStudentsByMentor(user.id);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {user.name} 🎓</Text>
        <Text style={styles.subtitle}>
          Select a student to view their lessons
        </Text>
      </View>

      <FlatList
        data={assignedStudents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <ListItem
            title={item.name}
            subtitle={item.email}
            onPress={() =>
              navigation.navigate("StudentDashboard", {
                studentId: item.id,
                studentName: item.name,
              })
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No students assigned yet.</Text>
            <Text style={styles.emptySubtext}>
              You will be assigned students soon.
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
