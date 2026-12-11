// src/store/carsApi.ts
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../api/axiosBaseQuery";
import type { User } from "../types/User";

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["User"],
  endpoints: (build) => ({
    getUsers: build.query<User[], Record<string, string> | void>({
      query: (filters) =>
        filters && Object.keys(filters).length > 0
          ? { url: "/api/user/search", params: filters }
          : { url: "/user/all" },
      providesTags: ["User"],
    }),

    getUserById: build.query<User, number>({
      query: (id) => ({ url: `/api/users/${id}` }),
      providesTags: ["User"],
    }),

    addUser: build.mutation<User, Omit<User, "id">>({
      query: (body) => ({ url: "/api/users", method: "POST", data: body }),
      invalidatesTags: ["User"],
    }),

    updateUser: build.mutation<User, User>({
      query: (body) => ({ url: "/api/users", method: "PATCH", data: body }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useAddUserMutation,
  useUpdateUserMutation,
} = usersApi;
