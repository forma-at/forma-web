import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Teacher } from '../types/Teacher';

interface TeacherState {
  // Is the logged in user a teacher
  isTeacherAccount: boolean;
  // Is the teacher setup process finished
  isTeacherSetUp: boolean;
  // Data of the teacher account
  teacher: Teacher | null;
}

const initialState: TeacherState = {
  isTeacherAccount: false,
  isTeacherSetUp: false,
  teacher: null,
};

const teacherSlice = createSlice({
  name: 'teacher',
  initialState,
  reducers: {},
});

export const teacherActions = teacherSlice.actions;

export const teacherReducer = teacherSlice.reducer;
