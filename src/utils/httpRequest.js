import axios from "axios";
import { AUTH_LOGOUT_EVENT } from "@/constants/storage";
import tokenStorage from "@/utils/tokenStorage";

const baseURL = import.meta.env.VITE_BASE_URL;

const httpRequest = axios.create({
  baseURL,
  headers: { Accept: "application/json" },
});

const SKIP_REFRESH_URLS = [
  "/auth/login",
  "/auth/register",
  "/auth/refresh",
  "/auth/forgot-password",
  "/auth/reset-password",
];

let refreshPromise = null;

async function refreshTokens() {
  const refreshToken = tokenStorage.getRefresh();
  if (!refreshToken) throw new Error("No refresh token");

  const res = await axios.post(`${baseURL}/auth/refresh`, {
    refresh_token: refreshToken,
  });

  const data = res.data?.data ?? res.data;
  tokenStorage.set({
    accessToken: data.access_token,
    refreshToken: data.refresh_token ?? refreshToken,
  });
  return data.access_token;
}

httpRequest.interceptors.request.use((config) => {
  const token = tokenStorage.getAccess();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

httpRequest.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const status = error.response?.status;

    const shouldSkip =
      !original ||
      original._retry ||
      status !== 401 ||
      !tokenStorage.getRefresh() ||
      SKIP_REFRESH_URLS.some((url) => original.url?.includes(url));

    if (shouldSkip) return Promise.reject(error);

    original._retry = true;

    try {
      refreshPromise ??= refreshTokens().finally(() => {
        refreshPromise = null;
      });
      const newToken = await refreshPromise;
      original.headers.Authorization = `Bearer ${newToken}`;
      return httpRequest(original);
    } catch {
      tokenStorage.clear();
      window.dispatchEvent(new Event(AUTH_LOGOUT_EVENT));
      return Promise.reject(error);
    }
  },
);

export default httpRequest;
