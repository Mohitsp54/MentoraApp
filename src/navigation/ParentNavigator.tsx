import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ParentDashboard } from "../screens/parent/ParentDashboard";
import { CreateStudentScreen } from "../screens/parent/CreateStudentScreen";
import { StudentDashboard } from "../screens/student/StudentDashboard";
import { LessonDetailScreen } from "../screens/student/LessonDetailScreen";
import { SessionDetailScreen } from "../screens/student/SessionDetailScreen";

export type ParentStackParamList = {
  ParentDashboard: undefined;
  CreateStudent: undefined;
  StudentDashboard: { studentId: string; studentName: string };
  LessonDetail: { lessonId: string; lessonTitle: string };
  SessionDetail: { sessionId: string; sessionTopic: string };
};

const Stack = createNativeStackNavigator<ParentStackParamList>();

export const ParentNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ParentDashboard"
        component={ParentDashboard}
        options={{ title: "My Dashboard" }}
      />
      <Stack.Screen
        name="CreateStudent"
        component={CreateStudentScreen}
        options={{ title: "Create Student" }}
      />
      <Stack.Screen
        name="StudentDashboard"
        component={StudentDashboard}
        options={({ route }) => ({
          title: `${route.params.studentName}'s Lessons`,
        })}
      />
      <Stack.Screen
        name="LessonDetail"
        component={LessonDetailScreen}
        options={({ route }) => ({ title: route.params.lessonTitle })}
      />
      <Stack.Screen
        name="SessionDetail"
        component={SessionDetailScreen}
        options={{ title: "Session Details" }}
      />
    </Stack.Navigator>
  );
};
