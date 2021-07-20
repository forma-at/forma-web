import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import storage from '../utils/storage';
import { User } from '../types/User';

interface UserState {
  // Personal data of the logged in user.
  user: User | null;
  // JWT token of the logged in user.
  token: string | null;
}

const initialState: UserState = {
  user: null,
  token: storage.get(storage.BEARER_TOKEN),
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ token: string; rememberMe: boolean; }>) => {
      if (action.payload.rememberMe) {
        storage.set(storage.BEARER_TOKEN, action.payload.token);
      }
      state.token = action.payload.token;
    },
    logout: (state) => {
      storage.del(storage.BEARER_TOKEN);
      state.token = null;
      state.user = null;
    },
    update: (state, action: PayloadAction<{ user: User; }>) => {
      state.user = action.payload.user;
    },
  },
});

export const userActions = userSlice.actions;

export const userReducer = userSlice.reducer;
