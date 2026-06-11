import { apiClient } from "../../../shared/services/apiClient";
import type { AuthUser } from "../store/authSlice";

interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  phone: string;
  country: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface AuthResponse {
  user: AuthUser;
  token?: string;
  message?: string;
}

export const authService = {
  async register(payload: RegisterPayload) {
    return apiClient.post<AuthResponse>("/auth/register", payload);
  },

  async login(payload: LoginPayload) {
    return apiClient.post<AuthResponse>("/auth/login", payload);
  },

  async logout() {
    return apiClient.post("/auth/logout");
  },

  async getMe() {
    return apiClient.get<AuthResponse>("/auth/getMe");
  },
};

export default apiClient;
