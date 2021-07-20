import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import storage from '../utils/storage';
import { User } from '../types/User';

interface UserState {
  // Is the user logged in
  isLoggedIn: boolean;
  // JWT token of the logged in user.
  token: string | null;
  // Personal data of the logged in user.
  user: User | null;
}

const initialState: UserState = {
  isLoggedIn: false,
  token: storage.get(storage.BEARER_TOKEN),
  user: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ token: string; rememberMe: boolean; }>) => {
      if (action.payload.rememberMe) {
        storage.set(storage.BEARER_TOKEN, action.payload.token);
      }
      state.isLoggedIn = true;
      state.token = action.payload.token;
    },
    logout: (state) => {
      storage.del(storage.BEARER_TOKEN);
      state.isLoggedIn = false;
      state.token = null;
      state.user = null;
    },
    update: (state, action: PayloadAction<{ user: User; }>) => {
      state.user = action.payload.user;
      if (!state.isLoggedIn) state.isLoggedIn = true;
    },
  },
});

export const userActions = userSlice.actions;

export const userReducer = userSlice.reducer;
