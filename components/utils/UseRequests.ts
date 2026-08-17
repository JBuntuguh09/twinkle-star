import axios, { AxiosInstance, AxiosRequestHeaders, RawAxiosRequestHeaders } from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { URL } from "./Constant";

const api: AxiosInstance = axios.create({
  baseURL: URL || "http://localhost:3006"//|| "https://roadwiseapi-production.up.railway.app",
 // withCredentials: true
});

console.log('Cookies token:', Cookies.get("token"));
// ✅ GLOBAL 401 HANDLER
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // 🔥 Clear token
      Cookies.remove("token");

      // 🔥 Redirect to home
      if (typeof window !== "undefined") {
        toast.error("Session expired. Please log in again.");
// setTimeout(() => {
//   window.location.replace("/");
// }, 1000);
      }
    }

    return Promise.reject(error);
  }
);

interface UseRequestsReturn {
  httpAuthGetAsync<T = any>(url: string): Promise<T>;
  httpPostAsync<T = any, U = any>(url: string, body: T): Promise<U>;
  httpAuthPostAsync<T = any, U = any>(
    url: string,
    body: T,
    headers?: AxiosRequestHeaders
  ): Promise<U>;
  httpAuthPutAsync<T = any, U = any>(
    url: string,
    body: T,
    headers?: AxiosRequestHeaders
  ): Promise<U>;
  httpAuthPatchAsync<T = any, U = any>(
    url: string,
    body: T,
    headers?: AxiosRequestHeaders
  ): Promise<U>;
  httpAuthDeleteAsync<T = any, U = any>(url: string, body?: T): Promise<U>;
}

export default function useRequests(tokenInfo?: string): UseRequestsReturn {
  const token = Cookies.get("token");
  const sessionToken = tokenInfo ?? token;

  // Default headers
  const reqHeaders: RawAxiosRequestHeaders = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  };

  function getHeaders(body: any, customHeaders?: AxiosRequestHeaders) {
    // If body is FormData, let the browser set correct boundary-based Content-Type
    const isFormData = body instanceof FormData;
    const baseHeaders = isFormData
      ? { Authorization: `Bearer ${sessionToken}` } // no Content-Type override
      : reqHeaders;

    return { ...baseHeaders, ...customHeaders };
  }

  async function httpPostAsync<T = any, U = any>(url: string, body: T): Promise<U> {
    const response = await api.post<U>(url, body);
    return response.data;
  }

  async function httpAuthGetAsync<T = any>(url: string): Promise<T> {
    const response = await api.get<T>(url, { headers: reqHeaders });
    return response.data;
  }

  async function httpAuthPostAsync<T = any, U = any>(
    url: string,
    body: T,
    headers?: AxiosRequestHeaders
  ): Promise<U> {
    const response = await api.post<U>(url, body, { headers: getHeaders(body, headers) });
    return response.data;
  }

  async function httpAuthPutAsync<T = any, U = any>(
    url: string,
    body: T,
    headers?: AxiosRequestHeaders
  ): Promise<U> {
    const response = await api.put<U>(url, body, { headers: getHeaders(body, headers) });
    return response.data;
  }

  async function httpAuthPatchAsync<T = any, U = any>(
    url: string,
    body: T,
    headers?: AxiosRequestHeaders
  ): Promise<U> {
    const response = await api.patch<U>(url, body, { headers: getHeaders(body, headers) });
    return response.data;
  }

  async function httpAuthDeleteAsync<T = any, U = any>(url: string, body?: T): Promise<U> {
    const config = {
      headers: reqHeaders,
      data: body,
    };
    const response = await api.delete<U>(url, config);
    return response.data;
  }

  return {
    httpAuthGetAsync,
    httpPostAsync,
    httpAuthPostAsync,
    httpAuthPutAsync,
    httpAuthDeleteAsync,
    httpAuthPatchAsync,
  };
}
