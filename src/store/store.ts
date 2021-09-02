import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch as reduxUseDispatch, useSelector as reduxUseSelector } from 'react-redux';
import { membershipsReducer } from './memberships';
import { userReducer } from './user';

export const store = configureStore({
  reducer: {
    memberships: membershipsReducer,
    user: userReducer,
  },
});

type AppDispatch = typeof store.dispatch;
export const useDispatch = () => reduxUseDispatch<AppDispatch>();

type RootState = ReturnType<typeof store.getState>;
export const useSelector: TypedUseSelectorHook<RootState> = reduxUseSelector;
