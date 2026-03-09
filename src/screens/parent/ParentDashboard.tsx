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
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      ),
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
  footer: {
    padding: 16,
    backgroundColor: "#FFF",
    borderTopWidth: 1,
    borderTopColor: "#EAEAEA",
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
