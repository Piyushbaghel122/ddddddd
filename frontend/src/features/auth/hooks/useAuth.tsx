import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { authService } from "../services/api";
import { setError, setUser, setUserLoading } from "../store/authSlice";
import type { AppDispatch } from "../../../app/store";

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

function getErrorMessages(error: unknown): string[] {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error
  ) {
    const response = (
      error as {
        response?: { data?: { errors?: string[]; message?: string } };
      }
    ).response;

    if (response?.data?.errors) {
      return response.data.errors;
    }

    if (response?.data?.message) {
      return [response.data.message];
    }
  }

  return ["Something went wrong. Please try again."];
}

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();

  const handleRegister = useCallback(async (payload: RegisterPayload) => {
    try {
      dispatch(setUserLoading(true));
      dispatch(setError([]));
      const response = await authService.register(payload);
      dispatch(setUser(response.data.user));
      return true;
    } catch (error) {
      dispatch(setError(getErrorMessages(error)));
      return false;
    } finally {
      dispatch(setUserLoading(false));
    }
  }, [dispatch]);

  const handleLogin = useCallback(async (payload: LoginPayload) => {
    try {
      dispatch(setUserLoading(true));
      dispatch(setError([]));
      const response = await authService.login(payload);
      dispatch(setUser(response.data.user));
      return true;
    } catch (error) {
      dispatch(setError(getErrorMessages(error)));
      return false;
    } finally {
      dispatch(setUserLoading(false));
    }
  }, [dispatch]);

  const handleGetMe = useCallback(async () => {
    try {
      dispatch(setUserLoading(true));
      const response = await authService.getMe();
      dispatch(setUser(response.data.user));
      return true;
    } catch {
      dispatch(setUser(null));
      return false;
    } finally {
      dispatch(setUserLoading(false));
    }
  }, [dispatch]);

  const handleLogout = useCallback(async () => {
    try {
      dispatch(setUserLoading(true));
      await authService.logout();
      dispatch(setUser(null));
      dispatch(setError([]));
      return true;
    } catch (error) {
      dispatch(setError(getErrorMessages(error)));
      return false;
    } finally {
      dispatch(setUserLoading(false));
    }
  }, [dispatch]);

  return { handleRegister, handleLogin, handleGetMe, handleLogout };
}
