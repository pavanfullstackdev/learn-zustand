import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCounterStore = create((set) => ({
  counter: 0,
  inCrement: () => set((state) => ({ counter: state.counter + 1 })),
  deCrement: () => set((state) => ({ counter: state.counter - 1 })),
}));

export const useUserInfoStore = create(
  persist(
    (set) => ({
      username: "",
      password: "",
      isLoggedIn: false,
      setUserInfo: (payload) =>
        set({
          username: payload.username,
          password: payload.password,
          isLoggedIn: true,
        }),
      logout: () => set({ username: "", password: "", isLoggedIn: false }),
    }),
    {
      name: "user-info",
      getStorage: () => localStorage,
    }
  )
);
