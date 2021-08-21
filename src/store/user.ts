import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import storage from '../utils/storage';
import { User, UserType } from '../types/User';
import { School } from '../types/School';
import { Teacher } from '../types/Teacher';

interface UserState {
  // JWT token of the logged in user.
  token: string | null;
  // Personal data of the logged in user.
  user: User | null;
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
      state.isLoggedIn = true;
    },
    update: (state, action: PayloadAction<{ user: User; school: School; teacher: Teacher; }>) => {
      state.user = action.payload.user;
      if (!state.isLoggedIn) state.isLoggedIn = true;
      if (action.payload.user.type === UserType.school) {
        state.isSetupFinished = !!action.payload.school;
        state.isSchoolAccount = true;
        state.isTeacherAccount = false;
      }
      if (action.payload.user.type === UserType.teacher) {
        state.isSetupFinished = !!action.payload.teacher;
        state.isSchoolAccount = false;
        state.isTeacherAccount = true;
      }
    },
    reset: (state) => {
      storage.del(storage.BEARER_TOKEN);
      state.token = null;
      state.user = null;
      state.isLoggedIn = false;
      state.isSetupFinished = false;
      state.isSchoolAccount = false;
      state.isTeacherAccount = false;
    },
  },
});

export const userActions = userSlice.actions;

export const userReducer = userSlice.reducer;
