import { apiClient } from "@/lib/config/api.config";
import type { User, Role } from "@/lib/types";

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  name: string;
  role?: Role;
}

export interface AuthResponse {
  user: User;
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
}

export const authService = {
  login: async (dto: LoginDto): Promise<AuthResponse> => {
    const { data } = await apiClient.post("/api/auth/login", dto);
    localStorage.setItem("accessToken", data.tokens.accessToken);
    localStorage.setItem("refreshToken", data.tokens.refreshToken);
    return data;
  },

  logout: async (): Promise<void> => {
    const refreshToken = localStorage.getItem("refreshToken");
    try {
      await apiClient.post("/api/auth/logout", { refreshToken });
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    }
  },

  getSession: async (): Promise<User | null> => {
    const token = localStorage.getItem("accessToken");
    if (!token) return null;
    try {
      const { data } = await apiClient.get("/api/auth/me");
      return data.user || null;
    } catch {
      return null;
    }
  },

  getUser: async (id: string): Promise<User | null> => {
    try {
      const { data } = await apiClient.get(`/api/auth/users/${id}`);
      return data.user ?? null;
    } catch {
      return null;
    }
  },

  register: async (dto: RegisterDto): Promise<AuthResponse> => {
    const { data } = await apiClient.post("/api/auth/register", dto);
    localStorage.setItem("accessToken", data.tokens.accessToken);
    localStorage.setItem("refreshToken", data.tokens.refreshToken);
    return data;
  },
};
