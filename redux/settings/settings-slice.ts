import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface initialState {
  moodNotification: boolean;
}

const initialState: initialState = {
  moodNotification: true,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setMoodNotification: (state, action: PayloadAction<boolean>) => {
      state.moodNotification = action.payload;
    },
  },
});

export const { setMoodNotification } = settingsSlice.actions;
export default settingsSlice.reducer;
