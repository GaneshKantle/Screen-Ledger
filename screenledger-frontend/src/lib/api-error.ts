import axios from "axios";
import type { ApiErrorResponse } from "../types/api";

export function getApiErrorMessage(error: unknown) {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const validationErrors = error.response?.data?.validationErrors;

    if (validationErrors) {
      const firstValidationMessage = Object.values(validationErrors)[0];
      if (firstValidationMessage) {
        return firstValidationMessage;
      }
    }

    return error.response?.data?.message ?? error.message;
  }

  return "Something went wrong. Please try again.";
}

