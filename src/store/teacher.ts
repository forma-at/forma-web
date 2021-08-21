import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Teacher } from '../types/Teacher';

interface TeacherState {
  // Data of the teacher account
  teacher: Teacher | null;
}

const initialState: TeacherState = {
  teacher: null,
};

const teacherSlice = createSlice({
  name: 'teacher',
  initialState,
  reducers: {
    update: (state, action: PayloadAction<{ teacher?: Teacher }>) => {
      if (action.payload.teacher) {
        state.teacher = action.payload.teacher;
      }
    },
    reset: (state) => {
      state.teacher = null;
    },
  },
});

export const teacherActions = teacherSlice.actions;

export const teacherReducer = teacherSlice.reducer;
