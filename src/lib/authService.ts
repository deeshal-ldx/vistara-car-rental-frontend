import { apiClient } from "./apiClient";

export type AuthResponse = {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "customer";
  token: string;
  phone?: string;
  address?: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  role?: "admin" | "customer";
  phone?: string;
  address?: string;
};

const persistAuth = (data: AuthResponse) => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem("car_rental_token", data.token);
  window.localStorage.setItem(
    "car_rental_user",
    JSON.stringify({
      id: data._id,
      name: data.name,
      email: data.email,
      role: data.role,
    })
  );
};

export const loginUser = async (payload: LoginPayload) => {
  const res = await apiClient.post<AuthResponse>("/auth/login", payload);
  persistAuth(res.data);
  return res.data;
};

export const registerUser = async (payload: RegisterPayload) => {
  const res = await apiClient.post<AuthResponse>("/auth/register", payload);
  persistAuth(res.data);
  return res.data;
};
export const upsertUser = async (payload: RegisterPayload) => {
  const res = await apiClient.post<AuthResponse>("/auth/upsert", payload);
  persistAuth(res.data);
  return res.data;
};
export const fetchProfile = async () => {
  const res = await apiClient.get<AuthResponse>("/auth/profile");
  return res.data;
};

export const updateProfile = async (payload: Partial<RegisterPayload>) => {
  const res = await apiClient.patch<AuthResponse>("/auth/profile", payload);
  persistAuth(res.data);
  return res.data;
};

export const logout = () => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem("car_rental_token");
  window.localStorage.removeItem("car_rental_user");
  window.location.href = "/login";
};
