import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ToastTone = "success" | "info" | "error";

export interface Toast {
  id: number;
  text: string;
  tone: ToastTone;
}

interface UiState {
  toast: Toast | null;
  sidebarCollapsed: boolean;
}

const initialState: UiState = { toast: null, sidebarCollapsed: false };

let nextToastId = 1;

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    showToast: {
      reducer(state, action: PayloadAction<Toast>) {
        state.toast = action.payload;
      },
      prepare(text: string, tone: ToastTone = "success") {
        return { payload: { id: nextToastId++, text, tone } };
      },
    },
    dismissToast(state, action: PayloadAction<number>) {
      if (state.toast?.id === action.payload) state.toast = null;
    },
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
  },
});

export const { showToast, dismissToast, toggleSidebar } = uiSlice.actions;
export default uiSlice.reducer;
