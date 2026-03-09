import React, { createContext, useState, useContext, ReactNode } from "react";
import { Student, Lesson, Session } from "../types";
import {
  mockStudents as initialStudents,
  mockLessons,
  mockSessions,
} from "../data/mockDatabase";

interface DataContextType {
  students: Student[];
  lessons: Lesson[];
  sessions: Session[];
  addStudent: (student: Omit<Student, "id">) => void;
  getStudentsByParent: (parentId: string) => Student[];
  getStudentsByMentor: (mentorId: string) => Student[];
  getLessonsByStudent: (studentId: string) => Lesson[];
  getSessionsByLesson: (lessonId: string) => Session[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [lessons] = useState<Lesson[]>(mockLessons);
  const [sessions] = useState<Session[]>(mockSessions);

  const addStudent = (studentData: Omit<Student, "id">) => {
    const newStudent: Student = {
      ...studentData,
      id: Math.random().toString(36).substr(2, 9), // Simple ID generation
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  const getStudentsByParent = (parentId: string) => {
    return students.filter((s) => s.parentId === parentId);
  };

  const getStudentsByMentor = (mentorId: string) => {
    return students.filter((s) => s.mentorId === mentorId);
  };

  const getLessonsByStudent = (studentId: string) => {
    return lessons.filter((l) => l.studentId === studentId);
  };

  const getSessionsByLesson = (lessonId: string) => {
    return sessions.filter((s) => s.lessonId === lessonId);
  };

  return (
    <DataContext.Provider
      value={{
        students,
        lessons,
        sessions,
        addStudent,
        getStudentsByParent,
        getStudentsByMentor,
        getLessonsByStudent,
        getSessionsByLesson,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};
