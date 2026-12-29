import { configureStore } from '@reduxjs/toolkit';
import dashboardReducer, { STORAGE_KEY } from './dashboardSlice';

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
  },
});

store.subscribe(() => {
  try {
    const { categories } = store.getState().dashboard;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
});
