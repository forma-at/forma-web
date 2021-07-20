import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Teacher } from '../types/Teacher';

interface TeacherState {
  // Is the logged in user a teacher
  isTeacherAccount: boolean;
  // Is the teacher setup process finished
  isSetupFinished: boolean;
  // Data of the teacher account
  teacher: Teacher | null;
}

const initialState: TeacherState = {
  isTeacherAccount: false,
  isSetupFinished: false,
  teacher: null,
};

const teacherSlice = createSlice({
  name: 'teacher',
  initialState,
  reducers: {
    init: (state, action: PayloadAction<{ teacher?: Teacher }>) => {
      state.isTeacherAccount = true;
      if (action.payload.teacher) {
        state.isSetupFinished = true;
        state.teacher = action.payload.teacher;
      }
    },
    update: (state, action: PayloadAction<{ teacher: Teacher }>) => {
      state.teacher = action.payload.teacher;
    },
    reset: (state) => {
      state.isTeacherAccount = false;
      state.isSetupFinished = false;
      state.teacher = null;
    },
  },
});

export const teacherActions = teacherSlice.actions;

export const teacherReducer = teacherSlice.reducer;
