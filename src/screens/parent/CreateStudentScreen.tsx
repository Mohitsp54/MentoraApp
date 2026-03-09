import React, { useState } from "react";
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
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
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Input
          label="Name / Surname"
          placeholder="e.g. John Doe"
          value={name}
          onChangeText={setName}
        />

        <Input
          label="Email"
          placeholder="student@example.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Input
          label="Password"
          placeholder="Enter a secure password"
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

        <View style={styles.buttonContainer}>
          <Button title="Create Student" onPress={handleCreate} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  scrollContainer: {
    padding: 24,
  },
  buttonContainer: {
    marginTop: 32,
  },
});
