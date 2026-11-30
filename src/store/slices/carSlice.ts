import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import type { Car } from "../../types/Car";

// Define a type for the slice state
export interface CounterState {
  cars: Car[];
}

// Define the initial state using that type
const initialState: CounterState = {
  cars: [],
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    addCar: (state, action: PayloadAction<Car>) => {
      state.cars.push(action.payload);
    },
    removeCar: (state, action: PayloadAction<string | undefined>) => {
      if (!action.payload) return;
      state.cars = state.cars.filter((car) => car.id !== action.payload);
    },
  },
});

// Action creators are generated for each case reducer function
export const { addCar, removeCar } = counterSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectCars = (state: RootState) => state.counter.cars;

export default counterSlice.reducer;
