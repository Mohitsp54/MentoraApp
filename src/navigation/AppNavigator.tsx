import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import { AuthNavigator } from "./AuthNavigator";
import { ParentNavigator } from "./ParentNavigator";
import { StudentNavigator } from "./StudentNavigator";
import { MentorNavigator } from "./MentorNavigator";
import { ActivityIndicator, View } from "react-native";

export const AppNavigator = () => {
  const { user, isLoading } = useAuth();

  if (isLoading && !user) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {!user ? (
        <AuthNavigator />
      ) : user.role === "parent" ? (
        <ParentNavigator />
      ) : user.role === "student" ? (
        <StudentNavigator />
      ) : user.role === "mentor" ? (
        <MentorNavigator />
      ) : null}
    </NavigationContainer>
  );
};
