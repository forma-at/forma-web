import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import storage from '../utils/storage';
import { User, UserType } from '../types/User';
import { School } from '../types/School';
import { Teacher } from '../types/Teacher';

interface UserState {
  // JWT token of the logged in user
  token: string | null;
  // Data of the logged in user
  user: User | null;
  // Data of the user's school account
  school: School | null;
  // Data of the user's teacher account
  teacher: Teacher | null;
  // Is the user logged in
  isLoggedIn: boolean;
  // Is the school/teacher setup completed
  isSetupFinished: boolean;
  // Is the user a school account
  isSchoolAccount: boolean;
  // Is the user a teacher account
  isTeacherAccount: boolean;
}

const initialState: UserState = {
  token: storage.get(storage.BEARER_TOKEN),
  user: null,
  school: null,
  teacher: null,
  isLoggedIn: false,
  isSetupFinished: false,
  isSchoolAccount: false,
  isTeacherAccount: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ token: string; rememberMe: boolean; }>) => {
      if (action.payload.rememberMe) storage.set(storage.BEARER_TOKEN, action.payload.token);
      state.token = action.payload.token;
    },
    init: (state, action: PayloadAction<{ user: User; school?: School; teacher?: Teacher; }>) => {
      state.user = action.payload.user;
      state.isLoggedIn = true;
      if (action.payload.user.type === UserType.school) {
        state.school = action.payload.school ?? null;
        state.isSetupFinished = !!action.payload.school;
        state.isSchoolAccount = true;
        state.isTeacherAccount = false;
        state.teacher = null;
      }
      if (action.payload.user.type === UserType.teacher) {
        state.teacher = action.payload.teacher ?? null;
        state.isSetupFinished = !!action.payload.teacher;
        state.isSchoolAccount = false;
        state.isTeacherAccount = true;
        state.school = null;
      }
    },
    updateUser: (state, action: PayloadAction<{ user: User }>) => {
      state.user = action.payload.user;
    },
    updateSchool: (state, action: PayloadAction<{ school: School }>) => {
      if (state.user?.type === UserType.school) {
        state.school = action.payload.school;
        state.isSetupFinished = true;
      }
    },
    updateTeacher: (state, action: PayloadAction<{ teacher: Teacher }>) => {
      if (state.user?.type === UserType.teacher) {
        state.teacher = action.payload.teacher;
        state.isSetupFinished = true;
      }
    },
    reset: (state) => {
      storage.del(storage.BEARER_TOKEN);
      state.token = null;
      state.user = null;
      state.school = null;
      state.teacher = null;
      state.isLoggedIn = false;
      state.isSetupFinished = false;
      state.isSchoolAccount = false;
      state.isTeacherAccount = false;
    },
  },
});

export const userActions = userSlice.actions;

export const userReducer = userSlice.reducer;
