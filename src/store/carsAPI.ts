// src/store/carsApi.ts
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../api/axiosBaseQuery";
import type { Car } from "../types/Car";

export const carsApi = createApi({
  reducerPath: "carsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Car"],
  endpoints: (build) => ({
    getCars: build.query<Car[], Record<string, string> | void>({
      query: (filters) =>
        filters && Object.keys(filters).length > 0
          ? { url: "/api/cars/search", params: filters }
          : { url: "/api/cars" },
      providesTags: ["Car"],
    }),

    getCarById: build.query<Car, number>({
      query: (id) => ({ url: `/api/cars/${id}` }),
      providesTags: ["Car"],
    }),

    addCar: build.mutation<Car, Omit<Car, "id">>({
      query: (body) => ({ url: "/api/cars", method: "POST", data: body }),
      invalidatesTags: ["Car"],
    }),

    updateCar: build.mutation<Car, Car>({
      query: (body) => ({ url: "/api/cars", method: "PATCH", data: body }),
      invalidatesTags: ["Car"],
    }),
  }),
});

export const {
  useGetCarsQuery,
  useGetCarByIdQuery,
  useAddCarMutation,
  useUpdateCarMutation,
} = carsApi;