import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  total: 0,
};

export const importantSlice = createSlice({
  name: "markAsImportant",
  initialState,
  reducers: {
    markedAsImportant: (state, action) => {
      const exists = state.items.find((item) => item.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
        state.total = state.items.length;
      }
    },
    unMark: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      state.total = state.items.length;
    },
    removeTodo: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      state.total = state.items.length;
    },
  },
});

// Action creators are generated for each case reducer function
export const { markedAsImportant, unMark, removeTodo } = importantSlice.actions;

export default importantSlice.reducer;
