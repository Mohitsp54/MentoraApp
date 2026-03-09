import { User, Student, Parent, Mentor, Session, Lesson } from "../types";

export const mockUsers: User[] = [
  {
    id: "1",
    name: "Parent User",
    email: "parent@test.com",
    password: "parent",
    role: "parent",
  },
  {
    id: "2",
    name: "Student ALice",
    email: "student@test.com",
    password: "student",
    role: "student",
  },
  {
    id: "3",
    name: "Mentor Bob",
    email: "mentor@test.com",
    password: "mentor",
    role: "mentor",
  },
];

export const mockStudents: Student[] = [
  {
    id: "2",
    name: "Student ALice",
    email: "student@test.com",
    role: "student",
    dateOfBirth: "2005-04-12",
    parentId: "1",
    mentorId: "3",
  },
  {
    id: "4",
    name: "Student Charlie",
    email: "charlie@test.com",
    role: "student",
    dateOfBirth: "2008-08-20",
    parentId: "1",
  },
];

export const mockLessons: Lesson[] = [
  {
    id: "l1",
    studentId: "2",
    subject: "Mathematics",
    title: "Algebra & Geometry",
  },
  { id: "l2", studentId: "2", subject: "Physics", title: "Mechanics" },
  { id: "l3", studentId: "4", subject: "English", title: "Literature Review" },
];

export const mockSessions: Session[] = [
  {
    id: "s1",
    lessonId: "l1",
    date: "March 15, 2026",
    topic: "Algebra Basics",
    summary: "Introduction to linear equations and solving for x.",
  },
  {
    id: "s2",
    lessonId: "l1",
    date: "March 22, 2026",
    topic: "Quadratic Equations",
    summary: "Using the quadratic formula and factoring.",
  },
  {
    id: "s3",
    lessonId: "l2",
    date: "March 16, 2026",
    topic: "Kinematics",
    summary: "Motion in one dimension, velocity, and acceleration.",
  },
];
