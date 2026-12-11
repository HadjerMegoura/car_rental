import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./slices/authSlice";
import { carsApi } from "./carsAPI";
import { clientsApi } from "./clientsApi";
import { usersApi } from "./usersAPI";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    [carsApi.reducerPath]: carsApi.reducer,
    [clientsApi.reducerPath]: clientsApi.reducer,
    [usersApi.reducerPath]: usersApi.reducer,
  },
  middleware: (getDefault) =>
    getDefault().concat(
      carsApi.middleware,
      clientsApi.middleware,
      usersApi.middleware,
    ),
});

// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
