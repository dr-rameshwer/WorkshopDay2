// import create function from zustand
import { create } from "zustand";

// create store
export const useStore = create((set) => ({
  // global state
  user: null, // initially no user

  // function to update user
  setUser: (userData) => set({ user: userData }),
}));
