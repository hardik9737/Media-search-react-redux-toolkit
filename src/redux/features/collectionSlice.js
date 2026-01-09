import { createSlice } from "@reduxjs/toolkit";
import { toast, Zoom } from "react-toastify";

const initialState = {
  items: JSON.parse(localStorage.getItem("collection")) || [],
};

export const collectionSlice = createSlice({
  name: "collection",
  initialState,
  reducers: {
    addCollection: (state, action) => {
      const alreadyExists = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (!alreadyExists) {
        state.items.push(action.payload);

        // ✅ Save to localStorage
        localStorage.setItem("collection", JSON.stringify(state.items));
      }
    },

    removeCollection: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );

      // ✅ Save to localStorage
      localStorage.setItem("collection", JSON.stringify(state.items));
    },

    clearCollection: (state) => {
      state.items = [];
      localStorage.removeItem("collection");
    },

    addedToast: () => {
      toast.success("Added to Collection", {
        position: "top-center",
        autoClose: 3000,
        theme: "dark",
        transition: Zoom,
      });
    },

    removeToast: () => {
      toast.error("Removed from Collection", {
        position: "top-center",
        autoClose: 3000,
        theme: "dark",
        transition: Zoom,
      });
    },
  },
});

export const {
  addCollection,
  removeCollection,
  clearCollection,
  addedToast,
  removeToast,
} = collectionSlice.actions;

export default collectionSlice.reducer;
