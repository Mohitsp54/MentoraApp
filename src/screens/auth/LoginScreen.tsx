import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Image,
} from "react-native";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";

export const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading, error } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      return;
    }
    await login(email, password);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to your Mentora account</Text>
          </View>

          <View style={styles.formContainer}>
            <Input
              label="Email"
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              error={error ? " " : undefined}
            />

            <Input
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              error={error ? " " : undefined}
            />

            {error ? <Text style={styles.mainErrorText}>{error}</Text> : null}

            <View style={styles.forgotPasswordContainer}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </View>

            <Button
              title="Sign In"
              onPress={handleLogin}
              loading={isLoading}
              style={styles.loginButton}
            />
          </View>

          <View style={styles.mockInfo}>
            <Text style={styles.mockTitle}>Demo Accounts</Text>
            <View style={styles.mockRow}>
              <Text style={styles.mockRole}>Parent:</Text>
              <Text style={styles.mockCreds}>
                parent@test.com password: parent
              </Text>
            </View>
            <View style={styles.mockRow}>
              <Text style={styles.mockRole}>Student:</Text>
              <Text style={styles.mockCreds}>
                student@test.com password: student
              </Text>
            </View>
            <View style={styles.mockRow}>
              <Text style={styles.mockRole}>Mentor:</Text>
              <Text style={styles.mockCreds}>
                mentor@test.com password: mentor
              </Text>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: "center",
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "500",
  },
  formContainer: {
    marginBottom: 20,
  },
  forgotPasswordContainer: {
    alignItems: "flex-end",
    marginBottom: 32,
    marginTop: -4,
  },
  forgotPasswordText: {
    color: "#6366F1",
    fontSize: 14,
    fontWeight: "600",
  },
  loginButton: {
    marginTop: 8,
  },
  mainErrorText: {
    color: "#EF4444",
    fontSize: 14,
    marginTop: 4,
    marginBottom: 12,
    textAlign: "center",
    fontWeight: "500",
  },
  mockInfo: {
    marginTop: "auto",
    marginBottom: 40,
    padding: 20,
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  mockTitle: {
    fontWeight: "700",
    marginBottom: 12,
    color: "#4B5563",
    fontSize: 14,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  mockRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  mockRole: {
    color: "#6B7280",
    fontWeight: "600",
    fontSize: 13,
  },
  mockCreds: {
    color: "#111827",
    fontWeight: "500",
    fontSize: 13,
  },
});
