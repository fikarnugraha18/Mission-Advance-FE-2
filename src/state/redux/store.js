import { configureStore } from "@reduxjs/toolkit";
import continueReducer from "./continueSlice";

export const store = configureStore({
  reducer: {
    continue: continueReducer,
  },
});
