import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch as reduxUseDispatch, useSelector as reduxUseSelector } from 'react-redux';
import { schoolReducer } from './school';
import { teacherReducer } from './teacher';
import { userReducer } from './user';

export const store = configureStore({
  reducer: {
    school: schoolReducer,
    teacher: teacherReducer,
    user: userReducer,
  },
});

type AppDispatch = typeof store.dispatch;
export const useDispatch = () => reduxUseDispatch<AppDispatch>();

type RootState = ReturnType<typeof store.getState>;
export const useSelector: TypedUseSelectorHook<RootState> = reduxUseSelector;
