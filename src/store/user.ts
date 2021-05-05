import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../types/User';
import { RootState } from './store';

export interface UserState {
  userId: string | null;
  token: string | null;
  user: User | null;
}

const initialState: UserState = {
  userId: null,
  token: null,
  user: null,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    test: (state) => {
      // State can be freely mutated
      state.token = '';
    },
    withPayload: (state, action: PayloadAction<number>) => {
      // action.payload is a number
    },
  },
});

export const { test, withPayload } = userSlice.actions;

export const selectUserId = (state: RootState) => state.user.userId;

export default userSlice.reducer;
