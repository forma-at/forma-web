import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MembershipWithTeacherData, MembershipWithSchoolData } from '../types/Membership';

type MembershipWithData = MembershipWithTeacherData | MembershipWithSchoolData;

interface MembershipsState {
  // Memberships of the logged in user
  memberships: MembershipWithData[];
}

const initialState: MembershipsState = {
  memberships: [],
};

const membershipsSlice = createSlice({
  name: 'memberships',
  initialState,
  reducers: {
    set: (state, action: PayloadAction<{ memberships: MembershipWithData[] }>) => {
      state.memberships = action.payload.memberships;
    },
    add: (state, action: PayloadAction<{ membership: MembershipWithData }>) => {
      state.memberships = [...state.memberships, action.payload.membership];
    },
    update: (state, action: PayloadAction<{ membership: MembershipWithData }>) => {
      const { membership } = action.payload;
      state.memberships = state.memberships.map((m) => (m.id === membership.id ? membership : m));
    },
    delete: (state, action: PayloadAction<{ membershipId: string }>) => {
      const { membershipId } = action.payload;
      state.memberships = state.memberships.filter((m) => m.id !== membershipId);
    },
    reset: (state) => {
      state.memberships = [];
    },
  },
});

export const membershipsActions = membershipsSlice.actions;

export const membershipsReducer = membershipsSlice.reducer;
