import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice.js";
import markAsImportantReducer from "./importantSlice.js";
export const store = configureStore({
  reducer: { counter: counterReducer, markAsImportant: markAsImportantReducer },
});
