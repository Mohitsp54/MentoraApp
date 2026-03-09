import React from "react";
import { AuthProvider } from "./src/context/AuthContext";
import { DataProvider } from "./src/context/DataContext";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaProvider>
      <DataProvider>
        <AuthProvider>
          <AppNavigator />
        </AuthProvider>
      </DataProvider>
    </SafeAreaProvider>
  );
}
