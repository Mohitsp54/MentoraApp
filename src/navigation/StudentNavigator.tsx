import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StudentDashboard } from "../screens/student/StudentDashboard";
import { LessonDetailScreen } from "../screens/student/LessonDetailScreen";
import { SessionDetailScreen } from "../screens/student/SessionDetailScreen";

export type StudentStackParamList = {
  StudentDashboard: { studentId?: string; studentName?: string };
  LessonDetail: { lessonId: string; lessonTitle: string };
  SessionDetail: { sessionId: string; sessionTopic: string };
};

const Stack = createNativeStackNavigator<StudentStackParamList>();

export const StudentNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="StudentDashboard"
        component={StudentDashboard}
        options={({ route }) => ({
          title: route.params?.studentName
            ? `${route.params.studentName}'s Lessons`
            : "My Lessons",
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
