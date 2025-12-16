// store.js

import { configureStore } from '@reduxjs/toolkit';
import nodesReducer from './nodesSlice';

export const store = configureStore({
  reducer: {
    nodes: nodesReducer,
  },
  // Disable serializable check if necessary for React Flow objects, 
  // though generally good to keep. React Flow objects should be serializable.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // React Flow might put non-serializable things in state? Usually ok, but being safe.
    }),
});
