import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { School } from '../types/School';

interface SchoolState {
  // Is the logged in user a school
  isSchoolAccount: boolean;
  // Is the school setup process finished
  isSchoolSetUp: boolean;
  // Data of the school account
  school: School | null;
}

const initialState: SchoolState = {
  isSchoolAccount: false,
  isSchoolSetUp: false,
  school: null,
};

const schoolSlice = createSlice({
  name: 'school',
  initialState,
  reducers: {
    init: (state, action: PayloadAction<{ school?: School }>) => {
      state.isSchoolAccount = true;
      if (action.payload.school) {
        state.isSchoolSetUp = true;
        state.school = action.payload.school;
      }
    },
    update: (state, action: PayloadAction<{ school: School }>) => {
      state.school = action.payload.school;
    },
    reset: (state) => {
      state.isSchoolAccount = false;
      state.isSchoolSetUp = false;
      state.school = null;
    },
  },
});

export const schoolActions = schoolSlice.actions;

export const schoolReducer = schoolSlice.reducer;
