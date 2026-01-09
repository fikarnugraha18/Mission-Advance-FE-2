import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  continueMovies: [],
};

const continueSlice = createSlice({
  name: "continue",
  initialState,
  reducers: {
    setContinueMovies: (state, action) => {
      state.continueMovies = action.payload;
    },
    addContinueMovie: (state, action) => {
      state.continueMovies.push(action.payload);
    },
    deleteContinueMovie: (state, action) => {
      state.continueMovies = state.continueMovies.filter(
        (m) => m.id !== action.payload
      );
    },
    updateContinueMovie: (state, action) => {
      const index = state.continueMovies.findIndex(
        (m) => m.id === action.payload.id
      );
      if (index !== -1) {
        state.continueMovies[index] = action.payload;
      }
    },
  },
});

export const {
  setContinueMovies,
  addContinueMovie,
  deleteContinueMovie,
  updateContinueMovie,
} = continueSlice.actions;

export default continueSlice.reducer;
