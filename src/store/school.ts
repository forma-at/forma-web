import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { School } from '../types/School';

interface SchoolState {
  // Data of the school account
  school: School | null;
}

const initialState: SchoolState = {
  school: null,
};

const schoolSlice = createSlice({
  name: 'school',
  initialState,
  reducers: {
    update: (state, action: PayloadAction<{ school?: School }>) => {
      if (action.payload.school) {
        state.school = action.payload.school;
      }
    },
    reset: (state) => {
      state.school = null;
    },
  },
});

export const schoolActions = schoolSlice.actions;

export const schoolReducer = schoolSlice.reducer;
