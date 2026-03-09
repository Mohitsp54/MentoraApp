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
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      ),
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
