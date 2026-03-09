import React, { useState } from "react";
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Text,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ParentStackParamList } from "../../navigation/ParentNavigator";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";

type CreateStudentNavigationProp = NativeStackNavigationProp<
  ParentStackParamList,
  "CreateStudent"
>;

interface Props {
  navigation: CreateStudentNavigationProp;
}

export const CreateStudentScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAuth();
  const { addStudent } = useData();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // Just UI field
  const [dob, setDob] = useState("");

  const handleCreate = () => {
    if (!name || !email || !dob) {
      Alert.alert("Missing Fields", "Please fill out all required fields.");
      return;
    }

    if (user) {
      addStudent({
        name,
        email,
        role: "student",
        dateOfBirth: dob,
        parentId: user.id,
      });
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 88 : 0}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.header}>
            <Text style={styles.title}>New Student</Text>
            <Text style={styles.subtitle}>
              Enter details to create an account
            </Text>
          </View>

          <View style={styles.formCard}>
            <Input
              label="Student Name"
              placeholder="e.g. John Doe"
              value={name}
              onChangeText={setName}
            />

            <Input
              label="Student Email"
              placeholder="student@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Input
              label="Password"
              placeholder="Set a secure password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <Input
              label="Date of Birth"
              placeholder="YYYY-MM-DD"
              value={dob}
              onChangeText={setDob}
            />
          </View>

          <View style={styles.buttonContainer}>
            <Button title="Create Student Account" onPress={handleCreate} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContainer: {
    padding: 24,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "500",
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#1F2937",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  buttonContainer: {
    marginTop: 32,
    marginBottom: 40,
  },
});
