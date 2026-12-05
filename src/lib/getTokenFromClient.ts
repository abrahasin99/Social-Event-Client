import { authClient } from "./auth-client";

export const getTokenFromClient = async (): Promise<string | null> => {
  try {
    const { data, error } = await authClient.token();

    if (error) return null;

    return data?.token ?? null;
  } catch {
    return null;
  }
};