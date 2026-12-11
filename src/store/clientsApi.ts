// src/store/carsApi.ts
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../api/axiosBaseQuery";
import type { Client } from "../types/Client";

export const clientsApi = createApi({
  reducerPath: "clientsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Client"],
  endpoints: (build) => ({
    getClients: build.query<Client[], void>({
      query: () => ({ url: "/api/clients" }),
      providesTags: ["Client"],
    }),

    getClientById: build.query<Client, number>({
      query: (id) => ({ url: `/api/clients/${id}` }),
      providesTags: ["Client"],
    }),

    addClient: build.mutation<Client, Omit<Client, "id">>({
      query: (body) => ({ url: "/api/clients", method: "POST", data: body }),
      invalidatesTags: ["Client"],
    }),

    updateClient: build.mutation<Client, Client>({
      query: (body) => ({ url: "/api/clients", method: "PATCH", data: body }),
      invalidatesTags: ["Client"],
    }),
  }),
});

export const {
  useGetClientsQuery,
  useGetClientByIdQuery,
  useAddClientMutation,
  useUpdateClientMutation,
} = clientsApi;
