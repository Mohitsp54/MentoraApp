import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MentorDashboard } from "../screens/mentor/MentorDashboard";
import { StudentDashboard } from "../screens/student/StudentDashboard";
import { LessonDetailScreen } from "../screens/student/LessonDetailScreen";
import { SessionDetailScreen } from "../screens/student/SessionDetailScreen";

export type MentorStackParamList = {
  MentorDashboard: undefined;
  StudentDashboard: { studentId: string; studentName: string };
  LessonDetail: { lessonId: string; lessonTitle: string };
  SessionDetail: { sessionId: string; sessionTopic: string };
};

const Stack = createNativeStackNavigator<MentorStackParamList>();

export const MentorNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MentorDashboard"
        component={MentorDashboard}
        options={{ title: "Mentor Dashboard" }}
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
