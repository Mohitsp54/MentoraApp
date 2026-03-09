export type Role = "parent" | "student" | "mentor";

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: Role;
}

export interface Student extends User {
  role: "student";
  dateOfBirth: string;
  parentId?: string;
  mentorId?: string;
}

export interface Parent extends User {
  role: "parent";
}

export interface Mentor extends User {
  role: "mentor";
}

export interface Session {
  id: string;
  lessonId: string;
  date: string;
  topic: string;
  summary: string;
}

export interface Lesson {
  id: string;
  studentId: string;
  subject: string;
  title: string;
}
