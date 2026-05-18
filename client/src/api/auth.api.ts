import axios from "axios";
import type {
  AuthResponse,
  LoginData,
  RegisterData,
} from "../types/auth";

const API_URL = "http://localhost:5000/auth";

export const register = async (
  data: RegisterData
): Promise<AuthResponse> => {
  const response = await axios.post<AuthResponse>(
    `${API_URL}/register`,
    data
  );

  return response.data;
};

export const login = async (
  data: LoginData
): Promise<AuthResponse> => {
  const response = await axios.post<AuthResponse>(
    `${API_URL}/login`,
    data
  );

  return response.data;
};