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
import { ParentStackParamList } from "../../navigation/ParentNavigator";
import { ListItem } from "../../components/ListItem";
import { Button } from "../../components/Button";

type ParentDashboardNavigationProp = NativeStackNavigationProp<
  ParentStackParamList,
  "ParentDashboard"
>;

interface Props {
  navigation: ParentDashboardNavigationProp;
}

export const ParentDashboard: React.FC<Props> = ({ navigation }) => {
  const { user, logout } = useAuth();
  const { getStudentsByParent } = useData();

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

  const myStudents = getStudentsByParent(user.id);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {user.name} 👋</Text>
        <Text style={styles.subtitle}>Here are your students</Text>
      </View>

      <FlatList
        data={myStudents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <ListItem
            title={item.name}
            subtitle={`Born: ${item.dateOfBirth}`}
            onPress={() => {
              navigation.navigate("StudentDashboard", {
                studentId: item.id,
                studentName: item.name,
              });
            }}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No students added yet.</Text>
            <Text style={styles.emptySubtext}>
              Add a student to get started!
            </Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <Button
          title="Add New Student"
          onPress={() => navigation.navigate("CreateStudent")}
        />
      </View>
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
  footer: {
    padding: 24,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingBottom: 40,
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
