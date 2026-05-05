import axios, { type InternalAxiosRequestConfig } from "axios";

// const baseURL =
//   process.env.NEXT_PUBLIC_API_BASE_URL || "https://vistara-car-rental-backend-production.up.railway.app/api/v1";

const baseURL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://app.vistaracarrentalmauritius.com/api/v1";



export const apiClient = axios.create({
  baseURL,
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (typeof window === "undefined") {
    return config;
  }

  const token = window.localStorage.getItem("car_rental_token");

  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


