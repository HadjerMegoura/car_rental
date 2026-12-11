// src/api/axiosBaseQuery.ts
import axios from "axios";
import type { AxiosRequestConfig } from "axios";
import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import apiClient from "./client.api";
import { getErrorMessage } from "./getErrorMessage";

export interface ApiError {
  status?: number;
  message: string;
}

export const axiosBaseQuery =
  (): BaseQueryFn<
    { url: string; method?: AxiosRequestConfig["method"]; data?: unknown; params?: unknown },
    unknown,
    ApiError
  > =>
  async ({ url, method = "GET", data, params }) => {
    try {
      const result = await apiClient.request({ url, method, data, params });
      return { data: result.data };
    } catch (error) {
      return {
        error: {
          status: axios.isAxiosError(error) ? error.response?.status : undefined,
          message: getErrorMessage(error),
        },
      };
    }
  };